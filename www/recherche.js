/* ELYRA — Trouver en un coup d'œil : liens directs vers les rubriques de Santé, et recherche dans toute l'appli
   (rubriques, séances, recettes, analyses). Rien n'est envoyé : la recherche se fait sur le téléphone. */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G}=A;
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();

/* Ouvrir une rubrique de Santé & Équilibre (analyses, nutrition, recettes, programmes). */
function sante(sub,then){location.hash='#sante';setTimeout(()=>{try{window.ElyraSante&&window.ElyraSante.render(sub);then&&then();window.scrollTo(0,0)}catch(e){}},60)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-sgo]');if(!a)return;e.preventDefault();sante(a.dataset.sgo)});

/* Les rubriques, avec les mots qu'on a en tête quand on les cherche. */
const RUB=[
 ['SOS','Un moment difficile, une crise','sos crise panique angoisse urgence aide maintenant peur respire','sos'],
 ['Parler à ELYRA','Conversation, écoute, soutien','parler discuter conversation ecoute chat assistant voix','#elyra'],
 ['Calme','Respiration, méditations, sons, musiques','calme respiration respirer meditation meditations sons musique bols relaxation detente histoires','#calme'],
 ["L'Instant Présent",'7 jours de silence intérieur, sanctuaire','instant present silence sanctuaire paysage video','#instant'],
 ['Journal','Noter mon humeur, mes émotions','journal humeur emotion ecrire noter stress dicter','#journal'],
 ['Relâcher le corps','30 jours contre les tensions','relacher tension tensions muscles nuque machoire epaules dos hypervigilance jambes flottement corps surveiller','#relacher'],
 ["Apprivoiser l'anxiété",'Pensées, peurs, TCC','anxiete tcc pensees peur peurs exposition evitement comprendre','#tcc'],
 ['Programme TAG','8 modules TCC et ACT','tag programme anxiete generalisee inquietudes act','#programme'],
 ['Comment te sens-tu ?','ELYRA te propose un enchaînement adapté','comment je me sens etat maintenant guide proposer aide quoi faire enchainement tendu stress angoisse mental','#guide'],
 ['Nerf vague et équilibre nerveux','Respiration, voix, corps, programmes, HRV','nerf vague vagal parasympathique sympathique systeme nerveux regulation hrv vfc variabilite cardiaque fredonner papillon balancement orientation coherence','#vague'],
 ['Médecine chinoise','Atlas d\'acupression, séances guidées, rituels','medecine chinoise acupression acupuncture points atlas mtc qi yin yang meridiens shen men neiguan pc6 ht7 yintang oreille auriculo massage points','#mtc'],
 ['Pleine conscience en 8 semaines','Scan du corps, souffle, espace de respiration','pleine conscience mindfulness mbsr mbct 8 semaines scan corps souffle marche raisin espace respiration 3 minutes bienveillance meditation','#pleine'],
 ['La relaxation appliquée','7 étapes vers une détente en quelques secondes','relaxation appliquee ost detente eclair rapide mot signal calme jacobson tension tensions signaux','#appliquee'],
 ["Mes pensées sur l'inquiétude",'Croyances, expériences, entraînement de l\'attention','metacognitive metacognition croyances inquietude incontrolable dangereuse utile wells attention att entrainement tigre experiences','#metacog'],
 ['Mon plan si ça revient','Signaux d\'alerte, prévention des rechutes','rechute rechutes plan prevention signaux alerte revient retour risque lettre','#rechute'],
 ['Mon moment d\'inquiétude','Ranger une inquiétude, la regarder plus tard','inquietude inquietudes soucis boite rumination ruminer report moment pensee','#inquietude'],
 ['Mes moments à venir','Se préparer la veille, bilan après','avance venir rendez-vous situation preparer anticipation demain trajet reunion examen','#avance'],
 ['Mes questionnaires','Anxiété, moral, stress : suivre mon évolution','questionnaire questionnaires gad7 gad-7 phq9 phq-9 pss score anxiete moral depression stress evolution mois test','#questionnaires'],
 ['Mes programmes','Tous les programmes, et mon programme sur mesure','programmes programme parcours 7 14 30 jours tag relacher en cours sur mesure personnalise','#programmes'],
 ['Mon parcours','Programmes courts','parcours programme court','#parcours'],
 ['Santé & Équilibre','Mon équilibre du jour, cycle, hormones','sante equilibre cycle regles hormones menopause perimenopause energie digestion eau','#sante'],
 ['Mon corps','Sensations, silhouette, historique','corps sensation sensations symptome symptomes douleur silhouette','#corps'],
 ['Mes analyses','Prises de sang, glycémie','analyses prise de sang bilan labo laboratoire tsh t4 thyroide hashimoto glycemie glucose insuline hba1c ferritine fer vitamine cholesterol pdf','sgo:ana'],
 ['Scanner mon assiette','Une photo du repas, les aliments reconnus','scanner scan photo assiette repas plat aliments reconnaitre','sgo:repas'],
 ['Nutrition & repas','Scanner, journal alimentaire, parcours','nutrition repas manger scanner photo assiette calories proteines insuline fodmap hashimoto alimentation','sgo:nut'],
 ['Recettes & menus','Menus de la semaine, liste de courses','recettes recette menu menus courses cuisine','sgo:rec'],
 ['Programmes santé','Énergie, sommeil, digestion, 14 et 30 jours','programmes energie digestion habitudes menopause securite act 14 30 jours','sgo:prog'],
 ['Préparer une consultation','Un résumé pour mon médecin','consultation medecin docteur psy resume rapport rendez-vous','#consult'],
 ['Sommeil','Routine, audios, journal des nuits','sommeil dormir nuit insomnie reveil endormissement','#sommeil'],
 ['Mes progrès','Bilan de la semaine et du mois, liens possibles','progres bilan semaine mois evolution statistiques graphiques victoires objectifs liens','#progres'],
 ['Kit de secours','Ce qui m\'aide, à portée de main','kit secours contacts phrases rassurantes','#kit'],
 ['Ma boîte à outils','Tous les outils','outils boite','#outils'],
 ['Comprendre','Fiches sur l\'anxiété, le sommeil…','comprendre fiches lire apprendre explication','#comprendre'],
 ['Grandir','Se comprendre, s\'épanouir','grandir developpement personnel se connaitre epanouir evoluer','#grandir'],
 ['La roue des émotions','Trouver le mot juste','roue emotions emotion ressens nommer sentiment','gr:roue'],
 ['Analyser une situation','Faits, émotions, pensées, besoins','analyser situation emotion comprendre reaction','gr:ex:analyse'],
 ['Mon journal d\'évolution','Pensées, prises de conscience, réussites','journal evolution ecrire pensees reussites prise conscience','gr:journal'],
 ['Mes valeurs','Ce qui compte vraiment','valeurs boussole sens important','gr:valeurs'],
 ['Mes forces','Ce qui est déjà là','forces qualites talents','gr:forces'],
 ['Mes besoins','Un petit bilan','besoins fondamentaux bilan autonomie lien','gr:bilan'],
 ['Intelligence émotionnelle','Reconnaître, comprendre, apaiser','intelligence emotionnelle colere tristesse empathie regulation','gr:u:emotions'],
 ['Mieux se connaître','Valeurs, forces, schémas, croyances','se connaitre croyances schemas protections introspection','gr:u:soi'],
 ['Confiance et estime de soi','S\'affirmer, s\'accepter, dire non','confiance estime soi affirmation perfectionnisme culpabilite jugement','gr:u:confiance'],
 ['Mental et psychologie positive','Pensées, ruminations, gratitude, résilience','mental pensees ruminations gratitude resilience optimisme incertitude','gr:u:mental'],
 ['Mes défis de confiance','De petits pas pour oser','defis defi confiance oser','gr:defis'],
 ['Les parcours Grandir','7 et 14 jours','parcours grandir confiance affirmer autocritique emotions','gr:parcours'],
 ['Retrouver confiance en soi','Parcours de 7 jours','confiance parcours estime','gr:pc:confiance7'],
 ['Apprendre à s\'affirmer','Parcours de 7 jours','affirmer dire non parcours','gr:pc:affirmer7'],
 ['Sortir de l\'autocritique','Parcours de 14 jours','autocritique critique bienveillance parcours','gr:pc:critique14'],
 ['Mieux comprendre ses émotions','Parcours de 7 jours','emotions comprendre parcours','gr:pc:emotions7'],
 ['Dire non','Préparer un refus','dire non refuser refus','gr:ex:direnon'],
 ['Trois bonnes choses','Gratitude du soir','gratitude bonnes choses soir','gr:ex:troisbonnes'],
 ['Objectifs et habitudes','SMART, habitudes, procrastination','objectifs objectif habitudes smart procrastination motivation','gr:u:objectifs'],
 ['Mes habitudes','Petites, accrochées à un repère','habitudes habitude routine suivi','gr:habitudes'],
 ['Un objectif SMART','Transformer une envie en objectif','objectif smart but','gr:ex:smart'],
 ['Relations et attachement','Attachement, limites, conflits','relations attachement limites conflit couple famille amis travail','gr:u:relations'],
 ['Mises en situation','S\'entraîner à s\'affirmer','mises situation entrainer jeu role affirmer scene','gr:scenes'],
 ['Poser une limite','Dire où tu t\'arrêtes','limite limites poser frontiere','gr:ex:limite'],
 ['Épanouissement','Sens, plaisirs, repos, lâcher-prise','epanouissement sens plaisirs repos lacher prise creativite nature','gr:u:epanouir'],
 ['Ma roue de vie','Domaine par domaine','roue vie equilibre domaines','gr:rouevie'],
 ['Lâcher prise','Ce qui dépend de moi','lacher prise controle cercle','gr:ex:cercle'],
 ['Violences dans le couple','Écoute Violences Conjugales 0800 30 030','violence violences conjugales couple peur menace coups','gr:fiche:rel-desequilibre'],
 ['Blessures du passé','Comprendre son histoire, en douceur','blessures passe histoire enfance abandon rejet attachement trauma','gr:u:blessures'],
 ['Revenir ici','Quand une émotion submerge','ancrage revenir present submerge flash','gr:ex:ancrage'],
 ['Mon lieu sûr','Un refuge intérieur','lieu sur refuge securite','gr:ex:lieusur'],
 ['Vers qui se tourner','Psychologue, écoute, numéros utiles','psychologue therapeute aide professionnel numero ecoute rembourse','gr:fiche:bl-aide'],
 ['Mon accompagnatrice','Un dialogue guidé pour réfléchir','accompagnatrice dialogue parler explorer difficulte','gr:accomp'],
 ['30 jours pour prendre soin de soi','Parcours de 30 jours','30 jours mois parcours prendre soin','gr:pc:soin30'],
 ['Corps & fascias','Mobilité douce, étirements, jambes légères, routine du jour','corps fascias fascia mobilite mobilité etirement étirement souplesse raideur nuque epaules épaules dos lombaires hanches jambes lourdes legeres légères mollets chevilles automassage routine bouger psoas iliopsoas fléchisseurs flechisseurs aine assise','#fascias'],
 ['Retrouver ma liberté intérieure','Sortir de l\'hypervigilance corporelle · 21 jours','liberte liberté hypervigilance surveiller surveillance corps vertige sensations verifier vérifier','#liberte'],
 ['Je repars dans l\'hypervigilance','2, 5 ou 10 minutes','hypervigilance repars surveiller surveillance spirale vertige moment difficile','med:li_moment5'],
 ['Le réveil sans inspection','Commencer la journée tourné vers le monde','reveil réveil matin inspection bilan','med:li_reveil'],
 ['L\'attention vers le monde','Assouplir son attention','attention exterieur extérieur disponibilite concentration','med:li_monde'],
 ['Écouter vraiment une chanson','Donner toute son attention','chanson musique ecouter écouter attention','med:li_chanson'],
 ['Dire les choses sans blesser','Communication non violente','cnv communication non violente dire conflit message','gr:ex:cnv'],
 ['Mon espace','Profil, voix, mémoire, sauvegarde','espace profil reglages voix memoire sauvegarde donnees prenom theme','#espace']];


