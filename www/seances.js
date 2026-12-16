/* ELYRA — séances par situation, relaxation profonde, histoires du soir supplémentaires, séries audio.
   S'ajoute à content.js (chargé juste après). Accords : « prêt{e} », « {doux|douce} ».
   Les nombres sont écrits en lettres pour la voix. */
(function(){
const C = window.ELYRA_CONTENT;

const MEDS = [
/* ---- avant un moment stressant ---- */
{k:'examen',c:'stress',t:'Avant un examen ou un entretien',d:"Arriver plus {posé|posée}, sans chercher à ne rien ressentir.",s:[
 ["Prends quelques minutes pour toi, avant ce moment important. Tu peux garder les yeux ouverts si tu préfères.",15],
 ["Remarque d'abord ce qui est là : peut-être un cœur qui bat plus vite, des mains un peu moites, des pensées qui s'accélèrent. C'est ton corps qui se prépare.",25],
 ["Un peu de trac, ce n'est pas un problème. Il apporte de l'énergie et de l'attention. Tu n'as pas besoin de le faire disparaître.",25],
 ["Sens tes pieds bien à plat sur le sol. Appuie-les légèrement, comme pour prendre racine.",25],
 ["Laisse ton expiration devenir un peu plus longue que ton inspiration. Sans forcer. Juste un peu plus longue.",35],
 ["Rappelle-toi une chose que tu as bien préparée. Une seule. Elle est là, en toi, même si tu ne la sens pas maintenant.",30],
 ["Si une pensée te dit « je vais tout oublier », tu peux lui répondre : merci, je t'ai entendue. Et revenir à ta respiration.",30],
 ["Imagine le moment juste après : tu sors, c'est fait. Quelle que soit l'issue, tu auras fait de ton mieux, avec ce que tu avais aujourd'hui.",30],
 ["Choisis une phrase simple pour la route. Par exemple : je fais un pas après l'autre.",25],
 ["Quand tu te sens {prêt|prête}, roule doucement les épaules, et avance à ton rythme. Bon courage.",15]]},
{k:'rdvmed',c:'corps',t:'Avant un rendez-vous médical',d:"Pour l'attente et l'appréhension avant une consultation ou un examen.",s:[
 ["Tu as un rendez-vous médical bientôt, et c'est normal d'être un peu {tendu|tendue}. Prenons ce moment pour toi.",15],
 ["Tu as bien fait de prendre ce rendez-vous. C'est une façon de prendre soin de toi.",20],
 ["Si tu veux, pense aux questions que tu voudrais poser. Tu peux les noter avant d'y aller, pour ne rien oublier.",25],
 ["Sens maintenant le contact de ton corps avec la chaise, ou le sol. Ce qui te porte, ici et maintenant.",25],
 ["Expire lentement, comme pour souffler sur une tasse chaude. Encore une fois. Puis laisse la respiration revenir toute seule.",35],
 ["L'esprit aime imaginer les scénarios difficiles. Tu peux les remarquer, sans les suivre. Pour l'instant, tu ne sais pas, et c'est bien assez.",35],
 ["Tu n'es pas {seul|seule} face à ça. Le médecin est là pour t'aider à comprendre, et tu peux demander qu'on t'explique autant de fois que nécessaire.",30],
 ["Pose une main sur ton cœur ou sur ton ventre, si ça te fait du bien. Sens la chaleur de ta main.",30],
 ["Dis-toi intérieurement : je m'occupe de moi, un pas à la fois.",25],
 ["Reviens doucement. Tu peux y aller à ton rythme.",12]]},
{k:'attente',c:'stress',t:"Quand j'attends un résultat",d:"Supporter un peu mieux l'incertitude, en attendant de savoir.",s:[
 ["Attendre, c'est souvent plus difficile que savoir. Tu as le droit de trouver ce moment pénible.",15],
 ["Remarque où l'attente se loge dans ton corps : la gorge, la poitrine, le ventre, les épaules.",25],
 ["Respire doucement autour de cet endroit, comme pour lui faire un peu de place.",35],
 ["L'esprit cherche à savoir tout de suite. Il pose des questions, encore et encore. Ce n'est pas un défaut : il essaie de te protéger.",30],
 ["Mais pour l'instant, la réponse n'est pas là. Tu peux te dire : je ne sais pas encore. Et c'est supportable, une minute après l'autre.",35],
 ["Chercher sur Internet, vérifier encore, demander d'être {rassuré|rassurée} : ça soulage un peu, puis l'inquiétude revient. Tu peux essayer de t'en passer, juste un moment.",35],
 ["Ramène ton attention vers ce que tu peux faire aujourd'hui. Une petite chose concrète : boire un verre d'eau, marcher un peu, appeler quelqu'un.",30],
 ["Ce qui viendra, tu y feras face quand ça viendra. Tu as déjà traversé beaucoup de choses.",30],
 ["Laisse ta respiration redevenir naturelle. Tu peux reprendre ta journée, doucement.",15]]},
{k:'route',c:'stress',t:'Avant de prendre la route ou les transports',d:"À écouter avant de partir, pas en conduisant.",s:[
 ["Cette séance s'écoute avant de partir, jamais en conduisant. Installe-toi un moment.",12],
 ["Tu vas bientôt te déplacer, et une partie de toi s'inquiète peut-être. C'est d'accord.",20],
 ["Sens ton dos, tes épaules. Laisse-les descendre un peu, comme si tu posais un sac trop lourd.",25],
 ["Expire lentement, plus longtemps que tu n'inspires. Trois fois, à ton rythme.",35],
 ["Imagine le trajet calmement, du début à la fin : tu pars, tu avances, tu arrives. Si une étape te serre un peu, respire, et continue l'image.",40],
 ["Si l'angoisse monte pendant le trajet, tu sauras quoi faire : sentir tes mains, nommer ce que tu vois, laisser l'air sortir lentement.",30],
 ["L'anxiété peut monter. Elle redescend toujours. Tu n'as pas besoin qu'elle soit à zéro pour avancer.",25],
 ["Choisis une petite phrase pour le voyage : je fais le trajet, une étape à la fois.",20],
 ["Quand tu te sens {prêt|prête}, vas-y. Et sois fier ou fière de toi, même si c'était difficile.",15]]},
/* ---- émotions difficiles ---- */
{k:'apresconflit',c:'stress',t:'Après une dispute',d:"Laisser retomber la colère et la tension après un conflit.",s:[
 ["La dispute est terminée, mais ton corps est peut-être encore en alerte. Prends ce moment pour le laisser redescendre.",15],
 ["Remarque ce qui est là : chaleur, mâchoire serrée, cœur rapide, pensées qui rejouent la scène.",25],
 ["Tu n'as rien à décider maintenant. Ni qui a raison, ni ce que tu vas répondre.",25],
 ["Desserre la mâchoire. Laisse les épaules tomber. Ouvre les mains, paumes vers le haut.",30],
 ["Expire longuement, par la bouche, comme un soupir. Encore une fois. Laisse sortir un peu de pression à chaque fois.",35],
 ["Si les phrases de la dispute tournent en boucle, imagine qu'elles passent sur un écran, de plus en plus petites, de plus en plus loin.",35],
 ["Derrière la colère, il y a souvent un besoin : être {écouté|écoutée}, être {respecté|respectée}, être {compris|comprise}. Qu'est-ce qui comptait pour toi, là ?",35],
 ["Plus tard, quand tu seras plus calme, tu pourras choisir ce que tu veux en faire. Parler, écrire, ou laisser passer.",30],
 ["Pour l'instant, sois {doux|douce} avec toi. Un conflit, ça secoue tout le monde.",20]]},
{k:'tristesse',c:'stress',t:'Quand je suis triste',d:"Accueillir la tristesse avec douceur, sans la pousser dehors.",s:[
 ["Tu es triste, et tu as le droit de l'être. Pas besoin de faire semblant ici.",15],
 ["Installe-toi confortablement. Tu peux t'envelopper dans une couverture, prendre quelque chose de chaud entre les mains.",25],
 ["Remarque où la tristesse se trouve dans ton corps. Peut-être une lourdeur, une gorge serrée, des yeux qui piquent.",30],
 ["Si des larmes viennent, laisse-les venir. Elles font partie du chemin.",30],
 ["Pose une main sur ton cœur. Imagine que c'est la main de quelqu'un qui t'aime, et qui reste là, sans rien dire.",35],
 ["Tu peux te dire : c'est un moment difficile. Beaucoup de gens ressentent ça. Je peux être {doux|douce} avec moi.",35],
 ["La tristesse n'est pas un problème à résoudre. Elle dit souvent que quelque chose comptait pour toi.",30],
 ["Respire tranquillement. Tu n'as pas besoin d'aller mieux tout de suite.",30],
 ["Si cette tristesse dure, ou devient trop lourde, en parler à quelqu'un, un proche ou ton médecin, peut vraiment aider.",20],
 ["Reste encore un peu ici, aussi longtemps que tu en as besoin.",20]]},
{k:'deuil',c:'confiance',t:'Le manque de quelqu’un',d:"Pour les jours où l'absence d'une personne aimée pèse fort.",s:[
 ["Quelqu'un te manque. Cette séance est un petit espace pour ce manque, sans le juger.",15],
 ["Installe-toi. Il n'y a pas de bonne façon de vivre un deuil, ni de délai à respecter.",20],
 ["Si tu veux, pense à cette personne. Son visage, sa voix, un geste qui lui ressemblait.",35],
 ["Remarque ce qui se passe en toi. De la tristesse, de la tendresse, de la colère parfois. Tout peut coexister.",35],
 ["Pose une main sur ton cœur. Ce que tu as partagé avec elle ne disparaît pas. Ça fait partie de toi.",35],
 ["Tu peux lui dire intérieurement quelque chose. Un merci, un souvenir, ce que tu n'as pas eu le temps de dire.",40],
 ["Respire doucement. Laisse l'émotion monter et redescendre, comme une vague sur le sable.",35],
 ["Le chagrin est le prix de l'amour. Il prend de la place, puis, avec le temps, il change de forme.",30],
 ["Tu n'as pas à traverser ça {seul|seule}. Parler à un proche, ou à un professionnel du deuil, peut beaucoup aider.",20],
 ["Reviens doucement. Prends soin de toi aujourd'hui.",15]]},
{k:'solitude',c:'confiance',t:'Quand je me sens {seul|seule}',d:"Se sentir un peu moins {seul|seule}, et retrouver le lien.",s:[
 ["Te sentir {seul|seule}, c'est douloureux. C'est aussi un sentiment que beaucoup de gens connaissent, en ce moment même.",15],
 ["Installe-toi. Sens le poids de ton corps, porté par ce sur quoi tu es {assis|assise} ou {allongé|allongée}.",25],
 ["Respire tranquillement. À chaque inspiration, imagine que tu accueilles un peu de chaleur.",30],
 ["Pense à une personne, même lointaine, qui t'a fait du bien un jour. Un sourire, une parole, une aide.",35],
 ["Envoie-lui intérieurement un souhait simple : que tu ailles bien. Puis envoie-le à toi aussi : que j'aille bien.",35],
 ["Pense maintenant à toutes les personnes qui, ce soir, se sentent seules elles aussi. Tu fais partie de ce grand groupe humain.",35],
 ["Si tu en as envie, choisis un petit geste de lien pour aujourd'hui : un message, un appel, un bonjour à un voisin.",30],
 ["Et si la solitude est très présente depuis longtemps, il existe des lieux et des personnes pour en parler, comme Télé-Accueil au cent sept.",20],
 ["Tu comptes. Reviens doucement.",15]]},
{k:'culpabilite',c:'confiance',t:'Culpabilité et reproches',d:"Se parler avec plus de douceur quand on s'en veut.",s:[
 ["Tu t'en veux peut-être pour quelque chose. Cette séance n'est pas là pour te juger, mais pour t'aider à respirer.",15],
 ["Remarque la voix intérieure qui te fait des reproches. Son ton. Ses mots. Elle est souvent beaucoup plus dure que tu ne le serais avec quelqu'un d'autre.",35],
 ["Imagine qu'un ami proche vient te raconter exactement la même situation. Que lui dirais-tu ?",35],
 ["Essaie de te dire ces mots-là, à toi. Avec la même gentillesse.",35],
 ["Si tu as vraiment fait une erreur, tu peux la reconnaître, sans t'écraser. Reconnaître, réparer si c'est possible, et apprendre.",35],
 ["Pose une main sur ton cœur. Tu peux te dire : je suis humain, ou humaine. Je fais des erreurs, comme tout le monde.",35],
 ["Respire doucement. À chaque expiration, laisse partir un peu de dureté envers toi.",35],
 ["Tu mérites la même compréhension que tu offres aux autres.",20]]},
/* ---- corps et santé ---- */
{k:'sante',c:'corps',t:'Quand je m’inquiète pour ma santé',d:"Pour l'inquiétude autour du corps. Ne remplace jamais l'avis d'un médecin.",s:[
 ["Avant tout : si tu ressens une douleur dans la poitrine, une difficulté à respirer, un malaise, ou quelque chose de nouveau et d'inquiétant, appelle le cent douze. Cette séance n'est pas faite pour ça.",20],
 ["Cette séance est pour l'inquiétude elle-même : les pensées qui tournent autour de la santé, les sensations qu'on surveille sans arrêt.",25],
 ["Remarque l'envie de vérifier : prendre ton pouls, chercher sur Internet, demander encore. Tu peux la remarquer, sans la suivre tout de suite.",35],
 ["Pose ton attention sur une partie neutre du corps : tes mains, tes pieds. Sens leur poids, leur température.",35],
 ["Respire tranquillement, sans contrôler. Laisse le corps faire ce qu'il sait faire.",35],
 ["L'esprit inquiet transforme souvent un petit signal en grand danger. Tu peux te dire : c'est l'inquiétude qui parle.",30],
 ["Si une question de santé te préoccupe, la bonne personne pour y répondre est ton médecin. Note ta question, et pose-la lui.",25],
 ["Élargis maintenant ton attention aux sons autour de toi, à la lumière, à la pièce. Le monde est plus grand que la sensation.",30],
 ["Reviens doucement, à ton rythme.",12]]},
{k:'douleur',c:'corps',t:'Corps douloureux ou tendu',d:"Relâcher ce qui peut l'être, et adoucir la lutte. Ne remplace pas un traitement.",s:[
 ["Installe-toi dans la position la plus confortable possible pour toi aujourd'hui. Change de position quand tu veux.",15],
 ["Cette séance ne remplace pas un traitement ni l'avis d'un médecin. Elle t'aide à être un peu plus {doux|douce} avec ton corps.",20],
 ["Commence par les zones qui vont bien : peut-être les mains, le visage, les pieds. Sens-les, simplement.",35],
 ["Puis approche-toi, sans forcer, de la zone tendue ou douloureuse. Observe-la de loin, comme un paysage.",35],
 ["Remarque ses contours, ce qui bouge, ce qui pulse. Est-ce que ça change d'un instant à l'autre ?",35],
 ["Imagine que ton souffle vient l'entourer, comme une couverture chaude posée autour, sans la serrer.",40],
 ["Laisse se détendre tout ce qui peut se détendre autour : les épaules, la mâchoire, le front.",35],
 ["Tu peux te dire : je n'aime pas cette sensation, et je peux lui laisser un peu de place.",35],
 ["Reviens vers une zone agréable, et repose-toi là un moment.",30],
 ["Prends soin de toi, à ton rythme.",12]]},
{k:'epuise',c:'quotidien',t:'Épuisement',d:"Une pause pour quand on n'en peut plus.",s:[
 ["Tu es {fatigué|fatiguée}, peut-être même {épuisé|épuisée}. Pour ces minutes-ci, tu n'as rien à donner.",15],
 ["Allonge-toi si tu peux, ou appuie-toi bien contre un dossier. Laisse le corps devenir lourd.",25],
 ["Remarque à quel point tu portes beaucoup en ce moment. Tu peux le reconnaître, sans t'en vouloir.",30],
 ["Respire sans effort. Pas de technique, pas de rythme à suivre. Juste laisser l'air entrer et sortir.",40],
 ["Imagine que tu poses, un à un, tes soucis dans une boîte, à côté de toi. Ils ne disparaissent pas : ils t'attendent. Pour l'instant, tu te reposes.",40],
 ["Laisse le front se détendre, les yeux s'adoucir, la mâchoire se relâcher.",35],
 ["Se reposer, ce n'est pas abandonner. C'est ce qui permet de continuer.",30],
 ["Si cet épuisement dure, parles-en à ton médecin : il peut t'aider à alléger la charge.",20],
 ["Reste encore un peu, aussi longtemps que tu peux.",20]]},
/* ---- travail ---- */
{k:'travail',c:'quotidien',t:'Pression au travail',d:"Quelques minutes pour faire redescendre la pression, même au bureau.",s:[
 ["Tu peux faire cette séance à ton bureau, les yeux ouverts ou fermés. Personne n'a besoin de savoir.",12],
 ["Lâche la souris, le téléphone, le stylo. Pose les mains à plat sur la table ou sur tes cuisses.",20],
 ["Remarque la pression dans ton corps : épaules, nuque, ventre. C'est la charge de la journée.",25],
 ["Expire longuement par la bouche, discrètement. Encore une fois. Laisse tomber les épaules.",30],
 ["Tout ne doit pas être fait maintenant. Choisis une seule chose, la prochaine, et laisse les autres attendre leur tour.",30],
 ["Si une pensée te dit « je n'y arriverai jamais », remarque-la. C'est la pression qui parle, pas la vérité.",30],
 ["Regarde par la fenêtre, ou un point au loin. Laisse tes yeux se reposer quelques secondes.",25],
 ["Tu peux poser une limite. Demander un délai, de l'aide, ou dire ce qui n'est pas possible aujourd'hui.",25],
 ["Reprends doucement, une chose à la fois.",12]]},
{k:'retour',c:'quotidien',t:'Couper en rentrant à la maison',d:"Laisser le travail derrière la porte.",s:[
 ["Tu rentres. Avant de passer à la suite de ta soirée, prends quelques minutes pour faire la transition.",12],
 ["Imagine que tu enlèves ta journée de travail comme un manteau, et que tu l'accroches à la porte. Il sera là demain.",30],
 ["Si des tâches tournent dans ta tête, note-les rapidement sur un papier. Elles sont en sécurité, tu n'as plus besoin de les retenir.",30],
 ["Sens tes pieds sur le sol de ta maison. Regarde autour de toi : tu es chez toi.",25],
 ["Expire lentement, trois fois. À chaque fois, laisse partir un peu de la journée.",35],
 ["Pense à une petite chose agréable pour ta soirée. Un repas, un bain, une série, un moment avec quelqu'un.",25],
 ["Le travail fait partie de ta vie, mais il n'est pas toute ta vie.",20],
 ["Bonne soirée.",10]]},
/* ---- confiance ---- */
{k:'estime',c:'confiance',t:'Estime de soi',d:"Se regarder avec un peu plus de bienveillance.",s:[
 ["Installe-toi. Cette séance est un moment pour te regarder autrement, avec un peu plus de gentillesse.",15],
 ["Remarque comment tu te parles d'habitude. Est-ce que tu t'encourages, ou est-ce que tu te critiques ?",30],
 ["Pense à trois choses que tu as faites cette semaine, même toutes petites. Te lever, aider quelqu'un, tenir bon.",40],
 ["Pense maintenant à une qualité que les autres reconnaissent chez toi. Même si tu as du mal à y croire.",35],
 ["Laisse cette qualité exister, juste un moment, sans la discuter.",30],
 ["Pose une main sur ton cœur. Tu peux te dire : je ne suis pas parfait, ou parfaite. Je suis assez, tel que je suis, telle que je suis.",35],
 ["L'estime de soi ne se construit pas en un jour. Elle grandit avec de petits gestes de respect envers toi.",30],
 ["Choisis un petit geste pour aujourd'hui : t'accorder une pause, dire non à quelque chose, te féliciter.",25],
 ["Reviens doucement.",10]]},
{k:'non',c:'confiance',t:'Oser dire non',d:"Se préparer à poser une limite, avec calme.",s:[
 ["Il y a peut-être une situation où tu aimerais dire non, et où c'est difficile. Prenons-la doucement.",15],
 ["Pense à cette situation. Remarque ce qui se passe dans ton corps quand tu imagines dire non.",30],
 ["La peur de décevoir, de fâcher, d'être {rejeté|rejetée}, c'est normal. Elle montre que les liens comptent pour toi.",30],
 ["Mais dire oui à tout, c'est souvent se dire non à soi-même.",25],
 ["Imagine que tu dis non, calmement, avec des mots simples. Par exemple : merci d'avoir pensé à moi, mais cette fois, je ne peux pas.",35],
 ["Pas besoin de te justifier longuement. Une raison courte suffit, ou même aucune.",25],
 ["Imagine la réaction de l'autre. Peut-être qu'il est déçu. Et tu restes debout, calme. La déception de l'autre n'est pas un danger.",35],
 ["Respire. Tu as le droit de protéger ton temps, ton énergie, ta santé.",25],
 ["Quand tu te sentiras {prêt|prête}, essaie avec une petite limite d'abord. Ça s'apprend, petit à petit.",15]]},
{k:'echec',c:'confiance',t:'Après un échec',d:"Se relever avec douceur quand ça ne s'est pas passé comme prévu.",s:[
 ["Quelque chose ne s'est pas passé comme tu l'espérais. C'est décevant, et tu as le droit d'être {déçu|déçue}.",15],
 ["Remarque ce que tu ressens : déception, honte, colère, fatigue. Laisse tout ça exister un moment.",30],
 ["Remarque aussi ce que ta voix intérieure te dit. Est-ce qu'elle transforme cet échec en verdict sur toi ?",30],
 ["Un échec parle d'une tentative, pas de ta valeur. Tu as essayé. Beaucoup de gens n'essaient même pas.",30],
 ["Respire doucement. Pose une main là où ça fait mal, dans la poitrine ou le ventre.",30],
 ["Plus tard, quand l'émotion sera redescendue, tu pourras te demander : qu'est-ce que j'ai appris ? Qu'est-ce que je ferais autrement ?",35],
 ["Pour l'instant, la priorité, c'est d'être {gentil|gentille} avec toi.",25],
 ["Pense à une personne qui croit en toi. Imagine ce qu'elle te dirait maintenant.",30],
 ["Reviens doucement. Le chemin continue.",12]]},
/* ---- nuit ---- */
{k:'penseeslit',c:'sommeil',t:'Les pensées qui tournent au lit',d:"Pour quand la tête ne s'arrête pas au moment de dormir.",s:[
 ["Tu es au lit, et ta tête continue de tourner. C'est très courant. On va l'aider à ralentir, sans forcer.",20],
 ["Tu n'as pas besoin de t'endormir pendant cette séance. Juste de te reposer.",25],
 ["Remarque les pensées qui passent. Pas besoin de les chasser, ni de les résoudre. Ce n'est pas l'heure.",35],
 ["Chaque fois qu'une pensée arrive, tu peux lui donner un petit nom : souci, liste, souvenir. Puis la laisser passer, comme une voiture dans la rue.",45],
 ["Sens le poids de ta tête sur l'oreiller. Le poids de tes bras. Le poids de tes jambes sur le matelas.",45],
 ["Expire lentement par la bouche, comme si tu soufflais doucement sur une bougie sans l'éteindre.",45],
 ["Imagine que tu écris chaque souci sur une feuille, que tu la plies, et que tu la poses sur la table de nuit. Demain, tu la reprendras si besoin.",50],
 ["Laisse ton attention descendre dans le corps, de plus en plus bas, vers les pieds.",50],
 ["Tout peut attendre demain. Ce soir, tu as seulement à te reposer.",60]]},
/* ---- relaxation profonde ---- */
{k:'relax',c:'sommeil',t:'Relaxation profonde, 20 minutes',d:"Un long voyage à travers le corps, pour se déposer complètement.",s:[
 ["Installe-toi {allongé|allongée}, sur le dos si c'est confortable, les bras le long du corps. Couvre-toi pour ne pas avoir froid.",25],
 ["Pendant ces vingt minutes, tu n'as rien à réussir. Si tu t'endors, c'est très bien aussi.",30],
 ["Prends un moment pour sentir l'ensemble du corps posé, du sommet de la tête jusqu'aux pieds.",45],
 ["Laisse ta respiration trouver son rythme. Tu n'as pas à la diriger.",50],
 ["Porte ton attention sur ton pied droit. Les orteils, la plante du pied, le talon. Laisse-le devenir lourd.",50],
 ["Remonte vers la cheville, le mollet, le genou. Toute la jambe droite se dépose sur le sol.",55],
 ["Passe maintenant au pied gauche. Les orteils, la plante, le talon. Lourd, et détendu.",50],
 ["La cheville, le mollet, le genou, la cuisse gauche. Les deux jambes sont lourdes et chaudes.",55],
 ["Sens ton bassin, posé. Laisse les hanches s'ouvrir un peu, se relâcher.",50],
 ["Ton ventre se soulève et redescend avec la respiration. Laisse-le tout à fait libre.",55],
 ["Ton dos s'étale sur le sol, vertèbre après vertèbre, du bas jusqu'aux épaules.",55],
 ["Tes épaules descendent, loin des oreilles. Tes bras deviennent lourds, jusqu'au bout des doigts.",55],
 ["Ta nuque se relâche. Ta tête est lourde, bien posée.",50],
 ["Ta mâchoire se desserre. Tes lèvres se touchent à peine. Ta langue se repose.",50],
 ["Tes yeux se reposent dans leurs orbites. Ton front s'élargit, se lisse.",55],
 ["Sens maintenant le corps entier, d'un seul bloc, lourd et calme.",60],
 ["Imagine une douce chaleur qui parcourt tout le corps, de la tête aux pieds, comme un bain tiède.",60],
 ["Si des pensées passent, laisse-les flotter au loin, comme des nuages.",60],
 ["Reste là, simplement. Rien à faire. Rien à prévoir.",70],
 ["Tu peux rester dans ce calme aussi longtemps que tu veux.",70],
 ["Si c'est le moment de dormir, laisse-toi glisser dans le sommeil. Sinon, reviens tout doucement, en bougeant les doigts et les orteils.",40],
 ["Prends ton temps avant de te lever. Bonne nuit, ou bon retour.",20]]}
];

const STORIES = [
{k:'barque',t:'La barque sur le lac',d:"Une lente promenade sur l'eau calme. Environ 10 minutes.",s:[
 ["Installe-toi, lumière éteinte. Tu n'as qu'à écouter, et te laisser porter. Si tu t'endors avant la fin, c'est parfait.",25],
 ["Imagine un petit lac entouré de collines boisées. Le soir tombe, et l'eau est si calme qu'elle reflète le ciel comme un miroir.",40],
 ["Au bord du lac, une barque en bois t'attend, amarrée à un ponton. Le bois est tiède, poli par les années.",40],
 ["Tu montes doucement. La barque oscille un peu, puis se stabilise. Tu t'installes sur un coussin moelleux, au fond.",40],
 ["Tu n'as pas besoin de ramer. La barque glisse toute seule, lentement, portée par un courant très doux.",45],
 ["Tu entends le léger clapotis de l'eau contre la coque. Un bruit régulier, comme une respiration.",45],
 ["Au-dessus de toi, le ciel passe du rose au mauve, puis au bleu profond. Une première étoile s'allume.",50],
 ["Une petite brise sent l'herbe et la terre humide. Quelque part, une chouette lance un appel, très loin.",50],
 ["La barque longe des roseaux qui bruissent doucement. Tes paupières deviennent lourdes, comme l'eau autour de toi.",55],
 ["Tu te sens porté, ou portée, sans effort. Le lac te berce. Il n'y a nulle part où aller.",60],
 ["Les étoiles se multiplient et se reflètent dans l'eau. Tu flottes entre deux ciels, tranquille.",60],
 ["La barque ralentit encore, presque immobile. Tout est calme. Tu peux t'endormir ici, en sécurité.",70]]},
{k:'bibliotheque',t:'La bibliothèque sous la pluie',d:"Un refuge chaud et silencieux, pendant que la pluie tombe. Environ 10 minutes.",s:[
 ["Installe-toi confortablement. Laisse ton corps devenir lourd, et écoute simplement.",25],
 ["Imagine une vieille bibliothèque, au fond d'une ruelle. Dehors, il pleut doucement, et la nuit est déjà tombée.",40],
 ["Tu pousses la lourde porte en bois. À l'intérieur, il fait bon. L'air sent le papier, le bois ciré, et un peu le thé.",45],
 ["De grandes étagères montent jusqu'au plafond, remplies de livres aux dos colorés. Des lampes à abat-jour vert diffusent une lumière dorée.",45],
 ["La bibliothécaire, une dame aux cheveux blancs, te fait un petit signe de tête bienveillant, puis retourne à sa lecture.",45],
 ["Tu choisis un fauteuil profond près de la fenêtre. Tu t'y enfonces, une couverture en laine sur les genoux.",50],
 ["La pluie tapote les vitres, régulière. Les gouttes glissent lentement sur le verre, en dessinant des chemins.",50],
 ["Tu prends un livre au hasard. Tu ne le lis pas vraiment : tu tournes les pages, lentement, en écoutant leur froissement.",55],
 ["De temps en temps, une page tourne ailleurs dans la salle. Une horloge fait tic, tac, très lentement.",55],
 ["Tes yeux se ferment à moitié. Le livre repose sur tes genoux. Ici, personne n'attend rien de toi.",60],
 ["La pluie continue, douce et patiente. La lumière dorée t'enveloppe. Tu peux te laisser glisser dans le sommeil.",70]]},
{k:'montgolfiere',t:'La montgolfière au lever du jour',d:"Un vol tranquille au-dessus des champs. Environ 10 minutes.",s:[
 ["Installe-toi. Imagine que tu as tout le temps du monde. Écoute, simplement.",25],
 ["C'est l'aube. Dans un grand champ encore couvert de rosée, une montgolfière aux couleurs douces se gonfle lentement.",40],
 ["Tu montes dans la nacelle en osier. Elle est solide, rassurante. Le pilote te sourit : tout va bien.",40],
 ["Le ballon s'élève sans secousse, presque sans bruit. Le sol s'éloigne doucement, comme dans un rêve.",45],
 ["Sous toi, les champs forment un patchwork vert et doré. Des haies, des petits chemins, une rivière qui brille.",50],
 ["L'air est frais et pur. Le soleil se lève derrière les collines et réchauffe ton visage.",50],
 ["De temps en temps, le brûleur souffle un peu, puis se tait. Le silence revient, immense et paisible.",50],
 ["Vous survolez un village qui se réveille : une cheminée qui fume, un coq au loin, des toits qui rosissent.",55],
 ["Le ballon suit le vent, sans hâte. Tu n'as rien à décider. Tu te laisses porter.",55],
 ["Tes épaules se relâchent. Ta respiration devient lente, comme le vol.",60],
 ["La montgolfière flotte au-dessus d'un monde calme et lumineux. Tu peux fermer les yeux et continuer le voyage en rêve.",70]]},
{k:'plagehiver',t:'La plage en hiver',d:"Une promenade au bord de la mer, emmitouflé dans une écharpe. Environ 10 minutes.",s:[
 ["Installe-toi au chaud. Laisse ton corps se poser, et écoute.",25],
 ["Imagine une grande plage en hiver, presque déserte. Le ciel est gris perle, et la mer roule tranquillement.",40],
 ["Tu marches lentement sur le sable dur, bien {emmitouflé|emmitouflée} dans un grand manteau et une écharpe douce.",45],
 ["Le vent frais te caresse le visage. Tu respires l'odeur du sel et des algues.",45],
 ["Les vagues arrivent, l'une après l'autre. Elles montent, s'étalent sur le sable, puis se retirent en chuchotant.",50],
 ["Au loin, un chien court joyeusement au bord de l'eau, puis disparaît derrière une dune.",50],
 ["Tu trouves un abri contre la dune. Tu t'assieds dans le sable, protégé, ou protégée, du vent.",50],
 ["Quelqu'un t'a préparé une boisson chaude dans un thermos. Tu sens la chaleur entre tes mains.",55],
 ["Tu regardes la mer, immense. Les vagues vont et viennent, sans fin, sans effort.",55],
 ["Ta respiration suit leur rythme. Elle monte… et redescend. Elle monte… et redescend.",60],
 ["Le jour baisse doucement. Les premières lumières du port s'allument au loin. Tu peux t'endormir, bercé, ou bercée, par la mer.",70]]},
{k:'jardinzen',t:'Le jardin japonais',d:"Un jardin silencieux, des pierres, de l'eau, de la mousse. Environ 10 minutes.",s:[
 ["Installe-toi confortablement. Ferme les yeux si tu veux, et écoute.",25],
 ["Imagine un jardin japonais, au calme, en fin d'après-midi. Un petit portail en bois s'ouvre devant toi.",40],
 ["Un chemin de pierres plates traverse un tapis de mousse d'un vert profond. Tu avances lentement, pierre après pierre.",45],
 ["Un mince filet d'eau coule d'un bambou dans un bassin de pierre. Le son est clair, régulier, apaisant.",50],
 ["Plus loin, un érable aux feuilles rouges se penche au-dessus d'un étang. Des carpes orange glissent sous la surface.",50],
 ["Tu t'assieds sur un banc de bois. Devant toi, un jardin de gravier ratissé en cercles parfaits, autour de quelques rochers.",50],
 ["Les lignes du gravier ressemblent à des vagues figées. Ton regard les suit, lentement, sans but.",55],
 ["Un tuyau de bambou se remplit d'eau, bascule, et frappe doucement une pierre. Toc. Puis le silence.",55],
 ["Le vent fait tinter une petite clochette, quelque part. Les ombres s'allongent.",60],
 ["Tout est à sa place. Rien ne presse. Tu n'as besoin de rien de plus.",60],
 ["La lumière devient bleue, puis grise. Le jardin s'endort, et toi aussi, tout doucement.",70]]},
{k:'boulangerie',t:'La boulangerie à l’aube',d:"L'odeur du pain chaud dans un village endormi. Environ 10 minutes.",s:[
 ["Installe-toi. Tu n'as rien à faire. Laisse-toi raconter l'histoire.",25],
 ["Imagine un petit village, très tôt le matin, quand tout le monde dort encore. Une seule fenêtre est allumée : celle de la boulangerie.",40],
 ["Tu pousses la porte qui grince doucement. Une chaleur délicieuse t'enveloppe, avec l'odeur du pain qui cuit.",45],
 ["Le boulanger, un homme calme aux bras couverts de farine, te sourit et te propose une chaise près du four.",45],
 ["Tu le regardes travailler. Ses gestes sont lents, précis. Il plie la pâte, la retourne, la pose, comme une danse tranquille.",50],
 ["La farine flotte dans la lumière comme une neige légère.",50],
 ["Le four ronronne. De temps en temps, le boulanger ouvre la porte et sort une plaque de pains dorés qui craquent en refroidissant.",55],
 ["Ce petit craquement, c'est le pain qui chante, dit-il à voix basse.",55],
 ["Il t'offre un morceau de pain encore tiède. Tu sens sa croûte croustillante, sa mie moelleuse.",55],
 ["La chaleur du four te rend les paupières lourdes. Dehors, le ciel commence à peine à pâlir.",60],
 ["Tu peux rester là, au chaud, et laisser le sommeil revenir, pendant que le village s'éveille tout doucement.",70]]},
{k:'refuge',t:'Le refuge des étoiles',d:"Une nuit claire en montagne, sous un ciel immense. Environ 10 minutes.",s:[
 ["Installe-toi au chaud. Laisse ton souffle ralentir, et écoute.",25],
 ["Imagine un petit refuge en pierre, perché dans la montagne. Il fait nuit, et le ciel est parfaitement clair.",40],
 ["Tu sors sur la terrasse en bois, {enveloppé|enveloppée} dans un grand plaid. L'air est froid et pur, et sent la résine.",45],
 ["Tu t'allonges sur une chaise longue. Au-dessus de toi, des milliers d'étoiles. Plus que tu n'en as jamais vu.",50],
 ["La Voie lactée traverse le ciel comme une rivière de lumière pâle.",50],
 ["Tout est silencieux. Seul le vent passe parfois dans les sapins, avec un long souffle doux.",55],
 ["Une étoile filante trace un trait rapide, puis disparaît. Tu n'as même pas besoin de faire un vœu.",55],
 ["Les étoiles brillent ici depuis toujours, et brilleront encore longtemps. Tes soucis paraissent tout petits sous ce ciel.",60],
 ["À l'intérieur du refuge, le poêle crépite. Tu sais que la chaleur t'attend quand tu le voudras.",60],
 ["Tes yeux se ferment. Tu gardes les étoiles en toi, comme une lumière tranquille.",65],
 ["Tu peux t'endormir ici, sous la grande couverture du ciel.",70]]},
{k:'serre',t:'La serre aux plantes',d:"Un jardin d'hiver chaud et humide, plein de verdure. Environ 10 minutes.",s:[
 ["Installe-toi confortablement, et laisse-toi guider.",25],
 ["Imagine une grande serre de verre, au milieu d'un parc, un soir d'hiver. Dehors, il fait froid. À l'intérieur, il fait doux.",40],
 ["Tu entres. L'air est tiède et humide. Il sent la terre mouillée, les feuilles, les fleurs.",45],
 ["De grandes plantes vertes t'entourent : des fougères géantes, des palmiers, des feuilles larges comme des parapluies.",45],
 ["Un petit système d'arrosage murmure quelque part, en fines gouttelettes.",50],
 ["Tu suis un chemin de briques entre les plantes. Une fleur blanche s'ouvre lentement. Un papillon se pose, puis repart.",50],
 ["Au centre de la serre, un petit bassin où flottent des nénuphars. Tu t'assieds sur un banc à côté.",50],
 ["Sur la verrière, quelques flocons de neige se posent et fondent doucement. Toi, tu es au chaud.",55],
 ["Tout pousse ici sans se presser. Les plantes prennent leur temps. Toi aussi, tu peux prendre le tien.",55],
 ["La lumière des lampes devient plus douce. Ta respiration ralentit, calme comme la serre.",60],
 ["Tu peux fermer les yeux et te reposer ici, entouré, ou entourée, de vert et de douceur.",70]]}
];

/* Situations : « J'ai besoin d'une séance pour… » (nouvelles séances et séances existantes) */
const SITUATIONS = [
 ['avant','Avant un moment stressant',['examen','rdvmed','attente','route','avant']],
 ['colere','Après une colère, un conflit',['apresconflit','colere']],
 ['triste','Tristesse, deuil',['tristesse','deuil','emotion']],
 ['seul','Me sentir moins {seul|seule}',['solitude','proches']],
 ['culpa','Culpabilité, reproches',['culpabilite','douceur']],
 ['sante','Peur pour ma santé',['sante','place']],
 ['corps','Corps tendu, douloureux',['douleur','muscle','etire','scan']],
 ['fatigue','Fatigue, épuisement',['epuise','pause']],
 ['travail','Pression au travail',['travail','pression','retour']],
 ['confiance','Confiance en moi',['estime','non','echec','force']],
 ['nuit','Dormir, la nuit',['penseeslit','relax','reveil','scandodo','dodo']],
 ['panique','Angoisse forte, maintenant',['vague','sosvoix','trop']]
];

/* Séries audio : une séance par jour (apparaissent dans « Mon parcours ») */
const SERIES = [
 {id:'serie-anx',audio:1,n:'7 jours pour apprivoiser l’anxiété',d:"Une séance par jour, de quelques minutes, pour changer de relation avec l'anxiété.",s:[
  ['Jour 1 · Respirer sans forcer',"On commence simplement : remarquer sa respiration, sans la contrôler.",'med:respi'],
  ['Jour 2 · Accueillir ce qui est là',"Lutter contre l'émotion lui donne souvent plus de place. Aujourd'hui, on essaie de l'accueillir.",'med:emotion'],
  ['Jour 3 · Les pensées comme des nuages',"Regarder passer les pensées anxieuses, sans monter dedans.",'med:nuages'],
  ['Jour 4 · Le corps qui s’inquiète',"Faire de la place aux sensations, au lieu de les surveiller.",'med:place'],
  ['Jour 5 · Quand j’attends',"Apprendre à tolérer un peu d'incertitude.",'med:attente'],
  ['Jour 6 · Ma force tranquille',"Retrouver ce qui est solide en toi.",'med:force'],
  ['Jour 7 · Ce qui va bien',"Terminer la semaine en remarquant ce qui a été bon.",'med:gratitude']]},
 {id:'serie-dodo',audio:1,n:'7 nuits pour mieux dormir',d:"Une séance chaque soir, au lit, pour retrouver un sommeil plus paisible.",s:[
  ['Nuit 1 · Préparer le soir',"Ralentir avant d'aller au lit.",'med:soir'],
  ['Nuit 2 · Le corps qui se dépose',"Relâcher le corps, morceau par morceau.",'med:scandodo'],
  ['Nuit 3 · Les pensées qui tournent',"Laisser passer les pensées sans les suivre.",'med:penseeslit'],
  ['Nuit 4 · Respirer pour dormir',"Une respiration lente, sans forcer.",'med:dodo'],
  ['Nuit 5 · Une histoire',"Se laisser porter par une histoire lente.",'story:barque'],
  ['Nuit 6 · Relaxation profonde',"Vingt minutes pour se déposer complètement.",'med:relax'],
  ['Nuit 7 · Si je me réveille',"Savoir quoi faire en cas de réveil nocturne.",'med:reveil']]},
 {id:'serie-travail',audio:1,n:'5 jours pour souffler au travail',d:"Une pause par jour de travail, à faire même au bureau.",s:[
  ['Jour 1 · Une vraie pause',"Trois minutes pour remettre les compteurs à zéro.",'med:pause'],
  ['Jour 2 · Lâcher la pression',"Faire redescendre la tension accumulée.",'med:pression'],
  ['Jour 3 · Quand ça déborde',"Revenir à une seule chose à la fois.",'med:travail'],
  ['Jour 4 · Poser une limite',"Se préparer à dire non, calmement.",'med:non'],
  ['Jour 5 · Couper en rentrant',"Laisser le travail derrière la porte.",'med:retour']]}
];

C.meds.push(...MEDS);
C.stories.push(...STORIES);
C.situations = SITUATIONS;
C.progs.unshift(...SERIES);
})();

