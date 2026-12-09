/* ELYRA — Grandir : se comprendre, s'épanouir (développement personnel).
   Une vue #grandir avec ses pages internes : accueil, univers, fiche, exercice guidé, roue des émotions,
   journal d'évolution, profil et objectifs, valeurs, forces, bilan des besoins, carte de soi.
   Contenus : grandir-data.js. Tout reste sur l'appareil, dans le profil (sauvegarde et export habituels).
   Données : ST.prof.gr = {j:[{id,t,cat,titre,txt,ex,rep:[[q,r]],emo:[],int,maj}], prof:{themes:[],obj:[{id,t,txt,u,fait}],pref:{long,src}},
     fav:[], fait:{id:n}, der:{id:t}, lu:{id:t}, val:{choix,top,vie,geste}, forces:{top,plan,log}, bilan:[{t,sc}]} */
(function(){
const A=window.ElyraApp,D=window.ELYRA_GRANDIR;if(!A||!D)return;const {$,esc,G,setP}=A;
const P=()=>{const p=A.st().prof;if(!p.gr||typeof p.gr!=='object')p.gr={};const g=p.gr;
  if(!Array.isArray(g.j))g.j=[];if(!g.prof||typeof g.prof!=='object')g.prof={};const pr=g.prof;
  if(!Array.isArray(pr.themes))pr.themes=[];if(!Array.isArray(pr.obj))pr.obj=[];if(!pr.pref||typeof pr.pref!=='object')pr.pref={long:'tous',src:true};
  for(const k of ['fav'])if(!Array.isArray(g[k]))g[k]=[];for(const k of ['fait','der','lu'])if(!g[k]||typeof g[k]!=='object')g[k]={};
  if(!g.val||typeof g.val!=='object')g.val={};for(const k of ['choix','top'])if(!Array.isArray(g.val[k]))g.val[k]=[];for(const k of ['vie','geste'])if(!g.val[k]||typeof g.val[k]!=='object')g.val[k]={};
  if(!g.forces||typeof g.forces!=='object')g.forces={};if(!Array.isArray(g.forces.top))g.forces.top=[];if(!Array.isArray(g.forces.log))g.forces.log=[];
  if(!Array.isArray(g.bilan))g.bilan=[];if(!g.pc||typeof g.pc!=='object')g.pc={};if(!g.defis||typeof g.defis!=='object')g.defis={};if(!g.defis.fait||typeof g.defis.fait!=='object')g.defis.fait={};if(!Array.isArray(g.hab))g.hab=[];if(!Array.isArray(g.vie))g.vie=[];if(!g.scenes||typeof g.scenes!=='object')g.scenes={};return g};
const save=f=>setP(()=>f(P()));
const toast=m=>{try{A.toast(m)}catch(e){}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const H=s=>esc(G(s));
const U=id=>D.U.find(u=>u[0]===id);
const EXO=id=>D.EX.find(e=>e[0]===id);
const FI=id=>D.FICHES.find(f=>f[0]===id);
const CAT=id=>D.JCAT.find(c=>c[0]===id)||D.JCAT[0];
const NUANCES=D.ROUE.flatMap(f=>f[5].map(n=>({n:n[0],d:n[1],b:n[2],f})));
const NU=n=>NUANCES.find(x=>G(x.n)===n||x.n===n);
const jour=()=>{const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)};
const fmt=t=>new Date(t).toLocaleDateString('fr-BE',{weekday:'short',day:'numeric',month:'short'});
const fmtH=t=>new Date(t).toLocaleTimeString('fr-BE',{hour:'2-digit',minute:'2-digit'});

/* Icônes au trait */
const I={boussole:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',etoile:'<path d="M12 3.5l2.5 5.3 5.7.7-4.2 3.9 1.1 5.7L12 16.3l-5.1 2.8 1.1-5.7L3.8 9.5l5.7-.7z"/>',
 feuille:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-7 10-9"/>',coeur:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 cible:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',liens:'<circle cx="8" cy="12" r="4.5"/><circle cx="16" cy="12" r="4.5"/>',
 pensee:'<path d="M7 17a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8a3.8 3.8 0 0 1 .5 7.6"/><circle cx="9" cy="20" r="1"/><circle cx="12.5" cy="18" r="1.3"/>',
 soleil:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
 bulle:'<path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/>',carnet:'<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h3"/>',moi:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5"/>',
 fleche:'<path d="M9 5l7 7-7 7"/>',roue:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/>',loupe:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
 carte:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',fav:'<path d="M12 3.5l2.5 5.3 5.7.7-4.2 3.9 1.1 5.7L12 16.3l-5.1 2.8 1.1-5.7L3.8 9.5l5.7-.7z"/>'};
const ic=(k,c)=>`<svg viewBox="0 0 24 24" class="${c||'gr-ic'}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${I[k]||''}</svg>`;

/* ---------- État de l'interface ---------- */
const ui={p:'home',arg:null,pile:[],keep:false,step:0,rep:{},emo:[],fam:null,nu:null,bes:[],jq:'',jc:'',jedit:null,jdel:null,jnew:false,vstep:0,bilanR:{},roueSel:[]};
function aller(p,arg,push=true){if(push&&(ui.p!==p||ui.arg!==arg))ui.pile.push([ui.p,ui.arg]);ui.p=p;ui.arg=arg;
  if(location.hash!=='#grandir'){ui.keep=true;location.hash='#grandir'}render();try{window.scrollTo(0,0)}catch(e){}}
function retour(){const x=ui.pile.pop();if(!x&&ui.sortie){const h=ui.sortie;ui.sortie=null;ui.p='home';ui.arg=null;location.hash=h;return}if(x){ui.p=x[0];ui.arg=x[1]}else{ui.p='home';ui.arg=null}render();try{window.scrollTo(0,0)}catch(e){}}
const back=()=>`<button class="back gr-back" data-gr="retour">‹ Retour</button>`;
function entete(t,s,ph){const v=document.getElementById('v-grandir');if(!v)return;v.style.setProperty('--vph',`url(photos/${ph||'montgolfiere'}.webp)`);
  const h=v.querySelector('h1'),p=v.querySelector('.sub');if(h)h.textContent=G(t);if(p)p.textContent=G(s||'')}
function sortie(go){if(!go)return;if(go.startsWith('cat:'))return aller('cat',go.slice(4));if(go.startsWith('#'))return void(location.hash=go);A.doEx(go)}

/* ---------- Accueil de Grandir ---------- */
function suggestions(){const g=P(),th=g.prof.themes,items=[];
  const recent=(A.st().items||[]).find(x=>x.mood&&Date.now()-x.t<864e5);
  for(const e of D.EX){if(!U(e[1])[6])continue;let s=0;if(th.includes(e[1]))s+=3;if(!g.fait[e[0]])s+=2;if(g.fav.includes('ex:'+e[0]))s+=1;
    if(recent&&recent.mood<=2&&['nommer','vague','stop','ecrire'].includes(e[0]))s+=2;if(g.prof.pref.long==='court'&&e[4]>6)s-=2;if(g.prof.pref.long==='long'&&e[4]<5)s-=1;
    items.push({s,go:'ex:'+e[0],t:e[2],d:e[3],tag:'Exercice · '+e[4]+' min'})}
  for(const f of D.FICHES){let s=0;if(th.includes(f[1]))s+=2;if(!g.lu[f[0]])s+=2;items.push({s,go:'fiche:'+f[0],t:f[2],d:f[3],tag:'Comprendre'})}
  if(!g.val.top.length)items.push({s:3+(th.includes('soi')?2:0),go:'valeurs',t:'Mes valeurs',d:'Ce qui compte vraiment pour toi.',tag:'Mieux se connaître'});
  if(!g.forces.top.length)items.push({s:3+(th.includes('soi')?2:0),go:'forces',t:'Mes forces',d:'Ce qui est déjà là, en toi.',tag:'Mieux se connaître'});
  const anx=Object.keys((A.st().prof.tag||{}).m||{}).length>0||!!(A.st().prof.prog||{}).id;
  if(anx)for(const x of items)if(/conf-jugement|men-incert|prediction|incertitude|conf-compassion/.test(x.go))x.s+=2;
  if(!Object.keys(g.pc).length)for(const p of D.PARCOURS||[])items.push({s:2+(th.includes(p[3])?2:0),go:'pc:'+p[0],t:p[1],d:p[2],tag:'Parcours · '+p[5].length+' jours'});
  items.sort((a,b)=>b.s-a.s);const top=items.filter(x=>x.s>=items[0].s-1).slice(0,5);return top[jour()%top.length]}
function home(){const g=P(),h=new Date().getHours(),nm=A.st().prof.name;entete('Grandir','Grandir. Se comprendre. S\'épanouir.','montgolfiere');
  const s=suggestions(),nEx=Object.values(g.fait).reduce((a,b)=>a+b,0),nLu=Object.keys(g.lu).length,obj=g.prof.obj.filter(o=>!o.fait);
  return `<div class="gr-hello"><b>${h<5||h>=18?'Bonsoir':'Bonjour'}${nm?' '+esc(nm):''}</b><p>${H("Ici, on prend le temps de se comprendre. Pas pour devenir quelqu'un d'autre : pour être un peu plus libre d'être soi. Explore à ton rythme, rien n'est obligatoire.")}</p></div>
  ${s?`<button class="gr-sugg" data-go="${esc(s.go)}"><small>Pour toi aujourd'hui · ${esc(s.tag)}</small><b>${H(s.t)}</b><span>${H(s.d)}</span>${ic('fleche','gr-ch')}</button>`:''}
  <div class="gr-trio">
   <button class="gr-mini" data-go="accomp">${ic('bulle')}<b>Mon accompagnatrice</b><small>Parler, explorer</small></button>
   <button class="gr-mini" data-go="journal">${ic('carnet')}<b>Mon journal</b><small>${g.j.length?g.j.length+' entrée'+(g.j.length>1?'s':''):'d\'évolution'}</small></button>
   <button class="gr-mini" data-go="profil">${ic('moi')}<b>Mon profil</b><small>${obj.length?obj.length+' objectif'+(obj.length>1?'s':''):'Objectifs, thèmes'}</small></button></div>
  <h2 class="hg-h">Les huit univers</h2>
  <div class="hg-grid gr-univ">${D.U.filter(u=>!u[7]).map(([id,t,s2,ph,c,i,ok])=>`<button class="hg-tile" data-go="u:${id}" style="--ph:url(photos/${ph}.webp);--c:${c}"><span class="hg-ti">${ic(i)}</span>${ok?'':'<i class="gr-bientot">Bientôt complet</i>'}<span class="hg-tt"><b>${H(t)}</b><small>${H(s2)}</small></span></button>`).join('')}</div>
  ${pcHome()}
  ${obj.length?`<h2 class="hg-h">Mes objectifs</h2><div class="gr-list">${obj.slice(0,3).map(o=>`<button class="gr-row" data-go="profil"><span><b>${esc(o.txt)}</b><small>${o.u&&U(o.u)?H(U(o.u)[1]):'Objectif personnel'}</small></span>${ic('fleche','gr-ch')}</button>`).join('')}</div>`:''}
  <p class="gr-prog" aria-label="Ta progression">${nEx} exercice${nEx>1?'s':''} fait${nEx>1?'s':''} · ${g.j.length} entrée${g.j.length>1?'s':''} au journal · ${nLu} fiche${nLu>1?'s':''} lue${nLu>1?'s':''}</p>
  <p class="note">${H("Ces contenus s'appuient sur des approches reconnues (TCC, ACT, psychologie positive, pleine conscience). Ce sont des outils de bien-être : ils ne remplacent pas un accompagnement par un professionnel.")}</p>`}

/* ---------- Univers ---------- */
function univers(id){const u=U(id);if(!u)return home();entete(u[1],u[2],u[3]);const g=P();
  const outils=id==='emotions'?[['roue','La roue des émotions','Trouver le mot juste pour ce que tu ressens','roue'],['ex:analyse','Analyser une situation','Faits, émotions, pensées, besoins','loupe']]
   :id==='soi'?[['carte','Ma carte','Ce que tu découvres sur toi, réuni','carte'],['valeurs','Mes valeurs','Ce qui compte vraiment','boussole'],['forces','Mes forces','Ce qui est déjà là','etoile'],['bilan','Mes besoins','Un petit bilan de ce qui te nourrit','coeur']]
   :id==='confiance'?[['defis','Mes défis','De petits pas pour oser','cible'],['ex:reussites','Mes réussites','Trois réussites du jour','etoile'],['ex:critique','Ma voix critique','Lui répondre autrement','bulle'],['ex:pausecomp','Pause de bienveillance','Trois phrases, trois minutes','coeur']]
   :id==='blessures'?[['ex:ancrage','Revenir ici','Quand une émotion submerge','feuille'],['ex:lieusur','Mon lieu sûr','Un refuge intérieur','coeur'],['ex:reveil','Une vieille blessure','Distinguer maintenant et avant','boussole'],['fiche:bl-aide','Vers qui se tourner','Se faire aider en Belgique','bulle']]
   :id==='objectifs'?[['ex:smart','Un objectif SMART','Transformer une envie en objectif','cible'],['habitudes','Mes habitudes','Petites, accrochées à un repère','feuille'],['ex:woop','WOOP','Prévoir l\'obstacle','boussole'],['ex:cinqmin','Commencer 5 minutes','Pour la tâche qu\'on repousse','etoile']]
   :id==='relations'?[['scenes','Mises en situation','S\'entraîner sans enjeu','bulle'],['ex:limite','Poser une limite','Dire où tu t\'arrêtes','cible'],['ex:relsit','Une situation qui coince','Comprendre ce qui s\'est joué','loupe'],['ex:conversation','Une conversation difficile','La préparer','liens']]
   :id==='epanouir'?[['rouevie','Ma roue de vie','Où en es-tu, domaine par domaine','roue'],['ex:cercle','Ce qui dépend de moi','Les trois cercles','boussole'],['ex:ressources','Mes ressources','Ce qui te fait du bien','soleil'],['ex:ralentir','Ralentir','Une chose, lentement','feuille']]
   :id==='mental'?[['ex:pieges','Repérer le piège','Les pensées qui déforment','loupe'],['ex:defusion','Prendre de la distance','Avoir une pensée sans l\'être','pensee'],['ex:rumination','Sortir d\'une rumination','Du pourquoi au comment','boussole'],['ex:troisbonnes','Trois bonnes choses','Le soir, ce qui a été bon','soleil']]:[];
  const fiches=D.FICHES.filter(f=>f[1]===id),exos=D.EX.filter(e=>e[1]===id&&!outils.some(o=>o[0]==='ex:'+e[0])),pcs=(D.PARCOURS||[]).filter(x=>x[3]===id);
  const deja=(D.DEJA[id]||[]).map(([go,t,d])=>`<button class="gr-row" data-sortie="${esc(go)}"><span><b>${H(t)}</b><small>${H(d)}</small></span>${ic('fleche','gr-ch')}</button>`).join('');
  if(id==='blessures'&&!g.blOk&&D.BL_SEUIL){const S=D.BL_SEUIL;return `${back()}<p class="gr-intro" style="--c:${u[4]}">${H(D.INTRO[id])}</p>
   <div class="card gr-seuil"><h3>${H(S[0])}</h3><p class="sub">${H(S[1])}</p><ul>${S[2].map(x=>`<li>${H(x)}</li>`).join('')}</ul>
   <div class="row mt"><button class="main" data-gr="blok">J'entre, à mon rythme</button><button class="ghost" data-gr="retour">Pas maintenant</button></div></div>
   <button class="gr-row" data-go="fiche:bl-aide"><span><b>Vers qui se tourner</b><small>Se faire aider en Belgique</small></span>${ic('fleche','gr-ch')}</button>`}
  return `${back()}<p class="gr-intro" style="--c:${u[4]}">${H(D.INTRO[id])}</p>
  ${u[6]?`${outils.length?`<div class="gr-outils">${outils.map(([go,t,d,i])=>`<button class="gr-outil" data-go="${go}" style="--c:${u[4]}">${ic(i)}<b>${H(t)}</b><small>${H(d)}</small></button>`).join('')}</div>`:''}
   ${pcs.length?`<h2 class="hg-h">Parcours</h2><div class="gr-list">${pcs.map(pcRow).join('')}</div>`:''}
   <h2 class="hg-h">Comprendre</h2><div class="gr-list">${fiches.map(f=>`<button class="gr-row" data-go="fiche:${f[0]}"><span><b>${H(f[2])}</b><small>${H(f[3])}</small></span>${g.lu[f[0]]?'<i class="gr-lu">lu</i>':''}${ic('fleche','gr-ch')}</button>`).join('')}</div>
   <h2 class="hg-h">Exercices</h2><div class="gr-list">${exos.map(e=>`<button class="gr-row" data-go="ex:${e[0]}"><span><b>${H(e[2])}</b><small>${H(e[3])} · ${e[4]} min</small></span>${g.fait[e[0]]?`<i class="gr-lu">fait ${g.fait[e[0]]}×</i>`:''}${ic('fleche','gr-ch')}</button>`).join('')}</div>`
  :`<div class="card gr-soon"><span class="tag">Bientôt dans cet univers</span><ul>${(D.BIENTOT[id]||[]).map(x=>`<li>${H(x)}</li>`).join('')}</ul><p class="sub">Cet univers se construit. En attendant, voici ce qui existe déjà dans ELYRA.</p></div>`}
  ${deja?`<h2 class="hg-h">${u[6]?'Aussi dans ELYRA':'Déjà dans ELYRA'}</h2><div class="gr-list">${deja}</div>`:''}`}
function seancesCat(c){const C=window.ELYRA_CONTENT||{},L=(C.meds||[]).filter(m=>m.c===c);entete('Séances','Des séances guidées d\'ELYRA','relax');
  const min=m=>Math.max(1,Math.round((m.s||[]).reduce((a,x)=>a+(+x[1]||0),0)/60));
  return `${back()}<div class="gr-list">${L.map(m=>`<button class="gr-row" data-sortie="med:${esc(m.k)}"><span><b>${H(m.t)}</b><small>${H(m.d||'')}</small></span><i class="gr-lu">${min(m)} min</i></button>`).join('')||'<p class="sub">Aucune séance.</p>'}</div>`}

/* ---------- Fiche ---------- */
function fiche(id){const f=FI(id);if(!f)return home();const u=U(f[1]);entete(f[2],f[3],u[3]);const g=P();
  if(!g.lu[id])save(x=>{x.lu[id]=Date.now()});const fav=g.fav.includes('fiche:'+id);
  const cls=t=>/recherche/i.test(t)?'sci':/^Exercice/.test(t)?'ex':/introspection/i.test(t)?'intro':/Prudence/.test(t)?'prud':'app';
  return `${back()}<div class="gr-fiche">${f[4].map(([t,x])=>`<section class="gr-sec ${cls(t)}"><span class="gr-lab">${H(t)}</span><p>${H(x)}</p></section>`).join('')}
  ${f[5].length&&P().prof.pref.src!==false?`<details class="gr-src"><summary>Sources</summary><ul>${f[5].map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details>`:''}
  <div class="row mt"><button class="ghost" data-fav="fiche:${id}" aria-pressed="${fav}">${fav?'★ Dans mes favoris':'☆ Garder en favori'}</button></div></div>`}

/* ---------- Sélecteurs réutilisables ---------- */
function emoPicker(){const fam=ui.fam||D.ROUE[0][0],f=D.ROUE.find(x=>x[0]===fam);
  return `<div class="gr-emosel">${ui.emo.length?ui.emo.map(n=>`<button class="gr-chip on" data-emodel="${esc(n)}">${esc(n)} ×</button>`).join(''):'<small>Aucune émotion choisie</small>'}</div>
  <div class="gr-fams">${D.ROUE.map(([id,n,c])=>`<button data-fam="${id}" style="--c:${c}" aria-pressed="${id===fam}">${esc(n)}</button>`).join('')}</div>
  <div class="gr-nuances" style="--c:${f[2]}">${f[5].map((n,i)=>{const nm=G(n[0]);return `<button class="gr-chip${ui.emo.includes(nm)?' on':''}" data-emo="${esc(nm)}" style="--i:${(i+1)/6}" title="${H(n[1])}">${esc(nm)}</button>`}).join('')}</div>`}
function besPicker(){return `<div class="gr-bes">${D.BESOINS.map(([gr,L])=>`<div><small>${esc(gr)}</small>${L.map(b=>{const n=G(b);return `<button class="gr-chip${ui.bes.includes(n)?' on':''}" data-bes="${esc(n)}">${esc(n)}</button>`}).join('')}</div>`).join('')}</div>`}

/* ---------- Exercice guidé (moteur à étapes) ---------- */
function exo(id){const e=EXO(id);if(!e)return home();const u=U(e[1]);entete(e[2],e[5]+' · '+e[4]+' min',u[3]);const S=e[6];
  if(ui.step>=S.length)return exoFin(e);const s=S[ui.step],k=s.k||('s'+ui.step),v=ui.rep[k];
  let q=s.q;if(q==='@question')q=D.QUESTIONS[jour()%D.QUESTIONS.length];
  let champ='';
  if(s.t==='texte')champ=`<textarea id="grIn" rows="5" maxlength="4000" aria-label="${H(q)}">${esc(v||'')}</textarea>`;
  else if(s.t==='court')champ=`<input id="grIn" maxlength="300" value="${esc(v||'')}" aria-label="${H(q)}">`;
  else if(s.t==='echelle')champ=`<div class="gr-scale"><input type="range" id="grIn" min="0" max="10" value="${v==null?5:v}" aria-label="${H(q)}"><b id="grInV">${v==null?5:v}</b><span>/10</span></div>`;
  else if(s.t==='emotions')champ=emoPicker();
  else if(s.t==='besoins')champ=besPicker();
  else if(s.t==='choix')champ=`<div class="gr-choix">${s.o.map((o,i)=>`<button class="gr-opt" data-opt="${i}" aria-pressed="${v===G(o)}">${H(o)}</button>`).join('')}</div>`;
  else if(s.t==='multi')champ=`<div class="gr-choix multi">${s.o.map((o,i)=>`<button class="gr-opt" data-mopt="${i}" aria-pressed="${Array.isArray(v)&&v.includes(G(o))}">${H(o)}</button>`).join('')}</div>`;
  return `${back()}${e[1]==='blessures'&&e[0]!=='ancrage'?'<button class="gr-chip gr-ancre" data-gr="ancrer">Revenir ici, maintenant</button>':''}<div class="gr-exo"><div class="gr-pbar"><i style="width:${Math.round(ui.step/S.length*100)}%"></i></div><small class="gr-etape">Étape ${ui.step+1} sur ${S.length}</small>
  <h2 class="gr-q">${H(q)}</h2>${s.aide?`<p class="gr-aide">${H(s.aide)}</p>`:''}${champ}
  <div class="row gr-nav">${ui.step?'<button class="ghost" data-gr="prec">Précédent</button>':''}<button class="main" data-gr="suiv">${ui.step===S.length-1?'Terminer':'Suivant'}</button></div></div>`}
function lire(e){const s=e[6][ui.step];if(!s)return;const k=s.k||('s'+ui.step),el=$('#grIn');
  if(s.t==='emotions'){ui.rep[k]=ui.emo.slice()}else if(s.t==='besoins'){ui.rep[k]=ui.bes.slice()}
  else if(el&&['texte','court'].includes(s.t))ui.rep[k]=el.value.trim();else if(el&&s.t==='echelle')ui.rep[k]=+el.value}
function prepEtape(e){const s=e[6][ui.step];if(!s)return;const v=ui.rep[s.k||('s'+ui.step)];
  if(s.t==='emotions')ui.emo=Array.isArray(v)?v.slice():[];if(s.t==='besoins')ui.bes=Array.isArray(v)?v.slice():[]}
function reponses(e){return e[6].map((s,i)=>{const k=s.k||('s'+i),v=ui.rep[k];let q=s.q==='@question'?D.QUESTIONS[jour()%D.QUESTIONS.length]:s.q;
  if(s.t==='info'||v==null||v===''||(Array.isArray(v)&&!v.length))return null;return [G(q),Array.isArray(v)?v.join(' · '):s.t==='echelle'?v+'/10':String(v)]}).filter(Boolean)}
function cnvPhrase(){const r=ui.rep,el=(r.emo||[]).map(x=>D.ADJ[x]?G(D.ADJ[x]):x.toLowerCase()),e=el.length>1?el.slice(0,-1).join(', ')+' et '+el[el.length-1]:el.join(''),b=(r.besoin||[]).map(x=>x.toLowerCase()).join(' et ');
  return `${r.obs?'Quand '+r.obs.replace(/^quand\s+/i,'')+', ':''}${e?'je me sens '+e:''}${b?' parce que j\'ai besoin de '+b:''}.${r.dem?' '+r.dem:''}`.replace(/^\./,'').trim()}
function bilanRelTxt(){const r=ui.rep,dur=/Jamais|Rarement/.test(r.non||'')||/Rarement/.test(r.besoins||'');
  return `<p class="gr-fin">${H(dur?"Ce que tu décris mérite de l'attention : quand on ne peut pas dire non et que ses besoins comptent peu, une relation pèse. Cela ne dit rien de définitif sur l'autre, mais tu as le droit de te protéger, de poser des limites, et d'en parler à quelqu'un de confiance.":"Merci d'avoir pris ce temps. Observer comment tu te sens dans une relation t'aide à savoir ce que tu veux garder, et ce que tu aimerais ajuster.")}</p>
  ${/peur/.test(r.non||'')?`<div class="card gr-aidepro"><p>${H("Si tu as peur de la réaction de l'autre, si l'on te rabaisse, te contrôle ou te menace, tu peux en parler gratuitement et anonymement à la ligne Écoute Violences Conjugales, 24 h/24.")}</p><p class="mt"><a class="btn ghost" href="tel:080030030">0800 30 030</a> <a class="btn ghost" href="tel:112">Danger immédiat : 112</a></p></div>`:''}`}
function exoFin(e){const fin=e[7]==='@bilanrel'?bilanRelTxt():e[7]==='@cnv'?`<p class="gr-aide">Ton message, à adapter avec tes mots :</p><blockquote class="gr-cnv">${esc(cnvPhrase())}</blockquote><p class="gr-aide">${H("Ce n'est pas une formule magique : l'autre reste libre de sa réponse. Mais un message clair et sans reproche a plus de chances d'être entendu.")}</p>`:`<p class="gr-fin">${H(e[7])}</p>`;
  const reps=reponses(e);
  return `<div class="gr-exo gr-done">${ic('feuille','gr-big')}<h2 class="gr-q">C'est fait</h2>${fin}
  ${reps.length?`<div class="row gr-nav"><button class="main" data-gr="garder">Garder dans mon journal</button><button class="ghost" data-gr="nogarder">Terminer sans garder</button></div>`:`<div class="row gr-nav"><button class="main" data-gr="nogarder">Terminer</button></div>`}
  <div class="row mt"><button class="ghost" data-fav="ex:${e[0]}" aria-pressed="${P().fav.includes('ex:'+e[0])}">${P().fav.includes('ex:'+e[0])?'★ Dans mes favoris':'☆ Garder en favori'}</button></div></div>`}
function finir(garder){const e=EXO(ui.arg);if(!e)return;const reps=reponses(e);
  save(g=>{g.fait[e[0]]=(g.fait[e[0]]||0)+1;g.der[e[0]]=Date.now();
    if(e[0]==='smart'&&(ui.rep.obj||ui.rep.s))g.prof.obj.push({id:uid(),t:Date.now(),txt:String(ui.rep.obj||ui.rep.s).slice(0,160),u:'objectifs',pas:ui.rep.pas||'',smart:{s:ui.rep.s||'',m:ui.rep.m||'',r:ui.rep.r||'',t:ui.rep.t||''}});
    if(garder&&reps.length){const it={id:uid(),t:Date.now(),cat:e[8],titre:G(e[2]),txt:e[7]==='@cnv'?cnvPhrase():'',ex:e[0],rep:reps};
      if(Array.isArray(ui.rep.emo))it.emo=ui.rep.emo.slice();const ints=['int','avant','croit1'].map(k=>ui.rep[k]).find(x=>typeof x==='number');if(typeof ints==='number')it.int=ints;g.j.unshift(it)}});
  const st=ui.stash;
  toast(e[0]==='smart'?'Objectif ajouté à ton profil':garder?'Gardé dans ton journal':'Bravo');ui.rep={};ui.step=0;ui.emo=[];ui.bes=[];retour();if(st&&e[0]==='ancrage'&&ui.p==='ex'&&ui.arg===st.arg){ui.stash=null;ui.step=st.step;ui.rep=st.rep;prepEtape(EXO(st.arg));render()}}

/* ---------- La roue des émotions ---------- */
function roueSVG(){const cx=150,cy=150,r0=46,r1=142,n=D.ROUE.length,sel=ui.fam;
  const pt=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
  return `<svg viewBox="0 0 300 300" class="gr-roue" role="group" aria-label="Roue des émotions">${D.ROUE.map((f,i)=>{const a0=-Math.PI/2+i*2*Math.PI/n+.012,a1=a0+2*Math.PI/n-.024;
   const [x0,y0]=pt(r1,a0),[x1,y1]=pt(r1,a1),[x2,y2]=pt(r0,a1),[x3,y3]=pt(r0,a0),am=(a0+a1)/2,[lx,ly]=pt((r0+r1)/2+6,am);
   const nb=f[5].length,arcs=f[5].map((nu,j)=>{const b0=a0+j*(a1-a0)/nb,b1=b0+(a1-a0)/nb-.01,[p0x,p0y]=pt(r1+2,b0),[p1x,p1y]=pt(r1+2,b1),[p2x,p2y]=pt(r1+8,b1),[p3x,p3y]=pt(r1+8,b0);
     return `<path d="M${p0x} ${p0y}A${r1+2} ${r1+2} 0 0 1 ${p1x} ${p1y}L${p2x} ${p2y}A${r1+8} ${r1+8} 0 0 0 ${p3x} ${p3y}Z" fill="${f[2]}" opacity="${.25+.75*(j+1)/nb}"/>`}).join('');
   return `<g class="gr-pet${sel===f[0]?' on':''}" data-fam="${f[0]}" tabindex="0" role="button" aria-label="${esc(f[1])}"><path d="M${x0} ${y0}A${r1} ${r1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 0 0 ${x3} ${y3}Z" fill="${f[2]}"/>${arcs}<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle">${esc(f[1].split(' ')[0])}</text></g>`}).join('')}
   <circle cx="${cx}" cy="${cy}" r="${r0-4}" class="gr-centre"/><text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" class="gr-ctxt">${sel?'':'Touche'}</text>${sel?`<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" class="gr-ctxt">${esc(D.ROUE.find(f=>f[0]===sel)[1].split(' ')[0])}</text>`:''}</svg>`}
function roue(){entete('La roue des émotions','Trouver le mot juste, c\'est déjà s\'apaiser.','emotion');const f=D.ROUE.find(x=>x[0]===ui.fam),nu=ui.nu&&NU(ui.nu);
  return `${back()}<p class="gr-aide">${H("Touche la famille qui se rapproche le plus de ce que tu ressens, puis choisis la nuance la plus juste. Tu peux en choisir plusieurs : on ressent souvent un mélange.")}</p>
  ${roueSVG()}
  ${f?`<div class="gr-fampan" style="--c:${f[2]}"><h3>${esc(f[1])}</h3><p class="sub">${H(f[3])}</p>
   <small class="gr-int">de la plus légère à la plus intense</small>
   <div class="gr-nuances">${f[5].map((n,i)=>{const nm=G(n[0]);return `<button class="gr-chip${ui.roueSel.includes(nm)?' on':''}${ui.nu===nm?' vu':''}" data-nu="${esc(nm)}" style="--i:${(i+1)/6}">${esc(nm)}</button>`}).join('')}</div>
   ${nu?`<div class="gr-nudet"><b>${esc(G(nu.n))}</b><p>${H(nu.d)}</p><p><small>Besoin souvent en jeu</small> ${H(nu.b)}</p><p><small>Ce qui peut aider</small> ${H(f[4])}</p>
    <button class="${ui.roueSel.includes(G(nu.n))?'ghost':'main'}" data-rsel="${esc(G(nu.n))}">${ui.roueSel.includes(G(nu.n))?'Retirer':'C\'est ce que je ressens'}</button></div>`:''}</div>`:''}
  ${ui.roueSel.length?`<div class="card gr-roueres"><span class="tag lav">Ce que je ressens</span><p class="mt"><b>${ui.roueSel.map(esc).join(', ')}</b></p>
   <div class="gr-scale"><input type="range" id="grRInt" min="0" max="10" value="5" aria-label="Intensité"><b id="grRIntV">5</b><span>/10</span></div>
   <input id="grRNote" maxlength="400" placeholder="Une note (facultatif)" aria-label="Note">
   <div class="row mt"><button class="main" data-gr="rnoter">Noter dans mon journal</button><button class="ghost" data-gr="ranalyser">Analyser la situation</button></div></div>`:''}
  <p class="note">${H("Cette roue a été construite pour ELYRA à partir des grandes familles d'émotions décrites en psychologie. D'autres classements existent : l'important est de trouver tes mots.")}</p>`}

/* ---------- Journal d'évolution ---------- */
function jListe(){const g=P(),q=ui.jq.trim().toLowerCase();return g.j.filter(x=>(!ui.jc||x.cat===ui.jc)&&(!q||[x.titre,x.txt,...(x.rep||[]).flat(),...(x.emo||[])].join(' ').toLowerCase().includes(q)))}
function graphe(){const g=P(),W=8,now=Date.now(),sem=[...Array(W)].map((_,i)=>({n:0,s:0,c:0,d:now-(W-1-i)*7*864e5}));
  for(const x of g.j){const i=W-1-Math.floor((now-x.t)/(7*864e5));if(i<0||i>=W)continue;sem[i].n++;if(typeof x.int==='number'){sem[i].s+=x.int;sem[i].c++}}
  const max=Math.max(1,...sem.map(s=>s.n)),pts=sem.map((s,i)=>s.c?[22+i*38,100-s.s/s.c*8.5]:null);const line=pts.filter(Boolean);
  return `<svg viewBox="0 0 320 128" class="gr-graph" role="img" aria-label="Entrées par semaine sur 8 semaines">${sem.map((s,i)=>`<rect x="${10+i*38}" y="${104-s.n/max*80}" width="24" height="${s.n/max*80}" rx="5" class="gr-bar"/><text x="${22+i*38}" y="120" text-anchor="middle">${i===W-1?'cette sem.':new Date(s.d).toLocaleDateString('fr-BE',{day:'numeric',month:'numeric'})}</text>`).join('')}
  ${line.length>1?`<polyline points="${line.map(p=>p.join(',')).join(' ')}" class="gr-line"/>${line.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3" class="gr-dot"/>`).join('')}`:''}</svg>
  <p class="gr-leg"><i class="b"></i> entrées par semaine${line.length>1?' <i class="l"></i> intensité moyenne des émotions notées':''}</p>`}
function entree(x){const c=CAT(x.cat);if(ui.jedit===x.id)return `<div class="gr-ent edit"><select id="grECat">${D.JCAT.map(([id,n])=>`<option value="${id}"${id===x.cat?' selected':''}>${esc(n)}</option>`).join('')}</select>
  <input id="grETit" maxlength="120" value="${esc(x.titre||'')}" aria-label="Titre"><textarea id="grETxt" rows="5" maxlength="6000" aria-label="Texte">${esc(x.txt||'')}</textarea>
  <div class="row"><button class="main" data-jsave="${x.id}">Enregistrer</button><button class="ghost" data-gr="jannule">Annuler</button></div></div>`;
  return `<article class="gr-ent" style="--c:${c[2]}"><header><span class="gr-cat">${esc(c[1])}</span><time>${fmt(x.t)} · ${fmtH(x.t)}</time></header>
  ${x.titre?`<h3>${esc(x.titre)}</h3>`:''}${x.txt?`<p>${esc(x.txt).replace(/\n/g,'<br>')}</p>`:''}
  ${(x.rep||[]).length?`<dl>${x.rep.map(([q,r])=>`<dt>${esc(q)}</dt><dd>${esc(r).replace(/\n/g,'<br>')}</dd>`).join('')}</dl>`:''}
  ${typeof x.int==='number'&&!(x.rep||[]).length?`<p class="sub">Intensité : ${x.int}/10</p>`:''}
  <footer>${ui.jdel===x.id?`<span>Supprimer pour de bon ?</span><button class="ghost" data-jdelok="${x.id}">Oui, supprimer</button><button class="ghost" data-gr="jannule">Non</button>`:`<button class="ghost" data-jedit="${x.id}">Modifier</button><button class="ghost" data-jdel="${x.id}">Supprimer</button>`}</footer></article>`}
function journal(){entete('Mon journal d\'évolution','Tes pensées, tes prises de conscience, tes réussites.','bibliotheque');const g=P(),L=jListe();
  return `${back()}${ui.jnew?`<div class="card gr-jnew"><select id="grJCat" aria-label="Catégorie">${D.JCAT.map(([id,n])=>`<option value="${id}">${esc(n)}</option>`).join('')}</select>
   <input id="grJTit" maxlength="120" placeholder="Un titre (facultatif)" aria-label="Titre"><textarea id="grJTxt" rows="6" maxlength="6000" placeholder="Écris ce qui vient…" aria-label="Texte"></textarea>
   <div class="row"><button class="main" data-gr="jadd">Enregistrer</button><button class="ghost" data-gr="jferme">Annuler</button></div></div>`
  :`<button class="main gr-jbtn" data-gr="jnew">Écrire une entrée</button>`}
  ${g.j.length>2?`<div class="card">${graphe()}</div>`:''}
  ${g.j.length?`<label class="hg-search gr-js">${ic('loupe','es-ic')}<input id="grJQ" type="search" placeholder="Chercher dans mon journal" value="${esc(ui.jq)}" aria-label="Chercher dans mon journal" autocomplete="off"></label>
  <div class="gr-jcats"><button data-jc="" aria-pressed="${!ui.jc}">Tout</button>${D.JCAT.filter(([id])=>g.j.some(x=>x.cat===id)).map(([id,n,c])=>`<button data-jc="${id}" style="--c:${c}" aria-pressed="${ui.jc===id}">${esc(n)}</button>`).join('')}</div>
  <div id="grJL">${L.map(entree).join('')||'<p class="sub">Rien trouvé.</p>'}</div>`:`<p class="sub gr-vide">${H("Ton journal est vide pour l'instant. Les exercices que tu fais peuvent s'y ranger, et tu peux écrire librement quand tu veux. Tout reste sur ton téléphone.")}</p>`}`}

/* ---------- Profil, thèmes, objectifs ---------- */
function profil(){entete('Mon profil','Ce que tu choisis de partager, pour des suggestions qui te ressemblent.','lumiere');const g=P(),pr=g.prof;
  const favs=g.fav.map(f=>{const [k,id]=f.split(':');const x=k==='ex'?EXO(id):FI(id);return x?`<button class="gr-row" data-go="${k==='ex'?'ex':'fiche'}:${id}"><span><b>${H(k==='ex'?x[2]:x[2])}</b><small>${k==='ex'?'Exercice':'Fiche'}</small></span>${ic('fleche','gr-ch')}</button>`:''}).join('');
  return `${back()}<h2 class="hg-h">Ce sur quoi j'aimerais avancer</h2><p class="gr-aide">Choisis autant de thèmes que tu veux. Tu peux changer quand tu veux.</p>
  <div class="gr-themes">${D.THEMES.map(([id,n])=>`<button class="gr-chip${pr.themes.includes(id)?' on':''}" data-theme2="${id}">${esc(n)}</button>`).join('')}</div>
  <h2 class="hg-h">Mes objectifs</h2>
  <div class="gr-list">${pr.obj.map(o=>`<div class="gr-obj${o.fait?' fait':''}"><button class="gr-ck" data-ofait="${o.id}" aria-pressed="${!!o.fait}" aria-label="Atteint">${o.fait?'✓':''}</button><span><b>${esc(o.txt)}</b><small>${o.u&&U(o.u)?H(U(o.u)[1]):'Objectif personnel'}${o.fait?' · atteint':''}</small>${o.pas&&!o.fait?`<small>Premier pas : ${esc(o.pas)}</small>`:''}</span><button class="gr-x" data-odel="${o.id}" aria-label="Supprimer">×</button></div>`).join('')}</div>
  <div class="gr-oadd"><input id="grOTxt" maxlength="160" placeholder="Un objectif : « oser dire non au travail »" aria-label="Nouvel objectif">
   <select id="grOU" aria-label="Univers"><option value="">Sans univers</option>${D.U.filter(u=>!u[7]).map(u=>`<option value="${u[0]}">${H(u[1])}</option>`).join('')}</select><button class="main" data-gr="oadd">Ajouter</button></div>
  <h2 class="hg-h">Mes préférences</h2>
  <p class="gr-aide">Les exercices que je préfère</p><div class="gr-themes">${[['court','Courts'],['tous','Courts et longs'],['long','Approfondis']].map(([k,n])=>`<button class="gr-chip${pr.pref.long===k?' on':''}" data-plong="${k}">${n}</button>`).join('')}</div>
  <p class="gr-aide">Afficher les sources scientifiques dans les fiches</p><div class="gr-themes">${[[true,'Oui'],[false,'Non']].map(([k,n])=>`<button class="gr-chip${pr.pref.src===k?' on':''}" data-psrc="${k}">${n}</button>`).join('')}</div>
  ${favs?`<h2 class="hg-h">Mes favoris</h2><div class="gr-list">${favs}</div>`:''}`}

/* ---------- Valeurs (tri en trois temps) ---------- */
function valeurs(){entete('Mes valeurs','Ta boussole : ce qui compte vraiment pour toi.','riviere');const v=P().val;
  if(ui.vstep<0)ui.vstep=v.top.length?3:0;
  if(ui.vstep<=1){const pool=ui.vstep===0?D.VALEURS.map(x=>G(x[0])):v.choix,sel=ui.vstep===0?v.choix:v.top;
    return `${back()}<p class="gr-aide">${ui.vstep===0?H("Étape 1 sur 3. Touche toutes les valeurs qui comptent pour toi, sans trop réfléchir. Pas celles qu'on attend de toi : les tiennes."):H("Étape 2 sur 3. Parmi elles, garde les 5 qui comptent le plus, celles que tu ne voudrais pas abandonner.")}</p>
    <div class="gr-vals">${pool.map(n=>{const d=D.VALEURS.find(x=>G(x[0])===n);return `<button class="gr-val${sel.includes(n)?' on':''}" data-val="${esc(n)}"><b>${esc(n)}</b><small>${d?H(d[1]):''}</small></button>`}).join('')}</div>
    <div class="row gr-nav">${ui.vstep?'<button class="ghost" data-gr="vprec">Précédent</button>':''}<button class="main" data-gr="vsuiv" ${(ui.vstep===0?v.choix.length>=3:v.top.length>=1&&v.top.length<=5)?'':'disabled'}>Suivant</button></div>
    <p class="note">${ui.vstep===0?`${v.choix.length} choisie${v.choix.length>1?'s':''} (au moins 3)`:`${v.top.length}/5`}</p>`}
  if(ui.vstep===2)return `${back()}<p class="gr-aide">${H("Étape 3 sur 3. Pour chacune, à quel point arrives-tu à vivre selon elle en ce moment ? Ce n'est pas une note sur toi : juste un repère. Puis un tout petit geste possible cette semaine.")}</p>
    ${v.top.map((n,i)=>`<div class="card gr-vrate"><b>${esc(n)}</b><div class="gr-scale"><input type="range" min="0" max="10" value="${v.vie[n]??5}" data-vvie="${i}" aria-label="${esc(n)}"><b>${v.vie[n]??5}</b><span>/10</span></div>
    <input maxlength="160" data-vgeste="${i}" value="${esc(v.geste[n]||'')}" placeholder="Un petit geste cette semaine" aria-label="Un petit geste pour ${esc(n)}"></div>`).join('')}
    <div class="row gr-nav"><button class="ghost" data-gr="vprec">Précédent</button><button class="main" data-gr="vfin">Voir ma boussole</button></div>`;
  return `${back()}<div class="gr-bous">${v.top.map(n=>{const x=v.vie[n]??5;return `<div class="gr-bv"><span><b>${esc(n)}</b>${v.geste[n]?`<small>${esc(v.geste[n])}</small>`:''}</span><i style="--x:${x/10}"></i><em>${x}/10</em></div>`}).join('')}</div>
  <p class="gr-aide">${H("Une valeur à 4/10, ce n'est pas un échec : c'est une direction où un petit pas aurait du sens. Les valeurs ne s'atteignent pas, elles se vivent, un geste à la fois.")}</p>
  <div class="row gr-nav"><button class="ghost" data-gr="vrefaire">Refaire le tri</button><button class="ghost" data-gr="vmaj">Mettre à jour mes repères</button></div>
  <button class="gr-row" data-go="fiche:soi-valeurs"><span><b>Valeurs et objectifs</b><small>Comprendre la différence</small></span>${ic('fleche','gr-ch')}</button>`}

/* ---------- Forces ---------- */
function forces(){entete('Mes forces','Ce qui est déjà là, et sur quoi t\'appuyer.','force');const f=P().forces;
  const plan=f.plan;const cette=f.log.filter(t=>Date.now()-t<7*864e5).length;
  return `${back()}<p class="gr-aide">${H("Lis les descriptions et touche jusqu'à 5 forces qui te ressemblent vraiment : celles qui te viennent naturellement, qui te donnent de l'énergie, que tes proches reconnaissent chez toi.")}</p>
  <div class="gr-vals">${D.FORCES.map(([n,d])=>{const nm=G(n);return `<button class="gr-val${f.top.includes(nm)?' on':''}" data-force="${esc(nm)}"><b>${esc(nm)}</b><small>${H(d)}</small></button>`}).join('')}</div>
  <p class="note">${f.top.length}/5</p>
  ${f.top.length?`<div class="card"><span class="tag">Cette semaine</span><h3 class="mt">Utiliser une force d'une façon nouvelle</h3>
   <p class="sub">${H("C'est l'exercice testé par Seligman et ses collègues : chaque jour pendant une semaine, utiliser l'une de ses forces d'une façon nouvelle.")}</p>
   <select id="grFF" aria-label="Force">${f.top.map(n=>`<option${plan&&plan.f===n?' selected':''}>${esc(n)}</option>`).join('')}</select>
   <input id="grFT" maxlength="200" value="${esc(plan?plan.txt:'')}" placeholder="${esc(G((D.FORCES.find(x=>G(x[0])===(plan?plan.f:f.top[0]))||D.FORCES[0])[2]))}" aria-label="Comment">
   <div class="row mt"><button class="main" data-gr="fplan">${plan?'Mettre à jour':'C\'est mon plan'}</button>${plan?'<button class="ghost" data-gr="flog">Je l\'ai fait aujourd\'hui</button>':''}</div>
   ${plan?`<p class="note">${cette} fois ces 7 derniers jours</p>`:''}</div>`:''}
  <button class="gr-row" data-go="fiche:soi-forces"><span><b>Tes forces</b><small>Ce que dit la recherche</small></span>${ic('fleche','gr-ch')}</button>`}

/* ---------- Bilan des besoins ---------- */
function bilan(){entete('Mes besoins','Un petit bilan de ce qui te nourrit en ce moment.','lac');const g=P(),last=g.bilan[0];
  if(ui.arg==='q'||!last){const tot=D.BILAN.length*3,fait=Object.keys(ui.bilanR).length;
    return `${back()}<p class="gr-aide">${H("Pour chaque phrase, dis à quel point elle est vraie pour toi ces temps-ci. Ce n'est pas un test validé : une photo de ce moment, pour réfléchir.")}</p>
    ${D.BILAN.map(([id,n,qs])=>qs.map((q,i)=>`<div class="gr-bq"><p>${H(q)}</p><div class="gr-bopts">${D.BILAN_REP.map((r,v)=>`<button data-bq="${id}|${i}|${v}" aria-pressed="${ui.bilanR[id+'|'+i]===v}">${esc(r)}</button>`).join('')}</div></div>`).join('')).join('')}
    <div class="row gr-nav"><button class="main" data-gr="bfin" ${fait===tot?'':'disabled'}>Voir mon bilan</button></div><p class="note">${fait}/${tot}</p>`}
  const sc=last.sc,ord=D.BILAN.slice().sort((a,b)=>sc[a[0]]-sc[b[0]]),bas=ord[0],prev=g.bilan[1];
  return `${back()}<p class="sub">Bilan du ${fmt(last.t)}</p><div class="gr-bous">${D.BILAN.map(([id,n])=>{const x=sc[id];const pv=prev&&prev.sc[id]!=null?prev.sc[id]:null;
   return `<div class="gr-bv"><span><b>${esc(n)}</b>${pv!=null&&Math.abs(pv-x)>=.1?`<small>${x>pv?'en hausse':'en baisse'} depuis le ${fmt(prev.t)}</small>`:''}</span><i style="--x:${x}"></i><em>${Math.round(x*100)}%</em></div>`}).join('')}</div>
  <div class="card"><span class="tag">Une piste</span><h3 class="mt">${esc(bas[1])}</h3><p class="sub">${H("Ce besoin semble le moins nourri en ce moment. Une idée toute simple :")} ${H(bas[3])}</p></div>
  <div class="row gr-nav"><button class="ghost" data-gr="brefaire">Refaire le bilan</button></div>
  <button class="gr-row" data-go="fiche:soi-besoins"><span><b>Les besoins psychologiques</b><small>Ce que dit la recherche</small></span>${ic('fleche','gr-ch')}</button>`}

/* ---------- Ma carte ---------- */
function carte(){entete('Ma carte','Ce que tu découvres sur toi, réuni au même endroit.','riviere');const g=P();
  const der=id=>g.j.find(x=>x.ex===id),rv=(x,k)=>x&&x.rep?((x.rep.find(r=>r[0]===G((EXO(x.ex)[6].find(s=>s.k===k)||{}).q||''))||[])[1]||''):'';
  const cr=der('croyance'),sc=der('schema'),pt=der('protections'),bl=g.bilan[0];
  const bloc=(t,c,body,go,vide)=>`<section class="gr-cbloc" style="--c:${c}"><h3>${t}</h3>${body||`<p class="sub">${H(vide)}</p>`}<button class="ghost" data-go="${go}">${body?'Revoir':'Commencer'}</button></section>`;
  const tags=L=>`<div class="gr-ctags">${L.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
  const nourris=bl?D.BILAN.slice().sort((a,b)=>bl.sc[b[0]]-bl.sc[a[0]]):null;
  return `${back()}<div class="gr-carte">
  <svg viewBox="0 0 300 90" class="gr-constel" aria-hidden="true"><circle cx="150" cy="45" r="20"/><text x="150" y="46" text-anchor="middle" dominant-baseline="middle">Moi</text>${[[40,20],[80,70],[220,18],[262,62],[110,15],[195,75]].map(([x,y],i)=>`<line x1="150" y1="45" x2="${x}" y2="${y}"/><circle cx="${x}" cy="${y}" r="${5+i%3*2}" class="s${i}"/>`).join('')}</svg>
  ${bloc('Mes valeurs','#7FA8B8',g.val.top.length?tags(g.val.top):'','valeurs','Ce qui compte vraiment pour toi.')}
  ${bloc('Mes forces','#C7A56A',g.forces.top.length?tags(g.forces.top):'','forces','Ce qui est déjà là, en toi.')}
  ${bloc('Mes besoins','#8DB48E',nourris?`<p><small>Bien nourris</small> ${esc(nourris.slice(0,2).map(x=>x[1]).join(', '))}</p><p><small>À nourrir</small> ${esc(nourris.slice(-2).map(x=>x[1]).join(', '))}</p>`:'','bilan','Ce qui te nourrit, et ce qui manque.')}
  ${bloc('Une croyance que j\'assouplis','#9C8FC9',cr?`<p><s>${esc(rv(cr,'croyance'))}</s></p><p>${esc(rv(cr,'nouvelle'))}</p>`:'','ex:croyance','Une phrase dure sur toi, regardée de près.')}
  ${bloc('Un scénario que je repère','#D08A7E',sc?`<p>${esc(rv(sc,'sit'))}</p>${rv(sc,'essai')?`<p><small>Ce que j'essaie</small> ${esc(rv(sc,'essai'))}</p>`:''}`:'','ex:schema','Un chemin que tu reprends souvent.')}
  ${bloc('Mes protections','#B89BA6',pt&&rv(pt,'prot')?tags(rv(pt,'prot').split(' · ')):'','ex:protections','Ce que tu fais pour ne pas avoir mal.')}
  </div><p class="note">${H("Cette carte change avec toi. Elle ne dit pas qui tu es : elle rassemble ce que tu as choisi d'explorer.")}</p>`}

/* ---------- Parcours ---------- */
const PC=id=>(D.PARCOURS||[]).find(p=>p[0]===id);
const pcEtat=id=>P().pc[id];
const pcFaits=id=>Object.keys((pcEtat(id)||{}).done||{}).length;
const pcProchain=id=>{const p=PC(id),e=pcEtat(id)||{};return p[5].findIndex((_,i)=>!(e.done||{})[i])};
function pcRow(p){const n=pcFaits(p[0]),L=p[5].length,u=U(p[3]);return `<button class="gr-row gr-pcrow" data-go="pc:${p[0]}" style="--c:${u[4]}"><span><b>${H(p[1])}</b><small>${H(p[2])}</small>${n?`<i class="gr-mini-bar"><em style="width:${n/L*100}%"></em></i>`:''}</span>${n===L?'<i class="gr-lu">terminé</i>':n?`<i class="gr-lu">${n}/${L}</i>`:''}${ic('fleche','gr-ch')}</button>`}
function pcHome(){const en=Object.keys(P().pc).filter(id=>PC(id)&&pcFaits(id)<PC(id)[5].length);
  return `<h2 class="hg-h">Mes parcours</h2><div class="gr-list">${en.map(id=>pcRow(PC(id))).join('')}<button class="gr-row" data-go="parcours"><span><b>${en.length?'Tous les parcours':'Choisir un parcours'}</b><small>${(D.PARCOURS||[]).length} parcours de 7 et 14 jours</small></span>${ic('fleche','gr-ch')}</button></div>`}
function parcours(){entete('Les parcours','Un petit pas par jour, à ton rythme.','route');
  return `${back()}<p class="gr-aide">${H("Chaque jour : une explication, une notion, un exercice, une question et une petite action. Tu peux faire une pause quand tu veux et reprendre où tu en étais : rien ne se perd.")}</p>
  <div class="gr-list">${(D.PARCOURS||[]).map(pcRow).join('')}</div>`}
function pcPage(id){const p=PC(id);if(!p)return parcours();const u=U(p[3]),e=pcEtat(id),L=p[5].length,n=pcFaits(id),k=pcProchain(id);entete(p[1],p[2],p[4]);
  const pause=e&&e.t&&Date.now()-e.t>3*864e5&&k>=0;
  return `${back()}${pause?`<div class="card gr-retour"><p>${H("Content{|e} de te retrouver. Tu reprends où tu veux : il n'y a pas de retard, seulement ton rythme.")}</p></div>`:''}
  <div class="gr-pchead" style="--c:${u[4]}"><div class="gr-pbar"><i style="width:${n/L*100}%"></i></div><small>${n} jour${n>1?'s':''} sur ${L}</small>
  ${k>=0?`<button class="main" data-go="jour:${id}|${k}">${n?'Continuer : jour '+(k+1):'Commencer le jour 1'}</button>`:`<p class="gr-fin">${H("Parcours terminé. Bravo pour ce chemin : tu peux revenir sur n'importe quel jour.")}</p>`}</div>
  <div class="gr-jours">${p[5].map((d,i)=>{const f=e&&e.done&&e.done[i];return `<button class="gr-jour${f?' fait':''}${i===k?' cur':''}" data-go="jour:${id}|${i}"><i>${f?'✓':i+1}</i><span><b>${H(d[0])}</b><small>${H(d[3][1])}</small></span></button>`}).join('')}</div>`}
function jourPage(arg){const [id,si]=String(arg).split('|'),i=+si,p=PC(id);if(!p||!p[5][i])return parcours();const d=p[5][i],u=U(p[3]),e=pcEtat(id)||{},f=(e.done||{})[i];
  entete('Jour '+(i+1)+' · '+d[0],p[1],p[4]);const r=(e.rep||{})[i]||'',act=(e.act||{})[i];
  return `${back()}<div class="gr-day" style="--c:${u[4]}">
  <section class="gr-sec app"><span class="gr-lab">Aujourd'hui</span><p>${H(d[1])}</p></section>
  <section class="gr-sec sci"><span class="gr-lab">La notion</span><p>${H(d[2])}</p></section>
  <section class="gr-sec ex"><span class="gr-lab">L'exercice</span><button class="gr-row gr-dayex" data-dgo="${esc(d[3][0])}"><span><b>${H(d[3][1])}</b></span>${ic('fleche','gr-ch')}</button></section>
  <section class="gr-sec intro"><span class="gr-lab">La question</span><p>${H(d[4])}</p><textarea id="grDQ" rows="4" maxlength="3000" aria-label="Ta réponse" placeholder="Ta réponse, si tu veux (elle ira dans ton journal)">${esc(r)}</textarea></section>
  <section class="gr-sec app"><span class="gr-lab">La petite action</span><p>${H(d[5])}</p><button class="gr-chip${act?' on':''}" data-dact="${id}|${i}">${act?'✓ Je m\'y engage':'Je m\'y engage'}</button></section>
  <div class="row gr-nav">${f?`<span class="gr-lu">Jour terminé</span><button class="ghost" data-dfin="${id}|${i}">Enregistrer ma réponse</button>`:`<button class="main" data-dfin="${id}|${i}">Journée terminée</button>`}</div></div>`}
function finJour(arg){const [id,si]=arg.split('|'),i=+si,p=PC(id),d=p[5][i],txt=($('#grDQ')||{}).value||'',deja=((pcEtat(id)||{}).done||{})[i];
  save(g=>{const e=g.pc[id]=g.pc[id]||{start:Date.now(),done:{},rep:{},act:{}};e.done=e.done||{};e.rep=e.rep||{};e.done[i]=e.done[i]||Date.now();e.t=Date.now();
    const old=e.rep[i];e.rep[i]=txt.trim();
    if(txt.trim()&&txt.trim()!==old){const titre=G(p[1])+' · jour '+(i+1),ex=g.j.find(x=>x.pc===id+'|'+i);if(ex){ex.txt=txt.trim();ex.maj=Date.now()}else g.j.unshift({id:uid(),t:Date.now(),cat:'prise',titre,txt:'',rep:[[G(d[4]),txt.trim()]],pc:id+'|'+i})}
    g.fait['pc:'+id]=Object.keys(e.done).length});
  if(deja){toast('Réponse enregistrée');return render()}
  const n=pcFaits(id);toast(n===p[5].length?'Parcours terminé. Bravo !':'Jour '+(i+1)+' terminé');ui.p='pc';ui.arg=id;ui.pile=ui.pile.filter(x=>!(x[0]==='jour'));render();try{window.scrollTo(0,0)}catch(e){}}

/* ---------- Défis ---------- */
function defiDuJour(){const f=P().defis.fait,L=D.DEFIS||[];const niv=[1,2,3].find(n=>L.some((d,i)=>d[0]===n&&!f[i]));if(!niv)return -1;
  const c=L.map((d,i)=>i).filter(i=>L[i][0]===niv&&!f[i]);return c[jour()%c.length]}
function defis(){entete('Mes défis','De petits pas pour gagner en confiance.','force');const f=P().defis.fait,L=D.DEFIS||[],k=defiDuJour(),n=Object.keys(f).length;
  return `${back()}${k>=0?`<div class="card gr-defi"><span class="tag">Le défi du jour</span><h3 class="mt">${H(L[k][1])}</h3><div class="row mt"><button class="main" data-defi="${k}">Relevé !</button></div></div>`:`<div class="card"><p>${H("Tu as relevé tous les défis. Bravo ! Tu peux les refaire, ou en inventer d'autres.")}</p></div>`}
  <p class="gr-aide">${H("Trois niveaux, du plus facile au plus audacieux. Commence là où c'est un peu inconfortable, mais faisable. Un défi non relevé n'est pas un échec : il attend son moment.")}</p>
  ${[1,2,3].map(nv=>`<h2 class="hg-h">Niveau ${nv}</h2><div class="gr-list">${L.map((d,i)=>[d,i]).filter(([d])=>d[0]===nv).map(([d,i])=>`<button class="gr-obj gr-defl${f[i]?' fait':''}" data-defi="${i}"><i class="gr-ck" aria-pressed="${!!f[i]}">${f[i]?'✓':''}</i><span><b>${H(d[1])}</b>${f[i]?`<small>relevé le ${fmt(f[i])}</small>`:''}</span></button>`).join('')}</div>`).join('')}
  <p class="gr-prog">${n} défi${n>1?'s':''} relevé${n>1?'s':''}</p>`}

/* ---------- Habitudes ---------- */
const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function habitudes(){entete('Mes habitudes','Petites, accrochées à un repère, répétées.','matin');const L=P().hab,auj=dk(Date.now());
  const jours=[...Array(7)].map((_,i)=>Date.now()-(6-i)*864e5);
  return `${back()}<p class="gr-aide">${H("Une habitude tient mieux quand elle est toute petite et accrochée à quelque chose que tu fais déjà. Il faut en moyenne deux mois pour qu'elle devienne automatique, et rater un jour n'y change presque rien : tu reprends simplement le lendemain.")}</p>
  ${L.map(h=>{const n=jours.filter(t=>h.log[dk(t)]).length,fait=!!h.log[auj];return `<div class="card gr-hab"><div class="gr-habh"><span><small>Après ${esc(h.ancre)},</small><b>je ${esc(h.txt)}</b></span><button class="gr-ck gr-hck" data-hab="${h.id}" aria-pressed="${fait}" aria-label="Fait aujourd'hui">${fait?'✓':''}</button></div>
   <div class="gr-hdots">${jours.map(t=>`<i class="${h.log[dk(t)]?'on':''}" title="${fmt(t)}"></i>`).join('')}<small>${n} jour${n>1?'s':''} sur les 7 derniers</small></div>
   <div class="gr-habf">${ui.hdel===h.id?`<span>Retirer cette habitude ?</span><button class="ghost" data-hdelok="${h.id}">Oui</button><button class="ghost" data-gr="hannule">Non</button>`:`<button class="ghost" data-hdel="${h.id}">Retirer</button>`}</div></div>`}).join('')}
  <div class="card gr-hadd"><span class="tag">Nouvelle habitude</span><label>Après… <input id="grHA" maxlength="80" placeholder="mon café du matin"></label><label>je… <input id="grHT" maxlength="100" placeholder="${H('note une chose qui m\'a fait du bien')}"></label>
   <p class="note">${H("Choisis une action de moins de deux minutes. Tu pourras l'agrandir plus tard.")}</p><button class="main" data-gr="hadd">Ajouter</button></div>
  <button class="gr-row" data-go="fiche:obj-habitudes"><span><b>Construire une habitude</b><small>Ce que dit la recherche</small></span>${ic('fleche','gr-ch')}</button>`}

/* ---------- Roue de vie ---------- */
function radar(sc,prev){const cx=150,cy=140,R=105,n=D.VIE.length,pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+R*v/10*Math.cos(a),cy+R*v/10*Math.sin(a)]};
  const poly=s=>D.VIE.map((d,i)=>pt(i,s[d[0]]??0).map(x=>x.toFixed(1)).join(',')).join(' ');
  return `<svg viewBox="-48 0 396 290" class="gr-radar" role="img" aria-label="Ma roue de vie">${[2,4,6,8,10].map(v=>`<polygon points="${D.VIE.map((d,i)=>pt(i,v).join(',')).join(' ')}" class="g"/>`).join('')}
  ${D.VIE.map((d,i)=>{const [x,y]=pt(i,10),[lx,ly]=pt(i,12.4);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="g"/><text x="${lx}" y="${ly}" text-anchor="${lx<cx-8?'end':lx>cx+8?'start':'middle'}" dominant-baseline="middle">${esc(d[1].split(' ')[0])}</text>`}).join('')}
  ${prev?`<polygon points="${poly(prev)}" class="p"/>`:''}<polygon points="${poly(sc)}" class="c"/></svg>`}
function rouevie(){entete('Ma roue de vie','Où en es-tu, domaine par domaine ?','jardin');const L=P().vie,last=L[0];
  if(ui.vedit||!last){const sc=ui.vsc||(last?{...last.sc}:Object.fromEntries(D.VIE.map(d=>[d[0],5])));ui.vsc=sc;
    return `${back()}<p class="gr-aide">${H("Pour chaque domaine, à quel point te sens-tu satisfait{|e} en ce moment ? Il n'y a pas de bonne réponse : c'est une photo, pas une note.")}</p>
    ${radar(sc,last&&!ui.vedit?null:last?last.sc:null)}
    ${D.VIE.map(([id,n])=>`<div class="gr-vrow"><span>${esc(n)}</span><input type="range" min="0" max="10" value="${sc[id]}" data-vie="${id}" aria-label="${esc(n)}"><b>${sc[id]}</b></div>`).join('')}
    <div class="row gr-nav"><button class="main" data-gr="viesave">Enregistrer</button></div>`}
  const sc=last.sc,prev=L[1],bas=D.VIE.slice().sort((a,b)=>sc[a[0]]-sc[b[0]])[0];
  return `${back()}<p class="sub">Le ${fmt(last.t)}${prev?` · en pointillé, le ${fmt(prev.t)}`:''}</p>${radar(sc,prev?prev.sc:null)}
  <div class="card"><span class="tag">Une piste</span><h3 class="mt">${esc(bas[1])}</h3><p class="sub">${H("C'est le domaine qui semble le moins nourri en ce moment. Pas besoin de tout changer : un petit pas suffit.")}</p><button class="ghost mt" data-go="${bas[2]}">Une idée pour commencer</button></div>
  <div class="row gr-nav"><button class="ghost" data-gr="vieedit">Refaire ma roue</button></div>`}

/* ---------- Mises en situation ---------- */
const SC=id=>(D.SCENES||[]).find(x=>x[0]===id);
function scenes(){entete('Mises en situation','S\'entraîner sans enjeu, sur des situations du quotidien.','proches');const f=P().scenes;
  return `${back()}<p class="gr-aide">${H("Pour chaque situation, choisis ce que tu ferais spontanément. Il n'y a pas de piège : chaque réponse a ses raisons, et on regarde ensemble ce qu'elle produit.")}</p>
  <div class="gr-list">${(D.SCENES||[]).map(x=>`<button class="gr-row" data-go="scene:${x[0]}"><span><b>${H(x[2])}</b><small>${H(x[3]).slice(0,90)}…</small></span>${f[x[0]]!=null?'<i class="gr-lu">fait</i>':''}${ic('fleche','gr-ch')}</button>`).join('')}</div>`}
function scene(id){const x=SC(id);if(!x)return scenes();entete(x[2],'Mise en situation','proches');const ord=x[4].map((_,i)=>i).sort((a,b)=>((a*7+id.length)%5)-((b*7+id.length)%5));const ch=ui.sch;
  const i=(D.SCENES||[]).indexOf(x),nx=(D.SCENES||[])[i+1];
  return `${back()}<div class="card gr-scene"><span class="tag lav">La situation</span><p class="mt">${H(x[3])}</p></div>
  <h2 class="gr-q">Que fais-tu ?</h2><div class="gr-choix">${ord.map(j=>`<button class="gr-opt${ch===j?' choisi':''}" data-sch="${j}" aria-pressed="${ch===j}">${H(x[4][j][0])}</button>`).join('')}</div>
  ${ch!=null?`<div class="card gr-retourscene"><span class="tag">${esc(D.STYLES[x[4][ch][1]]||'')}</span><p class="mt">${H(x[4][ch][2])}</p>
   ${x[4][ch][1]!=='affirme'?`<p class="mt"><small>Une réponse affirmée pourrait être :</small><br>${H((x[4].find(o=>o[1]==='affirme')||[''])[0])}</p>`:''}<p class="mt sub">${H(x[5])}</p></div>
   <div class="row gr-nav"><button class="ghost" data-gr="screset">Essayer une autre réponse</button>${nx?`<button class="main" data-go="scene:${nx[0]}">Situation suivante</button>`:`<button class="main" data-go="scenes">Toutes les situations</button>`}</div>`:''}`}

/* ---------- Mon accompagnatrice : dialogue guidé local (pas une IA) ---------- */
const CRISE=/(suicid|me tuer|me suicider|mourir|en finir|plus envie de vivre|disparaître pour toujours|me faire du mal|me blesser|scarif|automutil|me foutre en l'air)/i;
const DOMS={confiance:['La confiance en moi',"Qu'est-ce qui te fait douter de toi en ce moment ?","Et que dirait de toi quelqu'un qui t'aime bien ?",['ex:critique','pc:confiance7','defis']],
 relations:['Mes relations',"Avec qui, et que se passe-t-il ?","De quoi aurais-tu besoin dans cette relation ?",['ex:relsit','scenes','ex:limite']],
 emotions:['Mes émotions',"Quelle émotion prend le plus de place en ce moment ?","Quand est-elle la plus forte ?",['roue','ex:analyse','pc:emotions7']],
 mental:['Mes pensées qui tournent',"Quelle pensée revient le plus ?","Est-ce qu'y penser t'aide à avancer, ou est-ce que ça tourne en rond ?",['ex:rumination','ex:pieges','ex:defusion']],
 objectifs:['Avancer, m\'organiser',"Qu'est-ce que tu aimerais faire avancer ?","Qu'est-ce qui te freine, à ton avis ?",['ex:cinqmin','ex:smart','habitudes']],
 blessures:['Mon histoire, le passé',"Qu'est-ce qui se réveille en toi en ce moment ? Tu n'as pas besoin de raconter de souvenir.","Qu'est-ce qui t'aiderait à te sentir un peu plus en sécurité aujourd'hui ?",['ex:ancrage','ex:lieusur','fiche:bl-aide']],
 epanouir:['Le sens, l\'équilibre',"Qu'est-ce qui manque le plus à ta vie en ce moment ?","Qu'est-ce qui, avant, te faisait du bien ?",['rouevie','ex:ressources','pc:lacher7']]};
const FAMEX={joie:['ex:savourer','ex:troisbonnes'],tendresse:['ex:appels','ex:savourer'],surprise:['ex:analyse','ex:nommer'],peur:['ex:vague','ex:incertitude','ex:defusion'],tristesse:['ex:pausecomp','ex:ressources','ex:ecrire'],colere:['ex:stop','ex:colere','ex:cnv'],degout:['ex:analyse','ex:limite'],honte:['ex:camembert','ex:ami','ex:critique']};
const BESEX={'Sécurité':'ex:lieusur','Lien':'ex:appels','Autonomie':'ex:limite','Estime':'ex:reussites','Sens':'ex:momentsens','Corps':'fiche:epa-repos','Légèreté':'ex:creer','Paix':'ex:cercle'};
const PAGES={roue:'La roue des émotions',valeurs:'Mes valeurs',forces:'Mes forces',bilan:'Mes besoins',defis:'Mes défis',carte:'Ma carte',scenes:'Mises en situation',rouevie:'Ma roue de vie',habitudes:'Mes habitudes',journal:'Mon journal',profil:'Mon profil'};
function titreDe(go){const [k,v]=go.split(':');if(k==='ex'&&EXO(v))return [EXO(v)[2],'Exercice · '+EXO(v)[4]+' min'];if(k==='fiche'&&FI(v))return [FI(v)[2],'À lire'];if(k==='pc'&&PC(v))return [PC(v)[1],'Parcours · '+PC(v)[5].length+' jours'];return [PAGES[go]||go,'Outil']}
const famNom=id=>(D.ROUE.find(f=>f[0]===id)||[,''])[1];
const AC={
 start:{say:d=>{const h=new Date().getHours(),nm=A.st().prof.name;return [`${h<5||h>=18?'Bonsoir':'Bonjour'}${nm?' '+nm:''}. Je suis là, sans jugement.`,"De quoi as-tu envie ?"]},
  ch:[['Parler de ce que je ressens','ress'],['Explorer une difficulté','diff'],['Réfléchir à une situation','sit'],['Faire le point sur mes progrès','prog'],['Trouver un exercice adapté','exo'],['Je ne sais pas trop','flou']]},
 ress:{say:()=>["Je t'écoute. Quelle famille d'émotions se rapproche le plus de ce que tu ressens ?"],ch:()=>D.ROUE.map(f=>[f[1],'ressInt',{fam:f[0]}])},
 ressInt:{say:d=>[`${famNom(d.fam)}… C'est fort à quel point ?`],ch:[['Un peu','ressQuoi',{int:1}],['Assez fort','ressQuoi',{int:2}],['Très fort','fort',{int:3}]]},
 fort:{say:()=>["Ça a l'air vraiment intense. Avant d'en parler, on peut d'abord t'aider à redescendre un peu, si tu veux."],ch:[['Revenir au calme (2 min)','@ex:ancrage'],['Ouvrir le SOS','@sos'],['Je préfère en parler','ressQuoi']]},
 ressQuoi:{say:()=>["Tu veux me dire ce qui se passe ? Quelques mots suffisent. Tu peux aussi passer cette étape."],input:['txt','ressBesoin']},
 ressBesoin:{say:d=>[`Merci de me le confier. Si je résume : tu ressens ${d.int===3?'une':d.int===2?'une assez forte':'un peu de'} ${famNom(d.fam).toLowerCase()}${d.int===3?' très intense':''}${d.txt?', et ce que tu vis compte':''}.`,"À ton avis, de quoi aurais-tu besoin ?"],ch:()=>[...D.BESOINS.map(b=>[b[0],'ressFin',{bes:b[0]}]),['Je ne sais pas','ressFin',{bes:''}]]},
 ressFin:{say:d=>[d.bes?`Un besoin de ${d.bes.toLowerCase()}… c'est précieux de le savoir.`:"Ce n'est pas toujours facile à savoir, et c'est normal.","Voici ce qui pourrait t'aider, si tu en as envie :"],sugg:d=>[...(FAMEX[d.fam]||[]),BESEX[d.bes]].filter(Boolean)},
 diff:{say:()=>["D'accord. Dans quel domaine se trouve cette difficulté ?"],ch:()=>Object.entries(DOMS).map(([k,v])=>[v[0],'diffQ',{dom:k}])},
 diffQ:{say:d=>[DOMS[d.dom][1]],input:['txt','diffQ2']},
 diffQ2:{say:d=>[d.txt?"Merci. Prends ton temps.":"D'accord, pas besoin d'en dire plus.",DOMS[d.dom][2]],input:['txt2','diffFin']},
 diffFin:{say:()=>["Merci pour ta confiance. Voici ce que je te propose, si tu en as envie :"],sugg:d=>DOMS[d.dom][3]},
 sit:{say:()=>["Prenons cette situation calmement. Que s'est-il passé ? Juste les faits, comme une caméra les aurait filmés."],input:['faits','sit2']},
 sit2:{say:()=>["Et qu'est-ce que tu t'es dit, à ce moment-là ?"],input:['pensee','sit3']},
 sit3:{say:()=>["Quelle émotion était la plus forte ?"],ch:()=>D.ROUE.map(f=>[f[1],'sit4',{fam:f[0]}])},
 sit4:{say:d=>[`${famNom(d.fam)}… c'est compréhensible.`,"Si ta meilleure amie avait vécu exactement la même chose, que lui dirais-tu ?"],input:['ami','sitFin']},
 sitFin:{say:d=>[d.ami?"Ce que tu dirais à ton amie, tu peux te le dire aussi.":"Ce n'est pas toujours facile de prendre du recul.","Pour aller plus loin, si tu veux :"],sugg:d=>['ex:analyse','ex:regard',...(FAMEX[d.fam]||[]).slice(0,1)]},
 prog:{say:()=>{const g=P(),n=Object.values(g.fait).reduce((a,b)=>a+b,0),pc=Object.keys(g.pc).filter(id=>PC(id)).map(id=>`${G(PC(id)[1])} (${pcFaits(id)}/${PC(id)[5].length})`),obj=g.prof.obj.filter(o=>o.fait).length;
   const L=[n?`Tu as fait ${n} exercice${n>1?'s':''} et écrit ${g.j.length} entrée${g.j.length>1?'s':''} dans ton journal.`:"Tu commences à peine, et c'est déjà un pas."];
   if(pc.length)L.push('Tes parcours : '+pc.join(', ')+'.');if(obj)L.push(`Tu as atteint ${obj} objectif${obj>1?'s':''}. Bravo.`);if(g.val.top.length)L.push(`Ta boussole : ${g.val.top.slice(0,3).join(', ')}.`);
   L.push("Ce qui compte n'est pas la quantité, c'est d'être revenu{|e} vers toi. De quoi es-tu le plus fi{er|ère} ces derniers temps ?");return L.map(G)},input:['fier','progFin']},
 progFin:{say:d=>[d.fier?"C'est une vraie réussite. Je l'ajoute à ton journal si tu gardes ce moment.":"Même sans trouver les mots, tu avances.","Pour la suite, si tu veux :"],sugg:()=>{const g=P(),en=Object.keys(g.pc).find(id=>PC(id)&&pcFaits(id)<PC(id)[5].length);return [en?'pc:'+en:'parcours-choix','ex:reussites','rouevie'].filter(x=>x!=='parcours-choix'||true).map(x=>x==='parcours-choix'?'pc:confiance7':x)}},
 exo:{say:()=>["Combien de temps as-tu devant toi ?"],ch:[['Deux minutes','exo2',{temps:3}],['Environ cinq minutes','exo2',{temps:6}],['Un quart d\'heure ou plus','exo2',{temps:20}]]},
 exo2:{say:()=>["Et là, maintenant, tu te sens plutôt…"],ch:()=>[[G('Agité{|e}'),'exoFin',{etat:'agite'}],['Triste','exoFin',{etat:'triste'}],[G('Tendu{|e}'),'exoFin',{etat:'tendu'}],[G('Préoccupé{|e}'),'exoFin',{etat:'souci'}],['Plutôt bien','exoFin',{etat:'bien'}]]},
 exoFin:{say:()=>["Voici ce que je te propose :"],sugg:d=>{const M={agite:['stop','ancrage','vague','nommer'],triste:['pausecomp','ressources','ami','ecrire'],tendu:['ralentir','vague','cercle','nommer'],souci:['rumination','defusion','incertitude','cercle'],bien:['savourer','troisbonnes','momentsens','creer']}[d.etat];return M.filter(id=>EXO(id)&&EXO(id)[4]<=d.temps).slice(0,3).map(id=>'ex:'+id).concat(M.filter(id=>EXO(id)&&EXO(id)[4]<=d.temps).length?[]:['ex:'+M[0]])}},
 flou:{say:()=>["Pas de souci, ça arrive souvent. Commençons simplement : comment est ton énergie ?"],ch:[['Basse','flou2',{en:0}],['Moyenne','flou2',{en:1}],['Bonne','flou2',{en:2}]]},
 flou2:{say:()=>["Et ton humeur ?"],ch:[['Plutôt lourde','flouFin',{hu:0}],['Neutre','flouFin',{hu:1}],['Plutôt légère','flouFin',{hu:2}]]},
 flouFin:{say:d=>[d.hu===0?"Merci de me le dire. Quand c'est lourd, on commence tout doucement.":"D'accord.","Voici quelques idées, à ton rythme :"],sugg:d=>d.hu===0?(d.en===0?['ex:pausecomp','ex:ressources']:['ex:nommer','ex:ressources','ex:ami']):d.en===2?['ex:creer','defis','ex:momentsens']:['ex:troisbonnes','ex:ralentir','roue']},
 crise:{say:()=>["Ce que tu écris me touche, et je m'inquiète pour toi. Tu n'as pas à traverser ça seul{|e}.".replace('{|e}',A.st().prof.genre==='f'?'e':''),"Je ne suis qu'un dialogue guidé : parle tout de suite à une personne qui peut t'écouter vraiment. Le Centre de Prévention du Suicide répond jour et nuit, gratuitement : 0800 32 123. En cas de danger immédiat, appelle le 112."],ch:[['Ouvrir le SOS','@sos'],['Continuer à parler ici','start']]}};
