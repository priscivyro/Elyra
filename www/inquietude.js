/* ELYRA — deux outils des TCC contre l'anxiété généralisée :
   1. Mon moment d'inquiétude : on note une inquiétude en une phrase (la boîte à soucis), puis, à l'heure choisie,
      on la regarde 15 minutes : plus d'actualité, un petit pas possible, ou la laisser passer.
   2. Les moments à venir : la veille d'une situation stressante, une préparation ; le lendemain, un bilan
      « prévu / vécu » qui montre, avec le temps, que l'anticipation exagère souvent.
   Données : ST.prof.soucis (boîte existante), .pas, .inqStats, .up (situations existantes, enrichies de prep et apres). */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G,setP,addItem}=A;
const P=()=>{const p=A.st().prof;if(!Array.isArray(p.soucis))p.soucis=[];if(!Array.isArray(p.pas))p.pas=[];if(!p.inqStats)p.inqStats={vus:0,parti:0,pas:0,lache:0};if(!Array.isArray(p.up))p.up=[];return p};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const DAY=864e5,dk=t=>{const x=new Date(t);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const frD=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('fr-BE',{weekday:'long',day:'numeric',month:'long'})};
const LN=()=>{try{return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications||null}catch(e){return null}};
const toast=m=>{try{A.toast(m)}catch(e){}};
let ui={sess:null,ti:null,sit:null,step:'',pasFor:null,lache:null};

