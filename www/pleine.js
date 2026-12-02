/* ELYRA — Pleine conscience en 8 semaines, inspiré de la MBSR (Jon Kabat-Zinn) et de la MBCT (Segal, Williams, Teasdale).
   Chaque semaine : un thème, une pratique guidée (environ 6 jours sur 7), une pratique du quotidien,
   et parfois un petit carnet. L'espace de respiration de 3 minutes reste toujours à portée de main.
   Ce n'est pas le programme officiel (en groupe, avec un instructeur formé) : c'est un parcours personnel qui s'en inspire.
   Données : ST.prof.p8 = {w, start, prat:{'w|jour':1}, log:[{t,w,note}], agre:[], desa:[], nourr:[], raisons, choix, q:{}, rem:{on,h}} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G,setP}=A;
const P=()=>{const p=A.st().prof;if(!p.p8||typeof p.p8!=='object')p.p8={};const x=p.p8;if(typeof x.w!=='number')x.w=0;
  if(!x.prat||typeof x.prat!=='object')x.prat={};for(const k of ['log','agre','desa','nourr'])if(!Array.isArray(x[k]))x[k]=[];
  if(!x.q||typeof x.q!=='object')x.q={};if(typeof x.raisons!=='string')x.raisons='';if(typeof x.choix!=='string')x.choix='';if(!x.rem)x.rem={on:false,h:'08:30'};return x};
const toast=m=>{try{A.toast(m)}catch(e){}};
const LN=()=>{try{return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications||null}catch(e){return null}};
const dk=t=>{const x=new Date(t);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const MED=k=>((window.ELYRA_CONTENT||{}).meds||[]).find(m=>m.k===k);
/* [titre, thème, pratiques guidées [[séance, rythme]], pratique du quotidien, carnet, question de la semaine] */
const W=[
 ['Sortir du pilote automatique',
  ["On passe une grande partie de la journée en pilote automatique : on mange sans goûter, on marche sans sentir ses pieds, on pense au repas de demain en prenant sa douche. Ce n'est pas un problème en soi, mais c'est souvent là que l'anxiété et les ruminations s'installent, sans qu'on s'en rende compte.",
   "Cette semaine, on apprend simplement à remarquer. Revenir au moment présent, avec curiosité. Rien à réussir, rien à changer."],
  [['pc_raisin','une fois, pour commencer'],['pc_scan','6 jours sur 7']],
  "Choisis une activité de tous les jours (te brosser les dents, ta douche, ton premier café) et fais-la chaque jour en y étant vraiment : les sensations, les gestes, les odeurs.",null,
  "Qu'as-tu remarqué pendant le scan du corps, ou pendant ton activité du quotidien ?"],
 ['Vivre dans sa tête',
  ["Pendant le scan, tu as sûrement remarqué combien l'esprit part : il commente, il juge, il s'impatiente. « Je n'y arrive pas », « ça ne sert à rien ». C'est normal : c'est ce que font les esprits.",
   "Cette semaine, on apprend à revenir, encore et encore, au corps et au souffle. Et on remarque les moments agréables, souvent oubliés quand on est {anxieux|anxieuse}."],
  [['pc_scan','3 jours'],['pc_souffle','3 jours']],
  "Chaque jour, remarque un moment agréable, même petit, pendant qu'il se passe. Note-le ensuite dans le carnet : la situation, ce que ton corps ressentait, tes pensées, tes émotions.",'agre',
  "Qu'as-tu découvert en notant les moments agréables ?"],
 ['Rassembler l\'esprit dispersé',
  ["Le corps est toujours dans le présent, même quand l'esprit est ailleurs. Le mouvement en pleine conscience et la marche sont de bonnes portes d'entrée, surtout quand rester {assis|assise} est difficile.",
   "Cette semaine, tu découvres aussi l'espace de respiration de 3 minutes : un petit outil à emporter partout, plusieurs fois par jour."],
  [['pc_mouvement','3 jours'],['pc_marche','3 jours'],['pc_er3','3 fois par jour, à heures fixes']],
  "Chaque jour, remarque un moment désagréable pendant qu'il se passe, et note-le dans le carnet : la situation, le corps, les pensées, les émotions. Pas pour le changer : pour le connaître.",'desa',
  "Qu'as-tu remarqué dans ton corps pendant les moments désagréables ?"],
 ['Reconnaître l\'aversion',
  ["Quand quelque chose est désagréable, on veut le faire partir : lutter, éviter, ruminer pour trouver une solution. Ce réflexe, l'aversion, est naturel. Mais il entretient souvent l'anxiété au lieu de l'apaiser.",
   "Cette semaine, on apprend à reconnaître ce mouvement de recul, dans le corps et dans les pensées, sans le juger."],
  [['pc_assise','6 jours sur 7'],['pc_er3','3 fois par jour, et chaque fois que ça devient difficile']],
  "Quand tu remarques que tu veux que les choses soient autrement, fais un espace de respiration. Commence par observer ce qui est là, avant de décider quoi faire.",null,
  "Qu'est-ce qui déclenche chez toi l'envie de fuir ou de lutter ? Comment ça se sent dans ton corps ?"],
 ['Laisser être',
  ["Accueillir, ce n'est pas se résigner ni aimer ce qui fait mal. C'est reconnaître que c'est déjà là, et arrêter de lutter un instant. Souvent, c'est la lutte elle-même qui épuise le plus.",
   "Cette semaine, on s'entraîne à rester avec une petite difficulté, en respirant avec elle. On commence toujours léger."],
  [['pc_difficile','6 jours sur 7'],['pc_er3','3 fois par jour, et face au difficile']],
  "Quand une difficulté se présente, fais un espace de respiration, puis demande-toi : « Est-ce que je peux le laisser être, juste un moment ? »",null,
  "Qu'est-ce qui a changé, même un peu, quand tu as arrêté de lutter ?"],
 ['Les pensées ne sont pas des faits',
  ["Les pensées anxieuses se présentent comme des vérités : « ça va mal se passer », « je n'y arriverai pas ». Pourtant, ce sont des événements de l'esprit, qui changent avec la fatigue, l'humeur, le stress.",
   "Cette semaine, on apprend à les regarder passer, à les nommer, et à prendre un peu de distance."],
  [['pc_pensees','6 jours sur 7'],['pc_er3','3 fois par jour']],
  "Quand une pensée te serre, dis-toi : « Je remarque que j'ai la pensée que… ». Tu peux aussi l'écrire : sur le papier, elle prend souvent une autre taille.",null,
  "Quelle pensée revient le plus souvent ? Que se passe-t-il quand tu la regardes comme une pensée ?"],
 ['Prendre soin de moi',
  ["L'anxiété pousse souvent à abandonner ce qui fait du bien pour se concentrer sur ce qui inquiète. Peu à peu, la journée se remplit de ce qui vide, et se vide de ce qui recharge.",
   "Cette semaine, on regarde ce qui te nourrit et ce qui t'épuise, et on cultive la bienveillance envers toi."],
  [['pc_bienveillance','3 jours'],['pc_assise','3 jours'],['pc_er3','chaque fois que tu en as besoin']],
  "Fais la liste de tes activités d'une journée ordinaire, et note pour chacune si elle te nourrit ou t'épuise. Puis choisis un petit geste nourrissant à ajouter chaque jour.",'nourr',
  "Quel petit geste nourrissant as-tu ajouté ? Qu'est-ce qu'il a changé ?"],
 ['Garder l\'élan',
  ["Ces huit semaines ne sont pas une fin, mais un début. Ce qui compte maintenant, c'est de garder une pratique simple, qui te ressemble, et de savoir pourquoi tu la gardes.",
   "Cette semaine, tu choisis ta pratique pour la suite, et tu notes tes raisons. Ton plan si ça revient peut aussi en profiter."],
  [['pc_final','une fois'],['pc_er3','chaque jour']],
  "Choisis la pratique que tu veux garder, même courte, et le moment de la journée où tu la feras.",'raisons',
  "Qu'est-ce que tu emportes de ce parcours ?"]];
