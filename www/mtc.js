/* ELYRA — Espace « Médecine chinoise » : atlas d'acupression interactif, fiches, séances guidées, notions, rituels.
   Module ajouté sans toucher aux autres : il lit ElyraMTCArt (planches) et ELYRA_MTC (données), et ne garde que
   ST.prof.mtc = {fav:[], hist:[{t,k}], rit:{b:[],h,on}}. Aucune image externe : tout est dessiné en SVG. */
(function(){
const A=window.ElyraApp,AR=window.ElyraMTCArt,D=window.ELYRA_MTC;if(!A||!AR||!D)return;const {$,esc,G,setP}=A;
const P=()=>{const p=A.st().prof;if(!p.mtc||typeof p.mtc!=='object')p.mtc={};const m=p.mtc;if(!Array.isArray(m.fav))m.fav=[];if(!Array.isArray(m.hist))m.hist=[];
  if(!m.rit||typeof m.rit!=='object')m.rit={b:[],h:'21:00',on:false};if(!Array.isArray(m.rit.b))m.rit.b=[];return m};
const toast=m=>{try{A.toast(m)}catch(e){}};
const PT=id=>D.P.find(p=>p.id===id),SEA=id=>D.SE.find(s=>s.id===id);
const MED=k=>((window.ELYRA_CONTENT||{}).meds||[]).find(m=>m.k===k);
const LN=()=>{try{return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications||null}catch(e){return null}};
const VUES=[['corps','Corps de face'],['corpsDos','Corps de dos'],['visage','Visage'],['tete','Sommet du crâne'],['nuque','Nuque et épaules'],['oreille','Oreille'],['avantbras','Poignet'],['maindos','Main'],['jambeFace','Jambe (devant)'],['jambeInt','Jambe (intérieur)'],['pied','Pied']];
const ZONE=k=>k==='corps'||k==='corpsDos';
const XY=id=>AR.PTS[id];
let ui={tab:'atlas',vue:'corps',pt:null,frame:0};

/* ---------- dessin ---------- */
function mark(id,big){const [x,y]=XY(id),p=PT(id);return `<g class="mtc-m${big?' big':''}" data-mpt="${id}" role="button" tabindex="0" aria-label="${esc(p.py+' '+p.code)}">
  <circle cx="${x}" cy="${y}" r="${big?13:11}" class="mtc-halo"/><circle cx="${x}" cy="${y}" r="${big?5.5:5}" class="mtc-dot"/></g>`}
/* Planche entière avec ses points. Si « seul » est donné, on n'affiche que la construction de ce point. */
function fleche(id,k){const [x,y]=XY(id),v=AR.V[k],s=Math.min(v.vb[0],v.vb[1])/300,dx=x<v.vb[0]/2?1:-1,dy=y<v.vb[1]*.2?-1:1,ax=x+dx*48*s,ay=y-dy*40*s,ex=x+dx*12*s,ey=y-dy*10*s;
  return `<g class="mtc-fleche" aria-hidden="true"><path d="M${ax},${ay} L${ex},${ey}" style="stroke-width:${2.6*s}"/><path d="M${ex},${ey} l${-dx*11*s},${-dy*1*s} M${ex},${ey} l${-dx*2*s},${-dy*11*s}" style="stroke-width:${2.6*s}"/></g>`}
function svgVue(k,seul){const v=AR.V[k];const pts=D.P.filter(p=>p.vue===k);
  return `<svg class="mtc-svg${seul?' seul':''}" data-seul="${seul||''}" viewBox="0 0 ${v.vb[0]} ${v.vb[1]}" role="img" aria-label="${esc(v.nom)}">${v.svg()}${ZONE(k)?'':pts.map(p=>mark(p.id,p.id===seul)).join('')}${seul?fleche(seul,k):''}</svg>`}
function filtre(root){root.querySelectorAll('svg[data-seul]').forEach(s=>{const id=s.dataset.seul;if(!id)return;s.querySelectorAll('.mtc-c').forEach(g=>{g.style.display=g.dataset.c===id?'':'none'})})}
const calme=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* Point de départ du pouce : un peu en retrait, dans la direction d'où il arrive. */
const apr=(ang,dist)=>{const r=(ang+90)*Math.PI/180;return `${(Math.cos(r)*dist).toFixed(1)} ${(Math.sin(r)*dist).toFixed(1)}`};
/* Le geste en deux temps, sur la planche : 1) la construction du repère, 2) le pouce qui appuie. */
function geste(p,cls){const v=AR.V[p.vue],[x,y]=XY(p.id),d=p.doigt||{ang:180,s:.6},R=Math.min(v.vb[0],v.vb[1])*.36,
  x0=Math.max(0,Math.min(v.vb[0]-2*R,x-R)),y0=Math.max(0,Math.min(v.vb[1]-2*R,y-R)),u=R/70;
  return `<svg class="mtc-zoom ${cls||''}" data-seul="${p.id}" viewBox="${x0} ${y0} ${2*R} ${2*R}" role="img" aria-label="${esc('Gros plan sur '+p.py)}">${v.svg()}
   <circle cx="${x}" cy="${y}" r="${7*u}" class="mtc-pulse"/>
   <g class="mtc-t2"><g>${calme()?'':`<animateTransform attributeName="transform" type="translate" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.45;.6;.75;.9;1" values="${apr(d.ang,26*u)};0 0;${1.5*u} 0;0 ${1.5*u};${-1.5*u} 0;0 0;${apr(d.ang,26*u)}"/>`}${AR.pouce(x,y,d.ang,d.s*u*1.1)}</g><path d="M${x-11*u},${y} a${11*u},${11*u} 0 1,1 ${22*u},0" class="mtc-rot" style="stroke-width:${1.4*u}"/></g>
   <circle cx="${x}" cy="${y}" r="${3.4*u}" class="mtc-dot" style="stroke-width:${1.4*u}"/></svg>`}

/* ---------- onglets ---------- */
function render(){const box=$('#mtcBox');if(!box)return;
  if(ui.pt)return fiche(box);
  const T=[['atlas','Atlas'],['seances','Séances'],['comprendre','Comprendre'],['rituels','Rituels']];
  box.innerHTML=`<div class="mtc-tabs" role="tablist">${T.map(([k,l])=>`<button role="tab" aria-selected="${ui.tab===k}" data-mtab="${k}">${l}</button>`).join('')}</div>
   <div id="mtcIn">${ui.tab==='atlas'?atlas():ui.tab==='seances'?seances():ui.tab==='comprendre'?comprendre():rituels()}</div>
   <p class="note">${esc(G("Ces pratiques viennent de la médecine traditionnelle chinoise. Elles peuvent aider à se détendre, mais ne remplacent ni un traitement, ni un médecin, ni un psychologue. Danger immédiat : 112."))}</p>`}
function atlas(){const v=AR.V[ui.vue],pts=D.P.filter(p=>p.vue===ui.vue),fav=P().fav;
  return `<div class="row chips mt mtc-vues" role="group" aria-label="Choisir une planche">${VUES.map(([k,l])=>`<button data-mvue="${k}" aria-pressed="${ui.vue===k}">${l}</button>`).join('')}</div>
   <div class="card mtc-atlas mt">${ZONE(ui.vue)?`<p class="sub" style="text-align:center;margin:0 0 6px">Touche une zone pour ouvrir sa planche.</p>`:`<h3 style="margin:0 0 4px">${esc(v.nom)}</h3>`}${svgVue(ui.vue)}
    ${v.ref?`<p class="note">${esc(v.ref)} Le B-cun est une unité proportionnelle : elle s'adapte à la taille de chaque personne.</p><p class="note" style="text-align:center">Touche un point pour ouvrir sa fiche.</p>`:''}</div>
   ${(ZONE(ui.vue)?D.P:pts).map(p=>ptCard(p,fav)).join('')}`}
function ptCard(p,fav){return `<button class="pga mtc-pc" data-mpt="${p.id}"><span class="pga-h"><b>${esc(p.py)} <small class="sub">· ${esc(p.code)}</small></b><i>${fav.includes(p.id)?'♥':''}</i></span><small>${esc(p.fr)} · ${esc(D.NIV[p.sci.n][0])}</small></button>`}

function fiche(box){const p=PT(ui.pt);if(!p){ui.pt=null;return render()}const fav=P().fav.includes(p.id),n=D.NIV[p.sci.n];
  box.innerHTML=`<button class="ghost" data-mx="back">‹ Retour</button>
   <div class="card mt"><span class="tag">${esc(p.zone)} · ${esc(p.code)}${p.alias?` (${esc(p.alias)})`:''}</span>
    <h2 class="mt" style="margin-bottom:2px">${esc(p.py)} <span class="mtc-zh" lang="zh">${esc(p.zh)}</span></h2><p class="sub" style="margin:0">${esc(p.fr)}</p>
    <h3 class="mt">1 · Repérer</h3><div class="mtc-zw">${svgVue(p.vue,p.id)}</div><p class="note">${esc(AR.V[p.vue].ref||'')}</p>
    <h3 class="mt">2 · Appuyer</h3><div class="mtc-zw">${geste(p,'f2')}</div>
    <p class="note">${p.cote==='deux'?'Ce point existe des deux côtés du corps : la planche montre un côté, fais les deux. ':p.cote==='oreilles'?'Ce point existe sur les deux oreilles. ':''}</p></div>
   <div class="card"><h3>La mesure exacte</h3><p>${esc(G(p.mesure||''))}</p></div>
   <div class="card"><h3>Où le trouver</h3><ul class="rp-l">${p.ou.map(t=>`<li>${esc(G(t))}</li>`).join('')}</ul></div>
   <div class="card"><h3>Le geste</h3><p>${esc(G(p.geste))}</p><div class="row mtc-kv"><span><small>Pression</small><b>${esc(p.pression)}</b></span><span><small>Durée</small><b>${esc(p.duree)}</b></span></div>
    <div class="row mt"><button class="main" data-mx="prat">Pratiquer ce point</button><button class="ghost" data-mx="fav" aria-pressed="${fav}">${fav?'♥ Dans mes favoris':'♡ Favori'}</button></div></div>
   <div class="card"><h3>Précautions</h3><ul class="rp-l">${p.prec.map(t=>`<li>${esc(t)}</li>`).join('')}<li>${esc("Jamais sur une zone blessée, infectée, gonflée ou douloureuse. La pression doit rester agréable : si ça fait mal, relâche.")}</li></ul></div>
   <div class="card"><h3>Usage traditionnel</h3><p>${esc(p.trad)}</p></div>
   <div class="card mtc-sci"><h3>Ce que dit la science</h3><p><span class="mtc-niv n${p.sci.n}">${esc(n[0])}</span></p><p class="sub">${esc(n[1])}</p><p>${esc(p.sci.t)}</p>
    <p class="note">Sources :</p><ul class="rp-l mtc-src">${p.sci.src.map(k=>D.S[k]).filter(Boolean).map(([t,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></div>`;
  filtre(box)}
let fiv;

function seances(){const L=c=>D.SE.filter(s=>s.c===c).map(s=>`<button class="pga" data-mse="${s.id}"><span class="pga-h"><b>${esc(s.t)}</b><i>${s.dur} min</i></span><small>${esc(G(s.d))} · ${[...new Set(s.st.filter(x=>x[0]).map(x=>PT(x[0]).py))].join(', ')}</small></button>`).join('');
  return `<div class="card mt"><h2>Séances courtes</h2><p class="sub">3 à 6 minutes, à faire n'importe où.</p>${L('court')}</div><div class="card"><h2>Séances complètes</h2><p class="sub">7 à 15 minutes, pour prendre vraiment le temps.</p>${L('long')}</div>
   <p class="note">${esc(G("La voix te guide si elle est activée dans tes réglages. Tu peux mettre en pause, revenir ou passer un point à tout moment."))}</p>`}

/* ---------- lecteur de séance ---------- */
let PL=null;
function ouvrir(seance){stop();PL={s:seance,i:0,left:seance.st[0][2],run:true,iv:null};
  let o=$('#mtcPl');if(!o){o=document.createElement('div');o.id='mtcPl';o.className='mtc-pl';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Séance d\'acupression');document.body.appendChild(o)}
  o.classList.add('on');try{A.wakeOn()}catch(e){}etape();PL.iv=setInterval(tick,1000)}
function etape(){const o=$('#mtcPl');if(!o||!PL)return;const s=PL.s,[pid,cote,sec,txt]=s.st[PL.i],p=pid?PT(pid):null;PL.left=sec;PL.tot=sec;
  const tot=s.st.reduce((a,x)=>a+x[2],0),fait=s.st.slice(0,PL.i).reduce((a,x)=>a+x[2],0);
  o.innerHTML=`<div class="mtc-plh"><button class="ghost sm" data-mp="x" aria-label="Fermer">✕</button><span>${esc(s.t)}</span><span>${PL.i+1}/${s.st.length}</span></div>
   <div class="mtc-plp" role="progressbar" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${fait}"><i style="width:${Math.round(fait/tot*100)}%"></i></div>
   <div class="mtc-plb">${p?`<h2>${esc(p.py)}<small> · ${esc(p.code)}</small></h2><p class="sub">${cote==='g'?'Côté gauche':cote==='d'?'Côté droit':cote==='2'?'Des deux côtés en même temps':''}</p><div class="mtc-pv"><div class="mtc-zw">${svgVue(p.vue,p.id)}</div><div class="mtc-zw">${geste(p,'f2')}</div></div>`:`<div class="mtc-plc" aria-hidden="true"></div>`}
    <p class="mtc-plt">${esc(G(txt))}</p>
    <div class="mtc-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg" id="mtcRing"/></svg><b id="mtcLeft">${fmt(sec)}</b></div></div>
   <div class="mtc-plctl"><button class="ghost" data-mp="prev" ${PL.i?'':'disabled'} aria-label="Point précédent">‹</button><button class="main" data-mp="pp" id="mtcPP">${PL.run?'Pause':'Reprendre'}</button><button class="ghost" data-mp="next" aria-label="Point suivant">›</button></div>`;
  ring();filtre(o);try{if(A.speak)A.speak(G(txt))}catch(e){}}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function ring(){const r=$('#mtcRing'),l=$('#mtcLeft');if(!r||!PL)return;const c=2*Math.PI*52;r.style.strokeDasharray=c;r.style.strokeDashoffset=c*(1-PL.left/PL.tot);if(l)l.textContent=fmt(PL.left)}
function tick(){if(!PL||!PL.run)return;PL.left--;if(PL.left<=0)return suivant();ring()}
function suivant(){if(!PL)return;if(PL.i>=PL.s.st.length-1)return fin();PL.i++;try{A.SND&&A.SND.bell&&A.SND.bell()}catch(e){}etape()}
function fin(){const s=PL.s;setP(()=>{const m=P();m.hist.push({t:Date.now(),k:s.id});m.hist=m.hist.slice(-200)});
  const o=$('#mtcPl');clearInterval(PL.iv);clearInterval(PL.fz);PL.run=false;
  if(o)o.innerHTML=`<div class="mtc-plb" style="text-align:center"><h2>Séance terminée</h2><p>${esc(G("Bravo pour ce moment pour toi. Remarque comment ton corps se sent maintenant."))}</p>
   <div class="row" style="justify-content:center"><button class="main" data-mp="x">Terminer</button></div></div>`;
  try{A.wakeOff()}catch(e){}if(ui.rit)ritSuite()}
function stop(){if(PL){clearInterval(PL.iv);clearInterval(PL.fz)}PL=null;try{A.stopVoice&&A.stopVoice()}catch(e){}try{A.wakeOff()}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('#mtcPl [data-mp]');if(!b||!PL&&b.dataset.mp!=='x')return;const a=b.dataset.mp;
  if(a==='x'){stop();const o=$('#mtcPl');if(o){o.classList.remove('on');o.innerHTML=''}render();return}
  if(a==='pp'){PL.run=!PL.run;b.textContent=PL.run?'Pause':'Reprendre';if(!PL.run){try{A.stopVoice&&A.stopVoice()}catch(e){}}return}
  if(a==='next')return suivant();
  if(a==='prev'&&PL.i>0){PL.i--;etape()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&PL){const o=$('#mtcPl');stop();if(o){o.classList.remove('on');o.innerHTML=''}}});
/* « Pratiquer ce point » : une mini-séance d'une minute par côté. */
function pratique(p){const st=[['','',8,'Installe-toi. Le point : '+p.py+'.']];const g=p.geste;
  if(p.cote==='deux')st.push([p.id,'g',60,g],[p.id,'d',60,'Change de côté.']);else if(p.cote==='oreilles')st.push([p.id,'2',60,g]);else st.push([p.id,'',75,g]);
  st.push(['','',8,'C\'est terminé.']);ouvrir({id:'pt_'+p.id,t:p.py,st})}

/* ---------- comprendre ---------- */
function yinyang(){return `<svg class="mtc-dia" viewBox="0 0 120 120" role="img" aria-label="Symbole du Yin et du Yang"><circle cx="60" cy="60" r="54" fill="#F7F1EA" stroke="${AR.LN}" stroke-width="1.6"/>
 <path d="M60,6 A54,54 0 0,1 60,114 A27,27 0 0,1 60,60 A27,27 0 0,0 60,6Z" fill="#9C8FC9"/><circle cx="60" cy="33" r="7" fill="#9C8FC9"/><circle cx="60" cy="87" r="7" fill="#F7F1EA"/></svg>`}
function cinq(){const E=[['Bois','#8DB48E'],['Feu','#D9937E'],['Terre','#D8BC7A'],['Métal','#B9B2AA'],['Eau','#8FA6C9']];const pt=i=>{const a=-Math.PI/2+i*2*Math.PI/5;return [130+88*Math.cos(a),118+88*Math.sin(a)]};
 let g='';for(let i=0;i<5;i++){const [x1,y1]=pt(i),[x2,y2]=pt((i+1)%5),[x3,y3]=pt((i+2)%5);g+=`<path d="M${x1},${y1} L${x2},${y2}" class="mtc-gen"/><path d="M${x1},${y1} L${x3},${y3}" class="mtc-ctl"/>`}
 return `<svg class="mtc-dia" viewBox="0 0 260 240" role="img" aria-label="Les cinq éléments : cycle d'engendrement et cycle de contrôle"><defs><marker id="mtcAr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#8DB48E"/></marker></defs>${g}
  ${E.map(([n,c],i)=>{const [x,y]=pt(i);return `<circle cx="${x}" cy="${y}" r="25" fill="${c}"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">${n}</text>`}).join('')}</svg>`}
function meridiens(){return `<svg class="mtc-dia" viewBox="0 0 480 260" role="img" aria-label="Vaisseau Conception devant, Vaisseau Gouverneur derrière">
 <g transform="scale(.5)">${AR.V.corps.svg().replace(/<g class="mtc-z"[\s\S]*$/,'')}<path d="M120,94 L120,300" stroke="#9C8FC9" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round"/></g>
 <g transform="translate(240 0) scale(.5)">${AR.V.corps.svg().replace(/<g class="mtc-z"[\s\S]*$/,'')}<path d="M120,300 L120,96 M120,90 C120,40 118,20 120,14" stroke="#D9937E" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round" fill="none"/></g>
 <text x="70" y="250" text-anchor="middle" font-size="12" fill="${AR.TX}">Ren Mai (CV), devant</text><text x="310" y="250" text-anchor="middle" font-size="12" fill="${AR.TX}">Du Mai (GV), derrière</text></svg>`}
function comprendre(){const sec=(t,h)=>`<details class="card mtc-cmp"><summary><b>${t}</b></summary>${h}</details>`;
 return `<div class="card mt flat"><p style="margin:0">${esc("Ici, on présente les idées de la médecine traditionnelle chinoise telles qu'elles sont enseignées. Ce sont des concepts culturels et symboliques, nés il y a plus de 2 000 ans, et non des mécanismes du corps démontrés par la science moderne.")}</p></div>
 ${sec('Le Yin et le Yang',`${yinyang()}<p>${esc("Deux forces opposées et complémentaires, qui se transforment l'une en l'autre, comme la nuit devient le jour. La santé est vue comme un équilibre mouvant entre les deux, jamais comme un état figé.")}</p>
  <table class="mtc-tb"><tr><th>Yin</th><th>Yang</th></tr><tr><td>nuit, lune</td><td>jour, soleil</td></tr><tr><td>repos, lenteur</td><td>activité, rapidité</td></tr><tr><td>fraîcheur, humidité</td><td>chaleur, sécheresse</td></tr><tr><td>intérieur, profondeur</td><td>extérieur, surface</td></tr></table>
  <p class="sub">${esc("Une lecture moderne : l'alternance activité et récupération, que le stress chronique déséquilibre.")}</p>`)}
 ${sec('Les cinq éléments',`${cinq()}<p>${esc("Bois, Feu, Terre, Métal et Eau décrivent des phases de transformation. Chacun est associé à une saison, un organe et une émotion. Les flèches vertes montrent le cycle où chaque élément « nourrit » le suivant, les traits en pointillés celui où il en « contrôle » un autre.")}</p>
  <table class="mtc-tb"><tr><th>Élément</th><th>Saison</th><th>Organe</th><th>Émotion</th></tr><tr><td>Bois</td><td>printemps</td><td>Foie</td><td>colère</td></tr><tr><td>Feu</td><td>été</td><td>Cœur</td><td>joie</td></tr><tr><td>Terre</td><td>fin d'été</td><td>Rate</td><td>soucis, rumination</td></tr><tr><td>Métal</td><td>automne</td><td>Poumon</td><td>tristesse</td></tr><tr><td>Eau</td><td>hiver</td><td>Rein</td><td>peur</td></tr></table>
  <p class="sub">${esc("Les « organes » de la médecine chinoise sont des fonctions symboliques, pas exactement les organes de l'anatomie.")}</p>`)}
 ${sec('Le Qi et sa circulation',`<p>${esc("Le Qi est souvent traduit par « souffle » ou « énergie vitale ». Selon la tradition, il circule dans tout le corps ; quand il circule librement, on est en équilibre, et quand il « stagne », apparaissent tensions et inconfort.")}</p><p class="sub">${esc("La science n'a pas mis en évidence de Qi ni de canaux qui le transporteraient. En revanche, une pression douce et une attention portée au corps peuvent détendre, par des mécanismes connus (relâchement musculaire, respiration, attention).")}</p>`)}
 ${sec('Les méridiens',`${meridiens()}<p>${esc("La tradition décrit 12 méridiens principaux, chacun lié à un « organe », plus deux vaisseaux sur la ligne du milieu : Ren Mai devant (codes CV) et Du Mai derrière (codes GV). Les points sont nommés par leur méridien et leur numéro.")}</p>
  <table class="mtc-tb"><tr><th>Code</th><th>Méridien</th></tr><tr><td>HT</td><td>Cœur</td></tr><tr><td>PC</td><td>Maître du cœur (Péricarde)</td></tr><tr><td>LI</td><td>Gros intestin</td></tr><tr><td>ST</td><td>Estomac</td></tr><tr><td>SP</td><td>Rate</td></tr><tr><td>LR</td><td>Foie</td></tr><tr><td>KI</td><td>Rein</td></tr><tr><td>GB</td><td>Vésicule biliaire</td></tr><tr><td>CV / GV</td><td>Vaisseaux Conception / Gouverneur</td></tr><tr><td>EX</td><td>Points « extraordinaires », hors méridiens</td></tr></table>`)}
 ${sec('Les grandes familles de points',`<ul class="rp-l"><li><b>Points locaux</b> : on appuie là où ça tire (la nuque, les épaules).</li><li><b>Points à distance</b> : on agit loin de la zone, comme le poignet (PC6) pour les nausées.</li><li><b>Points « apaisants »</b> : traditionnellement liés à l'esprit (HT7, Yintang, Shen Men de l'oreille).</li><li><b>Points de l'oreille</b> : l'oreille est vue comme une « carte » du corps entier (auriculothérapie).</li><li><b>Points extraordinaires</b> (EX) : hors des méridiens, comme Yintang ou Taiyang.</li></ul>`)}
 ${sec("Les principes de l'acupression",`<ul class="rp-l"><li>${esc("Avec la pulpe du doigt, pas l'ongle.")}</li><li>${esc("Une pression ferme mais agréable : une légère sensibilité, une lourdeur ou une chaleur sont normales, la douleur non.")}</li><li>${esc("Une à deux minutes par point, en respirant lentement.")}</li><li>${esc("Les points existent souvent des deux côtés : fais les deux.")}</li><li>${esc("Évite les zones blessées, infectées, gonflées, les varices, et l'avant du cou.")}</li><li>${esc("Grossesse, troubles de la coagulation ou anticoagulants, problème de santé particulier : demande l'avis de ton médecin, et évite les points signalés dans les fiches.")}</li></ul>`)}
 ${sec('Acupuncture ou acupression ?',`<table class="mtc-tb"><tr><th></th><th>Acupuncture</th><th>Acupression</th></tr><tr><td>Comment</td><td>fines aiguilles</td><td>pression des doigts</td></tr><tr><td>Par qui</td><td>un praticien formé</td><td>toi-même</td></tr><tr><td>Risques</td><td>faibles, mais réels (aiguilles)</td><td>très faibles</td></tr><tr><td>Études</td><td>plus nombreuses</td><td>moins nombreuses</td></tr></table>
  <p class="sub">${esc("En Belgique, l'acupuncture n'est pas une profession de santé reconnue en tant que telle : vérifie la formation du praticien, souvent médecin ou kinésithérapeute.")}</p>`)}`}

/* ---------- rituels ---------- */
function bnom([t,k]){if(t==='mtc'){const s=SEA(k);return s?s.t+' (acupression, '+s.dur+' min)':k}const m=MED(k);return m?G(m.t):k}
function rituels(){const r=P().rit;
  return `<div class="card mt"><h2>Rituels de bien-être</h2><p class="sub">${esc("Une séance d'acupression, enchaînée avec une pratique d'ELYRA.")}</p>
   ${D.RI.map(x=>`<button class="pga" data-mrit="${x.id}"><span class="pga-h"><b>${esc(x.t)}</b></span><small>${esc(G(x.d))} · ${x.b.map(bnom).map(esc).join(' → ')}</small></button>`).join('')}</div>
   <div class="card"><h2>Mon rituel</h2><p class="sub">Compose ton propre enchaînement, jusqu'à 4 étapes.</p>
    ${r.b.length?`<ol class="rp-l">${r.b.map((b,i)=>`<li>${esc(bnom(b))} <button class="ghost sm" data-mx="rdel:${i}" aria-label="Retirer" style="margin:0 0 0 6px">✕</button></li>`).join('')}</ol><button class="main mt" data-mx="rgo">Lancer mon rituel</button>`:'<p class="sub">Choisis tes étapes ci-dessous.</p>'}
    ${r.b.length<4?`<label class="f mt">Ajouter une étape<select id="mtcAdd"><option value="">Choisir…</option>${D.BRIQ.map(b=>`<option value="${b[0]}:${b[1]}">${esc(bnom(b))}</option>`).join('')}</select></label>`:''}
    <div class="sw rem mt"><label style="display:flex;gap:10px;align-items:center;flex:1"><input type="checkbox" id="mtcRemOn" ${r.on?'checked':''}><span>Me rappeler mon rituel à</span></label><input type="time" id="mtcRemH" value="${esc(r.h)}" aria-label="Heure du rappel"></div>
    ${LN()?'':'<p class="note">Le rappel fonctionne dans l\'appli Android.</p>'}</div>
   ${ui.rit?ritHTML():''}`}
function ritHTML(){const R=ui.rit;return `<div class="card" id="mtcRun"><h3>${esc(R.t)}</h3><ol class="rp-l">${R.b.map((b,i)=>`<li${i<R.i?' class="sub"':''}>${i<R.i?'✓ ':''}${esc(bnom(b))}</li>`).join('')}</ol>
  ${R.i<R.b.length?`<button class="main mt" data-mx="rnext">${R.i?'Étape suivante':'Commencer'} : ${esc(bnom(R.b[R.i]))}</button>`:`<p class="mt">${esc('Rituel terminé. Bravo !')}</p>`}<button class="ghost mt" data-mx="rstop">Arrêter</button></div>`}
function lancerBloc(){const R=ui.rit,b=R.b[R.i];if(!b)return;R.i++;if(b[0]==='mtc'){const s=SEA(b[1]);if(s)ouvrir(s)}else{A.doEx('med:'+b[1]);render()}}
function ritSuite(){render()}
async function rappel(){const ln=LN();if(!ln)return;const r=P().rit;try{await ln.cancel({notifications:[{id:44000}]});if(!r.on||!r.h||!r.b.length)return;
  let q=await ln.checkPermissions();if(q.display!=='granted')q=await ln.requestPermissions();if(q.display!=='granted')return;const [a,b]=r.h.split(':').map(Number);
  await ln.schedule({notifications:[{id:44000,title:'Mon rituel',body:'Ton moment de bien-être t\'attend.',schedule:{on:{hour:a,minute:b},allowWhileIdle:true},extra:{go:'mtc'}}]})}catch(e){}}

/* ---------- événements ---------- */
document.addEventListener('click',e=>{if(!e.target.closest('#mtcBox'))return;
  const t=e.target.closest('[data-mtab]');if(t){ui.tab=t.dataset.mtab;ui.pt=null;return render()}
  const v=e.target.closest('[data-mvue]');if(v){ui.vue=v.dataset.mvue;return render()}
  const z=e.target.closest('[data-mz]');if(z){ui.vue=z.dataset.mz;render();const c=$('#mtcBox .mtc-atlas');c&&c.scrollIntoView({block:'start'});return}
  const m=e.target.closest('[data-mpt]');if(m){ui.pt=m.dataset.mpt;render();window.scrollTo(0,0);return}
  const s=e.target.closest('[data-mse]');if(s){const x=SEA(s.dataset.mse);if(x)ouvrir(x);return}
  const r=e.target.closest('[data-mrit]');if(r){const x=D.RI.find(y=>y.id===r.dataset.mrit);if(x){ui.rit={t:x.t,b:x.b,i:0};render();const c=$('#mtcRun');c&&c.scrollIntoView({block:'center'})}return}
  const b=e.target.closest('[data-mx]');if(!b)return;const [a,x]=b.dataset.mx.split(':'),p=ui.pt&&PT(ui.pt);
  if(a==='back'){ui.pt=null;clearInterval(fiv);return render()}
  if(a==='prat'&&p)return pratique(p);
  if(a==='fav'&&p){setP(()=>{const f=P().fav,i=f.indexOf(p.id);if(i>=0)f.splice(i,1);else f.push(p.id)});return render()}
  if(a==='rdel'){setP(()=>{P().rit.b.splice(+x,1)});rappel();return render()}
  if(a==='rgo'){ui.rit={t:'Mon rituel',b:P().rit.b.slice(),i:0};render();const c=$('#mtcRun');c&&c.scrollIntoView({block:'center'});return}
  if(a==='rnext')return lancerBloc();
  if(a==='rstop'){ui.rit=null;return render()}});
document.addEventListener('keydown',e=>{const g=(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('#mtcBox g[data-mpt],#mtcBox g[data-mz]');if(g){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('change',e=>{if(e.target.id==='mtcAdd'&&e.target.value){const [t,k]=e.target.value.split(':');setP(()=>{const r=P().rit;if(r.b.length<4)r.b.push([t,k])});rappel();render();return}
  if(e.target.id==='mtcRemOn'){setP(()=>{P().rit.on=e.target.checked});rappel();if(e.target.checked)toast(P().rit.b.length?'Rappel activé.':'Ajoute d\'abord une étape à ton rituel.');return}
  if(e.target.id==='mtcRemH'){setP(()=>{P().rit.h=e.target.value});rappel()}});
addEventListener('hashchange',()=>{if(location.hash==='#mtc'){ui.pt=ui.keep||null;ui.keep=null;render()}else if(PL){const o=$('#mtcPl');stop();if(o){o.classList.remove('on');o.innerHTML=''}}});
setTimeout(()=>{if(location.hash==='#mtc')render()},300);
window.ElyraMTC={render,ouvrir,pratique,fiche:id=>{ui.pt=id;if(location.hash!=='#mtc'){ui.keep=id;location.hash='#mtc'}else render()},seance:id=>{const s=SEA(id);if(s)ouvrir(s)},P:D.P,SE:D.SE};
})();