function acInit(){ui.ac={n:'start',d:{},log:[]};acDire('start')}
function acDire(n){const N=AC[n];ui.ac.n=n;for(const m of N.say(ui.ac.d))ui.ac.log.push(['ely',G(m)]);if(N.sugg)ui.ac.sugg=[...new Set(N.sugg(ui.ac.d))].filter(go=>titreDe(go)[0]!==go||PAGES[go]);else ui.ac.sugg=null}
function acAvance(label,next,set){const a=ui.ac;if(label)a.log.push(['moi',label]);Object.assign(a.d,set||{});
  if(next.startsWith('@')){const x=next.slice(1);if(x==='sos'){const b=document.getElementById('sosOpen');if(b)b.click()}else ouvrir(x);return}
  acDire(next)}
function accomp(){entete('Mon accompagnatrice','Un dialogue pour réfléchir, à ton rythme.','lumiere');if(!ui.ac)acInit();const a=ui.ac,N=AC[a.n];
  const ch=typeof N.ch==='function'?N.ch(a.d):N.ch;
  return `${back()}<div class="card gr-acnote"><p>${H("Ce dialogue est guidé : il suit des chemins préparés à l'avance, ce n'est pas une intelligence artificielle. Pour une vraie conversation libre, parle avec ELYRA.")}</p><button class="ghost" data-gr="parler">Parler librement avec ELYRA</button></div>
  ${a.d.crise?`<div class="card gr-crise"><b>${H("Tu n'es pas seul{|e}.")}</b><div class="row mt"><a class="btn main" href="tel:080032123">0800 32 123</a><a class="btn ghost" href="tel:112">112</a><a class="btn ghost" href="tel:107">107</a></div></div>`:''}
  <div class="gr-chat" aria-live="polite">${a.log.map(([w,t])=>`<div class="gr-msg ${w}">${w==='ely'?'<i class="gr-orb" aria-hidden="true"></i>':''}<p>${esc(t)}</p></div>`).join('')}</div>
  ${a.sugg?`<div class="gr-list gr-acsugg">${a.sugg.map(go=>{const [t,d]=titreDe(go);return `<button class="gr-row" data-acgo="${esc(go)}"><span><b>${H(t)}</b><small>${H(d)}</small></span>${ic('fleche','gr-ch')}</button>`}).join('')}</div>
   <div class="row gr-nav"><button class="main" data-gr="acgarder">Garder ce moment dans mon journal</button><button class="ghost" data-gr="acreset">Recommencer</button></div>`
  :N.input?`<div class="gr-acin"><textarea id="grAcIn" rows="3" maxlength="1500" placeholder="Écris ici…" aria-label="Ta réponse"></textarea><div class="row"><button class="main" data-gr="acenv">Envoyer</button><button class="ghost" data-gr="acpasse">Passer</button></div></div>`
  :ch?`<div class="gr-acch">${ch.map((c,i)=>`<button class="gr-chip" data-ach="${i}">${H(c[0])}</button>`).join('')}</div>`:''}
  ${!a.sugg&&a.log.length>2?'<button class="gr-acreset" data-gr="acreset">Recommencer la conversation</button>':''}`}