let ui={after:false,carnet:false};

function days(w){const p=P();return Object.keys(p.prat).filter(k=>k.startsWith(w+'|')).length}
function render(){const box=$('#p8Box');if(!box)return;const p=P(),w=Math.min(p.w,7),[t,th,pr,inf,car,q]=W[w],n=days(w),today=!!p.prat[w+'|'+dk(Date.now())];
  box.innerHTML=`<div class="card flat"><div class="row between" style="align-items:center;gap:10px"><div><b>L'espace de respiration</b><small class="sub" style="display:block">3 minutes, n'importe quand</small></div><button class="main sm" style="margin:0" data-p8="med:pc_er3">Respirer</button></div></div>
  <div class="p8-w mt" role="list" aria-label="Les 8 semaines">${W.map((x,i)=>`<button role="listitem" class="${i<w?'ok':i===w?'on':''}" data-p8="voir:${i}" aria-label="Semaine ${i+1} : ${esc(x[0])}${i<w?', faite':i===w?', en cours':''}">${i<w?'✓':i+1}</button>`).join('')}</div>
  <div class="card mt"><span class="tag">Semaine ${w+1} sur 8</span><h2 class="mt">${esc(t)}</h2>${th.map(x=>`<p>${esc(G(x))}</p>`).join('')}</div>
  <div class="card"><h3>Ma pratique guidée</h3>${pr.map(([k,r])=>{const m=MED(k);return m?`<div class="p8-pr"><span><b>${esc(G(m.t))}</b><small>${esc(r)}</small></span><button class="ghost sm" style="margin:0" data-p8="med:${k}">Écouter</button></div>`:''}).join('')}
   <div class="p8-d" aria-label="${n} jour${n>1?'s':''} de pratique cette semaine">${[0,1,2,3,4,5,6].map(i=>`<i class="${i<n?'ok':''}"></i>`).join('')}</div>
   <p class="note">${n?`${n} jour${n>1?'s':''} de pratique cette semaine.`:'Pas encore de pratique cette semaine.'} ${esc(G("Un jour manqué n'efface rien : tu reprends simplement le lendemain."))}</p>
   ${today?`<p class="sub mt">✓ Pratique notée aujourd'hui.</p>`:`<button class="ghost mt" data-p8="fait">J'ai pratiqué aujourd'hui</button>`}
   ${ui.after?`<form id="p8Note" class="mt"><label class="f">Ce que j'ai remarqué (facultatif)<textarea id="p8NoteT" maxlength="500"></textarea></label><div class="row mt"><button class="main">Noter</button><button type="button" class="ghost" data-p8="nonote">Passer</button></div></form>`:''}</div>
  <div class="card"><h3>Au quotidien</h3><p>${esc(G(inf))}</p>${car?carnetHTML(car):''}</div>
  <div class="card"><h3>Ma question de la semaine</h3><p class="sub">${esc(G(q))}</p><textarea id="p8Q" maxlength="1500" aria-label="Ma réponse">${esc(p.q[w]||'')}</textarea><p class="note" id="p8Qm">Enregistré automatiquement.</p></div>
  <div class="row mt">${w<7?`<button class="${n>=5?'main':'ghost'}" data-p8="suite">Passer à la semaine ${w+2}</button>`:''}${w>0?`<button class="ghost" data-p8="recul">Revenir à la semaine ${w}</button>`:''}</div>
  ${w>=6?`<a class="card flat rp-link mt" href="#rechute"><b>Mon plan si ça revient</b><small>Ajoute-y ce qui t'aide dans ce parcours.</small></a>`:''}
  <div class="card mt"><h3>Mon rappel quotidien</h3><div class="sw rem"><label style="display:flex;gap:10px;align-items:center;flex:1"><input type="checkbox" id="p8RemOn" ${p.rem.on?'checked':''}><span>Me rappeler ma pratique à</span></label><input type="time" id="p8RemH" value="${esc(p.rem.h)}" aria-label="Heure du rappel"></div>${LN()?'':'<p class="note">Le rappel fonctionne dans l\'appli Android.</p>'}</div>
  <details class="card"><summary><b>À propos de ce parcours</b></summary>
   <p>${esc("Ce parcours s'inspire de la réduction du stress basée sur la pleine conscience (MBSR, Jon Kabat-Zinn) et de la thérapie cognitive basée sur la pleine conscience (MBCT, Segal, Williams et Teasdale). Ce n'est pas le programme officiel, qui se suit en groupe avec un instructeur formé.")}</p>
   <p>${esc("La MBCT est recommandée pour prévenir les rechutes dépressives. Pour l'anxiété et le stress, la pleine conscience aide aussi, surtout pratiquée régulièrement, un peu chaque jour.")}</p>
   <p>${esc(G("Pendant une crise d'angoisse, utilise plutôt le SOS. Si une pratique fait remonter quelque chose de trop lourd, arrête-la, ouvre les yeux, sens tes pieds sur le sol, et parles-en à un professionnel. Danger immédiat : 112."))}</p></details>`}
function carnetHTML(c){const p=P();
  if(c==='agre'||c==='desa'){const L=p[c].filter(x=>x.w===p.w),lab=c==='agre'?'agréable':'désagréable';
    return `<h3 class="mt2">Mon carnet des moments ${lab}s</h3>${L.length?`<ul class="an-list">${L.slice(-7).map(x=>`<li><span>${esc(x.sit)}<small class="sub"> · ${esc([x.corps,x.pens,x.emo].filter(Boolean).join(' · '))}</small></span></li>`).join('')}</ul>`:''}
     ${ui.carnet?`<form id="p8Car" class="mt"><label class="f">La situation<input id="p8Sit" maxlength="140" autocomplete="off"></label><label class="f mt">Dans mon corps<input id="p8Corps" maxlength="140" autocomplete="off"></label>
      <label class="f mt">Mes pensées<input id="p8Pens" maxlength="140" autocomplete="off"></label><label class="f mt">Mes émotions<input id="p8Emo" maxlength="140" autocomplete="off"></label>
      <div class="row mt"><button class="main">Noter</button><button type="button" class="ghost" data-p8="nocar">Annuler</button></div></form>`:`<button class="ghost mt" data-p8="car">Noter un moment ${lab}</button>`}`}
  if(c==='nourr'){const L=p.nourr;
    return `<h3 class="mt2">Ce qui me nourrit, ce qui m'épuise</h3>${L.length?`<ul class="an-list">${L.map((x,i)=>`<li><span>${x.v>0?'🌱':'🪫'} ${esc(x.txt)}</span><button class="ghost sm" style="margin:0" data-p8="delN:${i}" aria-label="Retirer">✕</button></li>`).join('')}</ul>`:''}
     <form id="p8Nour" class="mt"><label class="f">Une activité de ma journée<input id="p8NourT" maxlength="100" autocomplete="off" placeholder="Ex. le trajet du matin"></label><div class="row mt"><button class="ghost" data-v="1">🌱 Me nourrit</button><button class="ghost" data-v="-1">🪫 M'épuise</button></div></form>`}
  if(c==='raisons')return `<h3 class="mt2">Ma pratique pour la suite</h3><input id="p8Choix" maxlength="160" value="${esc(p.choix)}" placeholder="Ex. l'espace de respiration chaque matin" aria-label="Ma pratique pour la suite">
     <h3 class="mt2">Mes raisons de continuer</h3><textarea id="p8Rais" maxlength="1000" placeholder="Ce qui compte pour moi…" aria-label="Mes raisons">${esc(p.raisons)}</textarea>`;
  return ''}