/* ================= 1. MON MOMENT D'INQUIÉTUDE ================= */
function heure(){const r=(P().rem||{}).soucis||{};return {on:!!r.on,h:r.h||'18:00'}}
function inqView(){const box=$('#inqBox');if(!box)return;const p=P();if(ui.sess)return session(box);
  const h=heure(),st=p.inqStats,pas=p.pas.filter(x=>!x.done);
  box.innerHTML=`<div class="card"><h2>Une inquiétude ?</h2><p class="sub">${esc(G("Note-la en une phrase, sans t'y attarder. Tu la regarderas pendant ton moment d'inquiétude, pas avant."))}</p>
   <form id="inqForm" class="mt"><label class="f">Mon inquiétude<input id="inqTxt" maxlength="200" placeholder="Ex. et si je n'arrivais pas à tout finir…" autocomplete="off"></label><button class="main mt">La ranger</button></form></div>
  <div class="card"><h2>Ma boîte à soucis</h2>
   <p>${p.soucis.length?`${p.soucis.length} inquiétude${p.soucis.length>1?'s':''} rangée${p.soucis.length>1?'s':''}.`:'Ta boîte est vide.'}</p>
   ${p.soucis.length?`<button class="main mt" data-inq="go">Commencer mon moment d'inquiétude (15 min)</button>`:''}
   <div class="sw rem mt2"><label style="display:flex;gap:10px;align-items:center;flex:1"><input type="checkbox" id="inqOn" ${h.on?'checked':''}><span>Me le rappeler chaque jour à</span></label><input type="time" id="inqH" value="${esc(h.h)}" aria-label="Heure du moment d'inquiétude"></div>
   <p class="note">${esc(G("Choisis un moment calme, plutôt en fin d'après-midi, pas juste avant de dormir."))}</p></div>
  ${pas.length?`<div class="card"><h2>Mes petits pas</h2>${pas.map(x=>`<label class="inq-pas"><input type="checkbox" data-pasok="${esc(x.id)}"><span>${esc(x.txt)}<small>${esc(x.de)}</small></span></label>`).join('')}</div>`:''}
  ${st.vus?`<div class="card flat"><p style="margin:0">${esc(G(`Depuis le début, tu as regardé ${st.vus} inquiétude${st.vus>1?'s':''}. ${st.parti} n'étai${st.parti>1?'ent':'t'} plus d'actualité au moment de ${st.parti>1?'les':'la'} regarder, et tu as trouvé ${st.pas} petit${st.pas>1?'s':''} pas.`))}</p>
   ${st.parti>=2?`<p class="sub mt">${esc("C'est souvent comme ça : beaucoup d'inquiétudes passent toutes seules quand on les laisse attendre.")}</p>`:''}</div>`:''}
  <p class="note">Le « report des inquiétudes » est un outil des thérapies cognitives et comportementales, souvent proposé dans l'anxiété généralisée. Il ne remplace pas un accompagnement par un professionnel.</p>`}
function session(box){const s=ui.sess,p=P(),w=p.soucis.find(x=>x.id===s.ids[s.i]);const rest=Math.max(0,s.fin-Date.now()),mm=Math.floor(rest/60000),ss=Math.floor(rest/1000)%60;
  if(!w||rest<=0){clearInterval(ui.ti);const reste=p.soucis.length;
    box.innerHTML=`<div class="card inq-fin"><h2>${rest<=0?'Les 15 minutes sont passées':"C'est fini pour aujourd'hui"}</h2>
     <p>${esc(G(reste?`${reste} inquiétude${reste>1?'s':''} attend${reste>1?'ent':''} demain. Tu peux refermer la boîte : elles ne vont nulle part.`:'Ta boîte est vide. Bravo d\'avoir pris ce moment.'))}</p>
     <p class="sub">${esc(G("Avant de reprendre ta journée, change d'activité : bouge un peu, bois un verre d'eau, ou souffle une minute."))}</p>
     <div class="row mt"><button class="main" data-inq="souffle">Une minute pour souffler</button><button class="ghost" data-inq="fermer">Refermer</button></div></div>`;return}
  const L=ui.pasFor===w.id,D=ui.lache===w.id;
  box.innerHTML=`<div class="row between"><span class="tag lav">${s.i+1} / ${s.ids.length}</span><span class="inq-t" role="timer" aria-label="Temps restant">${mm}:${String(ss).padStart(2,'0')}</span></div>
   <div class="card mt inq-w"><small>${esc(new Date(w.t).toLocaleDateString('fr-BE',{weekday:'long',day:'numeric',month:'long'}))}</small><p class="inq-q">« ${esc(w.txt)} »</p></div>
   ${L?`<div class="card"><h3>Quel petit pas, même minuscule ?</h3><form id="pasForm"><label class="f">Mon petit pas<input id="pasTxt" maxlength="160" placeholder="Ex. envoyer un message, noter trois idées…" autocomplete="off"></label><button class="main mt">Garder ce pas</button></form></div>`
   :D?`<div class="card"><h3>La laisser passer</h3><p>${esc(G("Dis-la-toi doucement, une fois :"))}</p><p class="inq-q">« Je remarque que j'ai la pensée que ${esc(w.txt.replace(/^et si /i,'peut-être ').replace(/[.?!…]+$/,''))}. »</p>
     <p class="sub">${esc(G("Une pensée n'est pas un fait. Tu n'as pas besoin de la résoudre pour avancer."))}</p><div class="row mt"><button class="main" data-inq="lache">Je la laisse passer</button><button class="ghost" data-inq="recul">Exercice : prendre du recul</button></div></div>`
   :`<h3 class="mt2">Aujourd'hui, cette inquiétude…</h3><div class="inq-ch">
     <button data-inq="parti"><b>N'est plus d'actualité</b><small>Elle est passée toute seule</small></button>
     <button data-inq="pas"><b>Dépend un peu de moi</b><small>Je cherche un petit pas</small></button>
     <button data-inq="nondep"><b>Ne dépend pas de moi</b><small>J'apprends à la laisser passer</small></button>
     <button data-inq="garde"><b>Je la garde pour demain</b><small>Pas le moment</small></button></div>`}
   <button class="ghost mt2" data-inq="stop">Arrêter pour aujourd'hui</button>`}
function suivant(stat,retire){const s=ui.sess,id=s.ids[s.i];setP(p=>{const q=P();if(stat)q.inqStats[stat]++;q.inqStats.vus++;if(retire)q.soucis=q.soucis.filter(x=>x.id!==id)});ui.pasFor=ui.lache=null;s.i++;inqView()}
document.addEventListener('submit',e=>{
  if(e.target.id==='inqForm'){e.preventDefault();const t=$('#inqTxt').value.trim();if(!t)return;setP(()=>{P().soucis.push({id:'w'+uid(),t:Date.now(),txt:t.slice(0,200)})});toast("Rangée. Tu la regarderas à ton moment d'inquiétude.");inqView();homeInq()}
  if(e.target.id==='inqHomeForm'){e.preventDefault();const t=$('#inqHomeTxt').value.trim();if(!t)return;setP(()=>{P().soucis.push({id:'w'+uid(),t:Date.now(),txt:t.slice(0,200)})});toast("Rangée dans ta boîte à soucis.");homeInq()}
  if(e.target.id==='pasForm'){e.preventDefault();const t=$('#pasTxt').value.trim();if(!t)return;const w=P().soucis.find(x=>x.id===ui.pasFor);setP(()=>{P().pas.unshift({id:'p'+uid(),t:Date.now(),txt:t.slice(0,160),de:w?w.txt.slice(0,80):'',done:false})});suivant('pas',true)}
  if(e.target.id==='avForm'){e.preventDefault();const d=$('#avDate').value,t=$('#avTxt').value.trim();if(!d||!t){toast('Indique une date et une situation.');return}
    setP(()=>{P().up.push({id:'u'+uid(),date:d,h:$('#avH').value||'',txt:t.slice(0,140)})});$('#avTxt').value='';toast('Ajouté. La veille, ELYRA te proposera de t\'y préparer.');sched();avView()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-inq]');if(!b)return;const a=b.dataset.inq,s=ui.sess,id=s&&s.ids[s.i];
  if(a==='go'){ui.sess={ids:P().soucis.map(x=>x.id),i:0,fin:Date.now()+15*60000};clearInterval(ui.ti);ui.ti=setInterval(()=>{const t=document.querySelector('.inq-t');if(!ui.sess){clearInterval(ui.ti);return}if(t||Date.now()>ui.sess.fin)session($('#inqBox'))},1000);inqView();window.scrollTo(0,0);return}
  if(a==='parti'){toast('Elle est partie. Bravo.');return suivant('parti',true)}
  if(a==='pas'){ui.pasFor=id;inqView();setTimeout(()=>{const i=$('#pasTxt');i&&i.focus()},50);return}
  if(a==='nondep'){ui.lache=id;inqView();return}
  if(a==='lache'){return suivant('lache',true)}
  if(a==='recul'){A.doEx('med:act_pensee');return}
  if(a==='garde'){return suivant('',false)}
  if(a==='stop'||a==='fermer'){ui.sess=null;clearInterval(ui.ti);inqView();homeInq();return}
  if(a==='souffle'){ui.sess=null;clearInterval(ui.ti);A.doEx('med:minute');return}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='inqOn'||t.id==='inqH'){setP(p=>{p.rem=p.rem||{};p.rem.soucis={on:$('#inqOn').checked,h:$('#inqH').value||'18:00'}});try{A.applyRappels&&A.applyRappels(false)}catch(x){}toast($('#inqOn').checked?`Rappel chaque jour à ${$('#inqH').value}.`:'Rappel retiré.')}
  if(t.dataset&&t.dataset.pasok){const x=P().pas.find(y=>y.id===t.dataset.pasok);if(!x)return;setP(()=>{x.done=true});addItem({kind:'victoire',note:('Petit pas : '+x.txt).slice(0,160)});toast('Bravo, un petit pas de fait !');inqView()}});