function acGarder(){const a=ui.ac,txt=a.log.map(([w,t])=>(w==='ely'?'ELYRA : ':'Moi : ')+t).join('\n');
  save(g=>{g.j.unshift({id:uid(),t:Date.now(),cat:'pensee',titre:'Un échange avec mon accompagnatrice',txt});if(a.n==='progFin'&&a.d.fier)g.j.unshift({id:uid(),t:Date.now(),cat:'reussite',titre:'Ce dont je suis fi'+(A.st().prof.genre==='f'?'ère':'er'),txt:a.d.fier});g.fait.accomp=(g.fait.accomp||0)+1});toast('Gardé dans ton journal')}

/* ---------- Rendu ---------- */
function render(){const box=$('#grBox');if(!box)return;P();let h='';
  try{switch(ui.p){case 'u':h=univers(ui.arg);break;case 'fiche':h=fiche(ui.arg);break;case 'ex':h=exo(ui.arg);break;case 'roue':h=roue();break;case 'journal':h=journal();break;
    case 'profil':h=profil();break;case 'valeurs':h=valeurs();break;case 'forces':h=forces();break;case 'bilan':h=bilan();break;case 'carte':h=carte();break;case 'cat':h=seancesCat(ui.arg);break;case 'parcours':h=parcours();break;case 'pc':h=pcPage(ui.arg);break;case 'jour':h=jourPage(ui.arg);break;case 'defis':h=defis();break;case 'habitudes':h=habitudes();break;case 'accomp':h=accomp();break;case 'rouevie':h=rouevie();break;case 'scenes':h=scenes();break;case 'scene':h=scene(ui.arg);break;default:ui.p='home';h=home()}}
  catch(e){console.error(e);ui.p='home';h=home()}
  box.innerHTML=h;if(ui.p==='accomp'&&ui.acScroll){ui.acScroll=false;const L=box.querySelectorAll('.gr-msg');const m=L[Math.max(0,L.length-3)];if(m&&m.scrollIntoView)try{m.scrollIntoView({block:'start',behavior:'smooth'})}catch(e){}}if(ui.p==='jour'&&ui.brouillon&&ui.brouillon.k===ui.arg&&$('#grDQ')){$('#grDQ').value=ui.brouillon.v;ui.brouillon=null}const v=document.getElementById('v-grandir');if(v)v.querySelector('.back[data-back]')?.toggleAttribute('hidden',ui.p!=='home')}
