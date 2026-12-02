/* ELYRA — Mon plan si ça revient (prévention des rechutes, inspiré des TCC).
   On repère à l'avance ses signaux d'alerte et ses situations à risque, puis on prépare trois niveaux :
   vert (ce que je garde pour rester bien), jaune (ce que je fais si les signaux reviennent),
   rouge (qui j'appelle si ça devient trop lourd). Un point régulier, facultatif, aide à repérer tôt.
   Données : ST.prof.plan = {sig:[], risk:[], vert:[], jaune:[], rouge:[], med:{n,p}, lettre, ck:[{t,sig:[],lourd}]} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G,setP}=A;
const P=()=>{const p=A.st().prof;if(!p.plan||typeof p.plan!=='object')p.plan={};const x=p.plan;
  for(const k of ['sig','risk','vert','jaune','rouge','ck'])if(!Array.isArray(x[k]))x[k]=[];if(!x.med)x.med={n:'',p:''};if(typeof x.lettre!=='string')x.lettre='';return x};
const toast=m=>{try{A.toast(m)}catch(e){}};
const fr=t=>new Date(t).toLocaleDateString('fr-BE',{day:'numeric',month:'long'});
/* Suggestions : [texte, lien facultatif vers l'outil correspondant] */
const SUG={
 sig:['Je dors moins bien','Je rumine le soir','Je deviens plus irritable','Je vérifie plus souvent (corps, santé, portes…)','Je cherche des symptômes sur Internet','J\'évite certaines situations','Mes épaules ou ma mâchoire se crispent','Je me sens {épuisé|épuisée}','Je m\'isole','Je n\'arrive plus à me concentrer','Je mange moins bien','Je bois plus de café','J\'ai le ventre noué plus souvent','Je demande souvent à être {rassuré|rassurée}'],
 risk:['La fatigue','Un conflit ou une tension','Un examen ou un rendez-vous médical','Une période chargée au travail','Un changement important','Mes hormones (règles, périménopause)','Un proche malade ou inquiet','Les fêtes et les réunions de famille','Le manque de sommeil','Une mauvaise nouvelle'],
 vert:[['Ma relaxation éclair, plusieurs fois par jour','#appliquee'],['Mon moment d\'inquiétude quand il y en a','#inquietude'],['Une séance courte chaque jour','#calme'],['Bouger au moins 20 minutes',''],['Me coucher à heures régulières','#sommeil'],['Un moment pour moi chaque semaine',''],['Mon questionnaire du mois','#questionnaires'],['Entraîner mon attention','#metacog'],['Voir des gens qui me font du bien','']],
 jaune:[['Reprendre ma relaxation éclair chaque jour','#appliquee'],['Remettre mon moment d\'inquiétude en place','#inquietude'],['Reprendre un programme qui m\'a aidé{e}','#programmes'],['Noter mes inquiétudes au lieu de les ruminer','#inquietude'],['Me préparer la veille des moments difficiles','#avance'],['En parler à un proche',''],['Écrire à ELYRA','#elyra'],['Réduire le café et les écrans le soir',''],['Me coucher plus tôt quelques jours','#sommeil'],['Ne pas éviter : un petit pas quand même','#expo']],
 rouge:[['Appeler mon médecin traitant',''],['Prendre rendez-vous avec un psychologue',''],['Appeler un proche de confiance','#kit'],['Appeler Télé-Accueil (107) pour parler',''],['Le médecin de garde (1733) la nuit et le week-end','']]};
const lab=x=>Array.isArray(x)?x[0]:x,go=x=>Array.isArray(x)?x[1]:'';
const findSug=(k,t)=>(SUG[k]||[]).find(x=>G(lab(x))===t);
let ui={ck:null,edit:null,solo:false};

function vide(){const p=P();return !p.sig.length&&!p.jaune.length&&!p.vert.length&&!p.rouge.length}
function niveau(n,lourd){return lourd?'rouge':n>=3?'jaune+':n>0?'jaune':'vert'}
function liste(k,cls){const p=P();if(!p[k].length)return `<p class="sub">Rien pour l'instant.</p>`;
  return `<ul class="rp-l ${cls||''}">${p[k].map(t=>{const s=findSug(k,t),g=s&&go(s);return `<li>${g?`<a href="${esc(g)}">${esc(t)}</a>`:esc(t)}</li>`}).join('')}</ul>`}