/* Sur l'accueil : ranger une inquiétude en une phrase, sans quitter l'écran. */
function homeInq(){const b=$('#homeInq');if(!b)return;const p=P(),h=heure();
  b.innerHTML=`<div class="card inq-home"><div class="row between"><h3 style="margin:0">Une inquiétude qui tourne ?</h3><a href="#inquietude" class="inq-n">${p.soucis.length?`${p.soucis.length} rangée${p.soucis.length>1?'s':''}`:'Ma boîte'}</a></div>
   <form id="inqHomeForm" class="row mt"><input id="inqHomeTxt" maxlength="200" placeholder="La noter, et la regarder plus tard" aria-label="Noter une inquiétude" autocomplete="off" style="flex:1;min-width:0"><button class="ghost">Ranger</button></form>
   ${h.on?`<p class="note">Ton moment d'inquiétude : ${esc(h.h)}.</p>`:''}</div>`}

/* ================= 2. LES MOMENTS À VENIR ================= */
const AIDES=['Respirer doucement','M\'ancrer par les pieds','Une phrase de mon kit','Parler à quelqu\'un','Arriver en avance','Écouter une séance avant','Prévoir une pause après'];
const ANX=[0,1,2,3,4,5,6,7,8,9,10];
const jours=u=>{const [y,m,d]=u.date.split('-').map(Number),t=new Date();t.setHours(0,0,0,0);return Math.round((new Date(y,m-1,d)-t)/DAY)};
function avView(){const box=$('#avBox');if(!box)return;if(ui.sit)return fiche(box);const p=P(),auj=dk(Date.now());
  const vien=p.up.filter(u=>u.date>=auj).sort((a,b)=>a.date<b.date?-1:1),pass=p.up.filter(u=>u.date<auj&&!u.apres&&jours(u)>=-7),faits=p.up.filter(u=>u.apres&&u.prep&&u.prep.anx!=null);
  const moy=k=>faits.length?faits.reduce((a,u)=>a+(k==='p'?u.prep.anx:u.apres.anx),0)/faits.length:0;
  box.innerHTML=`<div class="card"><h2>Ajouter un moment</h2><form id="avForm"><div class="row"><label class="f" style="flex:1">Quand<input type="date" id="avDate" min="${auj}"></label><label class="f">Heure<input type="time" id="avH"></label></div>
    <label class="f">Quoi<input id="avTxt" maxlength="140" placeholder="Ex. rendez-vous médical, réunion, trajet…" autocomplete="off"></label><button class="main mt">Ajouter</button></form>
    <p class="note">${LN()?'La veille au soir, une notification te proposera de t\'y préparer. Le lendemain, ELYRA te demandera comment ça s\'est passé.':'Tu retrouveras la préparation sur l\'accueil, la veille et le jour même.'}</p></div>
   ${pass.length?`<h2 class="hub-h">Comment ça s'est passé ?</h2>${pass.map(u=>`<button class="pga" data-avo="${esc(u.id)}:apres"><span class="pga-h"><b>${esc(u.txt)}</b><i>${esc(frD(u.date))}</i></span><small>Faire le bilan en 30 secondes</small></button>`).join('')}`:''}
   ${vien.length?`<h2 class="hub-h">À venir</h2>${vien.map(u=>`<button class="pga" data-avo="${esc(u.id)}:prep"><span class="pga-h"><b>${esc(u.txt)}</b><i>${esc(jours(u)===0?"aujourd'hui":jours(u)===1?'demain':frD(u.date))}${u.h?' · '+esc(u.h):''}</i></span><small>${u.prep&&u.prep.ok?'✓ Préparé · revoir':'Me préparer'}</small></button>`).join('')}`:''}
   ${faits.length?`<div class="card mt2"><h2>Prévu ou vécu ?</h2><p>${esc(G(`Sur ${faits.length} moment${faits.length>1?'s':''}, tu avais prévu en moyenne ${moy('p').toFixed(1).replace('.',',')}/10 d'anxiété, et tu en as vécu ${moy('v').toFixed(1).replace('.',',')}/10.`))}</p>
     ${moy('v')<moy('p')-.4?`<p class="sub">${esc("L'anticipation a tendance à grossir les choses. Garde ça en tête la prochaine fois.")}</p>`:''}
     <ul class="an-list">${faits.slice(-6).reverse().map(u=>`<li><span>${esc(u.txt)}</span><b>${u.prep.anx} → ${u.apres.anx}</b></li>`).join('')}</ul></div>`:''}`}
function fiche(box){const p=P(),u=p.up.find(x=>x.id===ui.sit);if(!u){ui.sit=null;return avView()}
  if(ui.step==='apres'){const a=u.apres||{};
    box.innerHTML=`<button class="ghost" data-av="liste">← Mes moments à venir</button><div class="card mt"><h2>${esc(u.txt)}</h2><p class="sub">${esc(frD(u.date))}</p>
     <h3 class="mt2">Ton anxiété, finalement (0 à 10)</h3><div class="row chips">${ANX.map(n=>`<button data-ava="${n}" aria-pressed="${a.anx===n}">${n}</button>`).join('')}</div>
     ${u.prep&&u.prep.anx!=null?`<p class="note">Tu avais prévu ${u.prep.anx}/10.</p>`:''}
     <label class="f mt2">Un mot sur ce moment (facultatif)<textarea id="avNote" maxlength="400" rows="3">${esc(a.note||'')}</textarea></label>
     <button class="main mt" data-av="fini">Enregistrer</button></div>`;return}
  const r=u.prep||{},kit=((p.kit||{}).phr||[]).slice(0,3);
  box.innerHTML=`<button class="ghost" data-av="liste">← Mes moments à venir</button><div class="card mt"><span class="tag lav">${esc(jours(u)===0?"Aujourd'hui":jours(u)===1?'Demain':frD(u.date))}${u.h?' · '+esc(u.h):''}</span><h2 class="mt">${esc(u.txt)}</h2>
   <label class="f mt">Ce qui m'inquiète le plus<textarea id="avPeur" maxlength="300" rows="2" placeholder="Ex. avoir un malaise devant tout le monde">${esc(r.peur||'')}</textarea></label>
   <h3 class="mt2">L'anxiété que je prévois (0 à 10)</h3><div class="row chips">${ANX.map(n=>`<button data-avx="${n}" aria-pressed="${r.anx===n}">${n}</button>`).join('')}</div>
   <h3 class="mt2">Ce qui pourra m'aider</h3><div class="row chips">${AIDES.map(x=>`<button data-avh="${esc(x)}" aria-pressed="${(r.aide||[]).includes(x)}">${esc(G(x))}</button>`).join('')}</div>
   <label class="f mt2">Ma phrase pour ce moment<input id="avPhr" maxlength="160" value="${esc(r.phr||'')}" placeholder="Ex. Je peux être anxieuse et y arriver quand même."></label>
   ${kit.length?`<div class="row chips mt">${kit.map(x=>`<button data-avk="${esc(x)}">${esc(x.slice(0,40))}</button>`).join('')}</div>`:''}
   <button class="main mt2" data-av="garde">C'est prêt</button></div>
  <div class="card"><h3>Pour s'y préparer</h3><div class="row mt"><button class="ghost" data-av="s1">Désamorcer l'anticipation</button><button class="ghost" data-av="s2">Avant un moment important</button><button class="ghost" data-av="chat">En parler avec ELYRA</button></div></div>`}
function lirePrep(){const u=P().up.find(x=>x.id===ui.sit);if(!u||ui.step!=='prep')return u;const pe=$('#avPeur'),ph=$('#avPhr');setP(()=>{u.prep=Object.assign(u.prep||{},{peur:pe?pe.value.trim().slice(0,300):'',phr:ph?ph.value.trim().slice(0,160):''})});return u}
document.addEventListener('click',e=>{const o=e.target.closest('[data-avo]');if(o){const [id,st]=o.dataset.avo.split(':');open(id,st);return}
  const x=e.target.closest('[data-avx],[data-avh],[data-ava],[data-avk],[data-av]');if(!x||!ui.sit&&!x.dataset.av)return;const d=x.dataset;let u=lirePrep();
  if(d.avx!=null){setP(()=>{u.prep=Object.assign(u.prep||{},{anx:+d.avx})});return fiche($('#avBox'))}
  if(d.avh!=null){setP(()=>{const r=u.prep=u.prep||{};r.aide=r.aide||[];const i=r.aide.indexOf(d.avh);if(i<0)r.aide.push(d.avh);else r.aide.splice(i,1)});return fiche($('#avBox'))}
  if(d.avk!=null){const ph=$('#avPhr');if(ph){ph.value=d.avk;lirePrep()}return}
  if(d.ava!=null){setP(()=>{u.apres=Object.assign(u.apres||{},{anx:+d.ava})});return fiche($('#avBox'))}
  const a=d.av;
  if(a==='liste'){ui.sit=null;avView();return}
  if(a==='garde'){setP(()=>{u.prep=Object.assign(u.prep||{},{ok:true})});toast('Ta préparation est prête. Tu la retrouveras sur l\'accueil le jour même.');ui.sit=null;avView();try{A.render&&A.render()}catch(z){}return}
  if(a==='s1'){A.doEx('med:rc_anticip');return}
  if(a==='s2'){A.doEx('med:avant');return}
  if(a==='chat'){try{A.prepare(u)}catch(z){}return}
  if(a==='fini'){const n=$('#avNote');setP(()=>{u.apres=Object.assign(u.apres||{},{t:Date.now(),note:n?n.value.trim().slice(0,400):''});if(u.apres.anx==null)u.apres.anx=u.prep&&u.prep.anx!=null?u.prep.anx:5});
    const pr=u.prep&&u.prep.anx;addItem({kind:'victoire',note:(`J'ai fait face : ${u.txt}`+(pr!=null&&u.apres.anx<pr?` (prévu ${pr}/10, vécu ${u.apres.anx}/10)`:'')).slice(0,160)});
    toast(pr!=null&&u.apres.anx<pr?'Moins difficile que prévu : bravo !':'Bravo d\'y être allé'+(A.st().prof.genre==='f'?'e':'')+' !');ui.sit=null;avView()}});
function open(id,st){ui.sit=id;ui.step=st||'prep';if(location.hash!=='#avance')location.hash='#avance';setTimeout(()=>{avView();window.scrollTo(0,0)},40)}

/* Les cartes de l'accueil : la veille et le jour même (préparation), puis le bilan. */
function homeHTML(){const p=P(),auj=dk(Date.now());
  const vien=p.up.filter(u=>u.date>=auj&&jours(u)<=3).sort((a,b)=>a.date<b.date?-1:1),pass=p.up.filter(u=>u.date<auj&&!u.apres&&jours(u)>=-3);
  return vien.map(u=>{const r=u.prep||{},j=jours(u);return `<div class="card" style="background:var(--lavs)"><span class="tag lav">${esc(j===0?"Aujourd'hui":j===1?'Demain':'Bientôt · '+frD(u.date))}${u.h?' · '+esc(u.h):''}</span><h3 class="mt">${esc(u.txt)}</h3>
    ${r.ok&&j<=1?`${r.phr?`<p class="inq-q">« ${esc(r.phr)} »</p>`:''}${(r.aide||[]).length?`<p class="sub">Ce qui t'aidera : ${esc(r.aide.map(G).join(', ').toLowerCase())}.</p>`:''}`:`<p class="sub">${esc(G("Tu veux t'y préparer en douceur ?"))}</p>`}
    <div class="row mt"><button class="main" data-avo="${esc(u.id)}:prep">${r.ok?'Revoir ma préparation':'Me préparer'}</button><button class="ghost" data-ex="med:rc_anticip">Désamorcer l'anticipation</button></div></div>`}).join('')
   +pass.map(u=>`<div class="card"><span class="tag">Hier ou ces jours-ci</span><h3 class="mt">Comment s'est passé : ${esc(u.txt)} ?</h3><div class="row mt"><button class="main" data-avo="${esc(u.id)}:apres">Faire le bilan</button></div></div>`).join('')}

/* Notifications : la veille à 19 h (préparer), le lendemain à 18 h 30 (bilan). Sur Android seulement. */
const nid=(id,k)=>{let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))%9000;return (k==='prep'?20000:30000)+h};
async function sched(){const ln=LN();if(!ln)return;const p=P(),auj=dk(Date.now());
  try{await ln.cancel({notifications:p.up.flatMap(u=>[{id:nid(u.id,'prep')},{id:nid(u.id,'apres')}])})}catch(e){}
  const N=[];for(const u of p.up){const [y,m,d]=u.date.split('-').map(Number);
    const v=new Date(y,m-1,d-1,19,0),l=new Date(y,m-1,d+1,18,30);
    if(v>new Date()&&!(u.prep&&u.prep.ok))N.push({id:nid(u.id,'prep'),title:'ELYRA',body:`Demain : ${u.txt}. Une petite préparation, en douceur ?`,schedule:{at:v,allowWhileIdle:true},extra:{go:'avance',sit:u.id,step:'prep'}});
    if(l>new Date()&&!u.apres)N.push({id:nid(u.id,'apres'),title:'ELYRA',body:`Comment s'est passé : ${u.txt} ?`,schedule:{at:l,allowWhileIdle:true},extra:{go:'avance',sit:u.id,step:'apres'}})}
  if(!N.length)return;try{let q=await ln.checkPermissions();if(q.display!=='granted')q=await ln.requestPermissions();if(q.display==='granted')await ln.schedule({notifications:N})}catch(e){}}

function route(){const h=location.hash;if(h==='#inquietude')inqView();if(h==='#avance')avView();if(/^#(accueil)?$/.test(h))homeInq()}
addEventListener('hashchange',route);setTimeout(()=>{route();homeInq();sched()},300);
window.ElyraInquietude={inqView,homeInq};window.ElyraAvance={avView,open,homeHTML,sched};
})();