function ouvrir(go){if(!go)return;if(go.startsWith('u:'))return aller('u',go.slice(2));if(go.startsWith('pc:'))return aller('pc',go.slice(3));if(go.startsWith('jour:'))return aller('jour',go.slice(5));if(go.startsWith('scene:')){ui.sch=null;return aller('scene',go.slice(6))}if(go==='rouevie'){ui.vedit=false;ui.vsc=null}if(go.startsWith('med:'))return sortie(go);if(go.startsWith('fiche:'))return aller('fiche',go.slice(6));
  if(go.startsWith('ex:')){const id=go.slice(3),pre=id==='analyse'&&ui.emo.length?ui.emo.slice():null;ui.step=0;ui.rep=pre?{emo:pre}:{};ui.bes=[];ui.emo=[];prepEtape(EXO(id)||[0,0,0,0,0,0,[]]);return aller('ex',id)}
  if(go==='valeurs'){ui.vstep=-1}if(go==='accomp'&&!ui.ac)acInit();if(go==='bilan'){ui.bilanR={}}if(go==='home'){ui.pile=[];ui.p='home';ui.arg=null;if(location.hash!=='#grandir'){ui.keep=true;location.hash='#grandir'}return render()}
  aller(go,null)}

/* ---------- Événements ---------- */
document.addEventListener('click',e=>{const box=$('#grBox');if(!box||!e.target.closest('#v-grandir'))return;const t=e.target;let b;
  if((b=t.closest('[data-go]'))){if(b.dataset.go==='journal'){ui.jnew=false;ui.jedit=null;ui.jdel=null}return ouvrir(b.dataset.go)}
  if((b=t.closest('[data-sortie]')))return sortie(b.dataset.sortie);
  if((b=t.closest('[data-fav]'))){const k=b.dataset.fav;save(g=>{const i=g.fav.indexOf(k);if(i<0)g.fav.push(k);else g.fav.splice(i,1)});toast(P().fav.includes(k)?'Ajouté à tes favoris':'Retiré des favoris');return render()}
  /* sélecteurs */
  if((b=t.closest('[data-fam]'))){ui.fam=b.dataset.fam;if(ui.p==='roue')ui.nu=null;return render()}
  if((b=t.closest('[data-emo]'))){const n=b.dataset.emo,i=ui.emo.indexOf(n);if(i<0)ui.emo.push(n);else ui.emo.splice(i,1);return render()}
  if((b=t.closest('[data-emodel]'))){ui.emo=ui.emo.filter(x=>x!==b.dataset.emodel);return render()}
  if((b=t.closest('[data-bes]'))){const n=b.dataset.bes,i=ui.bes.indexOf(n);if(i<0)ui.bes.push(n);else ui.bes.splice(i,1);return render()}
  if((b=t.closest('[data-opt]'))){const ex=EXO(ui.arg),s=ex[6][ui.step];ui.rep[s.k]=G(s.o[+b.dataset.opt]);return render()}
  if((b=t.closest('[data-mopt]'))){const ex=EXO(ui.arg),s=ex[6][ui.step],o=G(s.o[+b.dataset.mopt]);const a=Array.isArray(ui.rep[s.k])?ui.rep[s.k]:[];const i=a.indexOf(o);if(i<0)a.push(o);else a.splice(i,1);ui.rep[s.k]=a;return render()}
  /* roue */
  if((b=t.closest('[data-nu]'))){ui.nu=b.dataset.nu;return render()}
  if((b=t.closest('[data-rsel]'))){const n=b.dataset.rsel,i=ui.roueSel.indexOf(n);if(i<0)ui.roueSel.push(n);else ui.roueSel.splice(i,1);return render()}
  /* journal */
  if((b=t.closest('[data-jc]'))){ui.jc=b.dataset.jc;return render()}
  if((b=t.closest('[data-jedit]'))){ui.jedit=b.dataset.jedit;ui.jdel=null;return render()}
  if((b=t.closest('[data-jdel]'))){ui.jdel=b.dataset.jdel;ui.jedit=null;return render()}
  if((b=t.closest('[data-jdelok]'))){const id=b.dataset.jdelok;save(g=>{g.j=g.j.filter(x=>x.id!==id)});ui.jdel=null;toast('Entrée supprimée');return render()}
  if((b=t.closest('[data-jsave]'))){const id=b.dataset.jsave;save(g=>{const x=g.j.find(y=>y.id===id);if(x){x.cat=$('#grECat').value;x.titre=$('#grETit').value.trim();x.txt=$('#grETxt').value.trim();x.maj=Date.now()}});ui.jedit=null;toast('Modifiée');return render()}
  /* profil */
  if((b=t.closest('[data-theme2]'))){const id=b.dataset.theme2;save(g=>{const a=g.prof.themes,i=a.indexOf(id);if(i<0)a.push(id);else a.splice(i,1)});return render()}
  if((b=t.closest('[data-ofait]'))){const id=b.dataset.ofait;save(g=>{const o=g.prof.obj.find(x=>x.id===id);if(o)o.fait=o.fait?0:Date.now()});if(P().prof.obj.find(x=>x.id===id).fait)toast('Bravo !');return render()}
  if((b=t.closest('[data-odel]'))){const id=b.dataset.odel;save(g=>{g.prof.obj=g.prof.obj.filter(x=>x.id!==id)});return render()}
  if((b=t.closest('[data-plong]'))){const v=b.dataset.plong;save(g=>{g.prof.pref.long=v});return render()}
  if((b=t.closest('[data-psrc]'))){const v=b.dataset.psrc==='true';save(g=>{g.prof.pref.src=v});return render()}
  /* valeurs, forces, bilan */
  if((b=t.closest('[data-val]'))){const n=b.dataset.val;save(g=>{const a=ui.vstep===0?g.val.choix:g.val.top,i=a.indexOf(n);if(i<0){if(ui.vstep===1&&a.length>=5)return;a.push(n)}else a.splice(i,1);if(ui.vstep===0)g.val.top=g.val.top.filter(x=>g.val.choix.includes(x))});return render()}
  if((b=t.closest('[data-force]'))){const n=b.dataset.force;save(g=>{const a=g.forces.top,i=a.indexOf(n);if(i<0){if(a.length<5)a.push(n)}else a.splice(i,1)});if(P().forces.top.length>=5&&!P().forces.top.includes(n))toast('5 forces au maximum');return render()}
  if((b=t.closest('[data-bq]'))){const [id,i,v]=b.dataset.bq.split('|');ui.bilanR[id+'|'+i]=+v;const y=window.scrollY;render();try{window.scrollTo(0,y)}catch(e){}return}
  if((b=t.closest('[data-dgo]'))){const q=$('#grDQ');if(q){const [id,si]=String(ui.arg).split('|');ui.brouillon={k:ui.arg,v:q.value}}const go=b.dataset.dgo;return go.startsWith('med:')?sortie(go):ouvrir(go)}
  if((b=t.closest('[data-dact]'))){const [id,si]=b.dataset.dact.split('|');const v=($('#grDQ')||{}).value;save(g=>{const e=g.pc[id]=g.pc[id]||{start:Date.now(),done:{},rep:{},act:{}};e.act=e.act||{};e.act[si]=e.act[si]?0:Date.now();e.t=Date.now()});render();if(v!=null&&$('#grDQ'))$('#grDQ').value=v;return}
  if((b=t.closest('[data-dfin]')))return finJour(b.dataset.dfin);
  if((b=t.closest('[data-defi]'))){const i=+b.dataset.defi;save(g=>{if(g.defis.fait[i])delete g.defis.fait[i];else g.defis.fait[i]=Date.now();g.fait.defis=Object.keys(g.defis.fait).length});if(P().defis.fait[i])toast('Bravo, défi relevé !');return render()}
  if((b=t.closest('[data-hab]'))){const id=b.dataset.hab,k=dk(Date.now());save(g=>{const h=g.hab.find(x=>x.id===id);if(h){if(h.log[k])delete h.log[k];else h.log[k]=1}g.fait.habitudes=(g.fait.habitudes||0)+1});if(P().hab.find(x=>x.id===id).log[k])toast('Bravo !');return render()}
  if((b=t.closest('[data-hdel]'))){ui.hdel=b.dataset.hdel;return render()}
  if((b=t.closest('[data-hdelok]'))){const id=b.dataset.hdelok;save(g=>{g.hab=g.hab.filter(x=>x.id!==id)});ui.hdel=null;return render()}
  if((b=t.closest('[data-sch]'))){ui.sch=+b.dataset.sch;const id=ui.arg;save(g=>{g.scenes[id]=ui.sch;g.fait.scenes=Object.keys(g.scenes).length});return render()}
  if((b=t.closest('[data-ach]'))){const N=AC[ui.ac.n],ch=typeof N.ch==='function'?N.ch(ui.ac.d):N.ch,c=ch[+b.dataset.ach];acAvance(G(c[0]),c[1],c[2]);ui.acScroll=true;if(ui.p==='accomp')render();return}
  if((b=t.closest('[data-acgo]'))){const go=b.dataset.acgo;return go.startsWith('med:')?sortie(go):ouvrir(go)}
  if(!(b=t.closest('[data-gr]')))return;const a=b.dataset.gr;
  if(a==='retour')return retour();
  if(a==='acenv'||a==='acpasse'){const v=a==='acenv'?($('#grAcIn').value||'').trim():'';const N=AC[ui.ac.n];
    if(a==='acenv'&&!v){toast('Écris quelques mots, ou passe');return}ui.ac.d[N.input[0]]=v;if(v)ui.ac.log.push(['moi',v]);
    if(v&&CRISE.test(v)){ui.ac.d.crise=true;acDire('crise')}else acDire(N.input[1]);ui.acScroll=true;return render()}
  if(a==='acgarder'){acGarder();return render()}if(a==='acreset'){acInit();return render()}
  if(a==='blok'){save(g=>{g.blOk=Date.now()});return render()}
  if(a==='ancrer'){const ex=EXO(ui.arg);lire(ex);ui.stash={arg:ui.arg,step:ui.step,rep:JSON.parse(JSON.stringify(ui.rep))};return ouvrir('ex:ancrage')}
  if(a==='hadd'){const an=$('#grHA').value.trim(),tx=$('#grHT').value.trim();if(!an||!tx){toast('Complète les deux parties');return}save(g=>{g.hab.push({id:uid(),t:Date.now(),ancre:an.replace(/^après\s+/i,''),txt:tx.replace(/^je\s+/i,''),log:{}})});toast('Habitude ajoutée');return render()}
  if(a==='hannule'){ui.hdel=null;return render()}
  if(a==='viesave'){const sc={...ui.vsc};save(g=>{g.vie.unshift({t:Date.now(),sc});g.fait.rouevie=(g.fait.rouevie||0)+1});ui.vedit=false;ui.vsc=null;try{window.scrollTo(0,0)}catch(e){}return render()}
  if(a==='vieedit'){ui.vedit=true;ui.vsc=null;return render()}
  if(a==='screset'){ui.sch=null;return render()}
  if(a==='parler'){const l=document.getElementById('talkHome');if(l)l.click();return}
  if(a==='suiv'||a==='prec'){const ex=EXO(ui.arg);lire(ex);ui.step+=a==='suiv'?1:-1;ui.step=Math.max(0,ui.step);prepEtape(ex);render();try{window.scrollTo(0,0)}catch(e){}return}
  if(a==='garder')return finir(true);if(a==='nogarder')return finir(false);
  if(a==='rnoter'){const it={id:uid(),t:Date.now(),cat:'emotion',titre:ui.roueSel.join(', '),txt:$('#grRNote').value.trim(),emo:ui.roueSel.slice(),int:+$('#grRInt').value};save(g=>{g.j.unshift(it)});toast('Noté dans ton journal');ui.roueSel=[];ui.nu=null;return render()}
  if(a==='ranalyser'){ui.emo=ui.roueSel.slice();ui.roueSel=[];return ouvrir('ex:analyse')}
  if(a==='jnew'){ui.jnew=true;render();const x=$('#grJTxt');if(x)x.focus();return}if(a==='jferme'){ui.jnew=false;return render()}
  if(a==='jadd'){const txt=$('#grJTxt').value.trim(),tit=$('#grJTit').value.trim();if(!txt&&!tit){toast('Écris quelques mots');return}
    save(g=>{g.j.unshift({id:uid(),t:Date.now(),cat:$('#grJCat').value,titre:tit,txt})});ui.jnew=false;toast('Enregistré');return render()}
  if(a==='jannule'){ui.jedit=null;ui.jdel=null;return render()}
  if(a==='oadd'){const txt=$('#grOTxt').value.trim();if(!txt){toast('Écris ton objectif');return}save(g=>{g.prof.obj.push({id:uid(),t:Date.now(),txt,u:$('#grOU').value})});return render()}
  if(a==='vsuiv'){ui.vstep++;return render()}if(a==='vprec'){ui.vstep=Math.max(0,ui.vstep-1);return render()}
  if(a==='vfin'){save(g=>{g.val.t=Date.now()});ui.vstep=3;toast('Ta boussole est prête');return render()}
  if(a==='vrefaire'){ui.vstep=0;return render()}if(a==='vmaj'){ui.vstep=2;return render()}
  if(a==='fplan'){const f=$('#grFF').value,txt=$('#grFT').value.trim();save(g=>{g.forces.plan={f,txt,t:Date.now()}});toast('C\'est noté');return render()}
  if(a==='flog'){save(g=>{g.forces.log.push(Date.now());g.fait.forces=(g.fait.forces||0)+1});toast('Bravo !');return render()}
  if(a==='bfin'){const sc={};for(const [id] of D.BILAN){sc[id]=[0,1,2].reduce((s,i)=>s+(ui.bilanR[id+'|'+i]||0),0)/12}
    save(g=>{g.bilan.unshift({t:Date.now(),sc});g.fait.bilan=(g.fait.bilan||0)+1});ui.bilanR={};ui.arg=null;return render()}
  if(a==='brefaire'){ui.bilanR={};ui.arg='q';return render()}});