/* Par besoin : chaque difficulté mène à ce qui y correspond dans toute l'appli. */
const BES=[
 ['crise','🌊','Une crise d\'angoisse','Quand ça monte fort, maintenant.',"Tu n'as rien à réussir. Commence par le SOS ou par une voix calme, puis ce qui t'aide le plus.",
  ['sos','med:sosvoix'],['med:vague','med:trop','med:expiration','med:ancrage54321','med:ancragepieds','med:rc_controle'],['#kit','#tcc']],
 ['rumine','🌀','Je rumine','Les pensées tournent en boucle.',"On ne chasse pas les pensées : on apprend à prendre un peu de recul et à les laisser passer.",
  ['#inquietude'],['med:pc_er3','med:riviere','med:act_pensee','med:meta_detache','med:att_court','med:stop','med:nuages','med:reportguide','med:eftrumine','med:penseeslit'],['#guide','#metacog','#pleine','#tcc','#programme','sgo:prog','#journal']],
 ['anxiete','😟','Anxiété au quotidien','Inquiétudes, tension de fond.',"De petits moments réguliers apaisent mieux qu'un grand effort de temps en temps.",
  ['med:respi'],['med:minute','med:ra_eclair','med:pression','med:act_place','med:act_ciel','med:eftpeur','med:hypvolume','med:longsecu'],['#guide','#appliquee','#vague','#pleine','#programme','#rechute','sgo:prog','#comprendre','#elyra']],
 ['tensions','💪','Tensions dans le corps','Nuque, mâchoire, épaules, dos.',"Le corps garde la trace du stress. On le relâche doucement, sans forcer.",
  ['#relacher'],['med:rc_lacher','med:rc_machoire','med:rc_trapezes','med:rc_basdos','med:jacobsonexpress','med:longtension','med:epaules','med:douleur'],['#appliquee','#corps']],
 ['surveille','🔍','Je surveille mon corps','Peur d\'être malade, vérifications.',"Ton alarme intérieure est trop zélée. On apprend à la calmer, sans jamais négliger un vrai souci de santé : celui-là, on le confie à son médecin.",
  ['med:rc_alarme'],['med:rc_differer','med:rc_ordinaire','med:rc_accueil','med:sante','med:rdvmed'],['#relacher','#corps','#consult']],
 ['jambes','🦵','Jambes faibles, flottement','Sensation de jambes molles, de sol qui bouge.',"Ces sensations sont fréquentes avec l'anxiété. Si elles sont nouvelles, fortes ou qu'elles s'aggravent, parles-en d'abord à ton médecin.",
  ['med:jambes'],['med:flotte','med:rc_marche','med:ancragepieds','med:ancrage54321'],['#relacher','#corps','#consult']],
 ['sommeil','🌙','Je dors mal','Endormissement, réveils, pensées au lit.',"Le sommeil ne se force pas. On prépare le terrain et on apaise la tête.",
  ['med:dodo'],['med:scandodo','med:reveil','med:penseeslit','med:longdodo','med:hypdodo','med:eftdodo'],['#sommeil','sgo:prog','#calme']],
 ['soir','🌆','Le soir, me détendre','Décompresser, préparer la nuit.',"Le soir, on aide le corps et la tête à ralentir, doucement.",
  ['med:soir'],['med:gratitude','med:yogasoir','med:tisane','med:retour','med:scandodo','med:relax'],['#sommeil','#calme']],
 ['travail','💼','Stress au travail, épuisement','Pression, fatigue, du mal à décrocher.',"Des pauses courtes et un vrai sas en rentrant aident le corps à redescendre.",
  ['med:pause'],['med:travail','med:retour','med:epuise','med:bureau','med:minute','med:pression'],['sgo:prog','#progres']],
 ['avant','🎯','Avant une situation stressante','Rendez-vous, examen, trajet, attente.',"L'anticipation raconte souvent le pire. On prépare le corps et la tête, pour faire face à ton rythme.",
  ['#avance'],['med:avant','med:rc_anticip','med:examen','med:attente','med:route','med:rdvmed','med:exposeprep'],['#tcc','#progres']],
 ['emotions','🔥','Une émotion trop forte','Colère, panique, débordement.',"Quand l'émotion déborde, on aide d'abord le corps à redescendre, puis on y voit plus clair. Ces outils viennent de la TCD.",
  ['med:tcd_tip'],['med:tcd_sens','med:tcd_faits','med:tcd_accept','med:tcd_oppose','med:tcd_sage','med:apresconflit'],['#kit','#tcc']],
 ['liens','🤝','Relations et proches','Dire un besoin, poser une limite, s\'inquiéter pour un proche.',"Les relations comptent énormément quand on est anxieux : on peut apprendre à y prendre sa place, avec douceur.",
  ['med:lien_besoin'],['med:lien_limite','med:lien_dispute','med:lien_proche','med:lien_aidant','med:proches','med:non'],['#elyra','#journal']],
 ['fatigue','🪫','Humeur basse, épuisement','Tout semble lourd, plus d\'élan.',"Pas besoin d'envie pour commencer : un tout petit pas suffit. Et si ça dure, on en parle à son médecin.",
  ['med:moral_lourd'],['med:moral_activ','med:moral_repos','med:moral_batterie','med:epuise','med:tristesse','med:douceur'],['#questionnaires','#programmes','#consult']],
 ['moral','💛','Moral, confiance en moi','Tristesse, culpabilité, estime de soi.',"Tu mérites la même douceur que tu offres aux autres.",
  ['med:douceur'],['med:estime','med:force','med:tristesse','med:culpabilite','med:echec','med:non','med:hypconfiance','med:eftestime','med:act_valeurs'],['#journal','#elyra']],
 ['hormones','🌸','Cycle, hormones, ménopause','Règles, SPM, bouffées de chaleur.',"Ton corps change selon les périodes : les suivre aide à mieux comprendre tes hauts et tes bas.",
  ['#sante'],['med:douceur','med:scan','med:relax'],['sgo:ana','sgo:prog','#consult']],
 ['manger','🍽️','Manger mieux, énergie, digestion','Repas, ventre, fatigue.',"De petits changements dans l'assiette, sans régime ni restriction.",
  ['sgo:repas'],['med:minute','med:tisane'],['sgo:nut','sgo:rec','sgo:prog','sgo:ana']],
 ['souffler','😮‍💨','Juste souffler','Une pause, tout de suite.',"Une minute suffit pour commencer.",
  ['med:minute'],['med:pause','med:respi','med:expiration','med:lac','med:jardin'],['#calme','#instant']]];