async function rappel(){const ln=LN();if(!ln)return;const r=P().rem;try{await ln.cancel({notifications:[{id:43000}]});if(!r.on||!r.h)return;
  let q=await ln.checkPermissions();if(q.display!=='granted')q=await ln.requestPermissions();if(q.display!=='granted')return;const [a,b]=r.h.split(':').map(Number);
  await ln.schedule({notifications:[{id:43000,title:'Pleine conscience',body:'Ta pratique du jour t\'attend. Quelques minutes, juste pour toi.',schedule:{on:{hour:a,minute:b},allowWhileIdle:true},extra:{go:'pleine'}}]})}catch(e){}}
function marquer(){setP(()=>{const p=P();if(!p.start)p.start=Date.now();p.prat[p.w+'|'+dk(Date.now())]=1})}
document.addEventListener('click',e=>{const b=e.target.closest('#p8Box [data-p8]');if(!b)return;const s=b.dataset.p8,i=s.indexOf(':'),a=i<0?s:s.slice(0,i),x=i<0?'':s.slice(i+1);
  if(a==='med'){if(x!=='pc_er3'){marquer();ui.after=true;render()}A.doEx('med:'+x);return}
  if(a==='fait'){marquer();ui.after=true;toast('Noté. Bravo pour ce moment.');render();return}
  if(a==='nonote'){ui.after=false;return render()}
  if(a==='car'){ui.carnet=true;render();setTimeout(()=>{const f=$('#p8Sit');f&&f.focus()},50);return}
  if(a==='nocar'){ui.carnet=false;return render()}
  if(a==='delN'){setP(()=>{P().nourr.splice(+x,1)});return render()}
  if(a==='suite'){setP(()=>{const p=P();p.w=Math.min(7,p.w+1)});ui.after=ui.carnet=false;toast('Semaine '+(P().w+1)+' : '+W[P().w][0]);render();window.scrollTo(0,0);return}
  if(a==='recul'){setP(()=>{const p=P();p.w=Math.max(0,p.w-1)});ui.after=ui.carnet=false;render();window.scrollTo(0,0);return}
  if(a==='voir'){const n=+x;if(n===P().w)return;setP(()=>{P().w=n});ui.after=ui.carnet=false;render();window.scrollTo(0,0)}});
