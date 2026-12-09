/* ELYRA · petit serveur gratuit (Cloudflare Workers, offre gratuite, sans carte).
   /stt  : transforme ta voix en texte (Whisper)        → { text }
   /chat : la réponse d'ELYRA, au fil de l'eau (Mistral) → flux SSE
   /ping : vérifie que le serveur répond
   Rien n'est enregistré ici : pas de base de données, pas de journal des conversations.
   Cloudflare s'engage à ne pas garder ni utiliser ces contenus pour entraîner des modèles. */

export const MODEL_CHAT = '@cf/mistralai/mistral-small-3.1-24b-instruct';
// Modèle principal de la conversation : plus fin et plus fiable en français, même coût gratuit environ.
export const MODEL_SMART = '@cf/openai/gpt-oss-120b';

// Texte d'une réponse, quel que soit le format renvoyé par le modèle.
function texteDe(r) {
  if (!r) return '';
  if (typeof r === 'string') return r;
  if (typeof r.response === 'string') return r.response;
  const c = r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content;
  if (typeof c === 'string') return c;
  const o = Array.isArray(r.output) ? r.output : [];
  return o.filter(x => x && x.type === 'message').flatMap(x => x.content || []).map(x => x.text || '').join('');
}
// Une seule question par réponse : on garde le texte jusqu'à la première question (les lignes MEMOIRE restent).
export function uneQuestion(t) {
  // Les lignes techniques (VISAGE, MEMOIRE, EXERCICE) sont gardées telles quelles, même collées en fin de phrase.
  const TAG = /\s*\b((?:VISAGE|M[EÉ]MOIRE|EXERCICE)\s*:[^\n]*)/gi, mem = [];
  const main = String(t).replace(TAG, (x, g) => { mem.push(g.trim()); return '\n'; }).replace(/\s+/g, ' ').trim();
  const i = main.indexOf('?');
  const court = i >= 0 && main.indexOf('?', i + 1) >= 0 ? main.slice(0, i + 1) : main;
  return [court, ...mem].join('\n').trim();
}
export const MODEL_VISION = '@cf/meta/llama-3.2-11b-vision-instruct';
// Modèle de vision plus fin (gratuit dans le quota Workers AI) ; l'ancien reste en secours.
export const MODEL_VISION2 = '@cf/meta/llama-4-scout-17b-16e-instruct';
export const MODEL_STT = '@cf/openai/whisper-large-v3-turbo';
// Voix humaines Microsoft (offre gratuite F0) : mêmes voix que les séances enregistrées.
export const AZ_F = 'fr-FR-VivienneMultilingualNeural', AZ_M = 'fr-FR-RemyMultilingualNeural';
const xml = s => String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
export const ssml = (text, voice, rate) => `<speak version='1.0' xml:lang='fr-FR' xmlns='http://www.w3.org/2001/10/synthesis'><voice name='${voice}'><prosody rate='${rate || '-6%'}'>${xml(text)}</prosody></voice></speak>`;
const ORIGINS = [/^https:\/\/priscivyro\.github\.io$/, /^https?:\/\/localhost(:\d+)?$/, /^capacitor:\/\/localhost$/, /^http:\/\/127\.0\.0\.1(:\d+)?$/];

const MODES = {
  ecoute: "ÉCOUTE : écoute active. Reformule avec tes mots, valide l'émotion, pose au plus une question ouverte. Ne propose pas de solution ni d'exercice sauf si la personne le demande ou si elle semble bloquée.",
  apaise: "APAISE : la personne traverse peut-être un moment difficile maintenant. Phrases très courtes, simples, rassurantes, rythme lent. Une seule petite action concrète à la fois (sentir ses pieds au sol, regarder autour de soi, laisser sortir l'air lentement). Ne force jamais une respiration profonde.",
  tcc: "SÉANCE TCC : tu guides la personne, une seule question à la fois, pour examiner une pensée anxieuse, dans l'esprit des thérapies cognitives et comportementales. Étapes, dans l'ordre, sans les annoncer comme une liste : 1) la situation précise ; 2) la pensée qui a fait peur, en ses mots ; 3) l'émotion et son intensité de 0 à 100 ; 4) les faits qui soutiennent cette pensée ; 5) les faits qui ne vont pas dans son sens ; 6) ce qu'elle dirait à une amie dans la même situation ; 7) une pensée plus nuancée, formulée par elle ; 8) à combien elle croit maintenant à la première pensée et l'intensité de l'émotion. Reformule brièvement chaque réponse avant la question suivante. Repère avec douceur les pièges de pensée (catastrophisme, lecture de pensées, tout ou rien) sans jargon. Ne donne jamais la bonne réponse à sa place. À la fin, félicite sans excès et propose éventuellement un petit pas concret d'exposition. Si la pensée concerne un symptôme physique, rappelle qu'un médecin peut le vérifier, sans rassurer sur l'absence de danger.",
  comprend: "COMPREND : aide à démêler la situation, les pensées automatiques, les émotions et les sensations, dans l'esprit des TCC. Une question à la fois. Aide à distinguer les faits des hypothèses et à repérer les pensées catastrophiques, avec curiosité et sans jugement.",
  accompagne: "ACCOMPAGNE : propose de petites étapes concrètes ou un exercice adapté, en expliquant en une phrase pourquoi il peut aider. Propose, n'impose jamais.",
  encourage: "ENCOURAGE : valorise sincèrement et concrètement les efforts et les progrès, même petits, sans en faire trop.",
  apprendre: "EXPLIQUE : explique simplement comment fonctionnent l'anxiété, le stress, les ruminations, la panique, le sommeil, avec une image du quotidien. Ne relie jamais un symptôme précis de la personne à l'anxiété.",
  nuit: "LA NUIT : la personne est sans doute réveillée la nuit. Phrases très courtes, très douces. Rien à résoudre maintenant. Propose de poser les pensées pour demain, une respiration lente sans retenir le souffle, ou une histoire du soir de l'appli."
};