function rougeHTML(){const p=P(),k=(A.st().prof.kit||{}).con||[];
  return `${liste('rouge')}${p.med.n||p.med.p?`<a class="btn ghost rp-tel" href="tel:${esc((p.med.p||'').replace(/[^\d+]/g,''))}"><span>${esc(p.med.n||'Mon médecin')}</span><b>${esc(p.med.p||'')}</b></a>`:''}
   ${k.slice(0,3).map(c=>`<a class="btn ghost rp-tel" href="tel:${esc(c.p.replace(/[^\d+]/g,''))}"><span>${esc(c.n)}</span><b>${esc(c.p)}</b></a>`).join('')}
   <div class="urg mt" data-urg></div>`}

function render(){const box=$('#rpBox');if(!box)return;const p=P();
  if(ui.ck)return point(box);
  if(ui.edit)return edit(box);
  const last=p.ck[p.ck.length-1];
  box.innerHTML=`${vide()?`<div class="card"><h2>Préparer ton plan</h2><p>${esc(G("Quand on va mieux, c'est le meilleur moment pour préparer la suite. Les hauts et les bas font partie du chemin : un retour de l'anxiété n'efface pas tes progrès. C'est juste le signal de ressortir tes outils."))}</p>
     <p class="sub">5 minutes, en 5 petites étapes. Tu pourras tout modifier ensuite.</p><button class="main mt" data-rp="edit:sig">Commencer mon plan</button></div>`
   :`<div class="card"><div class="row between"><h2 style="margin:0">Faire le point</h2>${last?`<small class="sub">dernier : ${esc(fr(last.t))}</small>`:''}</div>
     <p class="sub">${esc(G("Une fois par mois, ou quand tu sens que quelque chose change : est-ce que tes signaux sont là ?"))}</p>
     <button class="${!last||Date.now()-last.t>28*864e5?'main':'ghost'} mt" data-rp="ck">Faire le point (1 minute)</button></div>
    <div class="card rp-n rp-v"><h3>🟢 Pour rester bien, je garde</h3>${liste('vert')}<button class="ghost sm" data-rp="edit:vert">Modifier</button></div>
    <div class="card rp-n rp-j"><h3>🟡 Si mes signaux reviennent, je…</h3>${liste('jaune')}<button class="ghost sm" data-rp="edit:jaune">Modifier</button></div>
    <div class="card rp-n rp-r"><h3>🔴 Si ça devient trop lourd</h3>${rougeHTML()}<button class="ghost sm" data-rp="edit:rouge">Modifier</button></div>
    <details class="card"><summary><b>Mes signaux d'alerte</b> · ${p.sig.length}</summary>${liste('sig')}<button class="ghost sm" data-rp="edit:sig">Modifier</button></details>
    <details class="card"><summary><b>Mes situations à risque</b> · ${p.risk.length}</summary>${liste('risk')}<button class="ghost sm" data-rp="edit:risk">Modifier</button></details>
    <details class="card"${p.lettre?'':' open'}><summary><b>Ma lettre pour plus tard</b></summary><p class="sub">${esc(G("Ce que tu voudrais te rappeler si ça revient : ce que tu as appris, ce qui t'a aidé{e}, ce que tu as déjà traversé."))}</p>
     <textarea id="rpLettre" maxlength="3000" placeholder="Si tu lis ceci, c'est que c'est un peu difficile en ce moment. Souviens-toi que…" aria-label="Ma lettre pour plus tard">${esc(p.lettre)}</textarea><p class="note" id="rpLmsg">Enregistré automatiquement.</p></details>`}
   <p class="note">La prévention des rechutes fait partie des thérapies cognitives et comportementales. Ce plan t'appartient et reste sur ton téléphone. Il ne remplace pas l'avis de ton médecin ou d'un psychologue. Danger immédiat : 112.</p>`;
  fillUrg(box)}
function fillUrg(box){try{box.querySelectorAll('[data-urg]').forEach(u=>{if(!u.innerHTML){const s=document.querySelector('#v-kit [data-urg]');if(s&&s.innerHTML)u.innerHTML=s.innerHTML;else u.innerHTML=`<a class="btn ghost" href="tel:112">Urgence : 112</a> <a class="btn ghost" href="tel:1733">Médecin de garde : 1733</a> <a class="btn ghost" href="tel:107">Télé-Accueil : 107</a> <a class="btn ghost" href="tel:080032123">Prévention du suicide : 0800 32 123</a>`}})}catch(e){}}