document.addEventListener('submit',e=>{const id=e.target.id;if(!['p8Note','p8Car','p8Nour'].includes(id))return;e.preventDefault();
  if(id==='p8Note'){const t=$('#p8NoteT').value.trim();if(t)setP(()=>{const p=P();p.log.push({t:Date.now(),w:p.w,note:t.slice(0,500)});p.log=p.log.slice(-300)});ui.after=false;render();return}
  if(id==='p8Car'){const sit=$('#p8Sit').value.trim();if(!sit){toast('Note au moins la situation.');return}const c=W[P().w][4];
    setP(()=>{const p=P();p[c].push({t:Date.now(),w:p.w,sit:sit.slice(0,140),corps:$('#p8Corps').value.trim().slice(0,140),pens:$('#p8Pens').value.trim().slice(0,140),emo:$('#p8Emo').value.trim().slice(0,140)});p[c]=p[c].slice(-100)});ui.carnet=false;toast('Noté dans ton carnet.');render();return}
  if(id==='p8Nour'){const t=$('#p8NourT').value.trim();const v=+((e.submitter&&e.submitter.dataset.v)||1);if(!t)return;setP(()=>{const p=P();p.nourr.push({t:t.slice(0,100),v:v<0?-1:1});p.nourr=p.nourr.slice(-40)});render();const f=$('#p8NourT');f&&f.focus()}});
