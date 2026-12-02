/* ELYRA — Mes pensées sur l'inquiétude : outils inspirés de la thérapie métacognitive (Adrian Wells).
   Dans l'anxiété généralisée, ce qui entretient l'inquiétude, ce sont souvent les croyances SUR l'inquiétude :
   « je ne peux pas l'arrêter », « elle est dangereuse », ou au contraire « elle me protège ».
   Ici : noter ses croyances (pas un test), les mettre à l'épreuve par de petites expériences,
   entraîner son attention (ATT) et s'exercer à regarder ses pensées sans s'en mêler.
   Données : ST.prof.meta = {cr:[{t,v:{id:0-100}}], exp:[{id,e,t,av,pred,fin,res,ap}], att:[{t,k,av,ap}]} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G,setP}=A;
const P=()=>{const p=A.st().prof;if(!p.meta||typeof p.meta!=='object')p.meta={};const m=p.meta;for(const k of ['cr','exp','att'])if(!Array.isArray(m[k]))m[k]=[];return m};
const toast=m=>{try{A.toast(m)}catch(e){}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const fr=t=>new Date(t).toLocaleDateString('fr-BE',{day:'numeric',month:'short'});
/* Croyances : [id, groupe, phrase]. Formulations inspirées des travaux de Wells, pas un questionnaire validé. */
const CR=[['inc','neg',"Mes inquiétudes sont incontrôlables, je ne peux pas les arrêter."],
 ['fou','neg',"À force de m'inquiéter, je pourrais perdre le contrôle ou devenir {fou|folle}."],
 ['mal','neg',"M'inquiéter autant pourrait me rendre malade."],
 ['prep','pos',"M'inquiéter m'aide à être {prêt|prête} et à faire face."],
 ['evite','pos',"Si je m'inquiète, j'évite que les mauvaises choses arrivent."],
 ['tiens','pos',"M'inquiéter montre que je tiens aux gens."],
 ['tout','pos',"Je dois tout envisager pour ne pas être {pris|prise} au dépourvu."],
 ['surv','surv',"Je dois surveiller mes pensées ou mon corps pour repérer le danger."]];
const GR={neg:"Ce que je crois de dangereux ou d'incontrôlable",pos:"Ce que je crois d'utile",surv:"La surveillance"};
/* Expériences : [id, croyances visées, titre, consigne, question de prédiction, question du bilan, lien vers un outil] */
const EXP=[
 ['report',['inc'],"Reporter une inquiétude","Aujourd'hui, quand une inquiétude arrive, note-la en une phrase et donne-lui rendez-vous à ton moment d'inquiétude. Puis reprends ce que tu faisais.","Que crois-tu qu'il va se passer ? (ex. « je n'y arriverai pas, elle reviendra sans arrêt »)","As-tu réussi à la mettre de côté, même un peu, même quelques minutes ?",'#inquietude'],
 ['perdre',['inc','fou'],"Essayer de perdre le contrôle","Pendant ton moment d'inquiétude, essaie volontairement de t'inquiéter au maximum pendant 3 à 5 minutes, comme si tu voulais vraiment perdre le contrôle. Observe ce qui se passe réellement. Fais-le un jour où tu te sens plutôt bien.","Qu'est-ce que tu crains qu'il arrive ?","Qu'est-ce qui s'est vraiment passé ? As-tu perdu le contrôle ?",'#inquietude'],
 ['pic',['fou','mal'],"Observer après un pic","La prochaine fois que l'inquiétude est forte, note ce que tu crains qu'elle te fasse (perdre la tête, tomber malade…). Une heure plus tard, reviens noter ce qui s'est vraiment passé.","Qu'est-ce que tu crains que l'inquiétude te fasse ?","Une heure après, qu'est-ce qui s'est vraiment passé ?",''],
 ['jours',['prep','tout'],"Un jour avec, un jour sans","Choisis deux journées assez semblables. Le premier jour, inquiète-toi comme d'habitude. Le second, reporte toutes tes inquiétudes à ton moment d'inquiétude. Compare les deux.","Le jour sans inquiétude, à quel point penses-tu être moins {prêt|prête} ?","Le deuxième jour, étais-tu vraiment moins {prêt|prête} ? Qu'as-tu remarqué ?",'#inquietude'],
 ['semaine',['evite'],"L'inquiétude empêche-t-elle les choses ?","Pendant une semaine, quand tu remarques une inquiétude du type « si je n'y pense pas, il va arriver quelque chose », reporte-la au lieu de la ruminer.","Que crains-tu qu'il arrive si tu ne t'inquiètes pas ?","À la fin de la semaine : est-ce que ce que tu craignais est arrivé plus souvent ?",'#inquietude'],
 ['geste',['tiens'],"Prendre soin autrement","Choisis une personne pour qui tu t'inquiètes. Au lieu de t'inquiéter, fais un geste concret d'attention : un message, un appel, un petit service.","Crains-tu que ton lien soit moins fort si tu t'inquiètes moins ?","Comment ce geste a-t-il été reçu ? Ton lien est-il moins fort ?",''],
 ['dehors',['surv'],"Relâcher la surveillance","Pendant une heure, chaque fois que tu remarques que tu surveilles ton corps ou tes pensées, tourne ton attention vers l'extérieur : ce que tu vois, ce que tu entends.","Que crains-tu de manquer si tu surveilles moins ?","Ton anxiété a-t-elle augmenté, ou diminué ? As-tu manqué quelque chose d'important ?",'med:rc_dehors']];