/* --- édition, étape par étape --- */
const ETAPES=[['sig',"Mes signaux d'alerte","Les premiers signes que l'anxiété reprend de la place. Souvent discrets : le sommeil, l'irritabilité, les vérifications…"],
 ['risk',"Mes situations à risque","Les moments où tu es plus {fragile|fragile}. Les connaître aide à s'y préparer, pas à les éviter."],
 ['vert',"🟢 Pour rester bien, je garde","Les habitudes qui t'aident quand tout va bien. Peu de choses, mais régulières."],
 ['jaune',"🟡 Si mes signaux reviennent, je…","Ce que tu fais dès les premiers signaux. Le plus tôt est le plus facile."],
 ['rouge',"🔴 Si ça devient trop lourd","Qui tu appelles. Demander de l'aide est une force, pas un échec."]];
function edit(box){const p=P(),i=ETAPES.findIndex(e=>e[0]===ui.edit),[k,t,d]=ETAPES[i];
  const sel=new Set(p[k]),sug=(SUG[k]||[]).map(x=>G(lab(x))),perso=p[k].filter(x=>!sug.includes(x));
  box.innerHTML=`<div class="card"><span class="tag">${i+1} / ${ETAPES.length}</span><h2 class="mt">${esc(G(t))}</h2><p class="sub">${esc(G(d))}</p>
   <div class="row chips mt">${[...sug,...perso].map(x=>`<button data-rpt="${esc(x)}" aria-pressed="${sel.has(x)}">${esc(x)}</button>`).join('')}</div>
   <form class="inl mt" id="rpAdd"><input id="rpAddI" maxlength="120" placeholder="Le mien…" aria-label="Ajouter le mien"><button class="ghost">Ajouter</button></form>
   ${k==='rouge'?`<h3 class="mt2">Mon médecin</h3><div class="row" style="gap:8px"><input id="rpMn" maxlength="40" placeholder="Nom" value="${esc(p.med.n)}" aria-label="Nom du médecin" style="flex:1 1 140px"><input id="rpMp" type="tel" maxlength="30" placeholder="Numéro" value="${esc(p.med.p)}" aria-label="Numéro du médecin" style="flex:1 1 140px"></div>
     <p class="note">Tes contacts de confiance du kit de secours et les numéros d'urgence belges s'ajoutent automatiquement.</p>`:''}
   <div class="row mt2">${i&&!ui.solo?`<button class="ghost" data-rp="prev">← Retour</button>`:''}<button class="main" data-rp="next">${ui.solo?'Enregistrer':i<ETAPES.length-1?'Suivant':'Terminer'}</button></div></div>`}
function saveMed(){const n=$('#rpMn'),q=$('#rpMp');if(n&&q)setP(()=>{P().med={n:n.value.trim().slice(0,40),p:q.value.trim().slice(0,30)}})}

/* --- le point --- */
function point(box){const p=P(),c=ui.ck;
  if(c.res){const n=c.sig.length,lv=niveau(n,c.lourd);
    box.innerHTML=lv==='vert'?`<div class="card rp-n rp-v"><h2>🟢 Tout est au vert</h2><p>${esc(G("Aucun de tes signaux en ce moment. Continue ce qui t'aide :"))}</p>${liste('vert')}</div>`
     :lv==='rouge'?`<div class="card rp-n rp-r"><h2>Ça pèse beaucoup en ce moment</h2><p>${esc(G("Merci de l'avoir dit. Tu n'as pas à porter ça {seul|seule}. C'est le moment d'appeler quelqu'un."))}</p>${rougeHTML()}</div>
       <div class="card rp-n rp-j"><h3>Et en attendant</h3>${liste('jaune')}</div>`
     :`<div class="card rp-n rp-j"><h2>🟡 ${n>=3?'Plusieurs':'Quelques'} signaux sont là</h2><p>${esc(G("Ce n'est pas un retour en arrière : c'est le bon moment pour ressortir tes outils, tôt, quand c'est encore facile."))}</p>${liste('jaune')}
       ${n>=3?`<p class="sub mt">${esc(G("Si ça dure plus de deux semaines, ou si ça s'aggrave, parles-en à ton médecin."))}</p>`:''}</div>`;
    box.innerHTML+=`${p.lettre&&lv!=='vert'?`<div class="card"><h3>Ta lettre</h3><p class="phr">${esc(p.lettre)}</p></div>`:''}<button class="main mt" data-rp="fin">Terminer</button>`;fillUrg(box);return}
  box.innerHTML=`<div class="card"><h2>Ces jours-ci, est-ce que tu remarques…</h2><p class="sub">Coche ce qui est là en ce moment. Il n'y a pas de bonne réponse.</p>
   ${p.sig.length?`<div class="row chips mt">${p.sig.map(x=>`<button data-rpc="${esc(x)}" aria-pressed="${c.sig.includes(x)}">${esc(x)}</button>`).join('')}</div>`:`<p class="mt">${esc("Tu n'as pas encore noté tes signaux.")} <button class="ghost sm" data-rp="edit:sig">Les noter</button></p>`}
   <label class="sw mt2" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="rpLourd" ${c.lourd?'checked':''}><span>${esc(G("J'ai l'impression que ça devient trop lourd"))}</span></label>
   <div class="row mt2"><button class="main" data-rp="ckok">Voir mon plan</button><button class="ghost" data-rp="fin">Annuler</button></div></div>`}