const PH={emotions:'colere',liens:'proches',fatigue:'epuise',crise:'vague',rumine:'riviere',anxiete:'nuages',tensions:'epaules',surveille:'intero',jambes:'marche',sommeil:'dodo',soir:'soir',travail:'bureau',avant:'avant',moral:'douceur',hormones:'jardin',manger:'tisane',souffler:'respi'};
const RNOM=go=>{const r=RUB.find(x=>x[3]===go);return r?[r[0],r[1]]:[go,'']};
function item(go){if(go.startsWith('med:')){const m=(window.ELYRA_CONTENT.meds||[]).find(x=>'med:'+x.k===go);return m?{t:G(m.t),d:G(m.d||''),go,ic:'▶'}:null}
  const [t,d]=RNOM(go);return {t,d,go,ic:'→'}}
function besoin(id){const b=BES.find(x=>x[0]===id),box=$('#moiRes'),hubs=$('#moiHubs');if(!b||!box)return;
  const L=x=>x.map(item).filter(Boolean),first=L(b[5]),mids=L(b[6]),mods=L(b[7]);box._r=[...first,...mids,...mods];let i=0;
  const btn=(x,cls)=>`<button class="moi-r${cls?' '+cls:''}" data-mr="${i++}"><small>${x.go.startsWith('med:')?'Séance':'Rubrique'}</small><b>${esc(x.t)}</b><span>${esc(x.d)}</span></button>`;
  hubs.hidden=true;box.hidden=false;
  box.innerHTML=`<button class="ghost" data-besback="1">← Tous les besoins</button><div class="card mt bes-top"><h2>${b[1]} ${esc(b[2])}</h2><p class="mt">${esc(G(b[4]))}</p></div>
   <h3 class="hub-h">Commence par</h3>${first.map(x=>btn(x,'bes-first')).join('')}
   ${mids.length?`<h3 class="hub-h">Méditations et exercices</h3>${mids.map(x=>btn(x)).join('')}`:''}
   ${mods.length?`<h3 class="hub-h">Pour aller plus loin</h3>${mods.map(x=>btn(x)).join('')}`:''}
   ${['surveille','jambes','crise'].includes(id)?'<p class="note mt">ELYRA ne pose aucun diagnostic. En cas de douleur dans la poitrine, de malaise, de faiblesse soudaine ou de danger : 112.</p>':''}`;
  window.scrollTo(0,0)}