let ui={cr:null,exp:null,att:null};

function lastCr(){const L=P().cr;return L[L.length-1]}
function top(){const l=lastCr();if(!l)return null;return Object.entries(l.v).sort((a,b)=>b[1]-a[1])[0]}
function render(){const box=$('#mcBox');if(!box)return;if(ui.cr)return crForm(box);if(ui.exp)return expView(box);
  const m=P(),l=lastCr(),f=m.cr[0],t=top(),enc=m.exp.filter(x=>!x.fin),done=m.exp.filter(x=>x.fin);
  const sugg=t&&t[1]>=30?EXP.filter(x=>x[1].includes(t[0])):[];
  box.innerHTML=`<details class="card"><summary><b>Pourquoi les croyances sur l'inquiétude ?</b></summary>
    <p>${esc(G("Tout le monde a des pensées inquiètes. Ce qui fait la différence, c'est ce qu'on en pense. Si on croit qu'on ne peut pas les arrêter, ou qu'elles sont dangereuses, on s'inquiète… de s'inquiéter. Et si on croit qu'elles protègent, on continue à s'inquiéter « pour être {prêt|prête} »."))}</p>
    <p>${esc(G("La thérapie métacognitive, développée par Adrian Wells, aide à revoir ces croyances par l'expérience, et à reprendre la main sur son attention, plutôt qu'à discuter le contenu de chaque inquiétude."))}</p></details>
   <div class="card"><h2>Mes croyances</h2>
    ${l?`<p class="sub">Noté le ${esc(fr(l.t))}${f&&f!==l?`, comparé au ${esc(fr(f.t))}`:''}</p><ul class="mc-cr">${CR.map(([id,,txt])=>{const v=l.v[id]||0,o=f&&f!==l?f.v[id]||0:null;
       return `<li><span>${esc(G(txt))}</span><span class="mc-b"><i style="width:${v}%"></i></span><b>${v} %${o!=null&&o!==v?` <small class="${v<o?'ok':''}">(${o} %)</small>`:''}</b></li>`}).join('')}</ul>`
     :`<p>${esc(G("Note à quel point tu crois chacune de ces phrases, en ce moment. Ce n'est pas un test : c'est un point de départ pour choisir tes expériences."))}</p>`}
    <button class="${l?'ghost':'main'} mt" data-mc="cr">${l?'Les noter à nouveau':'Noter mes croyances (2 minutes)'}</button></div>
   ${enc.length?`<div class="card"><h2>Mes expériences en cours</h2>${enc.map(x=>{const d=EXP.find(y=>y[0]===x.e)||[];return `<button class="pga" data-mc="exp:${x.id}"><span class="pga-h"><b>${esc(d[2]||'')}</b><i>${esc(fr(x.t))}</i></span><small>Faire le bilan</small></button>`}).join('')}</div>`:''}
   <div class="card"><h2>Mettre une croyance à l'épreuve</h2>
    <p class="sub">${esc(G(sugg.length?`Ta croyance la plus forte : « ${G(CR.find(c=>c[0]===t[0])[2]).replace(/\.$/,'')} ». Ces expériences y répondent :`:"Une croyance change rarement en la discutant. Elle change quand on observe ce qui se passe vraiment. Choisis une petite expérience :"))}</p>
    ${(sugg.length?sugg:EXP).map(x=>`<button class="pga" data-mc="new:${x[0]}"><span class="pga-h"><b>${esc(G(x[2]))}</b></span><small>${esc(G(x[3]).slice(0,110))}…</small></button>`).join('')}
    ${sugg.length?`<details class="mt"><summary>Toutes les expériences</summary>${EXP.filter(x=>!sugg.includes(x)).map(x=>`<button class="pga" data-mc="new:${x[0]}"><span class="pga-h"><b>${esc(G(x[2]))}</b></span></button>`).join('')}</details>`:''}
    ${done.length?`<p class="note mt">${done.length} expérience${done.length>1?'s':''} menée${done.length>1?'s':''} jusqu'au bout. ${done.filter(x=>x.ap<x.av).length?`Ta croyance a baissé ${done.filter(x=>x.ap<x.av).length} fois.`:''}</p>`:''}</div>
   <div class="card"><h2>Entraîner mon attention</h2>
    <p>${esc(G("L'entraînement de l'attention (ATT) aide à ne plus rester {accroché|accrochée} à ses pensées ou à son corps : on apprend à diriger son attention sur des sons, à la déplacer, puis à l'élargir. Ce n'est pas une relaxation."))}</p>
    <p class="sub">${esc(G("L'idéal : une ou deux fois par jour, à un moment où tu vas plutôt bien. Avec des écouteurs, c'est encore mieux."))}</p>
    <div class="row mt"><button class="main" data-mc="att:att">Version complète (12 min)</button><button class="ghost" data-mc="att:att_court">Version courte (6 min)</button></div>
    ${ui.att?attForm():''}${attStats()}</div>
   <div class="card"><h2>Regarder ses pensées sans s'en mêler</h2><p class="sub">${esc(G("Remarquer une pensée, et la laisser faire sa vie : ni la chasser, ni la suivre."))}</p>
    <div class="row mt"><button class="ghost" data-mc="med:meta_detache">Le tigre et les mots</button><button class="ghost" data-mc="med:riviere">Les pensées sur la rivière</button><button class="ghost" data-mc="med:act_ciel">Le ciel et la météo</button></div></div>
   <div class="card flat"><p style="margin:0">${esc(G("Le moment d'inquiétude fait aussi partie de cette approche : reporter, c'est découvrir qu'on a plus de contrôle qu'on ne le croit."))}</p><a class="btn ghost mt" href="#inquietude">Mon moment d'inquiétude</a></div>
   <p class="note">Inspiré de la thérapie métacognitive d'Adrian Wells. Ces exercices ne sont ni un test ni un diagnostic, et ne remplacent pas un accompagnement par un professionnel. Danger immédiat : 112.</p>`}
function crForm(box){const l=lastCr(),v=ui.cr;
  box.innerHTML=`<div class="card"><h2>En ce moment, à quel point j'y crois ?</h2><p class="sub">De 0 % (pas du tout) à 100 % (complètement). Il n'y a pas de bonne réponse.</p>
   ${['neg','pos','surv'].map(g=>`<h3 class="mt2">${esc(GR[g])}</h3>${CR.filter(c=>c[1]===g).map(([id,,txt])=>`<label class="f mt">${esc(G(txt))} <output id="mcO_${id}">${v[id]} %</output><input type="range" min="0" max="100" step="10" value="${v[id]}" data-mcr="${id}"></label>`).join('')}`).join('')}
   <div class="row mt2"><button class="main" data-mc="crok">Enregistrer</button><button class="ghost" data-mc="annule">Annuler</button></div></div>`}
function expView(box){const m=P(),x=ui.exp,d=EXP.find(y=>y[0]===x.e);if(!d){ui.exp=null;return render()}
  const enc=m.exp.find(y=>y.id===x.id);
  if(!enc)box.innerHTML=`<button class="ghost" data-mc="annule">← Retour</button><div class="card mt"><span class="tag">Expérience</span><h2 class="mt">${esc(G(d[2]))}</h2><p>${esc(G(d[3]))}</p>
     <label class="f mt">${esc(G(d[4]))}<textarea id="mcPred" maxlength="300"></textarea></label>
     <label class="f mt">À quel point tu crois cette idée, maintenant <output id="mcAvO">60 %</output><input type="range" id="mcAv" min="0" max="100" step="10" value="60"></label>
     <div class="row mt2"><button class="main" data-mc="go">Je me lance</button>${d[6]?`<button class="ghost" data-mc="outil:${esc(d[6])}">Ouvrir l'outil</button>`:''}</div>
     <p class="note">${esc(G("Tu reviendras ici faire le bilan quand l'expérience sera faite. Si c'est trop pour l'instant, garde-la pour plus tard : ce n'est pas une obligation."))}</p></div>`;
  else box.innerHTML=`<button class="ghost" data-mc="annule">← Retour</button><div class="card mt"><span class="tag">Bilan</span><h2 class="mt">${esc(G(d[2]))}</h2>
     ${enc.pred?`<p class="sub">Ce que tu prévoyais : « ${esc(enc.pred)} »</p>`:''}<p class="sub">Tu y croyais à ${enc.av} %.</p>
     <label class="f mt">${esc(G(d[5]))}<textarea id="mcRes" maxlength="400"></textarea></label>
     <label class="f mt">Et maintenant, à quel point tu y crois <output id="mcApO">${enc.av} %</output><input type="range" id="mcAp" min="0" max="100" step="10" value="${enc.av}"></label>
     <div class="row mt2"><button class="main" data-mc="fin">Enregistrer le bilan</button>${d[6]?`<button class="ghost" data-mc="outil:${esc(d[6])}">Ouvrir l'outil</button>`:''}<button class="ghost" data-mc="suppr">Abandonner</button></div></div>`}
function attForm(){return `<form id="mcAtt" class="mt"><h3>Après l'entraînement</h3><p class="sub">${esc(G("De 0 à 10 : à quel point ton attention était tournée vers toi (tes pensées, ton corps) ?"))}</p>
  <label class="f">Avant <output id="mcAaO">5</output><input type="range" id="mcAa" min="0" max="10" value="5"></label>
  <label class="f mt">Après <output id="mcApO2">3</output><input type="range" id="mcAp2" min="0" max="10" value="3"></label>
  <div class="row mt"><button class="main">Enregistrer</button><button type="button" class="ghost" data-mc="noatt">Plus tard</button></div></form>`}
function attStats(){const L=P().att;if(!L.length)return '';const d=L.slice(-10).map(x=>x.av-x.ap),moy=Math.round(d.reduce((a,b)=>a+b,0)/d.length*10)/10;
  return `<p class="note mt">${L.length} entraînement${L.length>1?'s':''}${moy>0?` · ton attention se décolle de toi de ${String(moy).replace('.',',')} point${moy>=2?'s':''} en moyenne`:''}.</p>`}

document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.mcr){ui.cr[t.dataset.mcr]=+t.value;const o=document.getElementById('mcO_'+t.dataset.mcr);if(o)o.value=t.value+' %';return}
  const o={mcAv:['mcAvO',' %'],mcAp:['mcApO',' %'],mcAa:['mcAaO',''],mcAp2:['mcApO2','']}[t.id];if(o){const x=document.getElementById(o[0]);if(x)x.value=t.value+o[1]}});
document.addEventListener('click',e=>{const b=e.target.closest('#mcBox [data-mc]');if(!b)return;const s=b.dataset.mc,i=s.indexOf(':'),a=i<0?s:s.slice(0,i),x=i<0?'':s.slice(i+1);
  if(a==='cr'){const l=lastCr();ui.cr={};CR.forEach(c=>ui.cr[c[0]]=l?l.v[c[0]]||0:50);render();window.scrollTo(0,0);return}
  if(a==='crok'){const v=Object.assign({},ui.cr);setP(()=>{const m=P();m.cr.push({t:Date.now(),v});m.cr=m.cr.slice(-50)});ui.cr=null;toast('Noté. Tu pourras comparer dans quelques semaines.');render();window.scrollTo(0,0);return}
  if(a==='annule'){ui.cr=null;ui.exp=null;render();window.scrollTo(0,0);return}
  if(a==='new'){ui.exp={id:'x'+uid(),e:x};render();window.scrollTo(0,0);return}
  if(a==='exp'){const y=P().exp.find(z=>z.id===x);if(y){ui.exp={id:y.id,e:y.e};render();window.scrollTo(0,0)}return}
  if(a==='go'){const r={id:ui.exp.id,e:ui.exp.e,t:Date.now(),av:+$('#mcAv').value,pred:$('#mcPred').value.trim().slice(0,300),fin:0};setP(()=>{const m=P();m.exp.push(r);m.exp=m.exp.slice(-80)});
    const d=EXP.find(y=>y[0]===r.e);ui.exp=null;toast('C\'est parti. Reviens faire le bilan ici.');if(d&&d[6])return go(d[6]);render();return}
  if(a==='fin'){const y=P().exp.find(z=>z.id===ui.exp.id);if(!y)return;const ap=+$('#mcAp').value;setP(()=>{y.fin=Date.now();y.res=$('#mcRes').value.trim().slice(0,400);y.ap=ap});ui.exp=null;
    toast(ap<y.av?`Ta croyance est passée de ${y.av} % à ${ap} %. C'est l'expérience qui parle.`:'Merci pour ce bilan. Chaque expérience t\'apprend quelque chose.');render();window.scrollTo(0,0);return}
  if(a==='suppr'){setP(()=>{const m=P();m.exp=m.exp.filter(z=>z.id!==ui.exp.id)});ui.exp=null;render();return}
  if(a==='outil'){return go(x)}
  if(a==='med'){A.doEx('med:'+x);return}
  if(a==='att'){ui.att=x;render();A.doEx('med:'+x);return}
  if(a==='noatt'){ui.att=null;render()}});
document.addEventListener('submit',e=>{if(e.target.id!=='mcAtt')return;e.preventDefault();const r={t:Date.now(),k:ui.att,av:+$('#mcAa').value,ap:+$('#mcAp2').value};setP(()=>{const m=P();m.att.push(r);m.att=m.att.slice(-300)});ui.att=null;toast('Noté. Bravo pour cet entraînement.');render()});
function go(x){if(x.startsWith('med:'))A.doEx(x);else location.hash=x}
addEventListener('hashchange',()=>{if(location.hash==='#metacog'){ui.cr=ui.exp=null;render()}});
setTimeout(()=>{if(location.hash==='#metacog')render()},300);
function info(){const m=P(),j=[m.cr.length>0,m.exp.some(x=>x.fin),m.att.length>=5,m.cr.length>1&&Date.now()-m.cr[0].t>14*864e5];return {n:j.filter(Boolean).length,tot:4,started:m.cr.length||m.exp.length||m.att.length}}
window.ElyraMetacog={render,info,CR,EXP};
})();