document.addEventListener('click',e=>{const t=e.target.closest('#rpBox [data-rpt]');if(t){const v=t.dataset.rpt,k=ui.edit;setP(()=>{const a=P()[k],i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v)});t.setAttribute('aria-pressed',P()[ui.edit].includes(v));return}
  const c=e.target.closest('#rpBox [data-rpc]');if(c){const v=c.dataset.rpc,a=ui.ck.sig,i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v);c.setAttribute('aria-pressed',a.includes(v));return}
  const b=e.target.closest('#rpBox [data-rp]');if(!b)return;const [a,x]=b.dataset.rp.split(':');
  if(a==='edit'){ui.solo=!vide();ui.edit=x;ui.ck=null;render();window.scrollTo(0,0);return}
  if(a==='next'||a==='prev'){if(ui.edit==='rouge')saveMed();const i=ETAPES.findIndex(s=>s[0]===ui.edit)+(a==='next'?1:-1);
    if(ui.solo&&a==='next'){ui.edit=null;toast('Enregistré.')}else{ui.edit=i>=0&&i<ETAPES.length?ETAPES[i][0]:null;if(a==='next'&&i>=ETAPES.length)toast('Ton plan est prêt.')}
    render();window.scrollTo(0,0);return}
  if(a==='ck'){ui.ck={sig:[],lourd:false,res:false};render();window.scrollTo(0,0);return}
  if(a==='ckok'){ui.ck.lourd=!!($('#rpLourd')||{}).checked;ui.ck.res=true;const r={t:Date.now(),sig:ui.ck.sig.slice(),lourd:ui.ck.lourd};setP(()=>{const q=P();q.ck.push(r);q.ck=q.ck.slice(-60)});render();home();window.scrollTo(0,0);return}
  if(a==='fin'){ui.ck=null;render();window.scrollTo(0,0)}});
document.addEventListener('submit',e=>{if(e.target.id!=='rpAdd')return;e.preventDefault();const v=$('#rpAddI').value.trim().slice(0,120);if(!v)return;
  setP(()=>{const a=P()[ui.edit];if(!a.includes(v))a.push(v)});if(ui.edit==='rouge')saveMed();render();const i=$('#rpAddI');i&&i.focus()});
let lt;document.addEventListener('input',e=>{if(e.target.id!=='rpLettre')return;clearTimeout(lt);lt=setTimeout(()=>{setP(()=>{P().lettre=e.target.value.slice(0,3000)});const m=$('#rpLmsg');if(m)m.textContent='Enregistré.'},500)});

/* Dans le SOS (kit de secours) : le niveau jaune et la lettre, en court. */
function sosHTML(){const p=P();if(!p.jaune.length&&!p.lettre)return '';
  return `${p.jaune.length?`<p class="mt" style="font-weight:600">Mon plan, quand ça revient</p><ul class="rp-l">${p.jaune.slice(0,4).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}${p.lettre?`<p class="mt" style="font-weight:600">Ma lettre</p><p class="phr">${esc(p.lettre.slice(0,400))}${p.lettre.length>400?'…':''}</p>`:''}`}
/* Accueil : un rappel discret une fois par mois, seulement si le plan existe. */
function home(){const b=$('#homePlan');if(!b)return;const p=P(),l=p.ck[p.ck.length-1];
  b.innerHTML=vide()||(l&&Date.now()-l.t<30*864e5)?'':`<div class="card"><span class="tag">Une fois par mois</span><h3 class="mt">Mes signaux, ce mois-ci ?</h3><p class="sub">Une minute pour vérifier si tes signaux d'alerte sont là, et ressortir ton plan tôt si besoin.</p><a class="btn ghost mt" href="#rechute" data-rpgo="ck">Faire le point</a></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rpgo]');if(b){ui.ck={sig:[],lourd:false,res:false};ui.edit=null}});
addEventListener('hashchange',()=>{if(location.hash==='#rechute')render();if(/^#(accueil)?$/.test(location.hash))home()});
setTimeout(()=>{if(location.hash==='#rechute')render();home()},300);
window.ElyraRechute={render,sosHTML,home,niveau,SUG};
})();