function ordre(){const h=new Date().getHours(),L=BES.filter(b=>b[0]!=='crise');if(h>=18||h<5){const top=['soir','sommeil'];return [...top.map(k=>L.find(b=>b[0]===k)),...L.filter(b=>!top.includes(b[0]))]}return L}
function tuile(b){return `<button class="bes ph" data-bes="${b[0]}" style="--bph:url(photos/${PH[b[0]]||'lac'}.webp)"><span>${b[1]}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small></button>`}
/* L'espace crise : les outils rapides, sans aucun clic en trop. */
function criseHTML(){const Q=[['sos','🆘','SOS'],['med:sosvoix','🎧','Une voix calme'],['med:expiration','🌬️','Respirer doucement'],['med:ancrage54321','👀','Ancrage 5-4-3-2-1'],['med:vague','🌊','Traverser la vague'],['#kit','🧰','Mon kit']];
  return `<div class="crise"><div class="crise-h"><b>🌊 Crise d'angoisse ?</b><small>Les outils rapides, tout de suite. Danger : 112.</small></div><div class="crise-g">${Q.map(([g,i,t])=>`<button data-go="${g}"><span>${i}</span>${esc(t)}</button>`).join('')}</div></div>`}
function besoinsHTML(home){return `${home?criseHTML():''}<h2 class="hub-h">🧭 De quoi as-tu besoin ?</h2>${home&&(new Date().getHours()>=18||new Date().getHours()<5)?'<p class="sub">Ce soir, peut-être :</p>':''}<div class="bes-grid">${(home?ordre():BES).map(tuile).join('')}</div>`}
document.addEventListener('click',e=>{const q=e.target.closest('.crise [data-go]');if(q){e.preventDefault();ouvrir(q.dataset.go);return}
  const b=e.target.closest('[data-bes]');if(b){e.preventDefault();if(!b.closest('#v-moi')){location.hash='#moi';setTimeout(()=>besoin(b.dataset.bes),60)}else besoin(b.dataset.bes);return}
  if(e.target.closest('[data-besback]')){$('#moiRes').hidden=true;$('#moiHubs').hidden=false;window.scrollTo(0,0)}});