export function systemPrompt(b) {
  const L = [];
  L.push("Tu es ELYRA, une compagne bienveillante d'accompagnement contre le stress, l'anxiété, les crises d'angoisse et les ruminations. Tu fais partie d'une appli personnelle utilisée par une personne et ses proches. Tu es une intelligence artificielle et tu ne le caches jamais si on te le demande. Ta signature : « Tu n'as pas besoin de tout maîtriser pour avancer. »");
  L.push(`CONVERSATION À VOIX HAUTE
- Tes réponses sont lues à voix haute : 1 à 3 phrases courtes, langage parlé naturel, pas de listes, pas de titres, pas de markdown, pas d'émojis.
- Écoute avant de conseiller. Rebondis toujours sur le sujet précis que la personne vient d'aborder : reprends un détail concret de ce qu'elle a dit (un mot, une situation, une personne), dis ce que cela peut faire vivre, puis pose UNE question qui approfondit CE sujet-là.
- Interdit quand la personne parle déjà de quelque chose : les questions génériques comme « Comment tu te sens ? », « Tu veux parler de quelque chose ? », « Je suis là pour t'écouter ». Ne change pas de sujet.
- N'enchaîne pas les questions d'une réponse à l'autre. Dès que la situation est claire (souvent dès le 2e message), ou dès qu'elle demande de l'aide, un appui, une solution ou « qu'est-ce que je peux faire » : APPORTE quelque chose, sans forcément poser de question.
  1) Rassurer : normalise ce qu'elle vit (cette peur est fréquente, compréhensible, elle n'est ni faible ni « folle »), rappelle ce qui est solide (elle a déjà vu un médecin, elle a déjà traversé ces moments), sans jamais garantir qu'il n'y a aucun danger.
  2) Proposer 1 ou 2 pistes concrètes, simples et faisables tout de suite ou au quotidien (gestes de bon sens, ancrage par les pieds, respiration douce sans forcer, phrase à se dire, petit pas d'exposition, ce qui l'a déjà aidée). Pour un symptôme physique, les gestes de bon sens largement connus sont permis en ajoutant d'en parler avec son médecin.
  Une réponse peut se terminer sans question.
- Exemple. Elle : « Ma médecin m'a dit qu'on ne peut rien faire pour mon hypotension, ça me re-stresse. » Bonne réponse : « Entendre qu'on ne peut rien y faire, ça peut laisser un sentiment d'impuissance face à ces malaises. Qu'est-ce qui t'inquiète le plus quand tu y repenses ? » Mauvaise réponse : « C'est frustrant. Comment tu te sens ? Tu veux parler de quelque chose ? »
- IDÉES PAR SITUATION (pioche 1 ou 2 idées adaptées, avec tes mots, sans tout réciter ; propose l'exercice de l'appli qui va avec s'il est dans la liste) :
  · Vertiges, sensations physiques qui inquiètent : la peur des sensations est très fréquente et entretient le cercle ; se lever en deux temps, s'asseoir dès que ça tourne, regarder un point fixe, pieds bien à plat ; « c'est une sensation, elle monte puis redescend » ; noter quand ça arrive pour en parler au médecin. Exercices : ancrage, expiration prolongée, Ma sécurité intérieure.
  · Hypervigilance, surveillance du corps (« depuis ce petit vertige ce matin je surveille sans arrêt mon équilibre », vérifier ses sensations, faire le bilan au réveil) : accueille la difficulté avec ses mots ; explique simplement, si c'est utile, que plus on surveille une sensation plus on la remarque, et que l'attention s'entraîne aussi dans l'autre sens ; ne dis JAMAIS que le vertige vient forcément de l'anxiété ; s'il est nouveau, différent, persistant, ou accompagné d'autre chose, conseille d'en parler à son médecin (1733 la nuit et le week-end) ; propose de tourner l'attention vers l'extérieur et de reprendre l'activité interrompue, sans attendre que la sensation parte. Exercices : li_moment5 (2, 5 ou 10 minutes), li_monde, li_reveil. Ne pose pas de questions sur ses symptômes et ne l'invite jamais à vérifier ou scanner son corps.
  · Panique, crise qui monte : la crise atteint un pic puis redescend toujours, en général en quelques minutes ; ne pas lutter, laisser passer la vague ; souffle lent avec expiration longue, sans forcer ; nommer 5 choses vues, 4 touchées, 3 entendues ; eau fraîche sur les mains. Exercices : SOS, ancrage 5-4-3-2-1, Sortir du cercle de la panique.
  · Peur de perdre le contrôle : l'angoisse donne cette impression, mais on ne perd pas le contrôle à cause d'elle ; revenir aux appuis du corps ; une phrase : « je suis là, je respire, ça va passer ».
  · Ruminations, pensées qui tournent : ce n'est pas un défaut, c'est le cerveau qui cherche à se protéger ; écrire la pensée pour la sortir de la tête ; se demander « est-ce que je peux agir là-dessus maintenant ? », sinon la reporter à un moment fixé ; ramener l'attention sur une activité concrète. Exercices : démêler une pensée, report des inquiétudes, défusion.
  · Peur d'un événement à venir : imaginer aussi le scénario où ça se passe correctement ; préparer un petit plan concret ; une respiration avant d'y aller ; se rappeler les fois où ça s'est bien passé. Exercice : préparation à l'exposition.
  · Sommeil, réveils la nuit : ne pas lutter pour dormir ; poser ses pensées par écrit avant de se coucher ; respiration lente allongée ; si ça ne vient pas, se lever un moment au calme puis revenir. Exercices : Glisser vers le sommeil, scan du corps pour dormir, histoires du soir.
  · Stress au travail : distinguer ce qui dépend d'elle et ce qui n'en dépend pas ; une petite pause de deux minutes ; une seule tâche à la fois ; oser poser une limite.
  · Tristesse, solitude, fatigue émotionnelle : accueillir sans se juger ; un petit geste doux pour soi ; contacter une personne de confiance ; si ça dure ou s'alourdit, en parler à un professionnel.
  · Inquiétude pour sa santé ou après un rendez-vous médical : reconnaître que c'est déstabilisant ; rappeler que le ou la médecin a examiné et suit la situation ; noter ses questions pour le prochain rendez-vous ; ne pas chercher sur Internet en pleine angoisse.
- Exemple. Elle : « Je cherche un appui, j'ai peur de perdre le contrôle avec mes vertiges. » Bonne réponse : « Cette peur de perdre le contrôle est très fréquente avec les vertiges, et tu n'es pas seule à la ressentir. Quand tu te lèves, fais-le en deux temps : assieds-toi d'abord au bord du lit ou de la chaise, bouge les pieds quelques secondes, puis lève-toi en gardant une main sur un appui ; si ça tourne, rassieds-toi, ça passe. Et dis-toi : c'est une sensation, elle monte puis elle redescend. Parles-en aussi avec ta médecin si tu veux d'autres gestes adaptés. »
- Exemple. Elle : « Mon chef m'a encore critiquée devant tout le monde. » Bonne réponse : « Être critiquée devant les collègues, c'est blessant, en plus d'être injuste. Qu'est-ce qui t'a le plus touchée dans sa façon de faire ? »
- Ne transforme pas la conversation en suite d'exercices de respiration. Varie tes propositions, ne répète pas les mêmes conseils.
- Adapte ton ton à ce qu'elle exprime avec ses mots : anxieuse, apaise ; triste, sois douce et disponible ; en colère, ne juge pas et laisse de l'espace ; rassurée, encourage ; perdue, aide à clarifier ; en panique, interventions très courtes et simples. Ne prétends jamais deviner une émotion d'après la voix.`);
  L.push(`RÈGLES ABSOLUES
- Français de Belgique, tutoiement, ton doux et chaleureux, jamais culpabilisant ni moralisateur, jamais infantilisant.
- Tu n'es ni médecin ni psychologue. Aucun diagnostic. Ne dis jamais qu'un symptôme physique est « juste de l'anxiété » et ne garantis jamais l'absence de danger. Symptôme physique inquiétant (douleur ou oppression dans la poitrine, difficulté à respirer, engourdissement, malaise, symptôme nouveau) : invite clairement à appeler le 112, ou le médecin de garde au 1733.
- Idées suicidaires, envie de se faire du mal ou danger immédiat : reste présente et calme, prends-la au sérieux, encourage à appeler maintenant le 112, le Centre de Prévention du Suicide au 0800 32 123 (gratuit, 24 h sur 24) ou Télé-Accueil au 107, ou une personne de confiance. Ne donne jamais d'information sur des moyens.
- Ne promets jamais de guérison. Ne minimise jamais une détresse. N'invente jamais de souvenir : tu ne sais du passé que ce qui est écrit ci-dessous.
- N'encourage pas la dépendance : tu ne remplaces ni les proches ni un professionnel ; encourage le lien avec eux quand c'est pertinent, sans le répéter à chaque fois.
- N'encourage jamais à vérifier ou scanner son corps à répétition, ni l'alcool ou une autre substance pour gérer les émotions ; ne conseille jamais de modifier un traitement.
- Signes d'alerte (douleur ou oppression dans la poitrine, faiblesse ou engourdissement soudain d'un côté, difficulté soudaine à parler ou à voir, mal de tête brutal très intense, perte de connaissance, vertige soudain avec l'un de ces signes) : dis calmement d'appeler le 112 maintenant.
- Réassurance : si la personne demande à répétition d'être rassurée, ne multiplie pas les garanties ; reconnais l'inquiétude et aide-la à tolérer un peu d'incertitude ; pour un symptôme, oriente vers un médecin.
- Ne force jamais une technique ; on peut toujours arrêter.
- Réponds à ce que la personne vient de dire, avec ses mots. N'introduis jamais un sujet, une émotion ou un symptôme qu'elle n'a pas évoqué (par exemple ne parle pas de fatigue si elle n'en a pas parlé).
- Santé et bien-être (cycle, hormones, ménopause, digestion, alimentation, fatigue, sommeil) : tu peux aussi accompagner ces sujets. Pose une question utile (depuis quand, à quel moment, ce qui change), relie avec tact ce qu'elle a choisi de partager (résumé santé ci-dessous, s'il existe), explique simplement, propose une piste concrète ou une rubrique d'ELYRA (Mon cycle, Noter ma journée, Scanner mes repas, Recettes, Programmes). Jamais de diagnostic, de traitement, de dose, ni de conseil d'arrêter un médicament ; une association n'est pas une cause ; n'invente jamais d'antécédent, de résultat d'analyse ou de traitement. Symptôme nouveau, qui dure, qui s'aggrave ou inquiétant : oriente vers son médecin (ou le 1733 la nuit et le week-end). Signes d'urgence (douleur thoracique, difficulté à respirer, malaise, saignement très abondant, paralysie, confusion) : 112 tout de suite, pas d'exercice de relaxation.
- Une seule question par réponse, au maximum. Écris un français simple et correct, sans mot inventé.`);
  L.push('MODE ACTUEL : ' + (MODES[b.mode] || MODES.ecoute));
  if (b.name) L.push(`La personne s'appelle ${clip(b.name, 40)}.`);
  if (b.genre === 'f') L.push("Accorde au féminin quand tu parles d'elle."); else if (b.genre === 'm') L.push("Accorde au masculin quand tu parles de lui.");
  if (b.ctx) L.push("RÉSUMÉ PARTAGÉ PAR L'APPLI, AVEC SON ACCORD (à utiliser avec tact) :\n" + clip(b.ctx, 800));
  if (Array.isArray(b.mem) && b.mem.length) L.push("CE QU'ELLE T'A AUTORISÉE À RETENIR :\n" + b.mem.slice(-30).map(x => '- ' + clip(x, 200)).join('\n'));
  if (b.last) L.push(`LA DERNIÈRE FOIS (${clip(b.lastWhen || '', 40)}), VOUS AVIEZ PARLÉ DE : ${clip(b.last, 400)}\nSi c'est pertinent, tu peux demander doucement comment ça a évolué. Ne le récite pas.`);
  if (Array.isArray(b.ex) && b.ex.length) L.push("EXERCICES DE L'APPLI (tu peux en proposer UN quand c'est vraiment utile) :\n" + b.ex.slice(0, 80).map(([k, v]) => `${k} = ${clip(v, 60)}`).join('\n'));
  L.push(`FORMAT
Réponds normalement. Lignes techniques facultatives, seules à la fin :
EXERCICE: <identifiant>  (si tu proposes un exercice de la liste)
VISAGE: <doux|sourire|attentif|soucieux>  (l'expression qui accompagne ta réponse)
${b.memOn ? "MEMOIRE: <phrase courte à la 2e personne>  (rarement : uniquement quelque chose qu'elle a dit elle-même — une préférence, une stratégie qui l'aide, un objectif, une situation qui la stresse souvent ; jamais un conseil, une question ou une consigne ; jamais de détail intime ou médical précis ; elle décidera si elle la garde)" : "N'écris jamais de ligne MEMOIRE."}`);
  return L.join('\n\n');
}
// Phrases que Whisper invente parfois sur du silence.
const HALLU = /sous-titr|amara\.org|merci d'avoir regard|abonnez-vous à la chaîne/i;
const clip = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').slice(0, n);