let qt;document.addEventListener('input',e=>{const id=e.target.id;if(!['p8Q','p8Rais','p8Choix'].includes(id))return;clearTimeout(qt);qt=setTimeout(()=>{setP(()=>{const p=P();if(id==='p8Q')p.q[p.w]=e.target.value.slice(0,1500);else if(id==='p8Rais')p.raisons=e.target.value.slice(0,1000);else p.choix=e.target.value.slice(0,160)});const m=$('#p8Qm');if(m&&id==='p8Q')m.textContent='Enregistré.'},500)});
document.addEventListener('change',e=>{if(e.target.id==='p8RemOn'){setP(()=>{P().rem.on=e.target.checked});rappel();if(e.target.checked)toast('Rappel activé.')}
  if(e.target.id==='p8RemH'){setP(()=>{P().rem.h=e.target.value});rappel()}});
addEventListener('hashchange',()=>{if(location.hash==='#pleine'){ui.after=ui.carnet=false;render()}});
setTimeout(()=>{if(location.hash==='#pleine')render()},300);
function info(){const p=P(),st=p.w>0||Object.keys(p.prat).length>0;return {n:p.w+(p.w===7&&days(7)>0?1:0),tot:8,started:st}}
window.ElyraPleine={render,info,W,rappel};
})();