function monter(){const h=$('#moiBes');if(h)h.innerHTML=besoinsHTML(false);const a=$('#homeBes');if(a)a.innerHTML=besoinsHTML(true)}
addEventListener('hashchange',()=>{if(/^#(accueil)?$/.test(location.hash))monter()});
if(document.readyState!=='loading')monter();else document.addEventListener('DOMContentLoaded',monter);
function index(){const L=RUB.map(([t,d,k,go])=>({type:'Rubrique',t,d,k:norm(t+' '+d+' '+k),go}));
  for(const b of BES)L.push({type:'Besoin',t:b[2],d:b[3],k:norm(b[2]+' '+b[3]+' '+b[4]),go:'bes:'+b[0]});
  const C=window.ELYRA_CONTENT||{},cats=Object.fromEntries(C.cats||[]);
  for(const m of C.meds||[])L.push({type:'Séance',t:G(m.t),d:G(m.d||''),k:norm(m.t+' '+(m.d||'')+' '+(cats[m.c]||'')),go:'med:'+m.k});
  if(window.ElyraMesMeds&&window.ElyraMesMeds.p30)for(const [k,n] of window.ElyraMesMeds.p30())L.push({type:'Programme',t:n,d:'Programme de 30 jours',k:norm('programme 30 jours '+n),go:'p30:'+k});
  const MM=window.ElyraMesMeds;if(MM&&MM.acu)for(const [k,n] of MM.acu())L.push({type:'Vidéo',t:'Acupression · '+n,d:'Vidéo de démonstration et points à presser',k:norm('acupression video points presser massage '+n),go:'acu:'+k});
  const R=window.ElyraRecettes&&window.ElyraRecettes.R||[];for(const r of R)L.push({type:'Recette',t:r[1],d:(r[3]+r[4])+' min',k:norm(r[1]+' recette '+String(r[6]||'')+' '+(r[7]||[]).map(x=>x[0]).join(' ')),go:'rec:'+r[0]});
  return L}
let IDX=null;
function chercher(q){const w=norm(q).split(/\s+/).filter(x=>x.length>1);if(!w.length)return [];IDX=IDX||index();
  const sc=x=>{let s=0;for(const m of w){if(!x.k.includes(m))return 0;s+=norm(x.t).includes(m)?3:1}return s+(x.type==='Rubrique'?2:0)};
  return IDX.map(x=>[sc(x),x]).filter(a=>a[0]).sort((a,b)=>b[0]-a[0]).slice(0,14).map(a=>a[1])}
function ouvrir(go){if(go.startsWith('bes:'))return besoin(go.slice(4));
  if(go.startsWith('gr:')){if(window.ElyraGrandir)window.ElyraGrandir.ouvrir(go.slice(3));return}
  if(go==='sos'){const b=document.getElementById('sosOpen');if(b)b.click();return}
  if(go.startsWith('sgo:'))return sante(go.slice(4));
  if(go.startsWith('med:'))return A.doEx(go);
  if(go.startsWith('p30:')){if(window.ElyraMesMeds)window.ElyraMesMeds.ouvrirP30(go.slice(4));return}
  if(go.startsWith('acu:')){if(window.ElyraMesMeds)window.ElyraMesMeds.ouvrirAcu(go.slice(4));return}
  if(go.startsWith('rec:'))return sante('rec',()=>window.ElyraRecettes&&window.ElyraRecettes.open(go.slice(4)));
  location.hash=go}
function afficher(){const q=$('#moiQ').value,box=$('#moiRes'),hubs=$('#moiHubs');if(!box)return;const R=chercher(q);
  if(!q.trim()){box.hidden=true;hubs.hidden=false;return}
  hubs.hidden=true;box.hidden=false;
  box.innerHTML=R.length?R.map((x,i)=>`<button class="moi-r" data-mr="${i}"><small>${esc(x.type)}</small><b>${esc(x.t)}</b><span>${esc(x.d)}</span></button>`).join('')
   :`<p class="sub">Rien trouvé pour « ${esc(q)} ». Essaie un autre mot, par exemple : sommeil, tension, recette, analyses.</p>`;
  box._r=R}
document.addEventListener('input',e=>{if(e.target.id==='moiQ')afficher()});
document.addEventListener('click',e=>{const b=e.target.closest('#moiRes [data-mr]');if(!b)return;const x=$('#moiRes')._r[+b.dataset.mr];if(!x)return;
  if(x.go.startsWith('bes:')){$('#moiQ').value='';return ouvrir(x.go)}if($('#moiQ').value){$('#moiQ').value='';afficher()}ouvrir(x.go)});
window.ElyraRecherche={chercher,ouvrir,besoin,BES};
})();