/* ================= EFT ================= */
(function(){
const C = window.ELYRA_CONTENT;
/* Points : code → [nom, où, comment] */
C.eftPoints = [
 ['MK','Tranche de la main',"Le côté charnu de la main, sous le petit doigt, là où on donnerait un « coup de karaté ».","Tapote avec le bout des doigts de l'autre main, pendant les phrases de préparation."],
 ['ST','Sommet de la tête',"Le haut du crâne, au milieu.","Tapote doucement avec le plat des doigts."],
 ['DS','Début du sourcil',"Le début du sourcil, juste au-dessus du nez.","Deux doigts, d'un côté ou des deux."],
 ['CO','Coin de l’œil',"Sur l'os, au coin extérieur de l'œil.","Tout doucement : c'est une zone fine."],
 ['SO','Sous l’œil',"Sur l'os, sous l'œil, à hauteur de la pupille.","Deux doigts, sans appuyer."],
 ['SN','Sous le nez',"Entre le nez et la lèvre du haut.","Un ou deux doigts."],
 ['ME','Creux du menton',"Le creux entre la lèvre du bas et le menton.","Un ou deux doigts."],
 ['CL','Sous la clavicule',"Juste sous la clavicule, près du haut du sternum.","Les doigts en paquet, ou le poing ouvert."],
 ['SB','Sous le bras',"Sur le côté du corps, environ une main sous l'aisselle.","Le plat de la main."]
];
const PN = Object.fromEntries(C.eftPoints.map(p=>[p[0],p[1]]));
const R8 = ['ST','DS','CO','SO','SN','ME','CL','SB'];
function ronde(k,t,d,intro,sujet,setup,neg,pos){
 const s=[
  ["Installe-toi confortablement. Cette ronde d'EFT dure quelques minutes. Tapote toujours doucement, sans te faire mal. Si quelque chose devient trop fort, arrête-toi et respire.",14,'MK'],
  [intro,14,'MK'],
  ["Note ce que tu ressens maintenant, de zéro à dix. Zéro, c'est pas du tout. Dix, c'est le plus fort possible. Garde ce chiffre en tête.",14,'MK'],
  ["On commence par la tranche de la main. Tapote-la doucement, et répète intérieurement, ou à voix haute, ces phrases.",10,'MK'],
  ...setup.map(x=>[x,10,'MK']),
  ["Maintenant, on fait le tour des points. Je te dis le point, puis une petite phrase. Tu tapotes environ sept fois, sans compter.",10,'ST'],
  ...R8.map((p,i)=>[PN[p]+'. « '+neg[i]+' »',9,p]),
  ["Prends une respiration tranquille. Laisse l'air ressortir lentement.",10,'SB'],
  ["Encore un tour, avec des phrases plus douces.",6,'ST'],
  ...R8.map((p,i)=>[PN[p]+'. « '+pos[i]+' »',9,p]),
  ["Pose tes mains. Respire. Remarque ce qui a changé, même un tout petit peu, ou ce qui n'a pas changé. Les deux sont normaux.",16,'SB'],
  ["Note à nouveau de zéro à dix, à propos de "+sujet+". Si c'est encore élevé, tu peux refaire une ronde. Si ça ne t'aide pas, d'autres outils te conviendront peut-être mieux, et c'est très bien.",16,'SB']];
 return {k,c:'eft',t,d,eft:1,s};
}
const RONDES=[
 ronde('eftstress','EFT · Le stress du moment',"Une ronde de tapotements pour faire redescendre la pression.",
  "Pense au stress que tu ressens aujourd'hui. Où est-il dans ton corps ? Comment le décrirais-tu en quelques mots ?","ce stress",
  ["Même si je ressens tout ce stress, je m'accepte comme je suis.","Même si mon corps est tendu, je suis {gentil|gentille} avec moi.","Même si j'ai trop de choses en tête, je m'accorde ce moment."],
  ["Tout ce stress.","Cette pression dans mon corps.","Trop de choses à la fois.","Je le sens bien.","Ce stress dans mes épaules.","Cette tension.","Tout ce que je porte.","Ce stress."],
  ["Je peux respirer.","Je n'ai pas à tout régler maintenant.","Une chose à la fois.","Je relâche un peu.","Je laisse mes épaules descendre.","Je fais de mon mieux.","Je peux poser un peu de ce poids.","Je m'offre un peu de calme."]),
 ronde('eftpeur',"EFT · Quand j'ai peur de ce qui va arriver","Pour l'anxiété qui imagine le pire.",
  "Pense à ce qui t'inquiète pour plus tard. Remarque la peur, et l'endroit où tu la sens.","cette inquiétude",
  ["Même si j'ai peur de ce qui pourrait arriver, je m'accepte complètement.","Même si mon esprit imagine le pire, je peux être {doux|douce} avec moi.","Même si je ne sais pas comment ça va se passer, je suis ici, maintenant."],
  ["Cette peur.","Et si ça se passait mal ?","Mon esprit imagine le pire.","Cette inquiétude.","Je ne sais pas ce qui va arriver.","Cette boule dans le ventre.","Toute cette anxiété.","Cette peur de l'avenir."],
  ["Pour l'instant, je suis ici.","Le pire n'est pas encore arrivé.","Je ferai face quand ce sera le moment.","Je peux vivre avec un peu d'incertitude.","Je respire, maintenant.","J'ai déjà traversé des choses difficiles.","Je peux me faire confiance.","Je reviens au moment présent."]),
 ronde('eftcolere','EFT · Colère et frustration',"Laisser retomber la colère, sans la juger.",
  "Pense à ce qui t'a mis en colère. Sens la chaleur, la tension, l'envie de réagir.","cette colère",
  ["Même si je suis en colère, je m'accepte comme je suis.","Même si je trouve ça injuste, je peux prendre soin de moi.","Même si j'ai envie d'exploser, je choisis de respirer."],
  ["Toute cette colère.","C'est injuste.","Cette chaleur en moi.","Cette frustration.","Je serre les dents.","Cette envie de réagir.","Toute cette colère dans mon corps.","Cette colère."],
  ["Ma colère a le droit d'exister.","Elle me dit que quelque chose compte pour moi.","Je n'ai pas à réagir tout de suite.","Je laisse la chaleur redescendre.","Je desserre la mâchoire.","Je choisirai ma réponse plus tard.","Je respire plus lentement.","Je retrouve un peu de calme."]),
 ronde('eftdodo',"EFT · Pour s'endormir","Une ronde lente, au lit, pour calmer le mental.",
  "Tu peux faire cette ronde {allongé|allongée}. Pense à ce qui t'empêche de dormir : des pensées, une agitation, une inquiétude.","ton agitation",
  ["Même si ma tête n'arrive pas à s'arrêter, je m'accepte complètement.","Même si j'ai peur de ne pas dormir, je peux me reposer.","Même si la journée a été lourde, je la laisse derrière moi."],
  ["Toutes ces pensées.","Ma tête qui tourne.","Je n'arrive pas à décrocher.","Cette agitation.","Toute cette journée.","Ce qui reste à faire.","Cette inquiétude.","Toutes ces pensées."],
  ["Tout peut attendre demain.","Je dépose ma journée.","Mon corps peut se reposer.","Je laisse les pensées passer.","Je respire plus lentement.","Je suis en sécurité, dans mon lit.","Je me détends un peu plus.","Je laisse venir le repos."]),
 ronde('eftrumine','EFT · Les pensées qui tournent en boucle',"Quand une pensée revient sans arrêt.",
  "Pense à la pensée qui revient sans cesse. Résume-la en quelques mots.","cette pensée",
  ["Même si cette pensée tourne en boucle, je m'accepte complètement.","Même si je n'arrive pas à m'en défaire, je suis {gentil|gentille} avec moi.","Même si mon esprit veut tout comprendre, je peux lâcher un peu."],
  ["Cette pensée.","Elle revient sans arrêt.","Je tourne en rond.","Je n'arrive pas à m'arrêter.","Cette boucle.","Encore et encore.","Toutes ces questions.","Cette pensée."],
  ["Ce n'est qu'une pensée.","Je ne suis pas obligé{e} de la suivre.","Je peux la laisser passer.","Je reviens à mon corps.","Je sens mes pieds.","Je respire.","Mon attention peut aller ailleurs.","Je choisis de me reposer."]),
 ronde('eftestime','EFT · Confiance en moi',"Adoucir la critique intérieure.",
  "Pense à une critique que tu te fais souvent. Remarque comment elle te fait te sentir.","cette critique",
  ["Même si je me critique, je choisis de m'accepter.","Même si je doute de moi, je mérite de la gentillesse.","Même si je ne suis pas parfait{e}, je suis assez."],
  ["Cette voix qui me critique.","Je ne suis pas à la hauteur.","Ce doute.","Je me compare.","Cette dureté envers moi.","Je me sens petit{e}.","Toute cette critique.","Ce manque de confiance."],
  ["Je fais de mon mieux.","J'ai le droit de me tromper.","J'ai des qualités, même si je les oublie.","Je peux me parler gentiment.","Je mérite du respect.","J'avance à mon rythme.","Je suis assez, tel{|le} que je suis.","Je choisis la douceur envers moi."])
];
C.meds.push(...RONDES);
C.cats.push(['eft','EFT']);
C.situations.splice(1,0,['eft','Tapoter pour m’apaiser (EFT)',['eftstress','eftpeur','eftcolere','eftdodo','eftrumine','eftestime']]);

C.meds.push({k:'tisane',c:'quotidien',t:'Le rituel de la tisane',d:"Savourer une boisson chaude en pleine conscience. Le geste lui-même apaise.",s:[
 ["Prépare une boisson chaude que tu aimes : une tisane, un thé, un lait chaud. Prends-la entre tes mains, et installe-toi.",20],
 ["Sens d'abord la chaleur de la tasse dans tes paumes. Laisse cette chaleur remonter dans tes mains, tes poignets.",30],
 ["Regarde la vapeur qui monte, lentement. Elle danse, puis disparaît.",25],
 ["Approche la tasse de ton visage. Respire son parfum, sans te presser.",30],
 ["Prends une première petite gorgée. Remarque la température, le goût, la sensation dans la bouche, puis dans la gorge.",35],
 ["Pose la tasse un moment. Remarque la chaleur qui reste en toi.",30],
 ["Continue à boire à ton rythme. À chaque gorgée, laisse les épaules descendre un peu.",45],
 ["Ce petit rituel, tu peux le refaire chaque soir. C'est une manière simple de dire à ton corps : maintenant, on ralentit.",20]]});

C.fiches.push(
{k:'eft',t:'L’EFT, concrètement',d:"Tapoter sur des points du visage et du corps en mettant des mots sur ce qu'on ressent.",b:[
 "L'EFT, pour « Emotional Freedom Techniques », consiste à tapoter doucement du bout des doigts sur quelques points du visage et du haut du corps, tout en nommant ce que l'on ressent.",
 ["Comment ça se passe","On note d'abord l'intensité de ce qu'on ressent, de 0 à 10. On tapote la tranche de la main en disant une phrase d'acceptation. Puis on fait le tour des points avec une courte phrase. À la fin, on note à nouveau."],
 ["Ce qu'on en sait","Plusieurs études suggèrent que l'EFT peut aider à faire baisser le stress et l'anxiété chez certaines personnes, mais leur qualité est variable et on ne sait pas exactement pourquoi ça aide. Le fait de s'arrêter, de nommer son émotion, de s'accepter et de se toucher avec douceur y contribue sans doute."],
 ["Les bonnes règles","Tapote doucement, jamais jusqu'à avoir mal. Tu peux utiliser un seul côté. Si une émotion devient trop forte, arrête et reviens à ta respiration ou à l'ancrage."],
 ["Ce que l'EFT ne remplace pas","L'EFT ne remplace ni un traitement ni un suivi. Pour des souvenirs très douloureux ou un traumatisme, il vaut mieux être {accompagné|accompagnée} par un ou une professionnelle formée."],
 "Dans ELYRA, tu trouves les points dans Méditer, catégorie EFT, et des rondes guidées par thème."]},
{k:'plantes',t:'Les plantes qui apaisent',d:"Tisanes et plantes pour le stress et le sommeil : ce qu'on sait, et les précautions.",b:[
 "Certaines plantes sont utilisées depuis longtemps pour le stress léger et le sommeil. Leur effet est en général modeste, et « naturel » ne veut pas dire « sans risque ». Cette fiche t'aide à t'y retrouver : elle ne remplace pas l'avis de ton pharmacien ou de ton médecin.",
 ["Les plantes reconnues pour un usage traditionnel","L'Agence européenne des médicaments reconnaît un usage traditionnel de la mélisse, de la passiflore, de la valériane, du houblon et de la fleur de lavande pour soulager le stress léger et aider au sommeil. « Usage traditionnel » veut dire qu'elles sont utilisées sans problème depuis au moins trente ans, mais que les études cliniques ne suffisent pas à prouver leur efficacité."],
 ["Si ça dure","Si le stress ou les troubles du sommeil durent plus de deux semaines, ou s'aggravent, parles-en à ton médecin."],
 ["La valériane","Elle peut rendre somnolent{e}. Prudence avant de conduire, et pas avec de l'alcool, des somnifères ou des calmants sans avis médical. Elle peut aussi donner des nausées ou des crampes au ventre."],
 ["La lavande","Une préparation précise d'huile essentielle de lavande en capsules a été étudiée dans plusieurs essais : elle a réduit l'anxiété mieux qu'un placebo. Ces résultats valent pour ce produit précis seulement. N'avale jamais une huile essentielle du commerce : celles pour diffuseurs ne se boivent pas."],
 ["La camomille","Douce, en tisane. Attention si tu es allergique aux plantes de la famille des marguerites (comme l'ambroisie ou l'armoise)."],
 ["Le millepertuis : grande prudence","Il interagit avec beaucoup de médicaments : la pilule contraceptive (avec des grossesses non désirées signalées), les anticoagulants, les antidépresseurs, et bien d'autres. Il rend aussi la peau plus sensible au soleil. Ne le prends jamais sans en parler à ton médecin ou ton pharmacien."],
 ["Les compléments à la mode","Rhodiola, safran, ashwagandha… Ils sont très vendus, mais les preuves restent limitées. Des cas de problèmes de foie ont été signalés avec l'ashwagandha. Demande conseil avant d'en prendre."],
 ["Toujours demander au pharmacien","Surtout si tu prends déjà des médicaments, si tu es enceinte ou allaites, si tu as un problème de foie ou de reins, ou avant une opération. N'arrête jamais un traitement prescrit pour le remplacer par des plantes."],
 ["Le meilleur de la tisane","Souvent, c'est aussi le rituel qui apaise : la chaleur, l'odeur, la pause. Essaie la séance « Le rituel de la tisane »."]]}
);
})();