document.addEventListener('input',e=>{const t=e.target;if(!t.closest||!t.closest('#v-grandir'))return;
  if(t.id==='grIn'&&t.type==='range'){const v=$('#grInV');if(v)v.textContent=t.value}
  if(t.dataset&&t.dataset.vie){ui.vsc=ui.vsc||{};ui.vsc[t.dataset.vie]=+t.value;t.nextElementSibling.textContent=t.value;const r=$('#grBox .gr-radar');if(r){const tmp=document.createElement('div');tmp.innerHTML=radar(ui.vsc,P().vie[0]?P().vie[0].sc:null);r.replaceWith(tmp.firstChild)}}
  if(t.id==='grRInt'){const v=$('#grRIntV');if(v)v.textContent=t.value}
  if(t.id==='grJQ'){ui.jq=t.value;const l=$('#grJL');if(l)l.innerHTML=jListe().map(entree).join('')||'<p class="sub">Rien trouvé.</p>'}
  if(t.dataset.vvie!=null)t.nextElementSibling.textContent=t.value});
document.addEventListener('change',e=>{const t=e.target;if(!t.closest||!t.closest('#v-grandir'))return;
  if(t.dataset.vvie!=null){const n=P().val.top[+t.dataset.vvie];save(g=>{g.val.vie[n]=+t.value})}
  if(t.dataset.vgeste!=null){const n=P().val.top[+t.dataset.vgeste];save(g=>{g.val.geste[n]=t.value.slice(0,160)})}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.gr-pet')){e.preventDefault();ui.fam=e.target.closest('.gr-pet').dataset.fam;ui.nu=null;render()}});
addEventListener('hashchange',()=>{if(location.hash==='#grandir'){if(!ui.keep){ui.p='home';ui.arg=null;ui.pile=[];ui.sortie=null}ui.keep=false;render()}});
setTimeout(()=>{if(location.hash==='#grandir')render()},300);
function ouvrirDepuis(go,h){ui.pile=[];ui.sortie=h;ui.p='home';ui.arg=null;ui.keep=true;ouvrir(go);ui.pile=[]}
window.ElyraGrandir={ouvrirDepuis,render,ouvrir,P,suggestions,cnvPhrase,defiDuJour,ui,D};
})();
