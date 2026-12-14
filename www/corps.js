/* ELYRA — « Corps & fascias » : espace #fascias.
   Pages : home, routine (choisir la durée et la fatigue), zones (bibliothèque), ex:<id>, progs, prog:<id>, reglages, comprendre, fiche:<id>, securite.
   Lecteur : silhouette animée, minuteur, consignes à la voix d'ELYRA ou en silence, écran gardé allumé.
   Données : ST.prof.co = {niv, zones:[], lim:[], min, fat, voix, mus, fav:{id:1}, sess:[{t,d,n,src}], progs:{id:{start,done:{n:t}}}, rem:{on,h}}
   Garde-fous : pas de diagnostic, pas de promesse de « débloquer » quoi que ce soit, pas de scan corporel, arrêt en cas de douleur ou de malaise. */
(function(){
const A=window.ElyraApp,C=window.ELYRA_CORPS,F=window.ElyraCorpsFig;if(!A||!C||!F)return;const {$,esc,G,setP}=A;
const H=s=>esc(G(s));
const EXM=Object.fromEntries(C.EX.map(e=>[e.id,e]));
const dur=e=>e.v.reduce((a,x)=>a+x[1],0);
const P=()=>{const p=A.st().prof;if(!p.co||typeof p.co!=='object')p.co={};const c=p.co;
  for(const k of ['zones','lim','sess'])if(!Array.isArray(c[k]))c[k]=[];for(const k of ['fav','progs','rem'])if(!c[k]||typeof c[k]!=='object')c[k]={};
  if(c.voix===undefined)c.voix=true;if(!c.min)c.min=12;if(!c.fat)c.fat='ok';return c};
const save=f=>setP(()=>f(P()));
const toast=m=>{try{A.toast(m)}catch(e){}};
const LN=()=>{try{return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications||null}catch(e){return null}};
const ui={p:'home',arg:null,pile:[],keep:false,fat:null,min:null};
const fmt=t=>new Date(t).toLocaleDateString('fr-BE',{day:'numeric',month:'long'});
const jour=t=>{const d=new Date(t);d.setHours(0,0,0,0);return +d};

/* ---------- Sélection des exercices ---------- */
function permis(e,o){const c=P(),lim=(o&&o.lim)||c.lim;
  if((e.lim||[]).some(l=>lim.includes(l)))return false;
  if(lim.includes('sol')&&['sol','quatre','genou'].includes(e.pos))return false;
  if(lim.includes('genoux')&&['quatre','genou'].includes(e.pos))return false;
  if(lim.includes('equilibre')&&e.pos==='debout'&&!['marche_place','marche_consciente','balancement','secouer','cercles_bassin','poitrine','pandiculation'].includes(e.id))return false;
  if(o&&o.doux&&e.int>1)return false;return true}
/* Construit une séance : la durée choisie, répartie sur les blocs de la routine, en privilégiant les zones choisies et les favoris. */
function construire(min,o){o=o||{};const c=P();const doux=o.doux||c.fat==='fatigue'||c.niv==='doux';const base=C.ROUTINES[min]||C.ROUTINES[12];
  const seed=jour(Date.now())/864e5+(o.seed||0);const pris=new Set(),out=[];const pref=(o.zones&&o.zones.length?o.zones:c.zones);
  for(const [i,[sec,zs,cats]] of base.entries()){let budget=sec;
    const cands=C.EX.filter(e=>!pris.has(e.id)&&permis(e,{doux})&&(zs[0]==='apaiser'||zs[0]==='ventre'?e.cat==='apaiser':zs.includes(e.z)&&cats.includes(e.cat)));
    const sc=e=>(zs.includes(e.z)?4:0)+(c.fav[e.id]?3:0)+(pref.includes(e.z)?2:0)+(pref.includes('global')?0.5:0)+((Math.sin((seed+i)*12.9898+e.id.length*78.233+e.id.charCodeAt(0))*43758.5)%1+1)%1*2.5;
    cands.sort((a,b)=>sc(b)-sc(a));
    for(const e of cands){if(budget<=20)break;if(dur(e)>budget+Math.min(30,sec*0.15)&&out.length)continue;out.push(e.id);pris.add(e.id);budget-=dur(e)}}
  /* Complète si la séance est trop courte (mouvements restants, en gardant l'ordre doux → jambes) */
  const cible=min*60;let t=out.reduce((a,id)=>a+dur(EXM[id]),0);
  if(t<cible-25){const rest=C.EX.filter(e=>!pris.has(e.id)&&permis(e,{doux})&&e.cat!=='massage').sort((a,b)=>(pref.includes(b.z)?1:0)-(pref.includes(a.z)?1:0)||dur(a)-dur(b));
    for(const e of rest){if(t>=cible-25)break;if(t+dur(e)>cible+20)continue;const ordre=['apaiser','nuque','epaules','dos','hanches','ventre','jambes','global'],r=x=>ordre.indexOf(EXM[x].cat==='apaiser'&&!out.length?'apaiser':EXM[x].z);
      let i=out.findIndex(x=>r(x)>r(e.id));if(i<1)i=out.length;out.splice(i,0,e.id);pris.add(e.id);t+=dur(e)}}
  if(!out.length)out.push(...C.EX.filter(e=>permis(e,{doux:true})).slice(0,3).map(e=>e.id));return out}
const total=ids=>ids.reduce((a,id)=>a+(EXM[id]?dur(EXM[id]):0),0);
const mn=s=>Math.max(1,Math.round(s/60));

/* ---------- Navigation ---------- */
function page(p,arg){if(ui.p!==p||ui.arg!==arg)ui.pile.push([ui.p,ui.arg]);ui.p=p;ui.arg=arg;if(location.hash!=='#fascias'){ui.keep=true;location.hash='#fascias'}render();try{window.scrollTo(0,0)}catch(e){}}
function retour(){const x=ui.pile.pop();if(x){ui.p=x[0];ui.arg=x[1]}else{ui.p='home';ui.arg=null}render();try{window.scrollTo(0,0)}catch(e){}}
const back=()=>'<button class="back gr-back" data-co="retour">‹ Retour</button>';
function entete(t,s){const v=document.getElementById('v-fascias');if(!v)return;const h=v.querySelector('h1'),p=v.querySelector('.sub');if(h)h.textContent=G(t);if(p)p.textContent=G(s)}
const SIG="Retrouver un corps libre, mobile et apaisé.";

/* ---------- Pages ---------- */
function vignette(e,extra){return `<button class="co-ex" data-co="ex" data-id="${e.id}"><span class="co-mini" data-fig="${e.id}"></span><span><b>${H(e.t)}</b><small>${mn(dur(e))} min · ${H(e.rep)}${c0().fav[e.id]?' · ♡':''}</small>${extra||''}</span></button>`}
const c0=()=>P();
function home(){const c=P(),last=c.sess[0],sem=c.sess.filter(s=>Date.now()-s.t<7*864e5).length;const pa=progEnCours();
  return `<div class="card co-hero"><span class="tag">Ma routine du jour</span><h3 class="mt">${c.min} minutes, en douceur</h3>
   <p class="sub">${H(c.zones.length?'Avec une attention pour : '+c.zones.map(z=>(C.ZONES.find(x=>x[0]===z)||[0,z])[1].toLowerCase()).join(', ')+'.':'Respiration, nuque, dos, ventre et jambes : tout le corps, sans matériel.')}</p>
   <div class="row mt"><button class="main" data-co="go">Commencer</button><button class="ghost" data-co="routine">Changer la durée</button></div></div>
  ${pa?`<div class="card"><span class="tag">Mon programme</span><h3 class="mt">${H(pa[1])}</h3><p class="sub">Jour ${pa[2]+1} sur ${pa[3]} : ${H(pa[4][0])}</p><div class="row mt"><button class="main" data-co="jour" data-id="${pa[0]}" data-n="${pa[2]}">Faire le jour ${pa[2]+1}</button></div></div>`:''}
  <div class="co-grille">
   <button class="co-tuile co-tuile-fig" data-co="seances"><span class="co-rond" style="background:#DCEFE0" data-figr="epaules_hausser"></span><b>Séances guidées</b><small>${C.SEANCES.length} séances de 2 à 8 min</small></button>
   <button class="co-tuile co-tuile-fig" data-co="zones"><span class="co-rond" style="background:#FBF3D5" data-figr="rotation_assise"></span><b>Mouvements</b><small>${C.EX.length} mouvements, un par un</small></button>
   <button class="co-tuile" data-co="progs"><b>Programmes</b><small>Dérouiller, libérer, jambes légères…</small></button>
   <button class="co-tuile" data-co="zone" data-id="apaiser"><b>Apaiser le système nerveux</b><small>Respiration naturelle, détente</small></button>
   
   <button class="co-tuile co-tuile-fig" data-co="psoas"><span class="co-rond" style="background:#ECE4F6" data-figr="psoas_debout"></span><b>Le psoas</b><small>Avant des hanches, bas du dos</small></button>
   <button class="co-tuile" data-co="comprendre"><b>Comprendre</b><small>Fascias, mouvement, prudence</small></button>
   <button class="co-tuile" data-co="reglages"><b>Mes préférences</b><small>Zones, limites, voix, rappel</small></button></div>
  <div class="card co-suivi"><span class="tag">Mon cheminement</span><p class="mt">${last?H(`${sem?sem+' séance'+(sem>1?'s':'')+' ces 7 derniers jours. ':''}Dernière : le ${fmt(last.t)}, ${last.n}.`):H("Ta première séance t'attend. Même trois minutes comptent.")}</p>
   <p class="sub">${H("Ici, pas de série à tenir : un jour sauté n'efface rien.")}</p></div>
  <div class="card co-alerte"><p>${H(C.SECURITE)}</p><button class="ghost" data-co="securite">Quand demander conseil</button></div>
  <div class="card"><p class="sub">${H("Tu veux aussi relâcher par la voix ? Les séances « Relâcher les tensions » et la relaxation de Jacobson sont dans Programmes.")}</p><div class="row mt"><a class="ghost btn" href="#relacher">Relâcher les tensions</a></div></div>`}
function routine(){const c=P(),f=ui.fat||c.fat,m=ui.min||c.min;
  const ids=construire(m,{doux:f==='fatigue'});
  return `${back()}<div class="card"><h3>Combien de temps as-tu ?</h3><div class="chips mt">${[5,10,12,15].map(x=>`<button data-co="min" data-n="${x}" aria-pressed="${x===m}">${x} min</button>`).join('')}</div>
   <h3 class="mt">Comment est ton énergie aujourd'hui ?</h3><div class="chips mt">${[['fatigue','Plutôt fatigué{e}'],['ok','Ça va'],['forme','En forme']].map(([k,t])=>`<button data-co="fat" data-id="${k}" aria-pressed="${k===f}">${H(t)}</button>`).join('')}</div>
   <p class="sub mt">${H(f==='fatigue'?'Séance plus douce : uniquement des mouvements légers.':"Tu peux toujours passer un exercice ou t'arrêter.")}</p></div>
   <div class="card"><span class="tag">Au programme · ${mn(total(ids))} min</span>${ids.map(id=>`<p class="co-li">${H(EXM[id].t)} <small>${mn(dur(EXM[id]))} min</small></p>`).join('')}
   <div class="row mt"><button class="main" data-co="go">Commencer</button></div></div>`}
const COUL=['#F6D8D2','#FBF3D5','#DCEFE0','#E3EEF2','#ECE4F6'];
const SZ=[['tout','Tout'],['psoas','Psoas'],['nuque','Nuque'],['epaules','Épaules'],['dos','Dos'],['hanches','Hanches'],['jambes','Jambes'],['ventre','Détente']];
function idsSeance(x){return x[4].filter(id=>EXM[id]&&permis(EXM[id]))}
function rond(fig,i){return `<span class="co-rond" style="background:${COUL[i%COUL.length]}" data-figr="${fig}"></span>`}
function seances(){const f=ui.zf||'tout';let n=0;
  const ok=x=>{const L=idsSeance(x);if(L.length<2)return false;if(f==='tout')return true;if(f==='ventre')return x[2]==='detente'||L.some(id=>EXM[id].cat==='apaiser');if(f==='psoas')return x[2]==='psoas'||L.filter(id=>EXM[id].ps).length>=2;return x[3]===f||L.some(id=>EXM[id].z===f)};
  const rows=C.RANGEES.map(([k,t])=>{const L=C.SEANCES.filter(x=>x[2]===k&&ok(x));if(!L.length)return '';
    return `<h3 class="co-rangee">${H(t)}</h3><div class="co-defile">${L.map(x=>{const ids=idsSeance(x);return `<button class="co-carte" data-co="seance" data-id="${x[0]}">${rond(ids[0],n++)}<b>${H(x[1])}</b><small>${mn(total(ids))} min</small></button>`}).join('')}</div>`}).join('');
  return `${back()}<div class="chips co-filtres">${SZ.map(([k,t])=>`<button data-co="zf" data-id="${k}" aria-pressed="${k===f}">${H(t)}</button>`).join('')}</div>
   ${rows||`<p class="sub mt">${H('Aucune séance ne correspond à ce filtre avec tes limites.')}</p>`}
   <div class="row mt"><button class="ghost" data-co="zones">Tous les mouvements, un par un</button></div>`}
function seanceP(id){const x=C.SEANCES.find(y=>y[0]===id);if(!x)return seances();const ids=idsSeance(x);
  return `${back()}<div class="card co-fiche"><div class="co-grand" data-fig="${ids[0]}" data-anim="1"></div><h2 class="co-h2">${H(x[1])}</h2><p class="sub">${mn(total(ids))} min · ${ids.length} mouvements doux</p>
   <div class="row mt"><button class="main" data-co="golist" data-ids="${ids.join(',')}">Commencer</button></div></div>
   <div class="co-liste">${ids.map(i=>vignette(EXM[i])).join('')}</div>`}
function zones(){const c=P();const groupes=[['apaiser','Apaiser le système nerveux',e=>e.cat==='apaiser'],...C.ZONES.filter(z=>z[0]!=='global').map(([k,t])=>[k,t,e=>(k==='nuque'?['nuque','epaules'].includes(e.z):e.z===k)&&e.cat!=='apaiser']),['massage','Automassages doux',e=>e.cat==='massage'],['fav','Mes favoris',e=>!!c.fav[e.id]]];
  return `${back()}<div class="chips">${groupes.map(([k,t])=>`<button data-co="zone" data-id="${k}">${H(t)}</button>`).join('')}</div>
   ${c.lim.length?`<p class="sub mt">${H('Les mouvements déconseillés avec tes limites sont masqués.')} <button class="lien" data-co="reglages">Modifier</button></p>`:''}`}
function groupeDe(k){const c=P();if(k==='apaiser')return ['Apaiser le système nerveux',e=>e.cat==='apaiser',"Pas de technique compliquée : une respiration qui se fait toute seule, des mouvements lents. L'attention se pose sur le geste, pas sur la recherche de sensations."];
  if(k==='massage')return ['Automassages doux',e=>e.cat==='massage',"Toujours doux et sans douleur. Pas de massage sur une zone gonflée, rouge ou douloureuse."];
  if(k==='fav')return ['Mes favoris',e=>!!c.fav[e.id],''];
  if(k==='jambes')return ['Jambes légères',e=>e.z==='jambes',"Chevilles, mollets, marche : la pompe du mollet aide le retour du sang. Ce n'est pas un traitement : en cas de jambe gonflée, douloureuse ou rouge, consulte un médecin."];
  const z=C.ZONES.find(x=>x[0]===k);return [z?z[1]:k,e=>(k==='nuque'?['nuque','epaules'].includes(e.z):e.z===k)&&e.cat!=='apaiser',''] }
function zone(k){const [t,f,intro]=groupeDe(k);const L=C.EX.filter(f),ok=L.filter(e=>permis(e)),cache=L.length-ok.length;
  return `${back()}<h2 class="co-h2">${H(t)}</h2>${intro?`<p class="sub">${H(intro)}</p>`:''}
   ${ok.length>1?`<div class="row mt"><button class="main" data-co="golist" data-ids="${ok.slice(0,6).map(e=>e.id).join(',')}">Enchaîner ${Math.min(6,ok.length)} mouvements</button></div>`:''}
   <div class="co-liste">${ok.map(e=>vignette(e)).join('')||`<p class="sub">${H(k==='fav'?'Touche ♡ sur un exercice pour le retrouver ici.':'Aucun mouvement ici ne convient à tes limites. Tu peux les ajuster dans tes préférences.')}</p>`}</div>
   ${cache?`<p class="sub mt">${H(cache+' mouvement'+(cache>1?'s masqués':' masqué')+' à cause de tes limites.')}</p>`:''}`}
function exo(id){const e=EXM[id];if(!e)return home();const c=P();
  return `${back()}<div class="card co-fiche"><div class="co-grand" data-fig="${e.id}" data-anim="1"></div><h2 class="co-h2">${H(e.t)}</h2>
   <p>${H(e.d)}</p><p class="sub"><b>${mn(dur(e))} min</b> · ${H(e.rep)}</p>
   <div class="row mt"><button class="main" data-co="golist" data-ids="${e.id}">Faire avec ELYRA</button><button class="ghost" data-co="fav" data-id="${e.id}" aria-pressed="${!!c.fav[e.id]}">${c.fav[e.id]?'♥ Favori':'♡ Favori'}</button></div></div>
   <div class="card"><h3>Pour débuter</h3><p>${H(e.deb)}</p><h3 class="mt">Précautions</h3><p>${H(e.prec)}</p><p class="sub">${H("Arrête si tu ressens une douleur inhabituelle ou un malaise.")}</p></div>`}
const PG=id=>C.PROGS.find(p=>p[0]===id);
function progEnCours(){const c=P();let best=null;for(const p of C.PROGS){const s=c.progs[p[0]];if(!s||!s.start)continue;const n=p[3].findIndex((d,i)=>!s.done[i]);if(n<0)continue;if(!best||s.start>best.s)best={s:s.start,r:[p[0],p[1],n,p[3].length,p[3][n]]}}return best&&best.r}
function progs(){const c=P();return `${back()}<p class="sub">${H("Sans matériel. Avance à ton rythme : tu peux faire un jour quand tu veux, et reprendre après une pause.")}</p>
  <div class="co-progs">${C.PROGS.map((p,i)=>{const s=c.progs[p[0]]||{},n=Object.keys(s.done||{}).length;return `<button class="co-pcarte" data-co="prog" data-id="${p[0]}" style="--fond:${['#DCEFE0','#F6D8D2','#E3EEF2','#FBF3D5','#ECE4F6'][i%5]}"><span class="co-pfig" data-figr="${PFIG[p[0]]||'bras_ciel'}"></span><span class="co-ptxt"><b>${H(p[1])}</b><small>${p[3].length} jours${n?' · '+n+' fait'+(n>1?'s':''):''}</small></span></button>`}).join('')}</div>`}
const PFIG={psoas:'psoas_debout',derouiller:'pandiculation',tensions:'epaules_hausser',fluidite:'incl_laterale',jambes:'mollets',apaise:'ventre_respire'};
function prog(id){const p=PG(id);if(!p)return progs();const s=P().progs[id]||{},done=s.done||{};const k=p[3].findIndex((d,i)=>!done[i]);
  return `${back()}<h2 class="co-h2">${H(p[1])}</h2><p class="sub">${H(p[2])}</p>
   ${id==='jambes'?`<div class="card co-alerte"><p>${H("Ce programme améliore le confort, il ne traite pas une maladie veineuse ou lymphatique. Lis d'abord la fiche « Jambes légères » : elle indique les signes qui doivent faire consulter rapidement.")}</p><button class="ghost" data-co="fiche" data-id="co-jambes">Lire la fiche</button></div>`:''}
   ${k>=0?`<div class="row mt"><button class="main" data-co="jour" data-id="${id}" data-n="${k}">${Object.keys(done).length?'Continuer : jour '+(k+1):'Commencer le jour 1'}</button></div>`:`<div class="card"><p>${H('Programme terminé. Bravo pour ce chemin. Tu peux refaire n\'importe quel jour.')}</p></div>`}
   <div class="co-jours">${p[3].map((d,i)=>`<button class="co-jour${done[i]?' fait':''}" data-co="jour" data-id="${id}" data-n="${i}"><i>${done[i]?'✓':i+1}</i><span><b>${H(d[0])}</b><small>${d[2]} min</small></span></button>`).join('')}</div>`}
function idsJour(id,n){const d=PG(id)[3][n];const m=[5,10,12,15].reduce((a,x)=>Math.abs(x-d[2])<Math.abs(a-d[2])?x:a,12);
  if(d[4]){const L=d[4].filter(x=>EXM[x]&&permis(EXM[x]));if(L.length){const zs=d[3].length?d[3]:[EXM[L[0]].z];
    const plus=C.EX.filter(e=>!L.includes(e.id)&&permis(e,{doux:id==='apaise'})&&(zs.includes(e.z)||(id==='apaise'&&e.cat==='apaiser')));let t=total(L);for(const e of plus){if(t>=d[2]*60-20)break;L.push(e.id);t+=dur(e)}return L}}
  return construire(m,{zones:d[3],seed:n+id.length,doux:id==='apaise'})}
function jourP(id,n){const p=PG(id),d=p&&p[3][n];if(!d)return progs();const ids=idsJour(id,n);
  return `${back()}<span class="tag">${H(p[1])} · jour ${n+1}</span><h2 class="co-h2">${H(d[0])}</h2><div class="card co-sig"><p>${H(d[1])}</p></div>
   <div class="card"><span class="tag">Au programme · ${mn(total(ids))} min</span>${ids.map(x=>`<p class="co-li">${H(EXM[x].t)} <small>${mn(dur(EXM[x]))} min</small></p>`).join('')}
   <div class="row mt"><button class="main" data-co="golist" data-ids="${ids.join(',')}" data-prog="${id}" data-n="${n}">Commencer</button></div></div>`}
function reglages(){const c=P(),rem=c.rem;
  return `${back()}<div class="card"><h3>Les zones qui ont besoin d'attention</h3><p class="sub">${H("ELYRA garde une approche globale, et laisse un peu plus de place à ces zones.")}</p>
   <div class="chips mt">${C.ZONES.map(([k,t])=>`<button data-co="z" data-id="${k}" aria-pressed="${c.zones.includes(k)}">${H(t)}</button>`).join('')}</div></div>
   <div class="card"><h3>Mes limites</h3><p class="sub">${H("Les mouvements qui ne conviennent pas sont retirés, ou remplacés par une version assise.")}</p>
   <div class="co-checks mt">${C.LIMITES.map(([k,t])=>`<button data-co="l" data-id="${k}" aria-pressed="${c.lim.includes(k)}">${H(t)}</button>`).join('')}</div></div>
   <div class="card"><h3>Mon niveau</h3><div class="chips mt">${[['doux','Tout en douceur'],['normal','Doux mais un peu plus varié']].map(([k,t])=>`<button data-co="niv" data-id="${k}" aria-pressed="${(c.niv||'normal')===k}">${H(t)}</button>`).join('')}</div></div>
   <div class="card"><h3>Pendant les séances</h3><div class="chips mt"><button data-co="voix" aria-pressed="${!!c.voix}">${c.voix?'Voix d\'ELYRA':'Mode silencieux'}</button><button data-co="mus" aria-pressed="${!!c.mus}">${c.mus?'Musique douce':'Sans musique'}</button></div></div>
   <div class="card"><h3>Rappel doux</h3><p class="sub">${H("Facultatif. Une notification par jour, dans l'appli Android.")}</p><div class="row mt li-row"><button class="${rem.on?'main':'ghost'}" data-co="rem">${rem.on?'Rappel activé':'Activer'}</button><input type="time" id="coRemH" value="${esc(rem.h||'18:00')}" aria-label="Heure du rappel"></div></div>`}
function comprendre(){return `${back()}<div class="co-liste">${C.FICHES.map(f=>`<button class="co-prog" data-co="fiche" data-id="${f[0]}"><b>${H(f[1])}</b><small>${H(f[2])}</small></button>`).join('')}</div>`}
function fiche(id){const f=C.FICHES.find(x=>x[0]===id);if(!f)return comprendre();
  return `${back()}<h2 class="co-h2">${H(f[1])}</h2>${f[3].map(([t,p])=>`<div class="card"><h3>${H(t)}</h3><p>${H(p)}</p></div>`).join('')}
   ${f[4].length?`<div class="card"><span class="tag">Sources</span>${f[4].map(s=>`<p class="sub">${esc(s)}</p>`).join('')}</div>`:''}
   ${id==='co-systeme'?'<div class="row mt"><a class="ghost btn" href="#liberte">Retrouver ma liberté intérieure</a></div>':''}${id==='co-hydratation'?'<div class="row mt"><a class="ghost btn" href="#sante">Ma santé et la nutrition</a></div>':''}`}
function securite(){return `${back()}<div class="card"><h3>Arrête l'exercice si…</h3><p>${H("tu ressens une douleur inhabituelle, un vertige qui augmente, un malaise, un engourdissement ou des fourmillements qui persistent.")}</p></div>
  <div class="card"><h3>Demande l'avis d'un médecin si…</h3><p>${H("une douleur persiste plusieurs semaines, s'aggrave, te réveille la nuit, s'accompagne de fièvre, de perte de force ou de troubles urinaires ; ou si une jambe est gonflée, douloureuse, chaude ou rouge (cela doit être vu le jour même). Si tu es enceinte, si tu sors d'une opération ou si tu as une maladie connue, demande à ton médecin ou à ton kinésithérapeute quels mouvements te conviennent.")}</p><p class="sub">${H("Médecin de garde : 1733.")}</p></div>
  <div class="card co-alerte"><h3>Appelle le 112 si…</h3><p>${H("tu as une douleur dans la poitrine, un essoufflement brutal, une faiblesse ou une paralysie soudaine d'un côté du corps, ou des difficultés à parler.")}</p><div class="row mt"><a class="main btn" href="tel:112">Appeler le 112</a></div></div>
  <div class="card"><p class="sub">${H("Ce module propose des mouvements de bien-être. Il ne pose aucun diagnostic, ne traite aucune maladie et ne remplace pas un professionnel de santé. Toutes les douleurs ne viennent pas des fascias.")}</p></div>`}

function render(){const box=$('#coBox');if(!box)return;const p=ui.p,a=ui.arg;
  const T={home:['Corps & fascias',SIG],routine:['Ma routine','Choisis ta durée'],seances:['Séances','Des séances guidées, sans matériel'],seance:['Séance','Doux, sans douleur'],zones:['Mouvements','Un par un, sans matériel'],zone:['Bibliothèque','Des mouvements doux, sans matériel'],ex:['Un mouvement','Doux, sans douleur'],
    progs:['Programmes','Sans matériel, à ton rythme'],prog:['Programme','Un jour à la fois'],jour:['Programme','Un jour à la fois'],reglages:['Mes préférences','Ta séance, à ta mesure'],comprendre:['Comprendre','Ce que dit la recherche'],fiche:['Comprendre','Ce que dit la recherche'],securite:['Prudence','Quand demander conseil']}[p]||['Corps & fascias',SIG];
  entete(T[0],T[1]);
  box.innerHTML=p==='seances'?seances():p==='seance'?seanceP(a):p==='routine'?routine():p==='zones'?zones():p==='zone'?zone(a):p==='ex'?exo(a):p==='progs'?progs():p==='prog'?prog(a):p==='jour'?jourP(a[0],a[1]):p==='reglages'?reglages():p==='comprendre'?comprendre():p==='fiche'?fiche(a):p==='securite'?securite():home();
  dessiner(box)}
/* Le personnage articulé (fiches de Priscilla) ; le dessin vectoriel reste en secours */
function figure(el,e,anime){const PO=window.ELYRA_POSES,PT=window.ElyraPantin;const svg=()=>{if(anime){el.innerHTML=F.svg(e.fig,0);F.animer(el,e.fig)}else{const k=e.fig.k;el.innerHTML=F.svg({...e.fig,k:[k[Math.min(1,k.length-1)]]},0)}};
  if(PT&&PO&&PO[e.id]&&PT.monter(el,PO[e.id],anime,svg))return;svg()}
function dessiner(box){box.querySelectorAll('[data-figr]').forEach(el=>{const e=EXM[el.dataset.figr];if(e)figure(el,e,false)});box.querySelectorAll('[data-fig]').forEach(el=>{const e=EXM[el.dataset.fig];if(e)figure(el,e,!!el.dataset.anim)})}

/* ---------- Lecteur ---------- */
const LT={on:false,ids:[],i:0,l:0,t0:0,el:0,pause:false,ld:0,timer:null,src:null,deb:0,mus:false};
function lancer(ids,src){ids=ids.filter(id=>EXM[id]);if(!ids.length)return;const c=P();
  Object.assign(LT,{on:true,ids,i:0,l:-1,el:0,pause:false,src:src||null,deb:Date.now(),fin:false,trans:0});
  let ov=document.getElementById('coPlayer');if(!ov){ov=document.createElement('div');ov.id='coPlayer';ov.className='co-player';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Séance Corps & fascias');document.body.appendChild(ov)}
  ov.hidden=false;document.body.classList.add('co-lock');try{A.wakeOn()}catch(e){}
  LT.mus=false;if(c.mus){try{const S=A.SND;if(S&&!S.active().length&&A.jouerAuto&&A.jouerAuto('corps','co'+Date.now()%7))LT.mus=true}catch(e){}}
  LT.tot=total(ids);
  ov.innerHTML=`<div class="co-pl-top"><button class="co-x" data-cp="stop" aria-label="Arrêter la séance">⌄</button><span id="coPlN"></span><button class="co-x" data-cp="menu" aria-label="Options : voix et musique">⋯</button></div>
   <div class="co-pl-menu" id="coPlMenu" hidden><button data-cp="voix" id="coPlV"></button><button data-cp="mus" id="coPlM"></button></div>
   <div class="co-pl-fig" id="coPlFig"></div><h2 id="coPlT"></h2><p id="coPlL" aria-live="polite"></p>
   <div class="co-pl-segs" id="coPlSegs">${ids.map(id=>`<span style="flex:${dur(EXM[id])}"><i></i></span>`).join('')}<b class="co-pl-pt" id="coPlPt"></b></div>
   <div class="co-pl-temps"><span id="coPlEl">0:00</span><span>${Math.floor(LT.tot/60)}:${String(LT.tot%60).padStart(2,'0')}</span></div>
   <div class="co-pl-ctl"><button class="ghost" data-cp="prev" aria-label="Exercice précédent">‹</button><button class="main" data-cp="pause" id="coPlP">Pause</button><button class="ghost" data-cp="next" aria-label="Exercice suivant">›</button></div>
   <p class="co-pl-stop">${H("Une douleur, un malaise ? Arrête-toi, sans hésiter.")}</p>`;
  majVoix();entrer(0);clearInterval(LT.timer);LT.timer=setInterval(tick,250)}
function majVoix(){const b=document.getElementById('coPlV'),m=document.getElementById('coPlM');if(b)b.textContent=P().voix?'🔊  Voix d\'ELYRA':'🔇  Mode silencieux';if(m)m.textContent=LT.mus?'♪  Musique douce : oui':'♪  Musique douce : non'}
function entrer(i){const e=EXM[LT.ids[i]];if(!e)return;LT.i=i;LT.l=-1;LT.el=0;LT.trans=0;
  $('#coPlN').textContent=`${i+1} / ${LT.ids.length}`;$('#coPlT').textContent=G(e.t);
  const f=$('#coPlFig');f.innerHTML='';figure(f,e,true);majBarre(0,0);ligne(0)}
function ligne(l){const e=EXM[LT.ids[LT.i]];if(!e)return;LT.l=l;LT.el=0;const [t,s]=e.v[l];const txt=G(t);$('#coPlL').textContent=txt;
  let d=s;if(P().voix){try{const x=A.speak(txt,true);if(x)d=Math.max(s,x+1.2)}catch(er){}}LT.ld=d}
function tick(){if(!LT.on||LT.pause||LT.fin)return;LT.el+=0.25;const e=EXM[LT.ids[LT.i]];if(!e)return;
  const avant=e.v.slice(0,LT.l).reduce((a,x)=>a+x[1],0),tot=dur(e);
  const fait=avant+Math.min(LT.el,e.v[LT.l][1]),prog=Math.min(1,fait/tot);majBarre(prog,fait);
  if(LT.el>=LT.ld){if(LT.l+1<e.v.length)ligne(LT.l+1);else suivant()}}
function majBarre(prog,fait){const segs=document.querySelectorAll('#coPlSegs>span');segs.forEach((sp,j)=>{const i=sp.firstChild;if(i)i.style.width=(j<LT.i?100:j>LT.i?0:prog*100).toFixed(1)+'%'});
  const passe=LT.ids.slice(0,LT.i).reduce((a,id)=>a+dur(EXM[id]),0)+(fait||0);const pt=$('#coPlPt');if(pt&&LT.tot)pt.style.left=Math.min(100,passe/LT.tot*100).toFixed(2)+'%';
  const el=$('#coPlEl');if(el){const t=Math.round(passe);el.textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`}}
function suivant(){if(LT.i+1<LT.ids.length)return entrer(LT.i+1);terminer(true)}
function terminer(complet){clearInterval(LT.timer);try{A.stopVoice()}catch(e){}const ov=document.getElementById('coPlayer');
  const sec=Math.round((Date.now()-LT.deb)/1000);const faits=complet?LT.ids.length:LT.i;LT.fin=true;
  if(sec>=45){const n=mn(sec)+' min';save(c=>{c.sess.unshift({t:Date.now(),d:sec,n:n,k:faits,src:LT.src&&LT.src.prog?LT.src.prog:'libre'});c.sess=c.sess.slice(0,200);
      if(complet&&LT.src&&LT.src.prog){const s=c.progs[LT.src.prog]=c.progs[LT.src.prog]||{};if(!s.start)s.start=Date.now();s.done=s.done||{};s.done[LT.src.n]=Date.now()}})}
  if(!ov)return fermer();
  if(complet){if(P().voix){try{A.speak(G("C'est terminé. Tu peux reprendre ta journée, à ton rythme."),true)}catch(e){}}
    ov.innerHTML=`<div class="co-pl-fin"><h2>${H("C'est terminé.")}</h2><p>${H(`Tu as pris ${mn(sec)} minute${mn(sec)>1?'s':''} pour toi. Tu peux reprendre ta journée, à ton rythme.`)}</p>
     ${LT.src&&LT.src.prog?`<p class="sub">${H('Jour '+(LT.src.n+1)+' noté dans ton programme.')}</p>`:''}<div class="row mt"><button class="main" data-cp="fermer">Fermer</button></div></div>`}
  else fermer()}
function fermer(){clearInterval(LT.timer);LT.on=false;try{A.stopVoice()}catch(e){}if(LT.mus){try{A.SND.stopAll&&A.SND.stopAll()}catch(e){}LT.mus=false}
  const ov=document.getElementById('coPlayer');if(ov){ov.hidden=true;ov.innerHTML=''}document.body.classList.remove('co-lock');try{A.wakeOff()}catch(e){}render()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(!b||!LT.on&&b.dataset.cp!=='fermer')return;const a=b.dataset.cp;
  if(a==='stop')return terminer(false);if(a==='fermer')return fermer();
  if(a==='pause'){LT.pause=!LT.pause;b.textContent=LT.pause?'Reprendre':'Pause';const fg=$('#coPlFig');if(fg&&fg._cf)fg._cf.p=LT.pause;if(LT.pause){try{A.stopVoice()}catch(er){}}else ligne(LT.l);return}
  if(a==='next')return suivant();if(a==='prev')return entrer(Math.max(0,LT.l>0?LT.i:LT.i-1));
  if(a==='menu'){const m=$('#coPlMenu');if(m)m.hidden=!m.hidden;return}
  if(a==='voix'){save(c=>{c.voix=!c.voix});if(!P().voix){try{A.stopVoice()}catch(er){}}majVoix();return}
  if(a==='mus'){if(LT.mus){try{A.SND.stopAll&&A.SND.stopAll()}catch(er){}LT.mus=false;save(c=>{c.mus=false})}else{try{if(A.jouerAuto&&A.jouerAuto('corps','co'+Date.now()%7))LT.mus=true}catch(er){}save(c=>{c.mus=true})}majVoix();return}});
addEventListener('hashchange',()=>{if(LT.on&&!LT.fin)terminer(false);else if(LT.on)fermer()});

/* ---------- Rappel ---------- */
async function rappel(){const ln=LN();if(!ln)return;const r=P().rem;try{await ln.cancel({notifications:[{id:44000}]});if(!r.on||!r.h)return;
  let p=await ln.checkPermissions();if(p.display!=='granted')p=await ln.requestPermissions();if(p.display!=='granted'){toast("Les notifications sont bloquées pour ELYRA dans les réglages du téléphone.");return}
  const [a,b]=r.h.split(':').map(Number);await ln.schedule({notifications:[{id:44000,title:'Corps & fascias',body:'Quelques minutes de mouvement doux, quand tu veux.',schedule:{on:{hour:a,minute:b},allowWhileIdle:true},extra:{go:'fascias'}}]})}catch(e){}}

/* ---------- Clics ---------- */
const box=document.getElementById('coBox');
if(box)box.addEventListener('click',e=>{const b=e.target.closest('[data-co]');if(!b)return;const a=b.dataset.co,id=b.dataset.id;
  if(a==='retour')return retour();
  if(a==='go'){const c=P();const m=ui.min||c.min,f=ui.fat||c.fat;if(ui.min||ui.fat)save(x=>{x.min=m;x.fat=f});ui.min=ui.fat=null;return lancer(construire(m,{doux:f==='fatigue'}),{routine:m})}
  if(a==='golist'){const src=b.dataset.prog?{prog:b.dataset.prog,n:+b.dataset.n}:null;return lancer(b.dataset.ids.split(','),src)}
  if(a==='routine'){ui.min=null;ui.fat=null;return page('routine')}
  if(a==='min'){ui.min=+b.dataset.n;return render()}if(a==='fat'){ui.fat=id;return render()}
  if(['seances','zones','progs','reglages','comprendre','securite'].includes(a))return page(a);
  if(a==='zf'){ui.zf=id;return render()}if(a==='psoas'){ui.zf='psoas';return page('seances')}if(a==='seance')return page('seance',id);
  if(a==='zone'||a==='ex'||a==='prog'||a==='fiche')return page(a,id);
  if(a==='jour')return page('jour',[id,+b.dataset.n]);
  if(a==='fav'){save(c=>{if(c.fav[id])delete c.fav[id];else c.fav[id]=1});return render()}
  if(a==='z'){save(c=>{c.zones=c.zones.includes(id)?c.zones.filter(x=>x!==id):[...c.zones,id]});return render()}
  if(a==='l'){save(c=>{c.lim=c.lim.includes(id)?c.lim.filter(x=>x!==id):[...c.lim,id]});return render()}
  if(a==='niv'){save(c=>{c.niv=id});return render()}
  if(a==='voix'){save(c=>{c.voix=!c.voix});return render()}if(a==='mus'){save(c=>{c.mus=!c.mus});return render()}
  if(a==='rem'){const h=(($('#coRemH')||{}).value)||'18:00';save(c=>{c.rem={on:!c.rem.on,h}});rappel();toast(P().rem.on?'Rappel programmé à '+h+'.':'Rappel désactivé.');return render()}});
if(box)box.addEventListener('change',e=>{if(e.target.id==='coRemH'){save(c=>{c.rem.h=e.target.value});if(P().rem.on)rappel()}});
addEventListener('hashchange',()=>{if(location.hash==='#fascias'){if(!ui.keep){ui.p='home';ui.arg=null;ui.pile=[]}ui.keep=false;render()}});
setTimeout(()=>{if(location.hash==='#fascias')render()},300);

/* Pour Mes programmes et pour ELYRA (seulement si la personne a accepté de partager son contexte) */
function info(){const c=P();let n=0,tot=0;for(const p of C.PROGS){const s=c.progs[p[0]];if(s&&s.done){n+=Object.keys(s.done).length;tot+=p[3].length}}return {started:c.sess.length>0,n:c.sess.length,progN:n,progTot:tot}}
function ctx(){const c=P();if(!c.sess.length)return '';const sem=c.sess.filter(s=>Date.now()-s.t<7*864e5).length;
  return `Elle utilise l'espace « Corps & fascias » (mobilité douce, détente) : ${sem} séance(s) ces 7 derniers jours.${c.lim.length?' Limites déclarées : '+c.lim.map(l=>(C.LIMITES.find(x=>x[0]===l)||[0,l])[1].toLowerCase()).join(' ; ')+'.':''} Ne commente pas ses douleurs comme venant des fascias, ne pose pas de diagnostic.`}
function ouvrir(p,arg){ui.pile=[];ui.p=p||'home';ui.arg=arg||null;ui.keep=true;location.hash='#fascias';render()}
window.ElyraCorps={render,ouvrir,info,ctx,P,construire,lancer,permis,_lt:LT};
})();