/* ================= APPRIVOISER L'ANXIÉTÉ : auto-hypnose, parcours panique, plan de l'espace ================= */
(function(){
const C = window.ELYRA_CONTENT;
const HYP = [
{k:'hyplieu',c:'hypnose',t:'Auto-hypnose · Mon lieu sûr',d:"Créer en toi un refuge où revenir quand ça monte.",s:[
 ["Installe-toi confortablement. Cette séance d'auto-hypnose est un état naturel de concentration, comme quand on est absorbé par un livre. Tu restes libre à chaque instant.",22],
 ["Choisis un point devant toi et fixe-le. Laisse tes paupières devenir lourdes. Quand elles ont envie de se fermer, laisse-les se fermer.",30],
 ["Respire tranquillement. À chaque expiration, imagine que tu descends une marche d'un escalier très doux. Dix… neuf… huit…",30],
 ["Sept… six… cinq… Tu descends à ton rythme, de plus en plus {détendu|détendue}.",30],
 ["Quatre… trois… deux… un. En bas de l'escalier, il y a une porte. Derrière cette porte se trouve ton lieu sûr.",30],
 ["Ouvre la porte. Ce lieu peut être réel ou imaginaire : une plage, une forêt, une pièce chaleureuse. C'est ton lieu, et personne n'y entre sans ton accord.",40],
 ["Regarde autour de toi. Les couleurs, la lumière. Prends le temps de tout remarquer.",40],
 ["Écoute les sons de ce lieu. Le vent, l'eau, le silence. Sens la température de l'air sur ta peau.",40],
 ["Remarque comme ton corps se sent en sécurité ici. Les épaules qui se relâchent. Le souffle qui ralentit.",40],
 ["Maintenant, choisis un petit geste pour ancrer ce lieu : par exemple, poser le pouce contre l'index. Fais-le maintenant, en ressentant tout ce calme.",35],
 ["Désormais, chaque fois que tu feras ce geste, une partie de ce calme pourra revenir. Plus tu t'entraînes, plus le lien devient fort.",35],
 ["Reste encore un moment dans ton lieu sûr. Tu peux y revenir quand tu veux.",45],
 ["Il est temps de remonter. Je vais compter de un à cinq. Un… deux… tu sens ton corps sur la chaise ou le lit.",20],
 ["Trois… quatre… tu bouges les doigts et les orteils. Cinq… ouvre les yeux, {reposé|reposée} et bien {présent|présente}.",20]]},
{k:'hypvolume',c:'hypnose',t:'Auto-hypnose · Le bouton du volume',d:"Apprendre à baisser l'intensité de l'anxiété, comme on baisse un son.",s:[
 ["Installe-toi. Pense à une situation qui t'inquiète un peu, pas la plus forte. Note de zéro à dix l'anxiété qu'elle te donne.",25],
 ["Ferme les yeux si tu veux. Laisse ta respiration ralentir, sans la forcer. Chaque expiration te dépose un peu plus.",35],
 ["Imagine devant toi un grand bouton de volume, comme sur une vieille radio. Il indique le niveau de ton anxiété en ce moment.",35],
 ["Regarde le chiffre affiché. Remarque sa couleur, sa forme, la matière du bouton.",30],
 ["Pose maintenant ta main imaginaire sur le bouton. Tu sens qu'il peut tourner, doucement.",30],
 ["Tourne-le d'un cran vers le bas. Juste un. Et remarque ce qui change dans ton corps, même très peu.",40],
 ["Encore un cran. Le son de l'inquiétude devient plus lointain, comme une radio dans une autre pièce.",40],
 ["Continue, cran par cran, à ton rythme. Tu n'as pas besoin d'arriver à zéro. Juste un peu plus bas qu'au début.",50],
 ["Remarque que c'est toi qui tiens le bouton. L'anxiété peut monter, et tu sais maintenant qu'elle peut aussi redescendre.",40],
 ["Laisse le bouton là où il est. Tu pourras le retrouver chaque fois que tu en auras besoin.",30],
 ["Reviens doucement. Bouge les mains. Ouvre les yeux. Et note à nouveau ton anxiété de zéro à dix.",20]]},
{k:'hypconfiance',c:'hypnose',t:'Auto-hypnose · Ma force intérieure',d:"Retrouver un souvenir de réussite et le ramener dans le présent.",s:[
 ["Installe-toi confortablement et laisse tes yeux se fermer quand ils le souhaitent.",20],
 ["Respire tranquillement. Imagine qu'une douce chaleur descend du sommet de ta tête jusqu'à tes pieds, en relâchant tout sur son passage.",45],
 ["Laisse revenir un souvenir où tu as été {fort|forte}, même un petit. Un moment où tu as fait face, où tu as réussi quelque chose, où tu as été {fier|fière} de toi.",45],
 ["Revis-le comme si tu y étais. Où es-tu ? Qu'est-ce que tu vois, qu'est-ce que tu entends ?",40],
 ["Remarque comment ton corps se tient dans ce souvenir. Le dos, les épaules, le regard. Sens cette force-là.",40],
 ["Cette force n'a pas disparu. Elle est toujours en toi, même quand l'anxiété fait du bruit.",35],
 ["Serre doucement le poing de ta main dominante, en ressentant cette force au maximum. Garde-le serré quelques secondes… puis relâche.",35],
 ["Imagine maintenant une situation à venir qui t'inquiète. Et entre dedans avec cette force, le poing serré, à ton rythme.",50],
 ["Remarque ce qui change quand tu y vas avec cette force. Même un peu.",40],
 ["Relâche la main. Ce geste, le poing qui se serre doucement, pourra te rappeler cette force quand tu en auras besoin.",30],
 ["Reviens doucement, en comptant jusqu'à trois. Un… deux… trois. Ouvre les yeux.",20]]},
{k:'hypdodo',c:'hypnose',t:'Auto-hypnose · Glisser dans le sommeil',d:"Une descente lente et hypnotique, au lit, lumière éteinte.",s:[
 ["Installe-toi dans ton lit, lumière éteinte. Pas besoin de rester {éveillé|éveillée} jusqu'au bout.",25],
 ["Remarque trois choses que tu entends. Puis trois choses que tu sens sur ta peau. Puis trois choses que tu ressens à l'intérieur.",50],
 ["Maintenant deux sons… deux sensations sur la peau… deux sensations à l'intérieur.",45],
 ["Un son… une sensation sur la peau… une sensation à l'intérieur.",40],
 ["Imagine que tu flottes sur un grand lac tiède, porté, ou portée, par l'eau. Tu n'as rien à faire pour flotter.",55],
 ["À chaque expiration, tu t'enfonces un tout petit peu dans le matelas, comme une feuille qui se pose.",60],
 ["Les pensées peuvent passer. Laisse-les flotter à côté de toi sur le lac, sans les suivre.",60],
 ["Ton corps sait dormir. Il l'a fait des milliers de fois. Tu peux lui faire confiance.",60],
 ["Plus lourd… plus loin… plus calme… Tu peux te laisser glisser.",75]]}
];
C.meds.push(...HYP);
C.cats.push(['hypnose','Auto-hypnose']);

C.progs.unshift({id:'panique2',n:'Sortir du cercle de la panique',d:"Deux semaines pour comprendre ta peur, l'examiner avec du recul et t'entraîner, pas à pas, à ne plus l'alimenter.",s:[
 ['Jour 1 · Comprendre la panique',"Une crise de panique est une fausse alarme : très désagréable, mais pas dangereuse.",'fiche:panique'],
 ['Jour 2 · Dessiner mon cercle',"Repérer la pensée, les sensations et ce que tu fais pour te protéger.",'outil:cercle'],
 ['Jour 3 · La pensée qui fait peur',"Prendre la pensée qui déclenche la peur et l'examiner avec du recul.",'pensee'],
 ['Jour 4 · En parler avec ELYRA',"ELYRA t'aide à examiner une pensée, question après question.",'tcc:dialogue'],
 ['Jour 5 · Respirer sans contrôler',"Une respiration douce, pour le confort, pas pour « empêcher » la crise.",'br:coh'],
 ['Jour 6 · Mes comportements de sécurité',"Repérer ce qui rassure sur le moment mais entretient la peur.",'outil:securite'],
 ['Jour 7 · Mon lieu sûr',"Une séance d'auto-hypnose pour te créer un refuge intérieur.",'med:hyplieu'],
 ['Jour 8 · Tolérer les sensations',"Premier exercice : provoquer doucement des sensations, pour voir qu'elles passent.",'outil:intero'],
 ['Jour 9 · Recommencer',"Refaire le même exercice : la peur descend avec la répétition.",'outil:intero'],
 ['Jour 10 · Mon échelle de peurs',"Lister les situations évitées, de la plus facile à la plus difficile.",'expo'],
 ['Jour 11 · Un premier pas',"Affronter la marche la plus basse de ton échelle, et rester jusqu'à ce que ça redescende.",'expo'],
 ['Jour 12 · Lâcher une habitude rassurante',"Réduire un comportement de sécurité, et observer ce qui se passe vraiment.",'outil:securite'],
 ['Jour 13 · Le bouton du volume',"Apprendre à baisser l'intensité de l'anxiété.",'med:hypvolume'],
 ['Jour 14 · Mon bilan',"Regarder le chemin parcouru, et choisir la suite à ton rythme.",'progres']]});

/* Plan de l'espace « Apprivoiser l'anxiété » */
C.tcc = [
 ['Comprendre ma peur',"Pourquoi ton cerveau croit au danger, et comment la peur s'entretient.",[
  ['outil:cercle',"Dessine la boucle qui entretient ta peur."],['fiche:cercle',"Le cercle de l'anxiété expliqué simplement."],['fiche:panique',"Ce qui se passe dans le corps pendant une crise."],['fiche:evitement',"Pourquoi éviter soulage… et fait grandir la peur."],['programme',"8 modules inspirés des TCC, à ton rythme."]]],
 ['Examiner mes pensées',"Identifier la pensée qui déclenche la peur et la regarder avec du recul.",[
  ['med:tcc',"Une méditation guidée pour prendre du recul sur tes pensées."],['med:tcc2',"Une deuxième méditation pour observer tes pensées."],  ['pensee',"Un outil pas à pas : situation, pensée, pièges, pensée plus juste."],['tcc:dialogue',"ELYRA te guide en conversation, question après question."],['outil:defusion',"Prendre du recul quand une pensée colle."],['outil:reporter',"Donner rendez-vous à tes inquiétudes."]]],
 ['Affronter mes peurs',"S'entraîner, progressivement, à ne plus alimenter le cercle.",[
  ['expo',"Ton échelle de situations, de la plus facile à la plus difficile."],['outil:securite',"Repérer et lâcher les habitudes qui entretiennent la peur."],['outil:intero',"Apprendre que les sensations sont désagréables, pas dangereuses."]]],
 ['Pendant une crise',"Être {accompagné|accompagnée} quand ça monte.",[
  ['sosopen',"Ouvrir le SOS, en un geste."],['prog:panique2',"14 étapes pour sortir du cercle de la panique."],['br:coh',"Une respiration douce, sans forcer."]]],
 ['Se détendre autrement',"Auto-hypnose et accueil des émotions.",[
  ['med:hyplieu',"Créer un refuge intérieur."],['med:hypvolume',"Baisser l'intensité de l'anxiété."],['med:hypconfiance',"Retrouver ta force intérieure."],['med:hypdodo',"Glisser dans le sommeil."],['outil:accueil',"Faire de la place à une émotion."]]]
];
})();

/* ================= CATALOGUE D'EXERCICES : mouvement, ancrage, Jacobson, respiration, TCC/ACT, visualisation ================= */
(function(){
const C = window.ELYRA_CONTENT;
const SAFE = "Écoute ton corps : jamais de douleur, seulement des sensations douces. Si tu as un problème de dos, d'articulations ou si tu es enceinte, adapte ou demande conseil à ton médecin.";
const M = [
/* ---- yoga doux et mouvement ---- */
{k:'yogamatin',c:'mouvement',t:'Yoga doux du matin',d:"Dix minutes pour réveiller le corps en douceur, debout ou sur un tapis.",s:[
 [SAFE,14],
 ["Debout, les pieds écartés de la largeur du bassin. Sens le sol sous tes pieds. Laisse les bras le long du corps.",25],
 ["Inspire en levant lentement les bras sur les côtés, jusqu'au-dessus de la tête. Expire en les redescendant. Encore deux fois, au rythme de ton souffle.",40],
 ["Bras en l'air, attrape ton poignet gauche avec la main droite. Penche-toi doucement vers la droite, comme un arbre dans le vent. Respire dans le côté gauche.",30],
 ["Reviens au centre, et change de côté. Penche-toi vers la gauche, doucement.",30],
 ["Pose les mains sur les hanches. Fais de grands cercles lents avec le bassin, dans un sens, puis dans l'autre.",35],
 ["Plie légèrement les genoux et enroule ton dos vers l'avant, vertèbre après vertèbre, en laissant pendre la tête et les bras. Pas besoin de toucher le sol.",35],
 ["Reste là quelques respirations, les genoux pliés. Laisse la tête lourde, dis oui de la tête, puis non, tout doucement.",30],
 ["Remonte très lentement, vertèbre par vertèbre, la tête en dernier.",30],
 ["La posture de l'arbre : pose le poids sur le pied gauche, et place le pied droit contre la cheville ou le mollet gauche. Mains jointes devant le cœur. Tu peux t'appuyer contre un mur.",35],
 ["Change de pied. Si tu vacilles, c'est normal : souris, et reviens à ton point d'appui.",35],
 ["Pour finir, mains sur le cœur. Trois respirations lentes. Remercie ton corps pour ce qu'il fait pour toi chaque jour.",30]]},
{k:'yogachaise',c:'mouvement',t:'Yoga doux sur une chaise',d:"Pour le bureau ou quand se lever est difficile. Huit minutes.",s:[
 [SAFE,14],
 ["{Assis|Assise} au bord de la chaise, les pieds bien à plat, le dos droit sans être raide. Mains sur les cuisses.",22],
 ["Inspire en ouvrant la poitrine, les épaules vers l'arrière, le regard un peu vers le haut. Expire en arrondissant le dos, le menton vers la poitrine. Cinq fois, lentement.",45],
 ["Pose la main droite sur le genou gauche, la main gauche derrière toi sur la chaise. Tourne doucement le buste vers la gauche en expirant. Grandis-toi en inspirant.",35],
 ["Reviens au centre et change de côté.",35],
 ["Lève le bras droit et penche-toi vers la gauche, en sentant l'étirement sur le côté droit. Puis change.",40],
 ["Tends une jambe devant toi, talon au sol, et penche-toi légèrement vers l'avant, le dos droit, jusqu'à sentir l'arrière de la cuisse. Puis l'autre jambe.",40],
 ["Pose les mains sur les cuisses, ferme les yeux si tu veux. Sens le poids du corps sur la chaise. Respire tranquillement.",35],
 ["Reviens doucement. Tu peux reprendre ta journée.",12]]},
{k:'yogasoir',c:'mouvement',t:'Yoga doux du soir',d:"Des postures au sol pour relâcher la journée avant de dormir.",s:[
 [SAFE,14],
 ["Installe-toi sur un tapis ou sur ton lit, à quatre pattes, les mains sous les épaules, les genoux sous les hanches.",22],
 ["Inspire en creusant doucement le dos et en levant le regard. Expire en arrondissant le dos, comme un chat. Suis le rythme de ton souffle, cinq fois.",45],
 ["Recule les fesses vers les talons, les bras allongés devant toi ou le long du corps, le front posé. C'est la posture de l'enfant. Reste là, et respire dans le dos.",50],
 ["Allonge-toi sur le dos. Ramène les genoux vers la poitrine et entoure-les de tes bras. Berce-toi doucement de droite à gauche.",40],
 ["Laisse tomber les deux genoux pliés sur le côté droit, les bras en croix, la tête tournée à gauche si c'est confortable. Respire.",40],
 ["Ramène les genoux au centre, et laisse-les tomber de l'autre côté.",40],
 ["Allonge les jambes. Laisse tout le corps se déposer. Les paumes vers le ciel.",50],
 ["Reste là, sans rien faire. Le corps est prêt pour la nuit.",45]]},
{k:'bureau',c:'mouvement',t:'Étirements au bureau',d:"Cinq minutes pour délier le corps entre deux tâches.",s:[
 [SAFE,12],
 ["Lâche l'écran. Pose les deux pieds au sol, et grandis-toi en imaginant un fil qui te tire vers le haut par le sommet de la tête.",22],
 ["Entrecroise les doigts, retourne les paumes et pousse les bras devant toi. Arrondis le haut du dos. Respire.",25],
 ["Maintenant les bras au-dessus de la tête, paumes vers le plafond. Étire-toi comme au réveil.",25],
 ["Penche doucement l'oreille droite vers l'épaule droite. Laisse le poids de la tête étirer le côté gauche du cou. Puis l'autre côté.",40],
 ["Ouvre et ferme les mains plusieurs fois. Fais tourner les poignets dans un sens, puis dans l'autre.",25],
 ["Tourne doucement le buste à droite, une main sur le dossier. Puis à gauche.",30],
 ["Pour finir, regarde au loin par une fenêtre ou un point éloigné, quelques secondes. Tes yeux aussi méritent une pause.",20]]},
{k:'epaules',c:'mouvement',t:'Dénouer les épaules et le dos',d:"Des mouvements simples pour la nuque, les épaules et le haut du dos.",s:[
 [SAFE,12],
 ["Debout ou {assis|assise}, laisse les bras le long du corps.",15],
 ["Monte les épaules vers les oreilles en inspirant… et laisse-les tomber d'un coup en expirant. Trois fois.",30],
 ["Fais de grands cercles avec les épaules, vers l'arrière, lentement. Cinq cercles. Puis vers l'avant.",40],
 ["Pose les mains sur les épaules, et dessine de grands cercles avec les coudes, comme des ailes.",35],
 ["Croise les bras devant toi et attrape tes épaules, comme pour te faire un câlin. Respire dans le haut du dos, entre les omoplates.",30],
 ["Joins les mains derrière le dos si c'est possible, et ouvre la poitrine en ramenant les omoplates l'une vers l'autre. Sinon, pose juste les mains sur le bas du dos.",30],
 ["Fais rouler doucement la tête : le menton vers la poitrine, puis d'une épaule à l'autre, en demi-cercle, sans jamais la renverser en arrière.",35],
 ["Secoue doucement les bras et les mains, comme pour faire tomber des gouttes d'eau.",20],
 ["Remarque la différence dans tes épaules. Un peu plus de place, un peu plus de souplesse.",20]]},
/* ---- ancrage ---- */
{k:'ancrage54321',c:'corps',t:'Ancrage 5-4-3-2-1',d:"Revenir ici et maintenant grâce aux cinq sens, quand la tête s'emballe.",s:[
 ["On va revenir au moment présent, à l'aide de tes sens. Tu peux garder les yeux ouverts.",15],
 ["Regarde autour de toi, et nomme cinq choses que tu vois. Prends ton temps. Une couleur, un objet, une forme.",40],
 ["Maintenant, quatre choses que tu peux toucher. Le tissu de tes vêtements, la chaise, tes mains l'une contre l'autre, le sol sous tes pieds.",40],
 ["Trois choses que tu entends. Un bruit proche, un bruit lointain, peut-être ta propre respiration.",35],
 ["Deux choses que tu peux sentir, avec ton nez. Ou deux odeurs que tu aimes, si rien ne vient.",30],
 ["Une chose que tu peux goûter. Le goût dans ta bouche en ce moment, ou une gorgée d'eau.",25],
 ["Tu es ici. Dans cette pièce. Maintenant. Ton corps est posé, et tu peux continuer, à ton rythme.",20]]},
{k:'ancragepieds',c:'corps',t:'Ancrage par les pieds',d:"Une minute pour te sentir solide, debout ou {assis|assise}.",s:[
 ["Pose les deux pieds bien à plat sur le sol.",10],
 ["Appuie-les un peu plus fort, comme pour laisser une empreinte. Sens le sol qui te porte.",20],
 ["Remue les orteils. Sens les talons, la plante, les bords des pieds.",20],
 ["Imagine des racines qui partent de tes pieds et s'enfoncent dans la terre, profondément.",25],
 ["Tu peux te dire : je suis là, mes pieds sont sur le sol, je suis en sécurité maintenant.",20],
 ["Garde cette sensation de stabilité avec toi.",10]]},
/* ---- Jacobson ---- */
{k:'jacobson',c:'corps',t:'Relaxation de Jacobson, version complète',d:"La relaxation musculaire progressive : contracter puis relâcher chaque groupe de muscles. Environ 15 minutes.",s:[
 ["La méthode de Jacobson : pour chaque partie du corps, tu contractes les muscles environ cinq secondes, sans te faire mal, puis tu relâches d'un coup et tu observes la détente. Si une zone est douloureuse, saute-la.",25],
 ["Installe-toi {assis|assise} ou {allongé|allongée}. Respire tranquillement.",20],
 ["Main et avant-bras droits : serre le poing fort… encore… et relâche. Sens la différence entre la tension et la détente.",30],
 ["Bras droit : plie le coude et contracte le biceps… tiens… relâche. Laisse le bras lourd.",30],
 ["Main et avant-bras gauches : serre le poing… tiens… et relâche.",30],
 ["Bras gauche : contracte le biceps… tiens… relâche.",30],
 ["Le front : lève les sourcils très haut… tiens… relâche. Sens le front se lisser.",25],
 ["Les yeux et le nez : plisse les yeux et fronce le nez… tiens… relâche.",25],
 ["La mâchoire : serre les dents et tire les coins de la bouche… tiens… relâche. Laisse la bouche entrouverte.",25],
 ["La nuque : pousse doucement la tête vers l'arrière contre le dossier ou le sol… tiens… relâche.",25],
 ["Les épaules : monte-les vers les oreilles… tiens… relâche d'un coup.",25],
 ["Le dos : rapproche les omoplates en bombant légèrement la poitrine… tiens… relâche.",25],
 ["Le ventre : rentre-le fort, ou durcis-le… tiens… relâche, et laisse-le libre.",25],
 ["Les cuisses : serre-les, ou appuie les talons au sol… tiens… relâche.",25],
 ["Les mollets : tire les pointes de pied vers toi… tiens… relâche.",25],
 ["Les pieds : recroqueville les orteils… tiens… relâche.",25],
 ["Maintenant, parcours tout le corps du regard intérieur. Là où il reste une tension, relâche-la encore, en expirant.",45],
 ["Profite de cette détente. Plus tu t'entraînes, plus ton corps apprend à se relâcher vite.",40],
 ["Reviens doucement : bouge les doigts, les orteils, étire-toi.",15]]},
{k:'jacobsonexpress',c:'corps',t:'Jacobson express',d:"La relaxation musculaire en quatre grands groupes, en cinq minutes.",s:[
 ["Version courte de la relaxation musculaire progressive. Contracte sans te faire mal, puis relâche d'un coup.",15],
 ["Les deux bras : serre les poings et contracte les bras… tiens… relâche.",30],
 ["Le visage et la nuque : plisse tout le visage, épaules aux oreilles… tiens… relâche.",30],
 ["Le tronc : rentre le ventre et rapproche les omoplates… tiens… relâche.",30],
 ["Les jambes : tends les jambes et tire les pointes de pied vers toi… tiens… relâche.",30],
 ["Tout le corps en même temps : contracte tout… tiens… et relâche tout, en soufflant.",30],
 ["Reste quelques instants dans cette détente. Remarque ton corps plus lourd, plus chaud.",35]]},
/* ---- respiration ---- */
{k:'expiration',c:'stress',t:"Respiration à expiration prolongée",d:"Expirer plus longtemps qu'on inspire : le signal le plus simple pour dire au corps de ralentir.",s:[
 ["Quand l'expiration est plus longue que l'inspiration, le corps active son frein naturel. Pas besoin de respirer fort : juste plus long en sortant.",20],
 ["Respire d'abord normalement, quelques fois. Observe simplement.",25],
 ["Maintenant, inspire par le nez en comptant jusqu'à quatre… et expire par la bouche, lentement, en comptant jusqu'à six. Comme pour souffler doucement sur une bougie sans l'éteindre.",35],
 ["Continue : inspire sur quatre… expire sur six. Si c'est trop, inspire sur trois et expire sur cinq.",45],
 ["Si tu es à l'aise, allonge un peu : inspire sur quatre, expire sur huit. Sans forcer, sans bloquer.",50],
 ["Laisse les épaules descendre à chaque expiration.",45],
 ["Reprends ta respiration naturelle. Remarque comment tu te sens maintenant.",20]]},
/* ---- TCC / ACT ---- */
{k:'stop',c:'pensees',t:'La pause STOP',d:"Une minute de TCC et de pleine conscience : S'arrêter, respirer, observer, poursuivre.",s:[
 ["La pause STOP, pour quand tu sens que tu pars en pilote automatique, ou que le stress monte.",12],
 ["S, comme s'arrêter. Quoi que tu fasses, fais une pause. Pose ce que tu tiens.",15],
 ["T, comme… prends une respiration. Une seule, lente et consciente. Sens l'air entrer, et sortir.",20],
 ["O, comme observer. Qu'est-ce qui se passe dans ton corps ? Quelles émotions sont là ? Quelles pensées ? Juste les remarquer, sans les juger.",35],
 ["Tu peux te demander : est-ce un fait, ou une interprétation ? Est-ce que je vois toute la situation ?",25],
 ["P, comme poursuivre. Choisis la prochaine petite action, en conscience. Ce qui compte vraiment, maintenant.",20],
 ["Tu peux refaire cette pause STOP plusieurs fois par jour. Elle ne prend qu'une minute.",12]]},
{k:'riviere',c:'pensees',t:'Les pensées sur la rivière',d:"Un exercice de défusion (ACT) : regarder passer ses pensées au lieu de monter dedans.",s:[
 ["Installe-toi confortablement, les yeux fermés ou posés sur un point.",15],
 ["Imagine que tu es {assis|assise} au bord d'une rivière tranquille. Des feuilles flottent à la surface et passent devant toi.",30],
 ["Chaque fois qu'une pensée arrive, quelle qu'elle soit, pose-la sur une feuille. Et regarde la feuille s'éloigner avec le courant.",40],
 ["Une pensée agréable, une inquiétude, un souvenir, une liste de choses à faire : tout va sur une feuille. Tu n'as pas à les trier.",45],
 ["Si tu te rends compte que tu es {parti|partie} avec une pensée, c'est normal. Remarque-le, et reviens au bord de la rivière.",40],
 ["Tu n'essaies pas de chasser les pensées, ni d'accélérer la rivière. Tu les regardes passer, simplement.",45],
 ["Tu es celui ou celle qui regarde, pas les feuilles. Les pensées passent, toi, tu restes.",30],
 ["Laisse l'image s'effacer doucement, et reviens dans la pièce.",15]]},
{k:'reportguide',c:'pensees',t:"Mon moment d'inquiétude",d:"Le report des inquiétudes : quinze minutes guidées pour traiter tes soucis à heure fixe.",s:[
 ["C'est ton moment d'inquiétude du jour. Prends la liste des soucis que tu as rangés dans ta boîte, ou ceux qui te viennent maintenant.",20],
 ["Pour chaque inquiétude, demande-toi d'abord : est-ce qu'elle compte encore ? Souvent, certaines ont perdu leur force depuis ce matin.",40],
 ["Pour celles qui restent, demande-toi : est-ce un problème réel, sur lequel je peux agir ? Ou une hypothèse, un « et si » ?",40],
 ["Si c'est un problème réel : choisis une seule petite action concrète, et quand tu la feras.",50],
 ["Si c'est une hypothèse : reconnais-la. « C'est une inquiétude, pas un fait. » Et laisse-la là, sans chercher à la résoudre.",50],
 ["Le moment se termine. Ce qui n'est pas réglé peut attendre demain, au même rendez-vous.",25],
 ["Si une inquiétude revient d'ici là, tu peux lui dire : je t'ai notée, on se voit demain.",20]]},
{k:'exposeprep',c:'pensees',t:"Me préparer à une exposition",d:"À écouter juste avant d'affronter une marche de ton échelle.",s:[
 ["Tu vas affronter une situation que tu évitais. C'est courageux, et c'est comme ça que la peur diminue.",15],
 ["Rappelle-toi la règle : on reste dans la situation assez longtemps pour que l'anxiété monte… puis redescende toute seule. Elle redescend toujours.",30],
 ["Note mentalement ta prédiction : qu'est-ce que tu crains qu'il arrive ? Et à combien, sur dix, tu y crois ?",30],
 ["Pendant l'exposition, essaie de laisser de côté tes habitudes rassurantes : la bouteille d'eau, le téléphone, vérifier ton pouls. Elles empêchent le cerveau d'apprendre.",30],
 ["Si l'anxiété monte, c'est le signe que l'exercice fonctionne. Observe-la comme une vague : elle monte, atteint un sommet, et redescend.",30],
 ["Respire normalement, sans chercher à contrôler. Regarde autour de toi, sens tes pieds.",25],
 ["Après, compare ce qui s'est vraiment passé avec ta prédiction. Note-le dans ton coach d'exposition. Vas-y, à ton rythme.",20]]},
/* ---- visualisation ---- */
{k:'lumiere',c:'visu',t:'La lumière qui apaise',d:"Une visualisation guidée : une lumière douce qui traverse et apaise tout le corps.",s:[
 ["Installe-toi confortablement et ferme les yeux si tu veux.",15],
 ["Imagine, au-dessus de ta tête, une lumière douce. Choisis sa couleur : dorée, lavande, bleu clair… celle qui t'apaise.",35],
 ["Cette lumière se pose sur le sommet de ta tête, tiède et légère. Ton front se détend.",35],
 ["Elle descend sur ton visage, ta mâchoire, ta nuque. Partout où elle passe, les tensions fondent.",40],
 ["Elle coule dans tes épaules, tes bras, jusqu'au bout de tes doigts.",40],
 ["Elle remplit ta poitrine, ton ventre. Ta respiration devient plus calme, plus ample.",40],
 ["Elle descend dans tes jambes, jusqu'à tes pieds. Tout ton corps baigne dans cette lumière.",40],
 ["Imagine maintenant qu'elle forme autour de toi une bulle protectrice. Rien ne te presse, ici.",40],
 ["Garde un peu de cette lumière avec toi en revenant. Bouge doucement, et ouvre les yeux.",15]]},
{k:'lac',c:'visu',t:'Le lac de calme',d:"Une visualisation guidée : ton esprit comme un lac qui retrouve sa surface lisse.",s:[
 ["Installe-toi, et laisse ta respiration ralentir.",15],
 ["Imagine un lac de montagne, au petit matin. L'air est frais, la lumière douce.",35],
 ["Au début, la surface est agitée par le vent. Des vagues, des remous. Comme ton esprit quand il s'inquiète.",35],
 ["Puis le vent faiblit. Les vagues deviennent des rides, de plus en plus petites.",40],
 ["Peu à peu, la surface devient lisse comme un miroir. Elle reflète les montagnes et le ciel.",40],
 ["Sous la surface, même quand il y a des vagues, les profondeurs du lac restent calmes. Il y a en toi aussi un endroit calme, toujours.",45],
 ["Reste un moment à contempler ce lac paisible.",45],
 ["Quand tu es {prêt|prête}, reviens doucement, en emportant ce calme profond.",15]]}
];
C.meds.push(...M);
C.cats.push(['mouvement','Yoga et mouvement'],['pensees','Pensées (TCC et ACT)']);
C.presets.longue={n:'Expiration longue 4-8',d:5,i:"Inspire sur 4, expire lentement sur 8 : l'expiration prolongée active le frein naturel du corps. Si c'est trop, reviens à la 4-6.",ph:[['Inspire',4,1],['Expire',8,0]]};
/* rangement dans l'espace « Apprivoiser l'anxiété » */
if(C.tcc){
 C.tcc[1][2].push(['med:stop',"Une minute pour s'arrêter, respirer, observer et poursuivre."],['med:riviere',"Regarder passer ses pensées au lieu de monter dedans."],['med:reportguide',"Quinze minutes guidées pour traiter tes soucis à heure fixe."]);
 C.tcc[2][2].push(['med:exposeprep',"À écouter juste avant d'affronter une situation évitée."]);
 C.tcc.push(['Bouger et ancrer le corps',"Yoga doux, étirements, ancrage et relaxation musculaire.",[
  ['med:yogamatin',"Réveiller le corps en douceur."],['med:yogachaise',"Au bureau, ou quand se lever est difficile."],['med:yogasoir',"Relâcher la journée avant de dormir."],['med:bureau',"Délier le corps entre deux tâches."],['med:epaules',"Nuque, épaules et haut du dos."],
  ['med:ancrage54321',"Revenir ici et maintenant par les cinq sens."],['med:ancragepieds',"Une minute pour te sentir solide."],['med:jacobson',"La relaxation musculaire progressive complète."],['med:jacobsonexpress',"La même, en cinq minutes."]]]);
 C.tcc.push(['Respirer et visualiser',"Ralentir le souffle, apaiser l'esprit par l'image.",[
  ['outil:bio',"Vois ton propre rythme de respiration et apprends à le ralentir."],['med:expiration',"Expirer plus longtemps qu'on inspire."],['br:longue',"Le rythme 4-8, guidé par la lumière."],['med:lumiere',"Une lumière douce qui traverse le corps."],['med:lac',"Ton esprit comme un lac qui se calme."]]]);
}
C.situations.push(['bouger','Bouger en douceur',['yogamatin','yogachaise','bureau','epaules','yogasoir']]);
})();

