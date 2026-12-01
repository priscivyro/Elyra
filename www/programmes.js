/* ELYRA — Santé & Équilibre : Mes programmes bien-être (7 jours chacun), qui s'appuient sur les exercices existants.
   Chaque jour : une action simple, un exercice de l'appli, une case « fait », un mot sur le ressenti. Bilan à la fin.
   Données : ST.prof.sante.prog = {k:{done:{jour:{t,r}}, bilan}} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,$$,esc,G,setP,doEx}=A;
const P=[
 ['energie','Retrouver son énergie',"Une semaine pour remettre doucement de l'élan dans tes journées, sans forcer.","Mieux repérer ce qui te recharge et ce qui te vide, et installer de petites habitudes qui redonnent de l'énergie.",[
  ['Observer ton énergie',"Note ton énergie trois fois aujourd'hui (matin, midi, soir) dans « Noter ma journée ».",'med:minute'],
  ['La lumière du matin',"Sors ou mets-toi près d'une fenêtre 10 minutes dans l'heure qui suit ton réveil.",'med:matin'],
  ['Bouger un peu',"Marche 10 minutes, idéalement après un repas.",'med:marche'],
  ['Un petit-déjeuner qui tient',"Ajoute une protéine à ton petit-déjeuner (yaourt, œuf, skyr…).",'rec:pdj2'],
  ['Les pauses qui rechargent',"Prends 2 vraies pauses de 3 minutes, sans écran.",'med:pause'],
  ['Le corps qui se réveille',"Fais quelques étirements doux le matin.",'med:yogamatin'],
  ['Bilan',"Qu'est-ce qui t'a le plus redonné d'énergie cette semaine ?",'']]],
 ['dormir','Mieux dormir',"Sept soirs pour préparer un sommeil plus apaisé.","Construire une routine du soir rassurante et réduire les ruminations au coucher.",[
  ['Un horaire régulier',"Choisis une heure de lever fixe pour la semaine, même le week-end.",'med:soir'],
  ['La lumière du soir',"Une heure avant de dormir, baisse les lumières et les écrans.",'med:relax'],
  ['Vider sa tête',"Écris tes pensées et ta liste du lendemain avant de te coucher.",'med:penseeslit'],
  ['Le corps qui se pose',"Fais le scan du corps pour dormir une fois couchée.",'med:scandodo'],
  ['Une boisson douce',"Remplace le café de l'après-midi par une tisane.",'med:tisane'],
  ['Si tu te réveilles',"Écoute la séance des réveils nocturnes si tu te réveilles cette nuit.",'med:reveil'],
  ['Bilan',"Qu'est-ce qui a le plus aidé ton sommeil ?",'']]],
 ['tensions','Apaiser les tensions physiques',"Une semaine courte pour relâcher le corps. Pour aller plus loin, le programme « Relâcher le corps anxieux » en 30 jours est dans Moi.","Repérer et relâcher les tensions des épaules, de la mâchoire et du dos.",[
  ['État des lieux',"Fais l'état des lieux du corps et note la zone la plus tendue.",'med:rc_etat'],
  ['La mâchoire',"Dents séparées, langue posée : rappelle-toi ce geste 5 fois aujourd'hui.",'med:rc_machoire'],
  ['Les trapèzes',"Fais les gestes doux pour les trapèzes.",'med:rc_trapezes'],
  ['Le dos',"Lève-toi et bouge toutes les heures si tu es assise longtemps.",'med:rc_omoplates'],
  ['Relâcher tout le corps',"Essaie la relaxation musculaire progressive.",'med:jacobsonexpress'],
  ['Récupérer',"Offre-toi 5 minutes de vraie récupération ce soir.",'med:rc_recup'],
  ['Bilan',"Quelle zone s'est le plus apaisée ?",'']]],
 ['digestion','Améliorer son confort digestif',"Une semaine d'observation douce de ta digestion, sans régime strict.","Mieux comprendre ce qui aide ton ventre : rythme des repas, stress, aliments, sans conclure trop vite.",[
  ['Observer',"Note ta digestion du jour dans « Noter ma journée ».",''],
  ['Manger posément',"Prends au moins 20 minutes pour un repas, assise, sans écran.",'med:respi'],
  ['Le journal des repas',"Note tes repas d'aujourd'hui dans « Scanner mes repas ».",''],
  ['Le stress et le ventre',"Fais une respiration lente avant le repas du soir.",'br:coh'],
  ['Bouger après manger',"Marche 10 minutes après un repas.",'med:marche'],
  ['Une recette douce',"Essaie une recette du filtre « Digestif ».",'rec:dej4'],
  ['Bilan',"Qu'as-tu remarqué sur ton ventre cette semaine ? Si des douleurs, du sang ou une perte de poids apparaissent, consulte un médecin.",'']]],
 ['alimentation','Rééquilibrer son alimentation',"Une semaine de petits pas, sans interdits.","Composer des repas plus équilibrés, avec plaisir et sans restriction.",[
  ['L\'assiette équilibrée',"À un repas, vise : la moitié de légumes, un quart de protéines, un quart de féculents.",'rec:dej1'],
  ['Les protéines',"Ajoute une source de protéines à chaque repas aujourd'hui.",'rec:pdj4'],
  ['Les fibres',"Ajoute un fruit ou un légume de plus que d'habitude.",'rec:col1'],
  ['Boire',"Vise 6 à 8 verres d'eau, note-les dans « Noter ma journée ».",''],
  ['Préparer à l\'avance',"Génère un menu de la semaine et ta liste de courses.",''],
  ['Le plaisir',"Savoure un aliment que tu aimes, lentement, sans culpabilité.",'col4'],
  ['Bilan',"Quel petit changement veux-tu garder ?",'']]],
 ['peri','Accompagner la périménopause',"Une semaine pour mieux comprendre ce que ton corps traverse, et te soutenir.","Suivre tes symptômes, soutenir ton sommeil et ton humeur, et savoir quand en parler à ton médecin.",[
  ['Suivre sans juger',"Note tes ressentis du jour dans « Mon cycle & mes hormones ».",''],
  ['Le sommeil',"Garde la chambre fraîche et une routine du soir.",'med:longdodo'],
  ['Les bouffées de chaleur',"Repère ce qui les déclenche (chaleur, alcool, épices, stress) sans tout supprimer.",'br:coh'],
  ['Les os et les muscles',"Bouge 20 minutes : marche rapide ou renforcement doux.",'med:yogachaise'],
  ['L\'humeur',"Prends un moment de calme pour toi.",'med:douceur'],
  ['L\'assiette',"Pense calcium, protéines et oméga-3 (recettes « Ménopause »).",'rec:din5'],
  ['Bilan',"Note tes questions pour ton ou ta gynécologue : des traitements existent, parles-en.",'']]],
 ['meno','Mieux vivre la ménopause',"Sept jours pour prendre soin de toi à cette étape de la vie.","Apaiser les symptômes du quotidien et prendre soin de ton corps sur le long terme.",[
  ['Faire le point',"Note tes ressentis du jour (bouffées, sommeil, humeur).",''],
  ['Rafraîchir',"Prépare une routine fraîcheur : vêtements en couches, eau, respiration lente.",'br:coh'],
  ['Dormir mieux',"Écoute « Glisser vers le sommeil » ce soir.",'med:longdodo'],
  ['Bouger pour ses os',"Marche 20 à 30 minutes, ou du renforcement doux.",'med:marche'],
  ['La confiance',"Prends un moment pour toi et ce que tu aimes.",'med:estime'],
  ['L\'assiette',"Une recette riche en calcium et en protéines.",'rec:din2'],
  ['Bilan',"Un saignement après la ménopause doit toujours être montré à un médecin. Quelles questions veux-tu poser lors de ta prochaine consultation ?",'']]],
 ['habitudes','Installer des habitudes durables',"Une semaine pour apprendre à installer une habitude qui tienne.","Choisir une petite habitude, l'accrocher à ton quotidien et la garder sans pression.",[
  ['Choisir petit',"Choisis UNE habitude minuscule (par exemple : 1 minute de respiration après le café).",'med:minute'],
  ['L\'accrocher',"Associe-la à quelque chose que tu fais déjà chaque jour.",''],
  ['La rendre agréable',"Ajoute un petit plaisir : une musique, une tasse de thé.",'snd'],
  ['Les obstacles',"Prévois quoi faire si tu oublies : « si je n'ai pas pu, je la fais le soir ».",''],
  ['La célébrer',"Félicite-toi à chaque fois, même pour une minute.",''],
  ['Être douce avec soi',"Un jour raté n'efface rien : on reprend simplement.",'med:douceur'],
  ['Bilan',"Ton habitude a-t-elle trouvé sa place ? Faut-il la rendre plus petite ?",'']]],
 ['securite','Retrouver sa sécurité',"Une semaine pour renforcer ta sensation de sécurité intérieure.","Retrouver des appuis concrets quand l'angoisse monte, et les rendre familiers.",[
  ['Les appuis du corps',"Fais l'ancrage par les pieds.",'med:ancragepieds'],
  ['Les sens',"Essaie l'ancrage 5-4-3-2-1.",'med:ancrage54321'],
  ['Ton lieu sûr',"Écoute « Ma sécurité intérieure ».",'med:longsecu'],
  ['Ton kit',"Complète ton kit de secours personnel (Moi › Kit).",''],
  ['Les personnes ressources',"Ajoute une ou deux personnes de confiance à ton kit.",''],
  ['La respiration douce',"Essaie l'expiration prolongée, sans forcer.",'med:expiration'],
  ['Bilan',"Quel appui veux-tu garder pour les jours difficiles ?",'']]]];
const RS=[['bien','Ça m\'a fait du bien'],['pareil','Neutre'],['dur','C\'était difficile']];
const S=()=>{const s=A.st().prof.sante;if(!s.prog)s.prog={};return s};
let ui={k:null};
function exLink(x){if(!x)return '';if(x.startsWith('rec:'))return `<button class="ghost mt" data-pgrec="${x.slice(4)}">Voir la recette</button>`;if(x==='snd')return `<a class="btn ghost mt" href="#calme">Ouvrir les sons et musiques</a>`;if(x==='col4')return `<button class="ghost mt" data-pgrec="col4">Voir l'idée gourmande</button>`;return `<button class="ghost mt" data-pgex="${x}">Faire l'exercice</button>`}
function render(){const box=$('#santeBox');if(!box)return;const s=S();
  if(!ui.k){box.innerHTML=`<button class="ghost" data-pg="hub">← Santé & Équilibre</button><div class="card mt nu-top"><h2>Mes programmes</h2><p class="sub">7 jours chacun, à ton rythme. Tu peux en suivre plusieurs, faire une pause et reprendre.</p></div>
    <div class="rc-list">${P.map(p=>{const n=Object.keys((s.prog[p[0]]||{}).done||{}).length;return `<button class="rc-c" data-pgk="${p[0]}"><span class="rc-cov rc-${['dej','din','pdj','col'][P.indexOf(p)%4]}" aria-hidden="true"></span><span><b>${esc(p[1])}</b><small>${n?n+' jour'+(n>1?'s':'')+' sur 7':'7 jours'} · ${esc(G(p[2])).slice(0,70)}…</small></span></button>`}).join('')}</div>
    <p class="note">Le programme « Relâcher le corps anxieux » (30 jours) reste dans Moi, et les programmes anxiété dans « Apprivoiser l'anxiété ».</p>`;return}
  const p=P.find(x=>x[0]===ui.k),st=s.prog[p[0]]||{done:{}},nd=Object.keys(st.done).length;
  box.innerHTML=`<button class="ghost" data-pg="liste">← Mes programmes</button>
   <div class="card mt nu-top"><h2>${esc(p[1])}</h2><p>${esc(G(p[2]))}</p><p class="mt"><b>Objectif :</b> ${esc(G(p[3]))}</p>
    <div class="pg-bar mt" aria-label="${nd} jours sur 7"><i style="width:${Math.round(nd/7*100)}%"></i></div><p class="sub">${nd} jour${nd>1?'s':''} sur 7</p></div>
   ${p[4].map(([t,a,x],i)=>{const d=st.done[i+1];return `<div class="card pg-j${d?' fait':''}"><span class="tag lav">Jour ${i+1}</span><h3 class="mt">${esc(G(t))}</h3><p>${esc(G(a))}</p>${exLink(x)}
     ${i<6?`<div class="row chips mt">${RS.map(([k,n])=>`<button data-pgr="${i+1}" data-v="${k}" aria-pressed="${d&&d.r===k}">${n}</button>`).join('')}</div>`
      :`<textarea class="mt" id="pgBilan" maxlength="800" placeholder="Ton bilan, en quelques mots…">${esc(st.bilan||'')}</textarea><button class="main mt" data-pg="bilan">Enregistrer mon bilan</button>`}
     ${d?'<p class="sub mt">✓ Fait</p>':''}</div>`}).join('')}`}
document.addEventListener('click',e=>{const b=e.target.closest('#santeBox [data-pg],#santeBox [data-pgk],#santeBox [data-pgr],#santeBox [data-pgex],#santeBox [data-pgrec]');if(!b)return;const d=b.dataset;
  if(d.pgk){ui.k=d.pgk;render();window.scrollTo(0,0);return}
  if(d.pgex){doEx(d.pgex);return}
  if(d.pgrec){window.ElyraSante&&window.ElyraSante.render('rec');const r=window.ElyraRecettes;r&&r.open(d.pgrec);return}
  if(d.pgr){setP(()=>{const s=S(),k=ui.k;s.prog[k]=s.prog[k]||{done:{}};s.prog[k].done[d.pgr]={t:Date.now(),r:d.v}});A.addItem({kind:'pratique',ex:'sprog:'+ui.k,label:'Programme : '+P.find(x=>x[0]===ui.k)[1],min:5});render();return}
  const a=d.pg;if(a==='hub'){ui.k=null;window.ElyraSante&&window.ElyraSante.render('hub')}else if(a==='liste'){ui.k=null;render()}
  else if(a==='bilan'){const t=$('#pgBilan').value.trim();setP(()=>{const s=S(),k=ui.k;s.prog[k]=s.prog[k]||{done:{}};s.prog[k].bilan=t.slice(0,800);s.prog[k].done[7]={t:Date.now(),r:'bilan'}});render()}});
window.ElyraProgrammes={render:k=>{if(k!==undefined)ui.k=k;render()},P};
})();