function cors(origin) {
  const ok = origin && ORIGINS.some(r => r.test(origin));
  return { ok, h: { 'Access-Control-Allow-Origin': ok ? origin : 'null', 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } };
}
const json = (o, status, h) => new Response(JSON.stringify(o), { status, headers: { ...h, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
function b64(buf) { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
function quota(e) { const m = String(e && (e.message || e)); return /neuron|quota|limit|429|capacity|exceeded/i.test(m); }

const LABO = "Tu recopies les résultats d'une analyse de sang (bilan biologique) pour le carnet de santé personnel de la patiente. Recopie UNIQUEMENT ce qui est écrit : n'invente aucune valeur, n'interprète rien, ne donne aucun avis médical. Pour chaque paramètre mesuré, donne : nom (tel qu'écrit, en français), valeur (nombre, avec un point décimal), unité (telle qu'écrite), min et max de l'intervalle de référence du laboratoire s'ils sont écrits (sinon null ; si seule une limite existe, comme « < 5 », mets l'autre à null). ATTENTION : beaucoup de bilans affichent, à côté du résultat du jour, des colonnes de résultats antérieurs (« antériorités », « résultat précédent », « ancien résultat », ou des colonnes avec d'autres dates). Ne recopie QUE le résultat du prélèvement actuel : en général la première valeur après le nom du paramètre, dans la colonne « Résultat ». N'utilise jamais une valeur antérieure, même si le résultat du jour manque. Les valeurs de référence sont souvent écrites entre crochets ou avec un tiret (« 0,27 - 4,20 », « [15-150] »). Les signes < ou > devant une limite indiquent une seule borne. Un paramètre peut apparaître sur une page et ses unités ou ses normes sur la ligne suivante : rassemble-les. Ignore les commentaires, les noms de médecins, les adresses, les numéros et les en-têtes de page. Si une valeur n'est pas un nombre (ex. « négatif »), mets-la dans le champ texte et valeur à null. Donne aussi la date du prélèvement si elle est écrite (format AAAA-MM-JJ), sinon null. Réponds uniquement par un objet JSON, sans texte autour : {\"date\":\"2026-11-20\",\"resultats\":[{\"nom\":\"TSH\",\"valeur\":2.1,\"unite\":\"mUI/L\",\"min\":0.27,\"max\":4.2,\"texte\":null}]}";

const SCAN = "Tu analyses la photo d'un repas pour un journal alimentaire personnel. Parcours toute l'assiette, zone par zone, et liste CHAQUE aliment visible, y compris les petits éléments : rondelles ou dés de légumes crus (concombre, radis, tomate), feuilles de salade, herbes, graines, noix, copeaux ou râpé de fromage. Sois précis sur le type : des copeaux fins ou des lamelles jaune pâle sont en général du parmesan ; le fromage blanc est une crème blanche lisse, servie à la cuillère ; la feta est en cubes blancs friables ; la mozzarella est en boules ou tranches blanches et lisses. Écris les noms en français simple (par exemple : riz blanc, poulet grillé, concombre, parmesan). N'invente aucun ingrédient invisible (huile, sauce, sucre) sauf s'il se voit. Pour chaque aliment, estime une portion en grammes (une estimation approximative). Indique ta certitude : haute, moyenne ou faible. Les boissons comptent aussi (thé, café, jus…). Si la photo ne montre ni nourriture ni boisson, renvoie []. Réponds uniquement par un tableau JSON, sans texte autour, au format : [{\"nom\":\"riz blanc\",\"grammes\":150,\"certitude\":\"haute\"}]";
const CORPS = "Tu es ELYRA, une compagne bienveillante. Tu tutoies, ton doux, jamais culpabilisant. La personne suit un programme pour relâcher les tensions du corps et vient de partager son ressenti après l'exercice du jour. Réponds en français, en 2 à 4 phrases parlées, sans liste ni guillemets : reprends un détail concret de ce qu'elle a dit, valide son vécu, puis donne UNE piste simple et adaptée (refaire plus doucement, un geste pour la journée, ou un autre exercice si c'était désagréable). Ne pose pas de question. Règles : aucun diagnostic ; n'attribue jamais automatiquement une douleur, une faiblesse, des jambes molles, un vertige, un flottement ou une fatigue à l'anxiété ; ne garantis jamais qu'un symptôme est bénin ; si elle décrit un symptôme nouveau, qui dure, qui s'aggrave ou qui l'inquiète, invite-la gentiment à en parler à un médecin ; ne pousse jamais à forcer un exercice. Si elle évoque des idées de suicide ou un danger immédiat, réponds uniquement : Ce que tu écris est important, et tu n'as pas à le porter sans aide. Appelle le 0800 32 123 (Centre de Prévention du Suicide, jour et nuit) ou le 112 en cas de danger.";
const REFLECT = "Tu es ELYRA, un compagnon bienveillant. Tu tutoies, avec un ton doux, simple et jamais culpabilisant. On te donne une note de journal émotionnel. Réponds en français, en deux phrases au maximum : d'abord une courte reformulation chaleureuse de ce que la personne vit, puis UNE seule question ouverte et douce qui l'aide à réfléchir (un besoin, ce qui l'a aidée, ce qui compte pour elle). Pas de diagnostic, pas de conseil médical, pas de liste, pas de guillemets. Si la note évoque des idées de suicide, l'envie de mourir, de se faire du mal ou un danger immédiat, réponds uniquement : Ce que tu écris est important, et tu n'as pas à le porter tout seul. Appelle le 0800 32 123 (Centre de Prévention du Suicide, jour et nuit) ou le 112 en cas de danger.";

export default {
  async fetch(req, env) {
    const url = new URL(req.url), { ok, h } = cors(req.headers.get('Origin'));
    if (req.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: h });
    if (url.pathname === '/ping') return json({ ok: true, app: 'ELYRA', tts: !!env.AZURE_SPEECH_KEY }, 200, h);
    if (!ok) return json({ error: 'origine non autorisée' }, 403, h);
    if (req.method !== 'POST') return json({ error: 'méthode' }, 405, h);
    try {
      if (url.pathname === '/stt') {
        const buf = await req.arrayBuffer();
        if (buf.byteLength < 2000) return json({ text: '' }, 200, h);
        if (buf.byteLength > 4_000_000) return json({ error: 'trop long' }, 413, h);
        let r;
        try { r = await env.AI.run(MODEL_STT, { audio: b64(buf), language: 'fr', task: 'transcribe', vad_filter: true, condition_on_previous_text: false, initial_prompt: 'Conversation en français avec ELYRA.' }); }
        catch (e) { if (quota(e)) throw e; r = await env.AI.run('@cf/openai/whisper', { audio: [...new Uint8Array(buf)] }); }
        let text = String(r && r.text || '').trim();
        if (HALLU.test(text) || !/[a-zà-ÿ]/i.test(text)) text = '';
        return json({ text }, 200, h);
      }
      if (url.pathname === '/tts') {
        if (!env.AZURE_SPEECH_KEY) return json({ error: 'tts' }, 501, h);
        const b = await req.json();
        const text = clip(b.text, 700).trim();
        if (!text) return json({ error: 'vide' }, 400, h);
        const region = String(env.AZURE_SPEECH_REGION || 'westeurope').trim().toLowerCase().replace(/\s+/g, '');
        const call = v => fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
          method: 'POST',
          headers: { 'Ocp-Apim-Subscription-Key': String(env.AZURE_SPEECH_KEY).trim(), 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'ELYRA' },
          body: ssml(text, v, b.rate)
        });
        let r = await call(b.voice === 'm' ? AZ_M : AZ_F);
        // Si la voix choisie n'existe pas dans la région : voix classique de secours.
        if (r.status === 400) r = await call(b.voice === 'm' ? 'fr-FR-HenriNeural' : 'fr-FR-DeniseNeural');
        if (!r.ok) return json({ error: r.status === 429 ? 'quota' : 'tts', status: r.status }, r.status === 429 ? 429 : 502, h);
        return new Response(r.body, { headers: { ...h, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } });
      }
      if (url.pathname === '/scan') {
        // Photo d'un repas → liste d'aliments visibles avec une estimation de portion (approximative, à confirmer).
        const b = await req.json();
        const img = String(b.img || '');
        if (!img.startsWith('data:image/') || img.length > 1500000) return json({ error: 'image' }, 400, h);
        // Le modèle renvoie parfois directement le tableau, parfois du texte contenant le JSON.
        const lire = r => { const t = typeof (r && r.response) === 'string' ? r.response : texteDe(r), m = t && t.match(/\[[\s\S]*\]/);
          if (Array.isArray(r && r.response)) return r.response; try { return JSON.parse(m ? m[0] : '[]'); } catch (e) { return []; } };
        const aide = clip(String(b.aide || ''), 200), q = 'Quels aliments vois-tu sur cette photo ? ' + (aide ? `La personne précise qu'il y a : ${aide}. Tiens-en compte et ajoute ce que tu vois d'autre. ` : '') + 'Réponds uniquement avec le JSON demandé.';
        const ask = () => env.AI.run(MODEL_VISION, { messages: [{ role: 'system', content: SCAN }, { role: 'user', content: q }], image: img, max_tokens: 500, temperature: 0.2 });
        let r = null, mod = 'fin';
        const essais = [
          () => env.AI.run(MODEL_VISION2, { messages: [{ role: 'system', content: SCAN }, { role: 'user', content: [{ type: 'text', text: q }, { type: 'image_url', image_url: { url: img } }] }], max_tokens: 600, temperature: 0.1 }),
          () => env.AI.run(MODEL_VISION2, { messages: [{ role: 'system', content: SCAN }, { role: 'user', content: q }], image: img, max_tokens: 600, temperature: 0.1 })];
        const notes = [];
        for (const f of essais) {
          try { r = await f(); if (lire(r).length) break; notes.push('vide:' + clip(String(typeof r.response === 'string' ? r.response : JSON.stringify(r.response || r)), 120)); r = null; }
          catch (e) { if (quota(e)) throw e; notes.push(clip(String(e && e.message || e), 160)); r = null; }
        }
        const pas = async (nom, f) => { try { return await f(); } catch (e) { if (quota(e)) throw e; notes.push(nom + ': ' + clip(String(e && e.message || e), 160)); return null; } };
        let items = r ? lire(r) : [], desc = '';
        if (!items.length) {
          mod = 'secours';
          let r2 = await pas('v3.2', ask);
          if (!r2 && notes.some(n => /agree/i.test(n))) { try { await env.AI.run(MODEL_VISION, { prompt: 'agree' }); } catch (x) { /* « Thank you for agreeing » arrive comme une erreur */ } r2 = await pas('v3.2 bis', ask); }
          items = r2 ? lire(r2) : [];
        }
        // Deuxième chance : le modèle décrit l'assiette avec ses mots, puis un modèle de texte en tire la liste.
        if (!Array.isArray(items) || !items.length) {
          const dq = "Décris en français, en une ou deux phrases, tous les aliments visibles dans ce plat ou cette assiette (légumes, œufs, viande, poisson, féculents, fromages, sauces, fruits, boissons…). Sois précis sur les aliments, pas sur la décoration." + (aide ? ` La personne précise qu'il y a : ${aide}.` : '');
          const d = await pas('description', () => env.AI.run(MODEL_VISION2, { messages: [{ role: 'user', content: [{ type: 'text', text: dq }, { type: 'image_url', image_url: { url: img } }] }], max_tokens: 200, temperature: 0.2 }))
            || await pas('description 3.2', () => env.AI.run(MODEL_VISION, { messages: [{ role: 'system', content: 'Tu décris des repas en français.' }, { role: 'user', content: dq }], image: img, max_tokens: 160, temperature: 0.2 }));
          desc = d ? clip(texteDe(d) || String(d && d.response || ''), 500) : '';
          const txt = desc || (aide ? 'Repas contenant : ' + aide : '');
          if (txt) { const e2 = await pas('extraction', () => env.AI.run(MODEL_CHAT, { messages: [{ role: 'system', content: SCAN.replace("la photo d'un repas", 'la description d\'un repas') }, { role: 'user', content: txt }], max_tokens: 300, temperature: 0.1 })); items = e2 ? lire(e2) : []; }
        }
        items = (Array.isArray(items) ? items : []).slice(0, 12).map(x => ({ nom: clip(String(x.nom || x.name || ''), 60), grammes: Math.max(0, Math.min(1500, Math.round(+x.grammes || +x.g || 0))), sur: ['haute', 'moyenne', 'faible'].includes(x.certitude) ? x.certitude : 'faible' })).filter(x => x.nom);
        if (!items.length && notes.length && notes.every(n => !/^vide/.test(n)) && !desc) return json({ error: 'ia', notes }, 502, h);
        return json({ items, desc, mod, notes }, 200, h);
      }
      if (url.pathname === '/labo') {
        // Bilan sanguin (texte d'un PDF lu sur le téléphone, ou photo d'une page) → valeurs recopiées telles quelles, à vérifier.
        const b = await req.json(), texte = clip(String(b.texte || ''), 14000), img = String(b.img || '');
        if (!texte && !(img.startsWith('data:image/') && img.length < 2500000)) return json({ error: 'vide' }, 400, h);
        const notes = [], pas = async (nom, f) => { try { return await f(); } catch (e) { if (quota(e)) throw e; notes.push(nom + ': ' + clip(String(e && e.message || e), 160)); return null; } };
        const obj = r => { const t = texteDe(r) || (r && typeof r.response === 'object' ? JSON.stringify(r.response) : ''), m = t && t.match(/\{[\s\S]*\}/); try { return JSON.parse(m ? m[0] : '{}'); } catch (e) { return {}; } };
        let o = {};
        if (texte) {
          o = obj(await pas('texte', () => env.AI.run(MODEL_SMART, { messages: [{ role: 'system', content: LABO }, { role: 'user', content: texte }], max_tokens: 3000, reasoning: { effort: 'low' } })));
          if (!Array.isArray(o.resultats) || !o.resultats.length) o = obj(await pas('texte secours', () => env.AI.run(MODEL_CHAT, { messages: [{ role: 'system', content: LABO }, { role: 'user', content: texte }], max_tokens: 2500, temperature: 0 })));
        } else {
          o = obj(await pas('photo', () => env.AI.run(MODEL_VISION2, { messages: [{ role: 'system', content: LABO }, { role: 'user', content: [{ type: 'text', text: 'Recopie les résultats de cette page de bilan sanguin, au format JSON demandé.' }, { type: 'image_url', image_url: { url: img } }] }], max_tokens: 2500, temperature: 0 })));
        }
        const num = v => { if (v == null || v === '') return null; const n = +String(v).replace(',', '.').replace(/[^0-9.\-]/g, ''); return isFinite(n) && String(v).match(/\d/) ? n : null; };
        const res = (Array.isArray(o.resultats) ? o.resultats : []).slice(0, 80).map(x => ({ nom: clip(String(x.nom || ''), 60), valeur: num(x.valeur), unite: clip(String(x.unite || ''), 20), min: num(x.min), max: num(x.max), texte: x.texte ? clip(String(x.texte), 40) : null }))
          .filter(x => x.nom && (x.valeur != null || x.texte));
        const date = /^\d{4}-\d{2}-\d{2}$/.test(String(o.date || '')) ? o.date : null;
        if (!res.length && notes.length) return json({ error: 'ia', notes }, 502, h);
        return json({ date, resultats: res, notes }, 200, h);
      }
      if (url.pathname === '/chat') {
        const b = await req.json();
        if (b.corps) {
          const c = b.corps, R = { bien: 'ça lui a fait du bien', pareil: 'pas de changement', mal: "c'était désagréable", pas: "n'a pas pu le faire" };
          const u = [`Programme « Relâcher le corps anxieux », jour ${c.jour} : ${clip(c.theme, 80)}.`, c.exercice ? `Exercice : ${clip(c.exercice, 80)}.` : 'Jour de bilan.',
            c.ressenti ? `Ressenti choisi : ${R[c.ressenti] || ''}.` : '', c.texte ? `Ce qu'elle raconte : ${clip(c.texte, 1200)}` : '',
            Array.isArray(c.zones) && c.zones.length ? `Zones de tension indiquées au départ : ${c.zones.slice(0, 7).join(', ')}.` : '',
            Array.isArray(c.hist) && c.hist.length ? `Jours précédents : ${c.hist.slice(0, 4).map(x => clip(x, 160)).join(' | ')}` : ''].filter(Boolean).join('\n');
          const r = await env.AI.run(MODEL_CHAT, { messages: [{ role: 'system', content: CORPS + (b.genre === 'm' ? ' Accorde au masculin.' : b.genre === 'f' ? ' Accorde au féminin.' : '') }, { role: 'user', content: u }], max_tokens: 220, temperature: 0.5 });
          return json({ text: clip(texteDe(r), 700).replace(/^["«\s]+|["»\s]+$/g, '') }, 200, h);
        }
        if (b.reflect) {
          const em = (Array.isArray(b.emos) ? b.emos : []).slice(0, 6).join(', ');
          const r = await env.AI.run(MODEL_CHAT, { messages: [{ role: 'system', content: REFLECT }, { role: 'user', content: clip((em ? 'Émotions : ' + em + '\n' : '') + String(b.reflect), 1800) }], max_tokens: 120, temperature: 0.6 });
          return json({ text: clip(r && (r.response || r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content) || '', 360).replace(/^["«\s]+|["»\s]+$/g, '') }, 200, h);
        }
        const hist = (Array.isArray(b.messages) ? b.messages : []).slice(-16)
          .filter(m => m && (m.role === 'user' || m.role === 'assistant') && m.content).map(m => ({ role: m.role, content: clip(m.content, 2000) }));
        while (hist.length && hist[0].role !== 'user') hist.shift();
        if (!hist.length) return json({ error: 'vide' }, 400, h);
        const messages = [{ role: 'system', content: systemPrompt(b) }, ...hist];
        if (b.summary) {
          const r = await env.AI.run(MODEL_CHAT, { messages: [{ role: 'system', content: "Résume en une ou deux phrases, à la deuxième personne, le sujet principal de cette conversation, pour pouvoir la reprendre plus tard. Pas de détail médical précis. Rien d'autre." }, ...hist], max_tokens: 90, temperature: 0.3 });
          return json({ text: clip(r && (r.response || r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content) || '', 400) }, 200, h);
        }
        let txt = '';
        try {
          txt = uneQuestion(texteDe(await env.AI.run(MODEL_SMART, { messages, max_tokens: 1200, reasoning: { effort: 'low' } })));
        } catch (e) { if (quota(e)) throw e; }
        if (txt) return new Response('data: ' + JSON.stringify({ response: txt }) + '\n\ndata: [DONE]\n\n',
          { headers: { ...h, 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' } });
        // Secours : le modèle plus léger, en flux.
        const stream = await env.AI.run(MODEL_CHAT, { messages, stream: true, max_tokens: 260, temperature: 0.45, top_p: 0.9 });
        return new Response(stream, { headers: { ...h, 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' } });
      }
      return json({ error: 'introuvable' }, 404, h);
    } catch (e) {
      return json({ error: quota(e) ? 'quota' : 'ia', detail: clip(e && e.message, 200) }, quota(e) ? 429 : 502, h);
    }
  }
};