/* ===== Méditations longues (15 à 20 minutes), voix C ===== */
(function(){
const C=window.ELYRA_CONTENT;
C.cats.push(['longue','Méditations longues']);
C.meds.push(
{k:'longscan',c:'longue',t:'Grand scan du corps',d:"15 minutes pour parcourir tout le corps, de la tête aux pieds, et laisser chaque zone se déposer.",s:[
 ["Bienvenue. Pendant les vingt-cinq prochaines minutes, tu n'as rien d'autre à faire qu'être là. Installe-toi assis{e} ou allongé{e}, dans une position où ton corps peut se reposer.",25],
 ["Si tu le souhaites, ferme les yeux. Sinon, pose simplement ton regard sur un point devant toi, sans le fixer.",20],
 ["Sens le poids de ton corps. Ce qui touche le sol, le lit ou la chaise. Tu es porté{e}. Tu n'as pas besoin de te tenir.",21],
 ["Remarque ta respiration, telle qu'elle est. Tu ne la changes pas. Tu l'observes, comme on regarde des vagues arriver sur le sable.",22],
 ["Pendant ce voyage, ton esprit va partir ailleurs. C'est normal, c'est ce que font les esprits. Chaque fois que tu t'en rends compte, reviens doucement, sans te juger.",25],
 ["Porte ton attention sur le sommet de ta tête. Il n'y a peut-être rien de particulier à sentir… et c'est très bien. Tu observes simplement.",23],
 ["Descends vers ton front. Laisse-le s'élargir, se lisser. Les sourcils se relâchent. L'espace entre les yeux s'ouvre un peu.",21],
 ["Tes yeux, maintenant. Ils peuvent devenir lourds, s'enfoncer doucement dans leurs orbites. Les paupières se reposent.",21],
 ["Tes joues, ton nez, ta bouche. Laisse la mâchoire se desserrer, les dents se séparer légèrement. La langue se dépose.",21],
 ["Ton cou et ta gorge. C'est souvent là que se loge la tension. Imagine que chaque expiration fait fondre un peu de ce qui serre.",22],
 ["Tes épaules. Remarque si elles sont remontées vers les oreilles. Sur l'expiration, laisse-les descendre, comme si on y posait deux mains chaudes.",23],
 ["Le haut de tes bras, tes coudes, tes avant-bras. Ils deviennent lourds, détendus, abandonnés.",19],
 ["Tes poignets, tes mains, chacun de tes doigts. Peut-être des picotements, de la chaleur, ou rien du tout. Tout est accueilli.",22],
 ["Reviens au centre. Ta poitrine, qui se soulève et redescend. Ton cœur, qui fait son travail tout seul, sans que tu aies à t'en occuper.",22],
 ["Ton haut du dos, entre les omoplates. Laisse cette zone s'élargir, comme si ton dos s'étalait sur le support.",20],
 ["Ton ventre. Laisse-le libre, rond, sans le rentrer. Il monte à l'inspiration, il redescend à l'expiration.",20],
 ["Le bas de ton dos. Il peut se poser un peu plus, se confier à ce qui te porte. Tu n'as rien à retenir.",20],
 ["Ton bassin, tes hanches. Ils deviennent lourds, stables, bien ancrés.",17],
 ["Tes cuisses, leurs grands muscles. Laisse-les se relâcher complètement, comme s'ils s'étalaient.",19],
 ["Tes genoux, tes mollets, tes chevilles. La détente descend, tranquillement, comme de l'eau tiède.",19],
 ["Tes pieds, maintenant. Les talons, la plante, chaque orteil. Sens le contact avec ce qui les soutient.",20],
 ["Prends maintenant ton corps dans son ensemble, de la tête aux pieds. Un seul corps, qui respire, entier et posé.",21],
 ["Imagine qu'à chaque inspiration, une lumière douce entre en toi. Et qu'à chaque expiration, elle se répand partout, jusqu'au bout des doigts et des orteils.",24],
 ["Reste simplement là, dans ce calme. Si une pensée arrive, laisse-la passer comme un nuage. Il n'y a rien d'autre à faire.",360],
 ["Tu peux garder en mémoire cette sensation. Elle existe en toi. Tu pourras y revenir, quand tu en auras besoin.",20],
 ["Doucement, commence à revenir. Bouge un peu les doigts, les orteils. Prends une respiration un peu plus ample.",20],
 ["Étire-toi si tu en as envie. Et quand tu seras prêt{e}, ouvre les yeux. Merci de t'être offert{e} ce moment.",20]
]},
{k:'longdodo',c:'longue',t:'Glisser vers le sommeil',d:"20 minutes très lentes pour quitter la journée et laisser le sommeil venir. La voix s'efface peu à peu.",s:[
 ["Bonsoir. Allonge-toi confortablement, dans ton lit. Éteins la lumière si ce n'est pas déjà fait. Cette séance va devenir de plus en plus calme, et de plus en plus silencieuse.",25],
 ["Tu n'as pas besoin de rester éveillé{e} jusqu'à la fin. Si tu t'endors en route, c'est parfait.",19],
 ["Sens ton corps sur le matelas. Ta tête sur l'oreiller. La couverture sur toi. Tu es à l'abri.",19],
 ["La journée est terminée. Ce qui n'a pas été fait attendra demain. Pour cette nuit, tu peux tout poser.",20],
 ["Laisse ta respiration ralentir d'elle-même. Rien à forcer. Expire un peu plus longtemps… comme un soupir tranquille.",21],
 ["Encore une fois. Inspire doucement… et laisse l'air ressortir, lentement, longuement.",19],
 ["Ton visage se détend. Le front, les yeux, la mâchoire. Tout devient mou, lourd, paisible.",19],
 ["Tes épaules s'enfoncent dans le matelas. Tes bras deviennent lourds, tellement lourds qu'ils n'ont plus envie de bouger.",21],
 ["Ton ventre se soulève et redescend, comme une petite barque bercée par l'eau.",18],
 ["Tes jambes s'alourdissent à leur tour. Tes pieds se réchauffent. Tout ton corps devient lent, et chaud.",20],
 ["Si des pensées de la journée reviennent, imagine que tu les poses une par une dans une boîte. Tu fermes le couvercle. Elles t'attendront demain matin.",24],
 ["Maintenant, imagine un escalier très doux, qui descend vers un endroit calme. Une marche après l'autre, à ton rythme.",21],
 ["Dix… tu descends, et tu te sens plus lourd{e}. Neuf… plus calme. Huit… plus loin de la journée.",19],
 ["Sept… six… chaque marche t'emmène plus profondément dans le repos.",17],
 ["Cinq… quatre… le bruit du monde s'éloigne. Trois… deux…",16],
 ["Un. Tu arrives dans un endroit doux, rien qu'à toi. Il fait bon. Tu es en sécurité.",18],
 ["Ici, il n'y a rien à faire, rien à réussir. Seulement te laisser porter.",120],
 ["Ton souffle est lent. Ton corps est lourd. Tout va bien, pour cette nuit.",150],
 ["Laisse-toi glisser…",300],
 ["Dors bien.",300]
]},
{k:'longtension',c:'longue',t:'Lâcher les tensions',d:"15 minutes : respiration, relâchement des muscles et visualisation pour évacuer le stress accumulé.",s:[
 ["Bienvenue dans ce moment pour lâcher les tensions. Installe-toi assis{e} ou allongé{e}, le dos soutenu.",19],
 ["Pour commencer, remarque simplement où se trouve la tension aujourd'hui. Les épaules, la mâchoire, le ventre, la nuque… Pas besoin de changer quoi que ce soit pour l'instant.",25],
 ["Respire doucement par le nez. Et expire par la bouche, comme si tu soufflais sur une bougie sans l'éteindre. Prends ton temps.",22],
 ["Continue ainsi quelques respirations. L'expiration un peu plus longue que l'inspiration. Si ça te gêne, reviens simplement à ton souffle naturel.",23],
 ["Nous allons maintenant contracter puis relâcher quelques muscles. Contracte juste assez pour sentir, jamais jusqu'à la douleur.",22],
 ["Serre doucement les poings. Sens la tension dans tes mains, tes avant-bras… Tiens encore un peu…",19],
 ["Et relâche. Laisse les mains s'ouvrir. Remarque la différence, cette détente qui arrive.",19],
 ["Monte maintenant les épaules vers les oreilles. Serre… tiens…",17],
 ["Et laisse tomber. D'un coup. Les épaules redescendent, plus bas qu'avant.",18],
 ["Serre la mâchoire et plisse le visage. Tiens…",15],
 ["Et relâche tout. Le visage s'adoucit, la mâchoire s'ouvre un peu.",17],
 ["Rentre légèrement le ventre et serre-le… tiens…",16],
 ["Et relâche. Le ventre redevient libre, rond, tranquille.",16],
 ["Tends les jambes et pointe les pieds vers toi. Serre les cuisses… tiens…",18],
 ["Et relâche. Les jambes deviennent lourdes, détendues.",16],
 ["Maintenant, tout ton corps est un peu plus léger. Imagine que la tension qui reste prend une couleur. Une couleur sombre, ou grise, peu importe.",23],
 ["À chaque expiration, imagine cette couleur sortir de ton corps, par les pieds, par les mains, par le souffle. Elle s'en va, petit à petit.",100],
 ["Et à chaque inspiration, une couleur claire, apaisante, vient prendre sa place. Elle remplit l'espace libéré.",100],
 ["Continue à ton rythme. Le sombre s'en va. La lumière entre. Tu n'as rien à forcer.",180],
 ["Reste maintenant dans ce corps plus léger. Savoure ce calme. Tu l'as créé toi-même.",180],
 ["Retiens ceci : tu peux refaire ce petit geste n'importe quand. Serrer, puis relâcher. Ton corps sait lâcher prise.",21],
 ["Doucement, reviens. Bouge tes doigts, étire-toi, et reprends ta journée avec un peu plus d'espace en toi.",20]
]},
{k:'longsecu',c:'longue',t:'Ma sécurité intérieure',d:"15 minutes d'ancrage et de lieu sûr, pour les jours où l'angoisse est là.",s:[
 ["Bienvenue. Si tu te sens angoissé{e} en ce moment, sache que tu as bien fait de venir ici. On va y aller doucement, ensemble.",21],
 ["Commence par sentir tes appuis. Tes pieds sur le sol, ou ton corps sur le support. Appuie un peu les pieds, comme pour sentir que le sol est solide. Il l'est.",24],
 ["Regarde autour de toi, ou imagine la pièce si tu as les yeux fermés. Nomme intérieurement trois choses que tu vois.",21],
 ["Maintenant, deux choses que tu entends. Même des petits bruits lointains.",18],
 ["Et une chose que tu touches. La texture d'un vêtement, la chaleur de tes mains.",18],
 ["Tu es ici. Dans cette pièce. À ce moment précis. Ici et maintenant, tu peux respirer.",19],
 ["Respire à ton rythme. Si l'angoisse est là, elle peut rester là. Tu n'as pas besoin de la chasser. Elle monte, elle atteint un sommet, et puis elle redescend. C'est ce qu'elle fait toujours.",27],
 ["Pose une main sur ta poitrine ou sur ton ventre, si tu le souhaites. Sens la chaleur de ta main. C'est ta propre présence, qui te soutient.",23],
 ["Maintenant, imagine un lieu où tu te sens en sécurité. Un lieu réel ou inventé. Une plage, une cabane, une pièce douce, un jardin… Laisse venir ce qui vient.",24],
 ["Regarde ce lieu. Les couleurs, la lumière. Qu'est-ce que tu vois autour de toi ?",18],
 ["Écoute les sons de ce lieu. Le vent, l'eau, le silence peut-être.",17],
 ["Sens la température, l'air sur ta peau. Le sol sous tes pieds. Tout ici est doux pour toi.",19],
 ["Dans ce lieu, rien ne peut te presser. Rien ne peut te surprendre. C'est ton refuge, et tu en as la clé.",100],
 ["Si tu veux, tu peux inviter une présence bienveillante. Une personne que tu aimes, un animal, ou simplement une lumière chaleureuse à côté de toi.",23],
 ["Entends cette présence te dire : « Je suis là. Tu n'es pas seul{e}. Tu as déjà traversé des moments difficiles, et tu es toujours là. »",90],
 ["Choisis maintenant un petit geste pour retenir ce lieu. Par exemple, joindre le pouce et l'index, ou poser la main sur le cœur. Fais-le maintenant, en respirant ce calme.",25],
 ["Plus tard, quand l'angoisse reviendra, tu pourras refaire ce geste. Il te ramènera un peu de ce refuge.",20],
 ["Reste encore un moment dans ton lieu sûr. Profite. Rien d'autre à faire.",360],
 ["Doucement, prépare-toi à revenir. Ton refuge reste en toi, il ne disparaît pas.",18],
 ["Sens à nouveau tes pieds, le sol, la pièce. Bouge un peu les mains. Et quand tu es prêt{e}, ouvre les yeux. Tu peux être fier{e} d'avoir pris soin de toi.",23]
]});
})();

/* ===== Relâcher le corps anxieux : exercices guidés (3 à 6 minutes), voix C ===== */
(function(){
const C=window.ELYRA_CONTENT;
C.cats.push(['relacher','Relâcher le corps']);
C.meds.push(
{k:'rc_etat',c:'relacher',t:'État des lieux du corps',d:"4 minutes pour remarquer, sans rien changer, comment ton corps se tient aujourd'hui.",s:[
 ["Installe-toi comme tu es, assis{e} ou allongé{e}. Il n'y a rien à réussir, seulement à remarquer.",26],
 ["Commence par les appuis : ce qui touche la chaise, le lit ou le sol. Sens que tu es porté{e}.",36],
 ["Ton visage. Le front, les yeux, la mâchoire. Est-ce serré, ou plutôt relâché ? Tu observes, simplement.",40],
 ["Ton cou et tes épaules. Sont-elles remontées vers les oreilles ? Si oui, tu le notes, sans te le reprocher.",40],
 ["Ton dos, entre les omoplates, puis le bas du dos. Peut-être une zone qui tire, peut-être rien de particulier.",40],
 ["Ta respiration. Haute dans la poitrine, ou plus bas dans le ventre ? Tu ne la changes pas.",40],
 ["Tes jambes et tes pieds. Lourds, légers, tranquilles ? Toutes les sensations ont le droit d'être là.",40],
 ["Choisis maintenant la zone la plus tendue. Pose simplement ton attention dessus, avec douceur, comme une main chaude.",49],
 ["Remarquer ses tensions, c'est déjà le premier pas pour les relâcher. Tu peux revenir doucement.",22]
]},
{k:'rc_contract',c:'relacher',t:'Sentir la différence',d:"4 minutes pour apprendre à reconnaître une tension… et ce que fait le relâchement.",s:[
 ["Installe-toi confortablement. Nous allons contracter très légèrement, puis relâcher. Jamais jusqu'à la douleur, à peine un tiers de ta force.",26],
 ["Ferme doucement les poings, à moitié. Sens la tension qui apparaît dans les mains et les avant-bras.",22],
 ["Et relâche. Laisse les doigts s'ouvrir. Remarque la différence : la chaleur, le poids, peut-être un picotement.",36],
 ["Monte légèrement les épaules, juste un peu. Sens ce que ça fait.",18],
 ["Et laisse-les redescendre. Encore un peu plus bas. Observe ce qui change.",36],
 ["Serre doucement les dents, très peu.",15],
 ["Et desserre. La langue se pose, les dents se séparent. Cette sensation de relâché, c'est ton repère.",36],
 ["Beaucoup de personnes anxieuses gardent ces tensions toute la journée sans les sentir. Maintenant, tu sais à quoi elles ressemblent.",31],
 ["Dans la journée, tu pourras te demander : est-ce que je serre, là, maintenant ? Et relâcher un tout petit peu.",26]
]},
{k:'rc_machoire',c:'relacher',t:'Détendre la mâchoire',d:"4 minutes pour desserrer la mâchoire, souvent crispée par le stress.",s:[
 ["Installe-toi, le visage tourné vers l'avant, la tête posée.",18],
 ["Remarque ta mâchoire. Les dents se touchent-elles ? La plupart du temps, elles ne devraient pas se toucher.",31],
 ["Laisse les dents se séparer légèrement, les lèvres restant fermées ou entrouvertes. La langue repose derrière les dents du bas.",36],
 ["Pose le bout des doigts juste devant les oreilles, là où la mâchoire s'articule. Masse en petits cercles très doux.",58],
 ["Descends le long des joues, toujours en petits cercles, comme si tu faisais fondre la tension.",49],
 ["Ouvre doucement la bouche, à peine, puis referme sans serrer. Encore une fois, lentement. Sans forcer, jamais.",40],
 ["Laisse maintenant tes mains se reposer. Sens le visage plus doux, plus lourd.",40],
 ["Dans la journée, quand tu y penses : dents séparées, langue posée. C'est un petit geste qui calme tout le visage.",26]
]},
{k:'rc_souffle',c:'relacher',t:'Retrouver un souffle naturel',d:"4 minutes pour laisser la respiration redescendre d'elle-même, sans rien imposer.",s:[
 ["Installe-toi. Pendant cet exercice, tu ne vas pas respirer profondément. Tu vas seulement laisser faire.",26],
 ["Pose une main sur ta poitrine et l'autre sur ton ventre, si c'est confortable. Sinon, laisse tes mains sur tes cuisses.",26],
 ["Observe quelle main bouge le plus. Il n'y a pas de bonne réponse. Quand on est stressé, le souffle monte souvent dans la poitrine.",40],
 ["Laisse ton ventre se relâcher, comme si tu n'avais plus besoin de le tenir. Le souffle peut descendre tout seul, un peu plus bas.",49],
 ["Remarque juste l'air qui sort, doucement, sans pousser. Et la petite pause naturelle avant que l'air revienne.",49],
 ["Si à un moment tu te sens gêné{e}, arrête d'observer le souffle et regarde simplement autour de toi. C'est tout aussi utile.",31],
 ["Ton corps sait respirer. Tu n'as pas à le contrôler. Laisse-le faire encore un moment.",58],
 ["Doucement, reviens. Le souffle continue de lui-même, comme il l'a toujours fait.",22]
]},
{k:'rc_lacher',c:'relacher',t:"Le relâchement sans effort",d:"5 minutes pour découvrir qu'on peut se détendre sans forcer, simplement en laissant faire.",s:[
 ["Installe-toi. Aujourd'hui, l'idée n'est pas de « réussir à se détendre ». C'est de laisser le corps faire ce qu'il sait faire.",26],
 ["Sens le poids de ton corps. Imagine que chaque partie s'appuie un peu plus sur ce qui la porte.",40],
 ["Les bras deviennent lourds. Les mains se posent. Tu n'as plus besoin de les tenir.",40],
 ["Les épaules descendent toutes seules, d'un millimètre. Juste ce qu'elles veulent bien.",40],
 ["Le visage s'adoucit. Le front se lisse. Tu n'as rien à faire de plus.",40],
 ["Si une tension reste, laisse-la tranquille. Le relâchement ne se force pas : il vient quand on arrête de lutter.",49],
 ["Reste dans ce poids, dans ce calme, quelques respirations.",76],
 ["Ce relâchement est toujours en toi. Tu pourras le retrouver, même pour quelques secondes, n'importe quand.",22]
]},
{k:'rc_trapezes',c:'relacher',t:'Détendre les trapèzes',d:"5 minutes de gestes très doux pour le haut des épaules et la nuque.",s:[
 ["Assieds-toi le dos droit mais pas raide, les pieds à plat. Tous les mouvements sont lents et sans douleur.",22],
 ["Laisse tes bras pendre le long du corps, ou tes mains sur les cuisses. Sens le poids des bras qui tire doucement les épaules vers le bas.",40],
 ["Fais rouler lentement les épaules vers l'arrière, en grands cercles. Trois fois, à ton rythme.",40],
 ["Puis vers l'avant, trois fois. Si une zone tire, fais des cercles plus petits.",40],
 ["Incline doucement la tête vers l'épaule droite, sans la forcer. Laisse le poids de la tête faire le travail. Reste là le temps de quelques respirations.",49],
 ["Reviens au centre, lentement. Puis de l'autre côté, vers l'épaule gauche. Toujours sans forcer.",49],
 ["Reviens au centre. Pose une main sur l'épaule opposée et masse doucement le haut du trapèze. Puis change de côté.",58],
 ["Laisse les bras redescendre. Sens la chaleur dans le haut du dos. Tes épaules ont le droit de se reposer.",31]
]},
{k:'rc_omoplates',c:'relacher',t:'Entre les omoplates',d:"5 minutes pour relâcher cette zone souvent douloureuse quand on est tendu{e}.",s:[
 ["Assieds-toi confortablement. Si un geste fait mal, tu le fais plus petit ou tu le sautes.",22],
 ["Croise les bras devant toi, comme si tu te prenais dans les bras. Pose les mains sur tes épaules.",31],
 ["Arrondis doucement le haut du dos, en laissant la tête s'incliner un peu. Sens l'espace qui s'ouvre entre les omoplates.",49],
 ["Respire tranquillement dans cette position. L'air peut venir gonfler le dos, là où ça tire.",49],
 ["Relâche les bras. Maintenant, rapproche très doucement les omoplates l'une de l'autre, puis relâche. Trois fois, lentement.",49],
 ["Laisse les épaules retrouver leur place. Imagine une main chaude posée entre tes omoplates.",49],
 ["Remarque comment cette zone se sent maintenant. Peut-être un peu plus d'espace, peut-être pareil. Les deux sont normaux.",31]
]},
{k:'rc_basdos',c:'relacher',t:'Apaiser le bas du dos',d:"5 minutes de mouvements doux, assis{e} ou allongé{e}, pour le bas du dos.",s:[
 ["Si une douleur au dos est nouvelle, forte ou persistante, parle-en d'abord à un médecin. Sinon, installe-toi assis{e} au bord d'une chaise, ou allongé{e} les genoux pliés.",31],
 ["Pose les mains sur le bas du dos, ou sur le ventre. Sens leur chaleur.",31],
 ["Très doucement, bascule le bassin vers l'avant, puis vers l'arrière. Un petit mouvement de berceau. Plusieurs fois, lentement.",58],
 ["Fais maintenant de petits cercles avec le bassin, comme pour dessiner un rond. Dans un sens, puis dans l'autre.",58],
 ["Reviens au calme. Laisse le bas du dos se poser, se déposer, comme du sable qui s'étale.",49],
 ["Si tu es allongé{e}, tu peux ramener doucement un genou vers toi, puis l'autre. Seulement si c'est confortable.",49],
 ["Reste encore un moment immobile. Ton dos est soutenu.",40]
]},
{k:'rc_recup',c:'relacher',t:'Apprendre à récupérer',d:"5 minutes pour offrir au corps une vraie pause après une journée tendue.",s:[
 ["Après le stress, le corps a besoin de récupérer, comme après un effort. Aujourd'hui, tu lui offres ce temps.",26],
 ["Installe-toi dans la position la plus confortable possible. Tu peux même t'allonger.",31],
 ["Pense à ce que ton corps a porté aujourd'hui. Les tensions, les efforts, les inquiétudes. Il a fait de son mieux.",40],
 ["Imagine que tu déposes ce poids, comme on pose un sac lourd après une longue marche.",49],
 ["Laisse venir la fatigue si elle est là. Elle n'est pas un problème : c'est le signe que le corps relâche.",49],
 ["Sens tes muscles devenir plus mous, plus lourds, plus chauds.",58],
 ["Reste dans ce repos. Tu n'as rien à faire de plus.",76],
 ["Quand tu seras prêt{e}, bouge doucement. Ce moment de récupération, tu peux le refaire chaque soir.",22]
]});
C.meds.push(
{k:'rc_alarme',c:'relacher',t:"Observer l'alarme sans y obéir",d:"5 minutes pour comprendre la surveillance du corps et la regarder passer.",s:[
 ["Aujourd'hui, on regarde de près une habitude très courante quand on est anxieux : surveiller son corps.",22],
 ["Installe-toi confortablement. Laisse ton regard se poser quelque part, ou ferme les yeux si tu préfères.",26],
 ["Ton cerveau a un système d'alarme. Son travail est de repérer ce qui pourrait être un danger. Il est un peu trop zélé, c'est tout.",34],
 ["Quand une sensation apparaît, un battement de cœur, une légèreté dans la tête, l'alarme se demande : est-ce grave ? Et elle te pousse à vérifier.",38],
 ["Pendant quelques respirations, remarque simplement : y a-t-il, là, une envie de vérifier quelque chose dans ton corps ?",40],
 ["Si oui, ne la combats pas. Dis-toi doucement : tiens, voilà l'alarme. Elle fait son travail.",36],
 ["Tu n'es pas obligé{e} de répondre à chaque alarme. Tu peux la remarquer, la remercier, et revenir à ce que tu faisais.",38],
 ["Pose maintenant ton attention sur un son autour de toi. N'importe lequel. Écoute-le quelques instants.",40],
 ["Voilà : tu viens de laisser l'alarme sonner sans lui obéir. C'est exactement ce qu'on va apprendre cette semaine.",24]
]},
{k:'rc_sortir',c:'relacher',t:"Sortir de l'observation permanente",d:"4 minutes pour donner à ton attention une autre occupation que ton corps.",s:[
 ["Quand on surveille son corps, l'attention reste collée à l'intérieur, comme une loupe. Aujourd'hui, on apprend à la décoller.",28],
 ["Prends un objet à portée de main. Une tasse, un stylo, une clé. N'importe quoi.",30],
 ["Regarde-le comme si tu le voyais pour la première fois. Sa couleur. Ses reflets. Ses petites imperfections.",42],
 ["Touche-le. Est-il froid, tiède, lisse, rugueux ? Prends ton temps.",40],
 ["Si ton attention repart vers une sensation du corps, c'est normal. Remarque-le, sans te le reprocher, et reviens à l'objet.",40],
 ["Décris-le dans ta tête avec trois mots, comme si tu le présentais à quelqu'un.",36],
 ["Tu vois : ton attention peut aller ailleurs. Elle n'a pas besoin de monter la garde en permanence.",28],
 ["Chaque fois que tu remarques que tu surveilles ton corps aujourd'hui, choisis un objet, et pose ton attention dessus quelques secondes.",22]
]},
{k:'rc_dehors',c:'relacher',t:"Tourner son attention vers l'extérieur",d:"5 minutes pour ouvrir l'attention aux sons, aux couleurs et à l'espace autour de toi.",s:[
 ["Aujourd'hui, on ouvre les fenêtres de l'attention vers le monde extérieur.",20],
 ["Commence par les sons. Écoute le plus lointain que tu puisses entendre.",40],
 ["Puis un son plus proche. Puis le son le plus proche de toi.",40],
 ["Maintenant, regarde autour de toi. Trouve trois choses de la même couleur.",42],
 ["Remarque l'espace de la pièce. La distance entre toi et le mur, la hauteur du plafond, la lumière.",40],
 ["Ton corps est là, quelque part dans ce grand espace. Il n'est qu'une petite partie de ce que tu peux percevoir.",36],
 ["Sens l'air sur ta peau, la température de la pièce. C'est le monde qui te touche.",36],
 ["Quand l'attention se ressert sur une sensation, élargis-la à nouveau, comme on ouvre les bras.",34],
 ["Ce geste d'ouverture, tu peux le faire partout : dans la rue, au travail, dans une file d'attente.",22]
]},
{k:'rc_accueil',c:'relacher',t:'Accueillir une sensation',d:"6 minutes pour laisser une sensation être là, sans lutter contre elle.",s:[
 ["Aujourd'hui, on essaie quelque chose de différent : au lieu de chasser une sensation désagréable, on lui fait un peu de place.",28],
 ["Installe-toi. Prends quelques respirations à ton rythme, sans les forcer.",34],
 ["Repère une sensation un peu présente dans ton corps. Pas la plus forte : une sensation légère, pour commencer.",40],
 ["Observe-la comme un scientifique curieux. Où est-elle exactement ? Quelle est sa taille ? A-t-elle une forme, une température ?",48],
 ["Est-ce qu'elle bouge, ou est-ce qu'elle reste fixe ? Est-elle la même à chaque seconde ?",44],
 ["Imagine que tu respires autour d'elle, comme si tu lui donnais un peu plus d'espace.",44],
 ["Tu n'as pas besoin de l'aimer. Juste de la laisser être là, quelques instants, sans te battre.",40],
 ["Souvent, une sensation qu'on accueille change d'elle-même : elle diminue, elle se déplace, ou elle devient moins importante.",36],
 ["Et si elle reste, ce n'est pas un échec. Tu as appris qu'elle peut être là sans que tu sois en danger.",26]
]},
{k:'rc_controle',c:'relacher',t:'Quand la peur de perdre le contrôle arrive',d:"5 minutes pour regarder cette peur avec un peu de recul.",s:[
 ["La peur de perdre le contrôle est l'une des peurs les plus fréquentes dans l'anxiété. Tu n'es pas seul{e} à la ressentir.",28],
 ["Installe-toi, les pieds bien posés au sol. Sens leur appui.",30],
 ["Rappelle-toi un moment où cette peur est venue. Pas le pire : un moment moyen.",36],
 ["Qu'est-ce que ta tête te disait, à ce moment-là ? Peut-être : je vais m'évanouir, je vais devenir fou, je vais faire quelque chose de bizarre.",40],
 ["Maintenant, ajoute devant cette phrase : je remarque que j'ai la pensée que… Et répète-la ainsi dans ta tête.",44],
 ["Sens la différence. La pensée est là, mais tu la regardes, au lieu d'être dedans.",36],
 ["Ce que tu ressens dans ces moments, c'est l'intensité de l'anxiété. C'est très désagréable, mais ressentir cette peur ne veut pas dire que tu perds le contrôle.",40],
 ["Reviens à tes pieds. Ils sont toujours là. Toi aussi.",30],
 ["La prochaine fois que cette peur arrive, essaie : je remarque que j'ai la pensée que je vais perdre le contrôle. Et laisse-la passer.",22]
]},
{k:'rc_differer',c:'relacher',t:'Différer une vérification',d:"4 minutes pour apprendre à repousser doucement l'envie de vérifier.",s:[
 ["Prendre son pouls, se toucher la gorge, chercher sur internet, tester son équilibre : ces vérifications rassurent un instant, puis l'inquiétude revient.",34],
 ["Aujourd'hui, on n'interdit rien. On apprend simplement à différer.",24],
 ["Pense à la vérification que tu fais le plus souvent. Juste y penser.",34],
 ["Remarque l'envie qui monte. Où est-elle dans ton corps ? Une pression, une agitation, une urgence ?",40],
 ["Dis-toi : je vais vérifier, mais pas tout de suite. Dans cinq minutes.",30],
 ["Pendant ce temps, respire à ton rythme, et observe ce que fait l'envie. Elle monte, elle plafonne, puis souvent elle redescend, comme une vague.",54],
 ["Si au bout de cinq minutes tu as encore besoin de vérifier, tu peux le faire. Sans culpabilité.",30],
 ["Chaque fois que tu diffères, ton cerveau apprend que la sensation peut rester là sans danger. Ce sont de petits pas, et ils comptent.",22]
]},
{k:'rc_marche',c:'relacher',t:'Marcher en confiance',d:"5 minutes de marche lente pour sentir à nouveau la solidité de tes jambes.",s:[
 ["Aujourd'hui, on marche. Lentement, dans une pièce, un couloir ou dehors. Si tu as besoin d'un appui, garde-le à portée de main.",30],
 ["Debout, sens le poids de ton corps descendre dans tes jambes, jusqu'aux pieds.",34],
 ["Fais un premier pas très lent. Sens le talon se poser, puis la plante, puis les orteils.",40],
 ["Continue à marcher ainsi. Chaque pied qui se pose est un appui solide, qui t'a porté{e} des milliers de fois.",48],
 ["Si tes jambes te semblent molles ou cotonneuses, remarque-le, et regarde ce qu'elles font malgré tout : elles te portent.",44],
 ["Accélère un tout petit peu, juste à ton allure normale. Laisse les bras se balancer.",44],
 ["Remarque ce qui t'entoure pendant que tu marches. Ton corps sait marcher tout seul, sans que tu le surveilles.",44],
 ["Arrête-toi doucement. Sens tes deux pieds bien posés. Tes jambes ont fait leur travail.",26]
]},
{k:'rc_ordinaire',c:'relacher',t:'Les sensations ordinaires',d:"5 minutes pour reconnaître les sensations normales d'un corps vivant.",s:[
 ["Un corps vivant produit sans arrêt des sensations : des battements, des fourmillements, des tiraillements, des petites légèretés. La plupart sont ordinaires.",34],
 ["Installe-toi, et passe en revue ton corps, en commençant par les mains. Qu'y sens-tu ? Peut-être de la chaleur, un léger picotement.",44],
 ["Les pieds maintenant. Un contact, une pression, une température.",36],
 ["Le cœur. Parfois on le sent battre, parfois non. Les deux sont normaux.",38],
 ["La tête. Une légère sensation de flottement, de lourdeur ou de vide peut arriver quand on est fatigué ou tendu. Remarque-la simplement.",44],
 ["Pour chaque sensation, essaie de la nommer de façon neutre : chaleur, pression, picotement, plutôt que : il y a quelque chose qui ne va pas.",44],
 ["Une sensation n'est pas un message d'alarme. C'est souvent juste ton corps qui vit.",30],
 ["Et si une sensation est nouvelle, dure, ou t'inquiète vraiment, la bonne réponse est d'en parler à ton médecin, pas de la surveiller seul{e}.",24]
]},
{k:'rc_anticip',c:'relacher',t:"Désamorcer l'anticipation",d:"5 minutes pour préparer une situation qui t'inquiète, avec un corps plus calme.",s:[
 ["Souvent, l'angoisse commence avant la situation : on imagine déjà le malaise, et le corps se tend à l'avance.",28],
 ["Installe-toi. Pense à une situation à venir qui t'inquiète un peu. Une situation moyenne, pas la pire.",38],
 ["Remarque ce que ton corps fait rien qu'en y pensant. Peut-être que les épaules montent, ou que le ventre se serre.",42],
 ["Relâche ce que tu peux : les épaules, la mâchoire, les mains. Une zone à la fois.",44],
 ["Maintenant, imagine-toi dans cette situation, et imagine aussi que des sensations arrivent. Et que tu fais avec : tu respires, tu poses tes pieds, tu continues.",54],
 ["Imagine la fin de la situation. Tu en sors. Peut-être pas parfaitement, mais tu en sors.",40],
 ["L'anticipation te raconte souvent le pire. La réalité est presque toujours plus supportable que le film dans ta tête.",34],
 ["Avant la vraie situation, tu pourras refaire ce petit exercice, en quelques respirations.",22]
]},
{k:'rc_repos',c:'relacher',t:'Se reposer sans se surveiller',d:"6 minutes de repos, l'attention posée sur les sons plutôt que sur le corps.",s:[
 ["Se reposer est parfois difficile quand on est anxieux : dès qu'on s'arrête, on entend mieux son corps, et on se met à le surveiller.",30],
 ["Aujourd'hui, on se repose autrement. Allonge-toi ou installe-toi confortablement.",30],
 ["Plutôt que d'écouter ton corps, écoute les sons. Laisse-les venir à toi, sans les chercher.",50],
 ["Il y en a peut-être un qui se répète, un autre qui passe. Tu n'as rien à en faire.",56],
 ["Si ton attention retourne vers le corps, accueille-le, puis reviens aux sons, comme on revient à une musique de fond.",56],
 ["Laisse ton corps se reposer tout seul. Il sait le faire. Il n'a pas besoin de surveillance pour respirer, pour digérer, pour se détendre.",60],
 ["Reste dans ce repos encore un moment.",70],
 ["Quand tu seras prêt{e}, bouge doucement les mains, les pieds, et reviens.",22]
]},
{k:'rc_plaisir',c:'relacher',t:'Savourer un moment',d:"4 minutes pour réapprendre à goûter les petits plaisirs avec ton corps.",s:[
 ["L'anxiété prend beaucoup de place. Elle peut faire oublier que le corps sert aussi à ressentir du plaisir.",26],
 ["Choisis quelque chose d'agréable à portée de main : une boisson chaude, un fruit, une crème pour les mains, un tissu doux.",34],
 ["Prends le temps de le regarder, de le sentir. Remarque son parfum, sa couleur.",40],
 ["Goûte-le, touche-le, très lentement. Où, dans ton corps, sens-tu que c'est agréable ?",46],
 ["Laisse ce plaisir durer quelques secondes de plus que d'habitude.",36],
 ["Remarque que ton corps peut aussi t'envoyer de bonnes nouvelles. Pas seulement des alarmes.",30],
 ["Aujourd'hui, essaie de savourer trois petits moments de cette façon : un repas, une douche, un rayon de soleil.",22]
]},
{k:'rc_rituel',c:'relacher',t:'Mon rituel du corps',d:"5 minutes qui rassemblent ce que tu as appris : relâcher, respirer, s'ancrer, s'ouvrir.",s:[
 ["Voici un petit rituel qui rassemble ce que tu as appris. Tu pourras le garder tel quel, ou l'adapter.",24],
 ["Un : remarquer. Où suis-je tendu{e}, là, maintenant ? Pas besoin de changer, juste remarquer.",36],
 ["Deux : relâcher. La mâchoire, les épaules, les mains. Laisse le poids s'appuyer.",42],
 ["Trois : respirer à ton rythme. Une expiration un peu plus longue que l'inspiration, si c'est confortable.",42],
 ["Quatre : s'ancrer. Sens tes pieds, ou ce qui te porte.",34],
 ["Cinq : s'ouvrir. Un son, une couleur, quelque chose autour de toi.",36],
 ["Et pour finir : une phrase gentille pour toi. Par exemple : mon corps fait de son mieux, et moi aussi.",34],
 ["Ce rituel prend une minute quand tu le connais. Tu peux le faire le matin, avant une situation difficile, ou le soir.",22]
]});
C.meds.push(
{k:'act_pensee',c:'pensees',t:"Je remarque que j'ai la pensée…",d:"5 minutes pour prendre du recul sur une pensée qui accroche (défusion, ACT).",s:[
 ["Certaines pensées collent à nous comme de la glu. Aujourd'hui, on apprend à les décoller un peu, sans se battre avec elles.",26],
 ["Pense à une phrase qui revient souvent dans ta tête quand tu es anxieux{e}. Par exemple : je n'y arriverai pas, ou : il va m'arriver quelque chose.",40],
 ["Répète-la dans ta tête, telle quelle, pendant quelques secondes. Remarque l'effet qu'elle te fait.",36],
 ["Maintenant, ajoute devant : j'ai la pensée que… Et répète-la ainsi.",34],
 ["Puis ajoute encore : je remarque que j'ai la pensée que… Et répète-la une dernière fois.",36],
 ["Sens-tu une petite distance ? La pensée est toujours là, mais tu n'es plus tout à fait dedans. Tu la regardes.",36],
 ["Tu peux aussi la remercier, comme on remercie un ami trop prudent : merci, mon esprit, je sais que tu veux me protéger.",34],
 ["Une pensée n'est pas un fait. C'est un événement mental, qui vient et qui repart. Tu n'as pas besoin de lui obéir ni de la chasser.",22]
]},
{k:'act_place',c:'pensees',t:"Faire de la place à l'inconfort",d:"6 minutes pour respirer autour d'une émotion difficile au lieu de lutter (ACT).",s:[
 ["Quand une émotion difficile arrive, notre premier réflexe est de la repousser. Aujourd'hui, on essaie de lui faire de la place.",26],
 ["Installe-toi. Repère où l'émotion se loge dans ton corps : la gorge, la poitrine, le ventre.",40],
 ["Observe-la avec curiosité. Ses contours, son poids, son mouvement.",40],
 ["Imagine que ta respiration arrive tout autour d'elle, et crée de l'espace, comme si l'intérieur de toi s'agrandissait.",44],
 ["Tu n'as pas besoin de l'aimer, ni de vouloir qu'elle reste. Juste de la laisser être là, pour l'instant.",40],
 ["Si tu veux, pose une main sur l'endroit où tu la sens, avec douceur, comme on pose la main sur l'épaule d'un ami.",40],
 ["Remarque que tu es plus grand{e} que cette émotion. Elle est en toi, mais elle n'est pas tout toi.",36],
 ["Faire de la place à l'inconfort, c'est souvent ce qui lui permet de passer plus vite.",22]
]},
{k:'act_ciel',c:'pensees',t:'Le ciel et la météo',d:"6 minutes pour découvrir la partie de toi qui observe, toujours calme (ACT).",s:[
 ["Imagine un grand ciel. Les pensées, les émotions, les sensations sont comme la météo : des nuages, de la pluie, parfois un orage.",30],
 ["Installe-toi et laisse venir ce qui est là aujourd'hui. Une pensée, une émotion, une sensation.",40],
 ["Remarque-les comme des nuages qui passent. Certains sont légers, d'autres sombres.",44],
 ["Maintenant, remarque qui observe ces nuages. Il y a une partie de toi qui voit, qui remarque, sans être emportée.",44],
 ["Cette partie de toi, c'est le ciel. Le ciel n'est jamais abîmé par la météo. Même au-dessus de l'orage, il reste bleu.",44],
 ["Quand une tempête intérieure arrive, tu peux te rappeler : je suis le ciel, pas la météo.",36],
 ["Reste encore un moment à observer, depuis cet endroit calme.",40],
 ["Tu peux revenir à ce ciel chaque fois que tu en as besoin.",20]
]},
{k:'act_valeurs',c:'pensees',t:'Ce qui compte pour moi',d:"6 minutes pour retrouver ce qui est important pour toi, au-delà de l'anxiété (ACT).",s:[
 ["L'anxiété prend souvent toute la place, au point de faire oublier ce qui compte vraiment. Aujourd'hui, on va le retrouver.",26],
 ["Imagine que tu as quatre-vingts ans, et que tu repenses à ta vie. Qu'aimerais-tu qu'elle ait représenté ?",48],
 ["Pense à tes proches. Quel genre de mère, d'amie, de collègue as-tu envie d'être ? Pas parfaite : simplement fidèle à ce qui compte.",48],
 ["Pense à toi. Qu'aimerais-tu apprendre, découvrir, savourer ?",44],
 ["Choisis un ou deux mots qui résument ces valeurs. Par exemple : la tendresse, la curiosité, le courage, la joie.",40],
 ["Ces valeurs sont comme une boussole. Elles ne disent pas où tu dois arriver, mais dans quelle direction marcher, même avec l'anxiété dans le sac.",36],
 ["Tu peux noter ces mots dans ton journal ou dans ton kit de secours.",22]
]},
{k:'act_pas',c:'pensees',t:'Un petit pas vers ce qui compte',d:"5 minutes pour choisir une action, même petite, guidée par tes valeurs (ACT).",s:[
 ["Aujourd'hui, on transforme une valeur en un tout petit pas concret.",20],
 ["Rappelle-toi une chose qui compte pour toi. Par exemple : être proche des gens que j'aime, ou prendre soin de moi.",40],
 ["Quelle petite action, faisable aujourd'hui ou demain, irait dans cette direction ? Un message, une promenade, un appel, dix minutes pour toi.",48],
 ["Choisis-la vraiment petite. Si l'anxiété dit : c'est trop, rends-la encore plus petite.",36],
 ["Imagine-toi en train de la faire. L'anxiété viendra peut-être avec toi. Ce n'est pas grave : elle peut être passagère du bus, tant que c'est toi qui conduis.",44],
 ["Décide du moment. Quand vas-tu le faire ?",34],
 ["Chaque petit pas compte, même imparfait. C'est comme ça qu'on reprend de la place dans sa vie.",20]
]});
C.meds.push(
{k:'flotte',c:'corps',t:'Quand le sol semble bouger',d:"5 minutes pour les sensations de flottement ou de tête légère, en s'appuyant sur le sol.",s:[
 ["Une sensation de flottement, comme sur un bateau, ou de tête légère, est très désagréable. Si elle est nouvelle ou forte, parles-en à ton médecin. Si elle t'est familière, cet exercice peut aider.",34],
 ["Assieds-toi, le dos appuyé, les deux pieds bien à plat sur le sol.",30],
 ["Appuie doucement tes pieds dans le sol, comme pour sentir qu'il te porte. Relâche. Recommence deux ou trois fois.",40],
 ["Pose tes mains sur tes cuisses. Sens leur poids, leur chaleur.",30],
 ["Pose ton regard sur un point fixe, devant toi, à hauteur des yeux. Une poignée de porte, un coin de cadre. Garde-le quelques instants.",40],
 ["Le flottement peut rester un moment. Laisse-le être là, pendant que ton corps sent ses appuis : les pieds, le dos, les mains.",44],
 ["Respire tranquillement, sans forcer. Ton corps est posé, bien tenu par la chaise et le sol.",40],
 ["Quand tu te sens prêt{e}, lève-toi lentement, en gardant les yeux sur un point fixe quelques secondes.",20]
]},
{k:'jambes',c:'corps',t:'Retrouver la solidité des jambes',d:"5 minutes pour les sensations de jambes molles ou cotonneuses.",s:[
 ["Quand on est anxieux, les jambes peuvent sembler molles, faibles ou cotonneuses. Si une vraie faiblesse est nouvelle ou s'aggrave, il faut en parler à un médecin. Si cette sensation t'est familière, on va aider tes jambes à se sentir à nouveau solides.",36],
 ["Assis{e}, pose tes deux pieds bien à plat. Appuie tes talons dans le sol, puis relâche.",36],
 ["Appuie maintenant la pointe des pieds. Puis relâche. Sens les muscles des mollets travailler.",36],
 ["Tends doucement une jambe devant toi, quelques secondes, puis repose-la. Puis l'autre.",40],
 ["Si tu le peux, lève-toi en t'aidant d'un appui. Sens ton poids descendre dans tes jambes.",36],
 ["Transfère doucement ton poids d'une jambe à l'autre, comme un balancier, lentement.",40],
 ["Remarque : malgré la sensation, tes jambes te portent. Elles font leur travail.",30],
 ["Tu peux refaire ces petits gestes chaque fois que la sensation revient. Ils redonnent au corps une information claire : je suis solide.",20]
]});
C.cats.push(['emotions','Émotions fortes (TCD)'],['liens','Relations et proches'],['moral','Humeur basse et fatigue']);
C.meds.push(
{k:'tcd_tip',c:'emotions',t:"Quand l'émotion déborde (TIP)",d:"4 minutes de TCD pour faire redescendre le corps quand une émotion devient trop forte.",s:[
 ["Quand une émotion monte très fort, réfléchir devient difficile. Avant de penser, on aide d'abord le corps à redescendre. C'est ce que propose la TCD, la thérapie comportementale dialectique.",30],
 ["Un : la fraîcheur. Si tu le peux, passe un peu d'eau fraîche sur ton visage, ou pose quelque chose de frais sur ta nuque, quelques secondes. Si tu as un souci au cœur, saute cette étape.",40],
 ["Deux : bouger. Si c'est possible pour toi, marche vite sur place ou serre fort les poings pendant une trentaine de secondes. Laisse l'énergie sortir par le corps.",44],
 ["Trois : respirer lentement. Inspire tranquillement, puis expire plus longtemps, comme si tu soufflais sur une bougie sans l'éteindre.",44],
 ["Continue ainsi, à ton rythme. L'expiration un peu plus longue que l'inspiration aide le cœur à ralentir.",40],
 ["Quatre : relâcher. Serre doucement les épaules en inspirant, et laisse-les tomber en expirant. Encore une fois.",36],
 ["Remarque où en est l'émotion maintenant. Elle est peut-être encore là, mais un peu moins forte. C'est suffisant pour la suite.",22]
]},
{k:'tcd_accept',c:'emotions',t:"L'acceptation radicale",d:"4 minutes pour arrêter de lutter contre ce qu'on ne peut pas changer, sans pour autant l'approuver.",s:[
 ["Il y a des choses qu'on ne peut pas changer, en tout cas pas maintenant. Se battre contre elles ajoute une souffrance de plus à la douleur.",28],
 ["Pense à une situation qui te fait souffrir et que tu ne peux pas changer aujourd'hui. Pas la plus lourde : une situation moyenne.",36],
 ["Remarque ce que ta tête te dit : ce n'est pas juste, ça ne devrait pas être comme ça. Ces pensées sont compréhensibles.",36],
 ["Accepter, ce n'est pas approuver. Ce n'est pas abandonner. C'est simplement reconnaître : c'est comme ça, en ce moment.",36],
 ["Essaie de dire doucement : c'est ainsi. Je n'aime pas ça, et c'est ainsi.",36],
 ["Laisse tes mains s'ouvrir sur tes genoux, paumes vers le haut, comme un geste d'accueil. Remarque si quelque chose se relâche.",40],
 ["L'acceptation se refait souvent, parfois plusieurs fois par jour. Chaque fois compte.",22]
]},
{k:'tcd_faits',c:'emotions',t:'Vérifier les faits',d:"4 minutes pour regarder si l'émotion correspond à ce qui se passe vraiment.",s:[
 ["Nos émotions sont souvent justes. Mais parfois, elles réagissent à une interprétation plutôt qu'aux faits. Aujourd'hui, on vérifie.",28],
 ["Pense à une situation récente qui a déclenché une émotion forte. Quelle était l'émotion ? Peur, colère, honte, tristesse ?",36],
 ["Maintenant, décris seulement les faits, comme le ferait une caméra. Qui a dit quoi, qui a fait quoi. Sans adjectifs, sans deviner les intentions.",44],
 ["Quelle a été ton interprétation ? Par exemple : il m'en veut, je vais échouer, c'est dangereux.",36],
 ["Y a-t-il d'autres explications possibles ? Essaie d'en trouver deux.",40],
 ["Et si le pire arrivait vraiment, comment pourrais-tu y faire face ?",40],
 ["Remarque si l'émotion a changé, même un peu. Si les faits la justifient, elle est légitime. Sinon, tu peux la laisser redescendre.",22]
]},
{k:'tcd_oppose',c:'emotions',t:"L'action opposée",d:"3 minutes pour faire, doucement, l'inverse de ce que l'émotion pousse à faire quand elle ne t'aide pas.",s:[
 ["Chaque émotion nous pousse vers une action. La peur pousse à fuir, la tristesse à se replier, la colère à attaquer.",26],
 ["Quand l'émotion est justifiée, cette action peut être utile. Mais quand elle ne t'aide pas, la TCD propose de faire doucement l'inverse.",32],
 ["Pense à une émotion qui revient souvent chez toi, et à ce qu'elle te pousse à faire. Éviter quelqu'un, rester au lit, annuler une sortie ?",40],
 ["Quelle serait l'action opposée, en petit ? Envoyer un message plutôt que s'isoler. Sortir dix minutes plutôt que rester au lit. Aller au rendez-vous plutôt que l'annuler.",44],
 ["Imagine-toi en train de la faire, avec ton corps aussi : le dos droit, le regard ouvert, la voix posée.",40],
 ["Choisis un moment pour essayer, aujourd'hui ou demain. L'émotion peut venir avec toi : c'est toi qui choisis la direction.",22]
]},
{k:'tcd_sens',c:'emotions',t:"S'apaiser par les cinq sens",d:"4 minutes pour se réconforter avec ce qu'on voit, entend, sent, goûte et touche.",s:[
 ["Quand ça ne va pas, on oublie souvent qu'on peut se réconforter soi-même, comme on réconforterait un ami. Les sens sont un chemin direct vers le calme.",30],
 ["La vue : pose ton regard sur quelque chose de beau ou d'apaisant. Une plante, le ciel, une photo que tu aimes.",40],
 ["L'ouïe : écoute un son doux. Une musique, la pluie, ta propre respiration.",40],
 ["L'odorat : respire une odeur qui te fait du bien. Un thé, une crème, un parfum, l'air frais.",40],
 ["Le goût : si tu en as, prends une gorgée d'une boisson chaude, très lentement.",40],
 ["Le toucher : pose tes mains sur un tissu doux, ou enveloppe-toi dans un plaid.",40],
 ["Tu peux noter dans ton kit de secours les sensations qui t'ont le plus apaisé{e}. Elles seront là pour la prochaine fois.",22]
]},
{k:'tcd_sage',c:'emotions',t:"L'esprit sage",d:"4 minutes pour trouver l'équilibre entre l'émotion et la raison avant de décider.",s:[
 ["La TCD parle de trois états d'esprit. L'esprit émotionnel, quand l'émotion décide. L'esprit raisonnable, quand seuls les faits comptent. Et l'esprit sage, qui réunit les deux.",34],
 ["Installe-toi et pose une main sur ton ventre. Respire jusque sous ta main, tranquillement.",40],
 ["Pense à une décision ou à une situation qui t'agite en ce moment.",36],
 ["Que dit ton émotion ? Écoute-la sans la juger.",40],
 ["Que dit ta raison ? Écoute-la aussi.",40],
 ["Maintenant, descends au centre de toi, là où ta respiration se pose. Demande doucement : qu'est-ce qui serait sage, ici ?",48],
 ["Laisse la réponse venir, sans la forcer. Parfois, elle vient plus tard. L'esprit sage, c'est toi, quand tu prends le temps.",22]
]},
{k:'lien_besoin',c:'liens',t:'Exprimer un besoin avec douceur',d:"4 minutes pour préparer une demande claire, sans agresser ni s'effacer.",s:[
 ["Dire ce dont on a besoin n'est pas toujours facile, surtout quand on a peur du conflit ou de déranger. Aujourd'hui, on prépare une demande, pas à pas.",30],
 ["Pense à une personne à qui tu aimerais demander quelque chose. Un coup de main, du temps, un changement.",36],
 ["Un : décris la situation, simplement, avec des faits. Par exemple : ces dernières semaines, je rentre tard tous les soirs.",40],
 ["Deux : dis ce que tu ressens, en commençant par je. Je me sens fatiguée, je suis inquiet.",36],
 ["Trois : formule ta demande, claire et précise. Est-ce que tu pourrais t'occuper du repas le mardi ?",40],
 ["Quatre : dis ce que ça changerait, pour vous deux. Ça me permettrait de souffler, et je serais plus disponible.",40],
 ["Tu peux répéter ta demande dans ta tête, avec une voix calme et posée. Tu as le droit d'avoir des besoins.",22]
]},
{k:'lien_limite',c:'liens',t:'Poser une limite sans culpabilité',d:"4 minutes pour apprendre à dire non avec bienveillance, pour toi et pour l'autre.",s:[
 ["Dire non à quelqu'un, c'est souvent dire oui à soi. Une limite n'est pas un rejet de l'autre : c'est une façon de prendre soin de la relation.",30],
 ["Pense à une situation où tu as dit oui alors que tu pensais non. Remarque ce que tu ressens dans ton corps en y repensant.",40],
 ["Qu'est-ce que cette limite protégerait chez toi ? Ton énergie, ton temps, ton calme ?",36],
 ["Essaie une phrase simple : merci d'avoir pensé à moi, mais cette fois, je ne peux pas. Pas besoin de te justifier longtemps.",40],
 ["Si la culpabilité arrive, accueille-la : c'est souvent le signe que tu fais quelque chose de nouveau, pas quelque chose de mal.",40],
 ["Imagine-toi dire cette phrase, avec douceur et fermeté. Puis respirer, et rester là.",36],
 ["Chaque petite limite posée renforce la confiance en toi. Commence par une situation facile.",20]
]},
{k:'lien_dispute',c:'liens',t:'Après une dispute',d:"4 minutes pour faire redescendre la tension et préparer une réconciliation.",s:[
 ["Après une dispute, le corps reste souvent en alerte, et la tête rejoue la scène en boucle. On commence par laisser redescendre.",28],
 ["Pose tes pieds bien au sol. Expire longuement, deux ou trois fois.",36],
 ["Remarque ce que tu ressens : colère, tristesse, culpabilité, peur ? Peut-être un mélange. Nomme-les simplement.",40],
 ["Sous l'émotion, il y a souvent un besoin. Être écouté{e}, être respecté{e}, être rassuré{e}. Lequel était le tien ?",40],
 ["Et l'autre ? Quel besoin avait-il peut-être, lui aussi ?",40],
 ["Quand tu seras prêt{e}, tu pourras revenir vers lui avec une phrase qui commence par je : j'ai besoin de, je me suis senti{e}.",36],
 ["Pas besoin de tout régler maintenant. Revenir vers l'autre quand on est plus calme, c'est déjà un acte de soin.",20]
]},
{k:'lien_proche',c:'liens',t:"Quand un proche m'inquiète",d:"4 minutes quand l'inquiétude pour un enfant, un parent ou un ami prend toute la place.",s:[
 ["S'inquiéter pour quelqu'un qu'on aime, c'est une forme d'amour. Mais quand l'inquiétude tourne en boucle, elle nous épuise, et ne l'aide pas toujours.",30],
 ["Pense à cette personne. Remarque l'inquiétude dans ton corps, sans la chasser.",36],
 ["Qu'est-ce qui dépend de toi, concrètement ? Un appel, un message, une présence, une proposition d'aide ?",40],
 ["Et qu'est-ce qui ne dépend pas de toi ? Ses choix, son rythme, ce qui va arriver.",40],
 ["Imagine que tu déposes doucement ce qui ne dépend pas de toi, comme un sac trop lourd. Tu peux garder l'amour, et poser le poids.",44],
 ["Envoie-lui, en pensée, un souhait simple : que tu sois en sécurité, que tu trouves ton chemin.",40],
 ["Prendre soin de toi aussi, c'est être plus solide pour ceux que tu aimes.",20]
]},
{k:'lien_aidant',c:'liens',t:"Prendre soin de soi quand on s'occupe des autres",d:"4 minutes pour celles et ceux qui donnent beaucoup aux autres.",s:[
 ["Tu t'occupes peut-être beaucoup des autres : tes enfants, un parent, ton travail, tes amis. Ce moment est pour toi.",28],
 ["Pose une main sur ta poitrine. Sens la chaleur de ta main.",36],
 ["Pense à tout ce que tu donnes, chaque jour. Pas pour te plaindre : pour le reconnaître.",40],
 ["Et toi, de quoi aurais-tu besoin aujourd'hui ? Du repos, de l'aide, un moment rien qu'à toi ?",40],
 ["Que pourrais-tu demander, ou t'accorder, même petit ? Dix minutes, un refus, une aide acceptée.",40],
 ["Dis-toi doucement : moi aussi, je compte. Moi aussi, j'ai besoin de soin.",36],
 ["On ne peut pas verser d'une cruche vide. Prendre soin de toi, c'est aussi prendre soin d'eux.",20]
]},
{k:'moral_lourd',c:'moral',t:'Quand tout semble lourd',d:"4 minutes de douceur pour les jours où l'élan manque et où tout paraît difficile.",s:[
 ["Il y a des jours où tout semble lourd : se lever, répondre, faire. Si c'est le cas aujourd'hui, tu n'as rien à réussir ici.",30],
 ["Installe-toi comme tu peux, assis{e} ou allongé{e}. Laisse ton corps être lourd, sans lutter.",40],
 ["Remarque ta respiration, sans la changer. Elle continue, toute seule, même quand tout est difficile.",44],
 ["Ce que tu ressens n'est pas un défaut. C'est un état, et les états changent, même quand on ne le sent pas.",40],
 ["Choisis une seule toute petite chose pour la suite de la journée. Boire un verre d'eau, ouvrir la fenêtre, prendre une douche.",44],
 ["Si ces jours lourds durent depuis plus de deux semaines, ou si tu as des idées noires, parles-en à ton médecin. Tu mérites d'être aidé{e}.",36],
 ["Merci d'avoir pris ce moment. C'était déjà quelque chose.",18]
]},
{k:'moral_activ',c:'moral',t:'Un petit pas vers le plaisir',d:"4 minutes d'activation comportementale : remettre un peu de plaisir et de sens dans la journée.",s:[
 ["Quand le moral est bas, on attend souvent d'avoir envie pour agir. Mais souvent, c'est l'inverse : c'est en agissant un peu que l'envie revient.",30],
 ["Pense à des choses qui te faisaient du bien avant, même petites. Une promenade, une musique, cuisiner, appeler quelqu'un, jardiner.",44],
 ["Choisis-en une, la plus facile. Puis rends-la encore plus petite. Cinq minutes suffisent.",40],
 ["Décide quand tu vas la faire. Aujourd'hui, à quelle heure ?",36],
 ["Après l'avoir faite, note ton humeur avant et après, sur dix. Même un point de différence compte.",40],
 ["Ce n'est pas grave si le plaisir est discret au début. Comme une plante, il revient petit à petit.",22]
]},
{k:'moral_repos',c:'moral',t:'Se reposer sans culpabilité',d:"5 minutes pour s'autoriser une vraie pause, sans se juger.",s:[
 ["Beaucoup de personnes n'arrivent à se reposer qu'en se sentant coupables. Comme si le repos devait se mériter.",28],
 ["Installe-toi confortablement. Laisse le poids de ton corps s'appuyer sur ce qui te porte.",44],
 ["Remarque les phrases qui viennent : je devrais, il faudrait, je n'ai pas fini. Laisse-les passer comme des nuages.",48],
 ["Le repos n'est pas une récompense. C'est un besoin, comme manger ou boire.",40],
 ["Pendant ce moment, il n'y a rien à faire, rien à produire, rien à prouver.",56],
 ["Laisse tes épaules descendre, ta mâchoire se desserrer, ton front se lisser.",56],
 ["Quand tu reprendras, ce sera avec un peu plus d'énergie. Tu as bien fait de t'arrêter.",20]
]},
{k:'moral_batterie',c:'moral',t:'Recharger ses batteries',d:"4 minutes pour repérer ce qui te vide et ce qui te recharge, quand la fatigue s'installe.",s:[
 ["Quand la fatigue s'accumule, on continue souvent sur sa lancée, jusqu'à l'épuisement. Aujourd'hui, on fait le point sur ta batterie.",28],
 ["Si ta batterie intérieure était un pourcentage, où en serait-elle en ce moment ?",36],
 ["Pense à ce qui la vide le plus ces temps-ci. Des tâches, des personnes, des pensées, le manque de sommeil ?",44],
 ["Et à ce qui la recharge, même un peu. Le calme, la nature, un rire, un bon repas, du temps seul{e} ?",44],
 ["Choisis une chose qui vide, que tu pourrais réduire un tout petit peu cette semaine.",40],
 ["Et une chose qui recharge, que tu pourrais t'offrir plus souvent.",36],
 ["Si l'épuisement dure, et qu'il touche ton travail ou ta santé, parles-en à ton médecin : c'est important.",20]
]});
/* Relaxation appliquée (Öst) et approche métacognitive (Wells) : séances utilisées par appliquee.js et metacog.js. */
C.meds.push(
{k:'ra_observe',c:'corps',t:'Repérer mes premiers signaux',d:"3 minutes pour apprendre à reconnaître les tout premiers signes de tension, avant qu'ils ne grossissent.",s:[
 ["La relaxation appliquée commence par une compétence simple : repérer très tôt les premiers signaux de l'anxiété. Plus on les voit tôt, plus il est facile d'agir.",26],
 ["Repense à un moment récent où tu as senti l'anxiété monter. Pas le pire moment : un moment ordinaire.",30],
 ["Quel a été le tout premier signe ? Peut-être dans le corps : la mâchoire, les épaules, le ventre, la respiration, les mains.",36],
 ["Peut-être dans les pensées : une phrase qui commence par « et si… ». Ou dans le comportement : vérifier, se presser, éviter.",36],
 ["Il n'y a pas de bonne réponse. Chaque personne a ses propres signaux, et ils sont souvent discrets au début.",30],
 ["Dans les jours qui viennent, essaie simplement de les remarquer, et de les noter. Sans rien changer encore. Juste observer, avec curiosité.",22]
]},
{k:'ra_relache',c:'corps',t:'Relâcher sans contracter',d:"6 minutes pour détendre tout le corps directement, sans contracter les muscles d'abord. Deuxième étape de la relaxation appliquée.",s:[
 ["Tu connais maintenant la différence entre un muscle tendu et un muscle relâché. Aujourd'hui, on va directement au relâchement, sans contracter d'abord.",24],
 ["Installe-toi confortablement. Respire normalement, à ton rythme, sans rien forcer.",20],
 ["Commence par le front. Laisse-le se lisser. Puis les sourcils, les paupières, les yeux qui se reposent.",24],
 ["La mâchoire se desserre, les dents ne se touchent plus. La langue repose au fond de la bouche. La gorge s'ouvre un peu.",26],
 ["La nuque se relâche. Les épaules descendent. Laisse le relâchement descendre dans les bras, jusqu'aux mains et au bout des doigts.",30],
 ["La poitrine bouge librement avec la respiration. Le dos s'appuie. Le ventre s'adoucit, il n'a rien à retenir.",30],
 ["Les hanches et les fesses se posent. Les cuisses se relâchent, puis les mollets, les pieds, jusqu'aux orteils.",30],
 ["Fais le tour de ton corps. Si une zone est encore tendue, pose ton attention dessus et laisse-la se relâcher un peu plus, à son rythme.",40],
 ["Reste dans cet état de détente. Chaque expiration t'invite à lâcher encore un tout petit peu.",50],
 ["Si la détente t'a rendu{e} plus {attentif|attentive} à ton cœur ou à ta respiration, c'est fréquent au début : garde les yeux ouverts la prochaine fois, et fais plus court.",22],
 ["Doucement, bouge les doigts et les pieds. Tu viens de te détendre sans effort. Avec la pratique, ça ira de plus en plus vite.",20]
]},
{k:'ra_signal',c:'corps',t:'Relaxation par mot-signal',d:"3 minutes pour associer un mot simple, « calme », à la détente. Troisième étape de la relaxation appliquée.",s:[
 ["Dans cette étape, on associe un mot à la détente. On utilise le mot « calme ». Tu peux aussi choisir le tien, et le penser à la place.",24],
 ["Commence par relâcher ton corps, comme à l'étape précédente : le visage, les épaules, les bras, le ventre, les jambes.",40],
 ["Maintenant, respire normalement. À chaque inspiration, pense : « j'inspire ». À chaque expiration, pense : « calme ». Et laisse le corps se relâcher un peu plus.",30],
 ["J'inspire… calme.",10],["J'inspire… calme.",10],["J'inspire… calme.",10],
 ["Continue seul{e}, à ton rythme. À chaque expiration, le mot « calme », et le corps qui se dépose.",50],
 ["Plus tu répètes cette association, plus le mot finira par déclencher la détente tout seul. Pratique-la deux fois par jour cette semaine.",20]
]},
{k:'ra_diff',c:'corps',t:'Se détendre en faisant autre chose',d:"4 minutes pour rester détendu{e} pendant que tu bouges, parles ou travailles. Quatrième étape de la relaxation appliquée.",s:[
 ["Jusqu'ici, tu te détendais immobile. Mais dans la vie, on est rarement allongé. Cette étape t'apprend à garder la détente en faisant autre chose.",24],
 ["Assis{e}, relâche ton corps avec ton mot-signal. Quelques expirations, avec « calme ».",30],
 ["Maintenant, regarde autour de toi, bouge les yeux, tourne doucement la tête. Seuls les muscles nécessaires travaillent. Le reste reste relâché.",34],
 ["Lève une main, comme pour écrire ou prendre ton téléphone. Remarque : les épaules, la mâchoire et le ventre n'ont pas besoin de se tendre pour ça.",36],
 ["Si tu le peux, lève-toi lentement. Debout, laisse les épaules descendre et la mâchoire se desserrer. Les jambes te portent, le reste peut se relâcher.",36],
 ["Fais quelques pas, en gardant ce relâchement. Juste l'effort nécessaire, pas plus.",36],
 ["Dans la journée, essaie de te demander de temps en temps : est-ce que je mets plus de tension que nécessaire ? Puis relâche ce qui n'est pas utile.",20]
]},
{k:'ra_eclair',c:'corps',t:'Relaxation éclair',d:"Moins d'une minute pour te détendre n'importe où, plusieurs fois par jour. Cinquième étape de la relaxation appliquée.",s:[
 ["Relaxation éclair. Où que tu sois, les yeux ouverts.",8],
 ["Prends une respiration un peu plus ample si ça te convient, ou garde ta respiration normale. À l'expiration, pense : « calme ».",14],
 ["Encore une fois. Et « calme ».",9],
 ["Parcours rapidement ton corps : mâchoire, épaules, mains, ventre. Relâche ce qui peut l'être.",16],
 ["Et tu continues ce que tu faisais, un peu plus détendu{e}.",8]
]},
{k:'ra_appli',c:'corps',t:'Appliquer ma relaxation',d:"4 minutes pour s'entraîner à utiliser la relaxation éclair dans une situation qui t'inquiète un peu. Sixième étape.",s:[
 ["Dernière étape : utiliser ta relaxation au moment où l'anxiété arrive. On va s'y entraîner en imagination, avec une situation qui t'inquiète un peu, pas la plus difficile.",26],
 ["Choisis cette situation. Imagine-la comme si tu y étais : où tu es, ce que tu vois, ce que tu entends.",36],
 ["Remarque le premier signal qui apparaît. Celui que tu as appris à repérer. Peut-être dans le corps, peut-être une pensée.",30],
 ["Dès que tu le remarques, fais ta relaxation éclair : une expiration avec « calme », et relâche la mâchoire, les épaules, les mains, le ventre.",30],
 ["Reste dans la situation imaginée, tout en gardant ce relâchement. Tu n'as pas besoin que l'anxiété disparaisse : tu lui réponds autrement.",40],
 ["Laisse l'image s'effacer. Reviens dans la pièce.",14],
 ["Dans la vraie vie, fais pareil : au premier signal, relaxation éclair, et tu restes dans la situation. Le but n'est pas de fuir, mais de traverser plus détendu{e}.",22]
]},
{k:'meta_detache',c:'pensees',t:"Regarder ses pensées sans s'en mêler",d:"5 minutes de « pleine conscience détachée » : laisser une pensée exister, sans la chasser ni la suivre.",s:[
 ["Cet exercice vient de la thérapie métacognitive. L'idée : remarquer une pensée, et la laisser faire sa vie, sans t'en occuper. Ni la chasser, ni la suivre.",26],
 ["Ferme les yeux si tu veux. Imagine un tigre. Juste l'image d'un tigre.",20],
 ["N'essaie pas de le faire bouger, ni de le faire tenir tranquille. Regarde simplement ce qu'il fait tout seul. Peut-être qu'il bouge, qu'il cligne des yeux, qu'il s'en va.",40],
 ["Tu remarques ? L'image a sa propre vie. Tu n'as pas besoin de la contrôler. Tu peux juste la regarder.",22],
 ["Maintenant, je vais dire quelques mots. Laisse ton esprit réagir comme il veut, sans rien chercher, sans rien retenir.",20],
 ["Pomme.",9],["Vacances.",9],["Arbre.",9],["Anniversaire.",9],["Bicyclette.",9],["Océan.",9],
 ["Des images ou des pensées sont peut-être venues, puis reparties. Tu les as regardées passer, sans t'en mêler.",22],
 ["Fais la même chose avec une inquiétude. Laisse-la venir. Regarde-la, comme le tigre. Tu n'as pas à y répondre, ni à la faire partir.",40],
 ["Une pensée n'est qu'un événement dans l'esprit. Tu peux la remarquer, et la laisser là, pendant que tu continues ta journée.",20]
]},
{k:'att',c:'pensees',att:['pluie','matin','carillon','feu'],t:"Entraîner mon attention",d:"12 minutes d'entraînement de l'attention (ATT), avec plusieurs sons en même temps. Ce n'est pas une relaxation, c'est un entraînement.",s:[
 ["Cet exercice s'appelle l'entraînement de l'attention. Ce n'est pas une relaxation : le but n'est ni de te calmer, ni de chasser tes pensées. C'est un entraînement, comme pour un muscle : apprendre à poser ton attention là où tu le choisis.", 32],
 ["Garde les yeux ouverts pendant tout l'exercice, posés sur un point fixe devant toi.", 14],
 ["Des pensées ou des sensations vont sûrement arriver. C'est normal. Considère-les comme d'autres bruits : tu les laisses là, et tu reviens à ce que je te propose.", 24],
 ["Autour de toi, il y a plusieurs sons en même temps : la pluie, les oiseaux, un carillon, le feu qui crépite. Et aussi les bruits de la pièce, et ceux du dehors.", 22],
 ["Première partie : une seule chose à la fois.", 8],
 ["Porte toute ton attention sur la pluie. Seulement sur la pluie. Les autres sons sont là, mais tu reviens toujours à la pluie.", 40],
 ["Si ton attention part ailleurs, ramène-la doucement sur la pluie.", 15],
 ["Porte toute ton attention sur les oiseaux. Seulement sur les oiseaux. Les autres sons sont là, mais tu reviens toujours à les oiseaux.", 40],
 ["Si ton attention part ailleurs, ramène-la doucement sur les oiseaux.", 15],
 ["Porte toute ton attention sur le carillon. Seulement sur le carillon. Les autres sons sont là, mais tu reviens toujours à le carillon.", 40],
 ["Si ton attention part ailleurs, ramène-la doucement sur le carillon.", 15],
 ["Porte toute ton attention sur le feu qui crépite. Seulement sur le feu qui crépite. Les autres sons sont là, mais tu reviens toujours à le feu qui crépite.", 40],
 ["Si ton attention part ailleurs, ramène-la doucement sur le feu qui crépite.", 15],
 ["Porte toute ton attention sur les bruits de la pièce où tu es. Seulement sur les bruits de la pièce où tu es. Les autres sons sont là, mais tu reviens toujours à les bruits de la pièce où tu es.", 30],
 ["Porte toute ton attention sur les sons du dehors, au loin. Seulement sur les sons du dehors, au loin. Les autres sons sont là, mais tu reviens toujours à les sons du dehors, au loin.", 30],
 ["Deuxième partie : on passe plus vite d'un son à l'autre. Suis simplement ma voix.", 10],
 ["La pluie.", 6],
 ["Les oiseaux.", 6],
 ["Le carillon.", 6],
 ["Le feu.", 6],
 ["La pluie.", 6],
 ["Le carillon.", 6],
 ["Les oiseaux.", 6],
 ["Le feu.", 6],
 ["Les oiseaux.", 6],
 ["La pluie.", 6],
 ["Le feu.", 6],
 ["Le carillon.", 6],
 ["Les bruits de la pièce.", 6],
 ["Le dehors.", 6],
 ["La pluie.", 6],
 ["Le feu.", 6],
 ["Les oiseaux.", 6],
 ["Le dehors.", 6],
 ["Le carillon.", 6],
 ["Les bruits de la pièce.", 6],
 ["Le feu.", 6],
 ["La pluie.", 6],
 ["Les oiseaux.", 6],
 ["Le carillon.", 6],
 ["La pluie.", 6],
 ["Les oiseaux.", 6],
 ["Le carillon.", 6],
 ["Le feu.", 6],
 ["La pluie.", 6],
 ["Le carillon.", 6],
 ["Les oiseaux.", 6],
 ["Le feu.", 6],
 ["Les oiseaux.", 6],
 ["La pluie.", 6],
 ["Le feu.", 6],
 ["Le carillon.", 6],
 ["Les bruits de la pièce.", 6],
 ["Le dehors.", 6],
 ["La pluie.", 6],
 ["Le feu.", 6],
 ["Les oiseaux.", 6],
 ["Le dehors.", 6],
 ["Le carillon.", 6],
 ["Les bruits de la pièce.", 6],
 ["Le feu.", 6],
 ["La pluie.", 6],
 ["Les oiseaux.", 6],
 ["Le carillon.", 6],
 ["Troisième partie : élargis ton attention. Essaie d'entendre tous les sons en même temps, la pluie, les oiseaux, le carillon et le feu, comme s'ils formaient un seul paysage.", 30],
 ["Tous en même temps, sans en choisir un. Ton attention est large, ouverte.", 35],
 ["Remarque combien de sons tu arrives à entendre à la fois.", 35],
 ["C'est terminé. Tu as entraîné ton attention : la poser, la déplacer, l'élargir. Avec la pratique, il devient plus facile de ne pas rester accroché{e} à une inquiétude. L'idéal : une ou deux fois par jour, plutôt à un moment où tu vas bien.", 24]
]},
{k:'att_court',c:'pensees',att:['pluie','matin','carillon','feu'],t:"Entraîner mon attention, version courte",d:"6 minutes d'entraînement de l'attention avec plusieurs sons, pour les jours où tu as peu de temps.",s:[
 ["Entraînement de l'attention, version courte. Ce n'est pas une relaxation : tu entraînes simplement ton attention à aller là où tu le choisis.", 20],
 ["Yeux ouverts, posés sur un point fixe. Si des pensées arrivent, ce sont juste d'autres bruits : tu reviens à ce que je propose.", 20],
 ["Tu vas entendre la pluie, les oiseaux, un carillon et le feu qui crépite.", 14],
 ["Première partie : une seule chose à la fois.", 8],
 ["Porte toute ton attention sur la pluie. Seulement sur la pluie. Les autres sons sont là, mais tu reviens toujours à la pluie.", 30],
 ["Porte toute ton attention sur les oiseaux. Seulement sur les oiseaux. Les autres sons sont là, mais tu reviens toujours à les oiseaux.", 30],
 ["Porte toute ton attention sur le carillon. Seulement sur le carillon. Les autres sons sont là, mais tu reviens toujours à le carillon.", 30],
 ["Porte toute ton attention sur le feu qui crépite. Seulement sur le feu qui crépite. Les autres sons sont là, mais tu reviens toujours à le feu qui crépite.", 30],
 ["Deuxième partie : on passe plus vite d'un son à l'autre. Suis simplement ma voix.", 10],
 ["La pluie.", 5],
 ["Les oiseaux.", 5],
 ["Le carillon.", 5],
 ["Le feu.", 5],
 ["La pluie.", 5],
 ["Le carillon.", 5],
 ["Les oiseaux.", 5],
 ["Le feu.", 5],
 ["Les oiseaux.", 5],
 ["La pluie.", 5],
 ["Le feu.", 5],
 ["Le carillon.", 5],
 ["La pluie.", 5],
 ["Les oiseaux.", 5],
 ["Le carillon.", 5],
 ["Le feu.", 5],
 ["La pluie.", 5],
 ["Le carillon.", 5],
 ["Les oiseaux.", 5],
 ["Le feu.", 5],
 ["Troisième partie : élargis ton attention. Essaie d'entendre tous les sons en même temps, la pluie, les oiseaux, le carillon et le feu, comme s'ils formaient un seul paysage.", 26],
 ["Tous en même temps. Ton attention est large, ouverte.", 25],
 ["C'est terminé. Tu as entraîné ton attention : la poser, la déplacer, l'élargir. Avec la pratique, il devient plus facile de ne pas rester accroché{e} à une inquiétude. L'idéal : une ou deux fois par jour, plutôt à un moment où tu vas bien.", 24]
]});
/* Pleine conscience en 8 semaines (inspiré de la MBSR et de la MBCT) : séances utilisées par pleine.js. */
C.cats.push(['pleine','Pleine conscience 8 semaines']);
C.meds.push(
{k:'pc_raisin',c:'pleine',t:"Le raisin, ou sortir du pilote automatique",d:"8 minutes pour goûter un seul petit aliment comme si c'était la première fois. Prends un raisin sec, une noix ou un carré de chocolat.",s:[
 ["Pour cette pratique, prends un petit aliment : un raisin sec, une noix, un carré de chocolat. Pose-le dans le creux de ta main.", 20],
 ["Imagine que tu viens d'arriver d'une autre planète, et que tu n'as jamais vu cet objet de ta vie. Tu le découvres pour la toute première fois.", 30],
 ["Regarde-le. Prends vraiment le temps de le regarder. Sa couleur, les reflets de la lumière, les creux, les reliefs, les petites irrégularités.", 45],
 ["Si des pensées arrivent, comme « c'est bizarre ce que je fais » ou « à quoi ça sert », remarque-les simplement, comme des pensées. Et reviens à l'objet.", 30],
 ["Maintenant, explore-le avec les doigts. Sa texture. Est-il lisse, rugueux, collant, ferme, souple ? Tourne-le doucement.", 45],
 ["Approche-le de ton nez. Inspire son odeur. Remarque ce qui se passe peut-être dans ta bouche, ou dans ton ventre, rien qu'à l'odeur.", 40],
 ["Approche-le lentement de tes lèvres. Remarque comment ta main sait exactement où aller. Pose-le dans ta bouche, sans croquer tout de suite.", 35],
 ["Laisse-le reposer sur ta langue. Explore-le avec la langue, sans mâcher. Quelles sensations ? Quel goût, déjà ?", 45],
 ["Quand tu es {prêt|prête}, croque une seule fois, très lentement. Remarque l'explosion de goût, la texture qui change.", 35],
 ["Mâche doucement, en restant {attentif|attentive} à chaque petite transformation. Le goût, la texture, la salive.", 50],
 ["Remarque l'envie d'avaler quand elle arrive. Puis avale, en suivant la sensation aussi loin que tu peux.", 35],
 ["Prends un moment pour remarquer l'après. Ce qui reste en bouche. Ton corps, un peu plus lourd d'un tout petit aliment.", 30],
 ["Combien de fois mange-t-on sans goûter, marche-t-on sans sentir ses pieds, vit-on des moments sans y être vraiment ? C'est ce qu'on appelle le pilote automatique.", 25],
 ["La pleine conscience, c'est simplement ça : revenir à ce qui est là, maintenant, avec curiosité. Cette semaine, essaie de le faire avec une activité de tous les jours.", 20]
]},
{k:'pc_scan',c:'pleine',t:"Le scan du corps",d:"20 minutes pour parcourir tout le corps avec une attention douce, allongé{e} ou {assis|assise}. Il n'y a rien à réussir.",s:[
 ["Installe-toi allongé{e} sur le dos, sur un lit ou un tapis, ou bien {assis|assise} si tu préfères. Laisse les bras le long du corps, et ferme les yeux si c'est confortable pour toi.", 30],
 ["Ce scan du corps n'est pas une relaxation. Le but n'est pas de te détendre, ni de ressentir quelque chose de spécial. Juste de remarquer ce qui est là, partie par partie. Si tu te détends, tant mieux. Sinon, c'est très bien aussi.", 30],
 ["Commence par sentir le contact de ton corps avec ce qui te porte. Les points d'appui. Le poids du corps qui se dépose.", 50],
 ["Remarque ta respiration, sans la changer. Le ventre qui se soulève et redescend. Laisse-la vivre toute seule.", 50],
 ["Porte maintenant ton attention vers ton pied gauche. Les orteils. Peut-être des picotements, de la chaleur, du froid, le contact de la chaussette ou de l'air. Ou peut-être rien. Rien, c'est aussi une sensation.", 60],
 ["La plante du pied, le talon, le dessus du pied, la cheville. Simplement remarquer.", 50],
 ["Remonte vers le bas de la jambe gauche. Le mollet, le tibia. Puis le genou, l'arrière du genou.", 55],
 ["La cuisse gauche, devant, derrière, ses appuis. Si ton esprit est parti ailleurs, c'est normal. Remarque où il est allé, et ramène-le doucement à la cuisse, sans te juger.", 60],
 ["Maintenant, laisse la jambe gauche, et porte ton attention vers le pied droit. Les orteils, un par un si tu peux. La plante du pied, le talon.", 60],
 ["La cheville droite, le mollet, le tibia, le genou.", 50],
 ["La cuisse droite. Puis les deux jambes ensemble, de la pointe des pieds jusqu'aux hanches.", 50],
 ["Le bassin. Les hanches, les fesses en contact avec le support. Le bas du ventre.", 50],
 ["Le bas du dos. Beaucoup de gens y portent des tensions. Si c'est le cas pour toi, essaie simplement de respirer vers cette zone, sans chercher à la changer.", 60],
 ["Le ventre, qui bouge avec la respiration. Le milieu du dos. Le haut du dos, entre les omoplates.", 55],
 ["La poitrine. Les côtes qui s'ouvrent et se referment. Peut-être les battements du cœur, si tu les sens. Si cette zone te rend {inquiet|inquiète}, tu peux rester sur le contact du dos avec le support, c'est très bien.", 60],
 ["Les mains maintenant. Le bout des doigts, les paumes, le dos des mains. Les poignets.", 55],
 ["Les avant-bras, les coudes, le haut des bras. Puis les épaules, souvent chargées. Juste remarquer leur état aujourd'hui.", 60],
 ["La nuque. La gorge. La mâchoire : serrée ou relâchée ? Pas besoin de la changer, juste remarquer.", 55],
 ["Le visage. Les lèvres, les joues, le nez, l'air qui entre et sort. Les yeux, les paupières. Le front. Les tempes.", 60],
 ["L'arrière de la tête, et le sommet du crâne.", 45],
 ["Et maintenant, élargis ton attention à tout le corps, d'un seul coup, des pieds à la tête. Un corps entier qui respire.", 70],
 ["Si ton esprit est parti souvent pendant ce scan, ce n'est pas un échec. Chaque fois que tu l'as remarqué et que tu es {revenu|revenue}, c'était exactement ça, la pratique.", 30],
 ["Doucement, bouge les doigts et les orteils. Étire-toi si tu en as envie. Et quand tu es {prêt|prête}, ouvre les yeux.", 25]
]},
{k:'pc_souffle',c:'pleine',t:"Attention au souffle",d:"10 minutes {assis|assise}, à suivre ta respiration et à revenir, chaque fois que l'esprit s'échappe.",s:[
 ["Installe-toi {assis|assise}, le dos droit mais pas raide, dans une posture digne et détendue. Les pieds bien à plat. Les mains posées sur les cuisses.", 25],
 ["Ferme les yeux, ou baisse simplement le regard vers le sol.", 15],
 ["Porte ton attention vers les sensations de la respiration. Choisis un endroit où tu la sens bien : les narines, la poitrine, ou le ventre.", 40],
 ["Tu n'as pas à respirer d'une façon particulière. Laisse le corps respirer tout seul. Tu observes, c'est tout.", 60],
 ["Sens l'inspiration, du début à la fin. Puis l'expiration, du début à la fin. Et le petit moment entre les deux.", 60],
 ["À un moment, ton esprit va partir : une pensée, un souvenir, un projet. C'est ce que font les esprits. Ce n'est pas une erreur.", 40],
 ["Quand tu le remarques, note simplement où il est allé, « pensée », « souvenir », « organiser », et ramène-le doucement au souffle.", 70],
 ["Peut-être que ça arrive cent fois. Alors tu reviens cent fois, avec la même douceur. Chaque retour est un petit entraînement.", 90],
 ["Reste avec le souffle. Une respiration à la fois.", 100],
 ["Pour finir, élargis ton attention à tout ton corps {assis|assise}, qui respire. Et quand tu es {prêt|prête}, ouvre les yeux.", 25]
]},
{k:'pc_mouvement',c:'pleine',t:"Mouvements en pleine conscience",d:"12 minutes de mouvements très doux, debout, pour sentir le corps de l'intérieur. Respecte toujours tes limites.",s:[
 ["Pour cette pratique, mets-toi debout, pieds à la largeur des hanches. Tous les mouvements sont lents et doux. Respecte tes limites : si un mouvement fait mal ou ne te convient pas, imagine-le simplement, ou reste immobile.", 30],
 ["Ici, le but n'est pas la souplesse. C'est d'être présent{e} à ce que tu ressens, pendant que tu bouges.", 20],
 ["Sens d'abord tes pieds sur le sol. Le poids du corps qui se répartit. Les petits ajustements pour garder l'équilibre.", 45],
 ["En inspirant, lève lentement les bras sur les côtés, jusqu'à la hauteur des épaules, ou plus haut si c'est confortable. Remarque l'effort dans les épaules.", 40],
 ["Reste quelques respirations les bras levés. Remarque les sensations qui changent, peut-être un peu de fatigue, de chaleur. Puis, en expirant, redescends-les très lentement.", 50],
 ["Remarque l'après : les bras le long du corps, les sensations qui résonnent encore.", 30],
 ["Maintenant, lève les deux bras vers le ciel, comme pour cueillir un fruit trop haut. Étire-toi d'un côté, puis de l'autre, en douceur.", 50],
 ["Redescends les bras. Fais une pause. Sens ton corps debout.", 30],
 ["Laisse ta tête s'incliner doucement vers l'épaule droite, sans forcer. Sens l'étirement sur le côté gauche du cou. Respire.", 40],
 ["Reviens au centre, puis vers l'épaule gauche. Reviens au centre.", 40],
 ["Fais rouler lentement tes épaules, vers l'arrière, trois fois. Puis vers l'avant. Remarque les petits bruits, les zones qui tirent, celles qui se libèrent.", 50],
 ["Plie légèrement les genoux, et balance doucement ton poids d'un pied sur l'autre. Gauche, droite. Comme un arbre dans le vent.", 50],
 ["Ralentis le balancement, jusqu'à t'immobiliser au centre. Sens à nouveau tes pieds, solides.", 30],
 ["Si tu en as envie, laisse le haut du corps s'enrouler lentement vers l'avant, la tête lourde, les bras pendants, les genoux pliés. Seulement aussi loin que c'est agréable.", 40],
 ["Respire dans cette position. Puis remonte très lentement, vertèbre par vertèbre, la tête en dernier.", 50],
 ["Reste debout, immobile, les yeux fermés si tu veux. Sens tout ton corps, vivant, après le mouvement.", 60],
 ["Cette attention aux sensations du corps, tu peux l'emporter partout : en montant un escalier, en portant tes courses, en t'étirant le matin.", 20]
]},
{k:'pc_marche',c:'pleine',t:"Marcher en pleine conscience",d:"10 minutes de marche lente, chez toi ou dehors, pour sentir chaque pas.",s:[
 ["Trouve un endroit où tu peux faire une dizaine de pas, aller et retour : un couloir, une pièce, un coin de jardin. Garde les yeux ouverts, le regard posé devant toi.", 30],
 ["Commence debout, immobile. Sens le poids de ton corps dans tes pieds. Les talons, la plante, les orteils.", 40],
 ["Déplace doucement ton poids sur la jambe gauche. Sens la jambe droite qui devient plus légère.", 30],
 ["Maintenant, très lentement, lève le pied droit. Avance-le. Pose-le. Sens le talon qui touche le sol, puis le reste du pied.", 40],
 ["Le poids passe sur la jambe droite. Le pied gauche se lève, avance, se pose. Lever, avancer, poser.", 50],
 ["Continue à ce rythme lent. Il n'y a nulle part où aller. Chaque pas est complet en lui-même.", 70],
 ["Quand tu arrives au bout, arrête-toi. Sens ton corps debout. Puis tourne-toi lentement, et repars.", 50],
 ["Si ton esprit s'échappe, et il le fera, remarque où il est allé, puis ramène ton attention à la plante des pieds.", 70],
 ["Tu peux élargir un peu : sentir aussi les jambes qui travaillent, les bras, le balancement du corps entier.", 80],
 ["Si l'équilibre te semble fragile, ralentis encore, ou pose une main sur un mur. Il n'y a rien à prouver.", 60],
 ["Pour finir, arrête-toi. Sens tes pieds, posés. Le corps qui t'a porté{e}.", 30],
 ["Tu peux faire quelques pas en pleine conscience n'importe quand : vers la voiture, dans un couloir, en allant chercher un verre d'eau.", 20]
]},
{k:'pc_er3',c:'pleine',t:"L'espace de respiration de 3 minutes",d:"3 minutes, en trois temps, pour passer du pilote automatique à la présence. À faire plusieurs fois par jour, et dans les moments difficiles.",s:[
 ["Espace de respiration. Redresse-toi, que tu sois {assis|assise} ou debout. Ferme les yeux si tu peux.", 15],
 ["Premier temps : observer. Qu'est-ce qui est là, maintenant ? Quelles pensées ? Quelles émotions ? Quelles sensations dans le corps ? Tu ne changes rien. Tu reconnais simplement ce qui est là.", 50],
 ["Deuxième temps : rassembler. Porte toute ton attention sur le souffle, dans le ventre. Le ventre qui se soulève, qui redescend. Chaque respiration comme une ancre dans le présent.", 55],
 ["Troisième temps : élargir. Laisse ton attention s'ouvrir à tout le corps qui respire. La posture, l'expression du visage, les appuis. Comme si tout le corps respirait.", 50],
 ["Et maintenant, avec cette présence un peu plus large, reprends ta journée.", 12]
]},
{k:'pc_assise',c:'pleine',t:"Assise : souffle, corps, sons et pensées",d:"17 minutes {assis|assise} pour élargir l'attention peu à peu, du souffle jusqu'à tout ce qui se présente.",s:[
 ["Installe-toi {assis|assise}, dans une posture droite et détendue. Ferme les yeux ou baisse le regard.", 25],
 ["Commence par le souffle. Les sensations de l'air qui entre et qui sort, là où tu les sens le mieux.", 120],
 ["Chaque fois que l'esprit part, remarque où, et reviens au souffle. Sans te juger.", 90],
 ["Maintenant, élargis ton attention au corps entier, {assis|assise}. Les appuis, les mains, le visage, toutes les sensations, en même temps.", 90],
 ["Si une sensation devient forte ou désagréable, tu peux respirer vers elle, l'explorer avec curiosité. Ou revenir au souffle si c'est trop. Tu choisis.", 120],
 ["Laisse maintenant de côté les sensations du corps, et ouvre-toi aux sons. Les sons proches, les sons lointains, les silences entre les sons.", 40],
 ["Pas besoin de nommer les sons, ni de les aimer ou de les rejeter. Ils arrivent, ils durent un moment, ils s'en vont.", 110],
 ["Maintenant, de la même façon, laisse ton attention se poser sur les pensées. Comme des sons, elles apparaissent, durent un peu, et disparaissent.", 40],
 ["Imagine que tu es {assis|assise} au cinéma, et que les pensées passent sur l'écran. Tu les regardes, sans monter dans l'écran.", 120],
 ["Si une pensée t'emporte, et tu te retrouves dans l'histoire, ce n'est pas grave. Remarque-le, et reprends ta place dans le fauteuil.", 90],
 ["Pour finir, laisse tomber tout point d'appui. Juste être {assis|assise}, présent{e} à tout ce qui se présente : souffle, corps, sons, pensées, émotions. Ce qui est là, maintenant.", 120],
 ["Reviens au souffle, quelques respirations. Puis ouvre doucement les yeux.", 25]
]},
{k:'pc_difficile',c:'pleine',t:"Accueillir le difficile",d:"13 minutes pour apprendre à laisser être une difficulté, plutôt que de lutter contre elle. Choisis quelque chose de léger pour commencer.",s:[
 ["Installe-toi {assis|assise}. Commence par quelques minutes avec le souffle, pour te poser.", 25],
 ["Sens l'air qui entre et qui sort. Rien d'autre à faire pour l'instant.", 90],
 ["Élargis à tout le corps, {assis|assise}, qui respire.", 60],
 ["Maintenant, si tu le souhaites, laisse venir à l'esprit une petite difficulté de ta vie en ce moment. Pas la plus lourde. Quelque chose de léger, un souci, un agacement, une inquiétude modérée.", 40],
 ["Tu n'as pas besoin de la résoudre, ni d'y réfléchir. Remarque plutôt ce qui se passe dans ton corps quand elle est là. Où est-ce que ça se sent ? Une tension, un serrement, une chaleur ?", 60],
 ["Porte ton attention vers l'endroit où la sensation est la plus forte. Approche-toi avec curiosité, comme d'un animal un peu craintif.", 50],
 ["Respire avec cette sensation. Imagine que le souffle va jusqu'à elle, à l'inspiration, et qu'il l'enveloppe, à l'expiration.", 60],
 ["Tu peux te dire doucement : « C'est déjà là. Je peux le laisser être. » Il ne s'agit pas d'aimer la difficulté, ni de te résigner. Seulement d'arrêter de lutter, un instant.", 60],
 ["Remarque si la sensation change. Elle peut grandir, diminuer, se déplacer, ou rester pareille. Tout est bien. Tu observes.", 80],
 ["Si ça devient trop intense, tu peux revenir au souffle, ou ouvrir les yeux et sentir tes pieds sur le sol. Prendre soin de toi fait aussi partie de la pratique.", 60],
 ["« C'est déjà là. Je peux le laisser être. » Une respiration après l'autre.", 80],
 ["Laisse maintenant la difficulté s'éloigner, et reviens au souffle, puis au corps tout entier.", 50],
 ["Ce que tu viens de faire demande du courage. Avec le temps, accueillir au lieu de lutter laisse souvent un peu plus d'espace à l'intérieur.", 25]
]},
{k:'pc_pensees',c:'pleine',t:"Les pensées ne sont pas des faits",d:"12 minutes pour observer les pensées comme des événements de l'esprit, et non comme la vérité.",s:[
 ["Installe-toi {assis|assise}. Prends d'abord quelques respirations pour te poser.", 25],
 ["Sens le souffle, quelques instants.", 70],
 ["Maintenant, au lieu de revenir au souffle quand une pensée arrive, tu vas regarder la pensée elle-même.", 30],
 ["Imagine-toi au bord d'une route tranquille. Chaque pensée est une voiture qui passe. Tu la regardes passer, sans monter dedans.", 90],
 ["Tu peux aussi nommer doucement le type de pensée : « inquiétude », « critique », « projet », « souvenir ». Nommer aide à prendre un peu de recul.", 90],
 ["Certaines pensées sont collantes. Elles disent : « c'est grave », « tu n'y arriveras pas », « et si… ». Remarque leur ton, leur insistance. Ce sont des pensées. Pas des faits.", 70],
 ["Une pensée peut être vraie, ou fausse, ou à moitié vraie. Mais avant tout, c'est un événement dans l'esprit. Elle arrive, et elle repart.", 80],
 ["Si tu te retrouves embarqué{e} dans une histoire, c'est normal. Remarque-le, sors de la voiture, et retourne au bord de la route.", 90],
 ["Tu peux aussi te demander, face à une pensée difficile : est-ce que je suis fatigué{e}, inquiet ou inquiète ? Les pensées changent beaucoup selon l'humeur.", 70],
 ["Reviens maintenant au souffle, quelques respirations. Puis au corps entier.", 50],
 ["Cette semaine, quand une pensée te serre, essaie de te dire : « Je remarque que j'ai la pensée que… ». Ce petit pas de côté change souvent beaucoup.", 25]
]},
{k:'pc_bienveillance',c:'pleine',t:"La bienveillance envers soi et les autres",d:"9 minutes pour cultiver la douceur, envers toi d'abord, puis envers les autres.",s:[
 ["Installe-toi confortablement. Pose une main sur ton cœur, ou sur ton ventre, si ce geste te fait du bien.", 30],
 ["Commence par toi. Tu peux te répéter doucement, en silence : « Que je sois en paix. Que je sois en sécurité. Que je prenne soin de moi avec douceur. »", 50],
 ["Ces phrases peuvent sembler étranges, ou même difficiles à dire. C'est fréquent. Il n'y a rien à ressentir de spécial. Tu poses simplement une intention.", 40],
 ["« Que je sois en paix. Que je sois en sécurité. Que je prenne soin de moi avec douceur. »", 60],
 ["Pense maintenant à quelqu'un que tu aimes, et qui t'aime simplement. Une personne, ou même un animal. Vois son visage.", 40],
 ["« Que tu sois en paix. Que tu sois en sécurité. Que tu sois heureux, ou heureuse. »", 60],
 ["Pense maintenant à une personne que tu croises sans vraiment la connaître. Un voisin, une caissière, un collègue. Elle aussi veut être heureuse, et ne pas souffrir.", 40],
 ["« Que tu sois en paix. Que tu sois en sécurité. Que tu sois heureux, ou heureuse. »", 60],
 ["Et pour finir, élargis à tous les êtres. Ceux qui sont près, ceux qui sont loin. Ceux qui souffrent en ce moment, comme toi parfois.", 40],
 ["« Que tous les êtres soient en paix. Que tous les êtres soient en sécurité. »", 60],
 ["Reviens à toi, à la main sur ton cœur. Cette douceur, tu peux la retrouver chaque fois que tu es dur{e} avec toi-même.", 25]
]},
{k:'pc_final',c:'pleine',t:"Garder l'élan",d:"8 minutes pour revenir au corps, regarder le chemin parcouru, et choisir ce que tu emportes.",s:[
 ["Installe-toi {assis|assise} ou allongé{e}. Ferme les yeux si tu veux. C'est la dernière pratique de ce parcours.", 25],
 ["Commence par sentir ton corps, tout entier. Les appuis, la respiration, la présence.", 60],
 ["Parcours rapidement ton corps, des pieds à la tête, comme lors du premier scan. Remarque si quelque chose est différent aujourd'hui.", 90],
 ["Repense à ces huit semaines. Pas pour juger si tu as bien pratiqué. Juste pour remarquer ce qui a peut-être changé. Même un tout petit peu.", 50],
 ["Peut-être un moment où tu as remarqué le pilote automatique. Une pensée que tu as regardée passer. Un moment difficile que tu as laissé être.", 50],
 ["Demande-toi maintenant : qu'est-ce que je veux garder ? Une pratique courte chaque jour ? L'espace de respiration ? Une marche consciente ?", 50],
 ["Et pourquoi ? Quelle est la raison profonde, celle qui compte pour toi ? Être plus présent{e} pour tes proches ? Prendre soin de toi ? Te sentir plus libre ?", 50],
 ["Garde cette raison près de toi. Les jours où tu oublieras de pratiquer, et il y en aura, elle t'aidera à revenir, sans culpabilité.", 40],
 ["La pleine conscience n'est pas un endroit où arriver. C'est un chemin où l'on revient, encore et encore. Chaque retour compte.", 40],
 ["Reviens au souffle, quelques respirations. Puis ouvre les yeux, en emportant ce moment avec toi.", 25]
]});
/* Nerf vague & équilibre nerveux : exercices guidés utilisés par vague.js et par le guide « Comment te sens-tu ? ». */
C.cats.push(['vague','Nerf vague & équilibre nerveux']);
C.meds.push(
{k:'vn_diaph',c:'vague',t:"Respiration diaphragmatique",d:"5 minutes pour respirer avec le ventre, lentement, sans rien forcer.",s:[
 ["Installe-toi assis{e} ou allongé{e}. Pose une main sur ta poitrine, l'autre sur ton ventre.", 20],
 ["Respire normalement, par le nez si c'est confortable. Remarque simplement quelle main bouge le plus.", 30],
 ["Maintenant, laisse l'air descendre vers le ventre. À l'inspiration, la main du ventre se soulève doucement. La main de la poitrine bouge peu.", 30],
 ["À l'expiration, le ventre redescend tout seul. Pas besoin de pousser.", 30],
 ["Garde un rythme lent et confortable. Si tu te sens {étourdi|étourdie} ou si ça te met mal à l'aise, reviens simplement à ta respiration normale.", 40],
 ["Inspire, le ventre se soulève. Expire, le ventre redescend. Sans forcer, sans retenir.", 60],
 ["Continue seul{e}, à ton rythme.", 70],
 ["Pour finir, laisse ta respiration redevenir naturelle. Remarque comment tu te sens.", 20]
]},
{k:'vn_fredon',c:'vague',t:"Fredonner",d:"4 minutes de fredonnement doux, bouche fermée, sur de longues expirations.",s:[
 ["Installe-toi confortablement. On va fredonner, bouche fermée, comme un « mmm » tranquille. Personne n'a besoin d'entendre, tu peux le faire très doucement.", 24],
 ["Inspire par le nez, sans forcer. Puis, à l'expiration, fais un « mmm » grave et doux, aussi longtemps que c'est confortable.", 30],
 ["Remarque la vibration dans les lèvres, le nez, peut-être la poitrine.", 30],
 ["Encore une fois. Inspire tranquillement, puis « mmm », long et doux. Pas besoin de vider tes poumons.", 40],
 ["Continue à ton rythme, quelques fois. Si tu manques d'air ou que ça te gêne, fais plus court.", 60],
 ["Laisse le son s'éteindre. Reste un moment avec la vibration qui s'efface, et avec ta respiration.", 20]
]},
{k:'vn_voo',c:'vague',t:"Le son « vou »",d:"4 minutes avec un son grave et prolongé, qui vibre dans le ventre et la poitrine.",s:[
 ["Assieds-toi, les pieds bien posés. Cet exercice utilise un son grave, « vouuu », comme une corne de brume lointaine. Il peut sembler un peu étrange : c'est normal.", 26],
 ["Inspire doucement. À l'expiration, fais sortir un « vouuu » grave, depuis le bas du ventre, aussi long que c'est confortable.", 30],
 ["Sens la vibration descendre dans la poitrine et le ventre.", 25],
 ["Laisse l'inspiration revenir toute seule. Puis encore un « vouuu », grave et lent.", 40],
 ["Encore deux ou trois fois, à ton rythme. Le son peut être très doux.", 60],
 ["Puis arrête-toi, et observe ce qui se passe dans ton ventre, ta poitrine, ta gorge. Il n'y a rien de spécial à ressentir.", 25]
]},
{k:'vn_chant',c:'vague',t:"Chanter doucement",d:"4 minutes de chant tout simple, sur des voyelles, pour allonger le souffle.",s:[
 ["Ici, pas besoin de savoir chanter. On va simplement tenir des sons doux, comme une berceuse sans paroles.", 22],
 ["Inspire par le nez. À l'expiration, chante un « aaa » sur une note confortable, ni trop haute ni trop basse.", 30],
 ["Puis un « ooo ». Laisse la note durer, puis s'éteindre.", 30],
 ["Puis un « ouuu », plus grave. Sens où la vibration se pose dans ton corps.", 30],
 ["Tu peux enchaîner les trois, à ton rythme, ou fredonner une mélodie que tu aimes.", 60],
 ["Laisse le silence revenir. Remarque ton souffle, plus lent peut-être, et ton visage.", 20]
]},
{k:'vn_eau',c:'vague',t:"L'eau fraîche sur le visage",d:"2 minutes avec de l'eau fraîche, pas glacée, pour un retour au calme rapide.",s:[
 ["Cet exercice se fait devant un lavabo, avec de l'eau fraîche, pas glacée. Évite-le si tu as un problème cardiaque, des troubles du rythme, le syndrome de Raynaud, ou si le froid te déclenche des migraines.", 30],
 ["Remplis tes mains d'eau fraîche. Penche-toi, et pose-la doucement sur ton front, tes yeux et tes joues.", 20],
 ["Recommence deux ou trois fois, en expirant lentement à chaque fois.", 30],
 ["Tu peux aussi poser un gant de toilette frais sur ton visage quelques secondes, en respirant calmement.", 30],
 ["Sèche-toi doucement. Remarque la sensation de fraîcheur, et ton souffle.", 15]
]},
{k:'vn_balance',c:'vague',t:"Le balancement",d:"4 minutes de balancement doux, comme un bercement.",s:[
 ["Assieds-toi ou reste debout, les pieds bien posés. On va se balancer doucement, comme un bercement.", 20],
 ["Laisse ton poids passer lentement d'un côté à l'autre. Gauche, droite. Sans te presser.", 40],
 ["Trouve le rythme qui te fait du bien. Souvent, il est plus lent qu'on ne le croit.", 40],
 ["Tu peux aussi te balancer d'avant en arrière, très doucement. Choisis ce qui te berce le mieux.", 50],
 ["Ralentis peu à peu, jusqu'à t'immobiliser au centre. Sens tes appuis.", 30],
 ["Reste encore un instant immobile. Remarque ce qui a changé.", 15]
]},
{k:'vn_orient',c:'vague',t:"S'orienter",d:"3 minutes pour laisser les yeux explorer la pièce et dire au corps : ici, tout va bien.",s:[
 ["Garde les yeux ouverts. Laisse ta tête et ton regard tourner lentement, comme si tu découvrais la pièce pour la première fois.", 30],
 ["Laisse ton regard se poser sur ce qui l'attire : une couleur, une forme, la lumière. Prends ton temps.", 40],
 ["Tourne doucement la tête plus loin, vers la gauche, puis vers la droite. Regarde aussi derrière toi si tu en as envie.", 40],
 ["Remarque que, dans cette pièce, en ce moment, il n'y a pas de danger.", 25],
 ["Laisse ton regard revenir devant toi. Remarque ta respiration, peut-être un soupir qui vient tout seul.", 20]
]},
{k:'vn_papillon',c:'vague',t:"L'étreinte du papillon",d:"3 minutes de tapotements doux et alternés, les bras croisés sur la poitrine.",s:[
 ["Croise les bras sur ta poitrine, les mains posées sous les clavicules, comme les ailes d'un papillon. Les pouces peuvent s'accrocher.", 25],
 ["Tapote doucement, une main puis l'autre, en alternance. Lentement, comme un battement d'ailes.", 30],
 ["Respire tranquillement en continuant. Si tu veux, ferme les yeux.", 40],
 ["Remarque simplement ce qui est là : pensées, sensations, émotions. Tu n'as rien à changer. Les tapotements continuent, doux et réguliers.", 50],
 ["Ralentis peu à peu, puis laisse les mains posées. Une respiration lente.", 20],
 ["Remarque comment tu te sens maintenant.", 10]
]},
{k:'vn_sensations',c:'vague',t:"Apprivoiser les sensations",d:"5 minutes pour observer une sensation du corps sans la fuir, avec curiosité. À faire quand tu es plutôt calme.",s:[
 ["Cet exercice s'entraîne de préférence à un moment où tu vas plutôt bien, pas en pleine crise. Il aide à moins craindre les sensations du corps.", 24],
 ["Installe-toi. Choisis une sensation présente en ce moment : ton cœur, ta respiration, une tension, une chaleur. Une sensation ordinaire.", 30],
 ["Observe-la comme un scientifique curieux. Où est-elle exactement ? Est-elle grande ou petite ? Fixe ou changeante ?", 40],
 ["Si une pensée inquiète arrive, comme « et si c'était grave », remarque-la : c'est une pensée. Et reviens à la sensation elle-même.", 40],
 ["Respire à côté de la sensation. Tu n'as pas besoin qu'elle parte. Tu apprends simplement qu'elle peut être là, et que tu peux rester avec elle.", 50],
 ["Remarque si elle a changé, même un peu. Les sensations bougent, montent, puis redescendent.", 30],
 ["Pour finir, élargis ton attention à tout ton corps, puis à la pièce. Une sensation inhabituelle, nouvelle ou très forte se montre à un médecin : cet exercice ne remplace pas un avis médical.", 25]
]},
{k:'vn_retour',c:'vague',t:"Retour au calme après un stress",d:"4 minutes pour aider le corps à redescendre après un moment difficile.",s:[
 ["Le moment difficile est passé, ou il est en train de passer. Ton corps peut encore être en alerte : c'est normal, il lui faut un peu de temps.", 24],
 ["Commence par sentir tes pieds sur le sol, et ce qui te porte.", 25],
 ["Fais quelques expirations un peu plus longues que les inspirations, sans forcer. Comme un soupir lent.", 40],
 ["Secoue doucement les mains, les bras, les épaules. Laisse le corps évacuer un peu de cette énergie.", 30],
 ["Puis pose une main sur ta poitrine ou ton ventre. Une main chaude, bienveillante.", 30],
 ["Dis-toi intérieurement : « C'est passé. Je suis ici, maintenant. » Et laisse ton souffle ralentir à son rythme.", 40],
 ["Quand tu te sens {prêt|prête}, reprends doucement ce que tu faisais.", 15]
]},
{k:'vn_profond',c:'vague',t:"Détente profonde",d:"8 minutes allongé{e}, pour une détente lente de tout le corps.",s:[
 ["Allonge-toi confortablement, une couverture si tu veux. Ferme les yeux. Cette séance est un long moment pour toi, sans rien à réussir.", 30],
 ["Commence par trois expirations lentes, un peu plus longues que l'inspiration.", 35],
 ["Sens le poids de ta tête, de tes épaules, de ton dos, de tes jambes. Laisse le support porter tout ton poids.", 50],
 ["Relâche ton visage : le front, les yeux, la mâchoire, la langue.", 45],
 ["Relâche tes épaules, tes bras, tes mains, jusqu'au bout des doigts.", 45],
 ["Relâche ta poitrine et ton ventre. La respiration se fait toute seule, lente et tranquille.", 50],
 ["Relâche ton bassin, tes jambes, tes pieds.", 45],
 ["Maintenant, laisse tout ton corps être lourd et tranquille. Rien à faire. Juste respirer.", 90],
 ["Si des pensées passent, laisse-les passer, comme des nuages. Et reviens à la sensation d'être porté{e}.", 80],
 ["Doucement, laisse revenir un peu de mouvement : les doigts, les pieds. Prends ton temps avant de te relever.", 25]
]});

/* Retrouver ma liberté intérieure : séances guidées (liberte.js). Aucune ne provoque de vertige ni ne demande de surveiller ses sensations. */
C.cats.push(['liberte','Liberté intérieure']);
C.meds.push(
{k:'li_reveil',c:'liberte',t:"Le réveil sans inspection",d:"4 minutes pour commencer la journée tourné{e} vers le monde, pas vers ton corps.",s:[
 ["Bonjour. Ce matin, on essaie quelque chose de simple : commencer la journée sans faire l'inventaire de ce que tu ressens.", 15],
 ["Si ton esprit lance déjà son bilan, comment je me sens, est-ce que ça tourne, est-ce que ça va aller, remarque-le simplement. Dis-toi : « Tiens, le bilan du matin. » Tu n'as pas besoin d'y répondre.", 25],
 ["Ouvre les yeux, si ce n'est pas déjà fait. Regarde la lumière dans la pièce. Est-elle grise, dorée, blanche ? Elle n'a rien à voir avec toi : elle est juste là.", 30],
 ["Écoute les bruits du matin. Une voiture, un oiseau, quelqu'un dans la maison, le silence. Laisse ton attention aller vers eux, comme on tourne la tête vers une musique.", 35],
 ["Pense à une chose que tu vas faire aujourd'hui, même toute petite. Une personne que tu vas voir, un café, une tâche, un moment à toi.", 30],
 ["Maintenant, lève-toi à ton rythme, comme tu le fais d'habitude, sans te presser et sans te tester. Si une sensation passe, elle passe. Tu n'as pas besoin de vérifier qu'elle est partie.", 30],
 ["Pendant les premières minutes, donne ton attention à ce que tu fais : l'eau sur tes mains, l'odeur du café, les couleurs de tes vêtements, la voix de quelqu'un.", 45],
 ["Si ton esprit revient au bilan, ce n'est pas un échec. C'est une vieille habitude qui a voulu te protéger. Ramène simplement ton attention vers ce que tu fais.", 30],
 ["Tu n'as pas besoin de te sentir parfaitement bien pour commencer ta journée. Tu peux la commencer telle qu'elle est. Belle journée.", 15]
]},
{k:'li_monde',c:'liberte',t:"L'attention vers le monde",d:"5 minutes pour assouplir ton attention et la tourner vers ce qui t'entoure.",s:[
 ["Installe-toi comme tu veux, les yeux ouverts. Cet exercice n'est pas une relaxation : c'est un entraînement de l'attention. Il n'y a rien à ressentir de particulier.", 20],
 ["Commence par regarder un objet devant toi. Sa couleur, sa forme, l'endroit où la lumière le touche. Reste avec lui, simplement.", 30],
 ["Maintenant, écoute un son proche. Le frigo, une horloge, un bruit de la rue. Pose ton attention sur ce son, et seulement sur lui.", 30],
 ["Puis un son plus lointain. Va le chercher, comme si tu tendais l'oreille vers l'extérieur.", 30],
 ["Passe maintenant d'un son à l'autre, rapidement : le proche, le lointain, le proche, le lointain. Ton attention est souple, elle peut aller où tu la guides.", 40],
 ["Ouvre ton attention à tous les sons à la fois, comme un grand espace dans lequel ils apparaissent et disparaissent.", 40],
 ["Si tu remarques que ton attention est revenue vers ton corps ou vers une pensée, c'est normal. Remarque-le, sans te juger, et ramène-la vers les sons.", 30],
 ["Maintenant, regarde la pièce. Trouve trois choses que tu n'avais jamais vraiment remarquées.", 45],
 ["Cette souplesse de l'attention, elle s'entraîne. Chaque fois que tu la tournes vers le monde, tu lui apprends qu'elle n'a pas besoin de surveiller sans arrêt.", 25],
 ["Reprends ce que tu faisais, en gardant un peu de cette ouverture vers ce qui t'entoure.", 15]
]},
{k:'li_chanson',c:'liberte',t:"Écouter vraiment une chanson",d:"Une chanson que tu aimes, écoutée de tout ton être. Environ 5 minutes.",s:[
 ["Choisis une chanson que tu aimes, sur ton téléphone ou ailleurs. Prépare-la, mais ne la lance pas encore.", 20],
 ["Pendant la chanson, tu vas faire une seule chose : l'écouter. Pas de téléphone, pas de rangement, pas de bilan intérieur.", 15],
 ["Si ton attention s'en va, vers ton corps, une pensée ou une envie de faire autre chose, c'est normal. Reviens simplement à la musique : la voix, un instrument, le rythme.", 20],
 ["Mets ma voix en pause, lance ta chanson, et reviens ici quand elle est terminée. Si tu préfères, laisse simplement le silence durer pendant que tu écoutes.", 230],
 ["Voilà. Qu'as-tu entendu que tu n'avais jamais remarqué ? Un instrument discret, une respiration du chanteur, un changement de rythme ?", 25],
 ["Tu viens de donner ton attention entière à quelque chose d'extérieur à toi. C'est exactement ce que l'on réapprend ici, un petit moment à la fois.", 15]
]},
{k:'li_moment2',c:'liberte',t:"Je repars dans l'hypervigilance · 2 minutes",d:"Deux minutes pour sortir de la spirale et reprendre ce que tu faisais.",s:[
 ["Je suis là. Tu as remarqué que tu repars dans la surveillance, et c'est déjà beaucoup : tu l'as vu.", 12],
 ["Ton esprit cherche à te protéger en vérifiant. Tu n'as pas besoin de lui obéir. Dis-toi : « Merci, mais je n'ai pas besoin de vérifier maintenant. »", 18],
 ["Tourne ton attention vers l'extérieur : nomme trois choses que tu vois, deux choses que tu entends, une chose que tu touches.", 40],
 ["Maintenant, reprends exactement ce que tu faisais avant. Les pensées peuvent continuer à parler en fond, tu n'as pas besoin qu'elles se taisent pour avancer.", 20]
]},
{k:'li_moment5',c:'liberte',t:"Je repars dans l'hypervigilance · 5 minutes",d:"Cinq minutes pour accueillir, prendre du recul et revenir à ta vie.",s:[
 ["Je suis là. Tu sens que tu repars dans la surveillance. Ce n'est pas un retour en arrière : c'est un moment, et il va passer.", 15],
 ["Accueille ce qui est là, sans chercher à le chasser. Une sensation, une inquiétude, une envie de vérifier. Tu peux te dire : « D'accord, c'est là. »", 25],
 ["Remarque les pensées qui anticipent : et si ça empirait, et si ça revenait comme avant. Ce sont des pensées, pas des prédictions. Mets devant chacune : « J'ai la pensée que… »", 35],
 ["Si tu sens le besoin d'être rassuré{e}, de vérifier encore, laisse ce besoin être là, sans le satisfaire tout de suite. Il diminue souvent tout seul quand on ne le nourrit pas.", 30],
 ["Tourne maintenant ton attention vers le monde. Regarde autour de toi : les couleurs, les formes, la lumière. Puis écoute : le son le plus proche, le plus lointain.", 60],
 ["Choisis une petite action concrète, avec tes mains : ranger un objet, boire un verre d'eau, ouvrir une fenêtre, envoyer un message. Fais-la maintenant, en y mettant toute ton attention.", 60],
 ["Bravo. Tu n'as pas eu besoin que tout soit calme à l'intérieur pour reprendre ta place. Reprends ce que tu faisais, à ton rythme.", 20]
]},
{k:'li_moment10',c:'liberte',t:"Je repars dans l'hypervigilance · 10 minutes",d:"Dix minutes pour sortir doucement de la surveillance et revenir pleinement à ta journée.",s:[
 ["Je suis là avec toi. Tu as remarqué que la surveillance revient. On va prendre dix minutes, sans rien forcer.", 15],
 ["D'abord, accueillir. Il y a peut-être une sensation, une inquiétude, de la fatigue. Tu n'as pas besoin de l'analyser. Juste reconnaître : c'est un moment difficile.", 40],
 ["Si tu en as envie, laisse ton souffle ralentir à son rythme. Ce n'est pas une consigne : tu peux aussi respirer comme tu respires.", 40],
 ["Regardons les pensées qui anticipent. Elles disent souvent : et si. Et si ça revenait. Et si ça ne passait pas. Tu peux les remercier : elles veulent te protéger. Et tu peux leur répondre : je n'ai pas besoin de savoir maintenant.", 45],
 ["Rappelle-toi : une sensation n'est pas un danger simplement parce qu'on la remarque. Et si quelque chose d'inhabituel ou d'inquiétant persiste, tu pourras en parler à ton médecin. Pour l'instant, tu n'as rien à surveiller.", 35],
 ["Tourne ton attention vers l'extérieur. Écoute les sons autour de toi, un par un, sans les juger. Le plus proche. Le plus lointain. Tous ensemble. Prends ton temps : chaque son t'invite à sortir de toi.", 100],
 ["Regarde maintenant ce qui t'entoure, comme si tu découvrais cette pièce. Trouve une couleur que tu aimes, une forme, un détail. Puis un autre. Laisse ton regard se promener, sans but.", 90],
 ["Pense à une chose agréable ou utile que tu pourrais faire dans l'heure qui vient. Une personne à qui parler, une musique, une promenade, une tâche simple. Imagine-toi en train de la faire.", 75],
 ["Mets-toi en mouvement, doucement : lève-toi si tu étais assis{e}, étire-toi, marche quelques pas, à ton rythme, sans te tester. Remarque ce que tu vois en marchant.", 100],
 ["Si la surveillance revient dans la journée, ce n'est pas un échec. Chaque fois que tu ramènes ton attention vers la vie, tu renforces ta liberté.", 25],
 ["Reprends maintenant ce que tu faisais, ou ce que tu as choisi. Tu n'as pas besoin de te sentir parfaitement bien pour vivre ce moment.", 20]
]});
})();
