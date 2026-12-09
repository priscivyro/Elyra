/* ELYRA — « Retrouver ma liberté intérieure » : espace #liberte.
   Pages : accueil, pilier:<id>, jours (le parcours de 21 jours), jour:<n>, defis, regard (mon regard sur la semaine), moment (je repars
   dans l'hypervigilance : 2, 5 ou 10 minutes). Les fiches et exercices s'ouvrent dans le moteur de Grandir puis reviennent ici.
   Garde-fous : pas de questions sur les symptômes, pas de séries de jours, pas de compteur « sans anxiété ».
   Données : ST.prof.lib = {start, t, done:{n:t}, rep:{n:txt}, act:{n:t}, defis:{i:t}, regards:[{t,r:{id:0-2},act:[],note}], moments:[{t,d}]} */
(function(){
const A=window.ElyraApp,L=window.ELYRA_LIBERTE;if(!A||!L)return;const {$,esc,G,setP}=A;
const H=s=>esc(G(s));
const P=()=>{const p=A.st().prof;if(!p.lib||typeof p.lib!=='object')p.lib={};const l=p.lib;
  for(const k of ['done','rep','act','defis'])if(!l[k]||typeof l[k]!=='object')l[k]={};for(const k of ['regards','moments'])if(!Array.isArray(l[k]))l[k]=[];return l};
const save=f=>setP(()=>f(P()));
const toast=m=>{try{A.toast(m)}catch(e){}};
const fmt=t=>new Date(t).toLocaleDateString('fr-BE',{day:'numeric',month:'long'});
const GD=()=>window.ELYRA_GRANDIR||{EX:[],FICHES:[]};
const ui={p:'home',arg:null,pile:[],keep:false,rr:{},ract:[]};
const SIG="Réapprendre à vivre sans surveiller constamment son corps.";
const PROMESSE="Tu n'as pas besoin de contrôler chaque sensation pour retrouver le plaisir de vivre. Tu peux réapprendre à faire de la place à la vie, même lorsque tout n'est pas parfaitement calme à l'intérieur.";

/* Titre d'un lien (séance, exercice, fiche, page) */
function titre(go){const [k,v]=go.split(':');
  if(k==='med'){const m=((window.ELYRA_CONTENT||{}).meds||[]).find(x=>x.k===v);if(m){const mn=Math.max(1,Math.round((m.s||[]).reduce((a,x)=>a+(+x[1]||0),0)/60));return [m.t,'Séance avec la voix d\'ELYRA · '+mn+' min','ecoute']}}
  if(k==='ex'){const e=GD().EX.find(x=>x[0]===v);if(e)return [e[2],'Exercice · '+e[4]+' min','exo']}
  if(k==='fiche'){const f=GD().FICHES.find(x=>x[0]===v);if(f)return [f[2],'Comprendre','lire']}
  if(go==='li:defis')return ['Mes défis doux','De petits pas pour retrouver la vie','defi'];
  if(go==='li:regard')return ['Mon regard sur la semaine','Facultatif, sans note ni compteur','regard'];
  return [go,'','']}
function aller(go){if(!go)return;
  if(go.startsWith('med:'))return A.doEx(go);
  if(go.startsWith('ex:')||go.startsWith('fiche:')){if(window.ElyraGrandir&&window.ElyraGrandir.ouvrirDepuis){ui.keep=true;window.ElyraGrandir.ouvrirDepuis(go,'#liberte')}return}
  if(go.startsWith('#'))return void(location.hash=go);
  if(go==='li:defis')return page('defis');if(go==='li:regard'){ui.rr={};ui.ract=[];return page('regard')}}
function page(p,arg){if(ui.p!==p||ui.arg!==arg)ui.pile.push([ui.p,ui.arg]);ui.p=p;ui.arg=arg;if(location.hash!=='#liberte'){ui.keep=true;location.hash='#liberte'}render();try{window.scrollTo(0,0)}catch(e){}}
function retour(){const x=ui.pile.pop();if(x){ui.p=x[0];ui.arg=x[1]}else{ui.p='home';ui.arg=null}render();try{window.scrollTo(0,0)}catch(e){}}
const back=()=>'<button class="back gr-back" data-li="retour">‹ Retour</button>';
function entete(t,s){const v=document.getElementById('v-liberte');if(!v)return;const h=v.querySelector('h1'),p=v.querySelector('.sub');if(h)h.textContent=G(t);if(p)p.textContent=G(s)}
const ICO={ecoute:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',exo:'<path d="M5 12l4 4 10-10"/>',lire:'<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',defi:'<path d="M12 3.5l2.5 5.3 5.7.7-4.2 3.9 1.1 5.7L12 16.3l-5.1 2.8 1.1-5.7L3.8 9.5l5.7-.7z"/>',regard:'<circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/>',fleche:'<path d="M9 5l7 7-7 7"/>'};
const ic=(k,c)=>`<svg viewBox="0 0 24 24" class="${c||'li-ic'}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[k]||''}</svg>`;
const ligne=go=>{const [t,d,i]=titre(go);return `<button class="gr-row li-row" data-lgo="${esc(go)}">${ic(i||'fleche')}<span><b>${H(t)}</b><small>${H(d)}</small></span>${ic('fleche','gr-ch')}</button>`};

/* ---------- État du parcours ---------- */
const N=L.JOURS.length;
const faits=()=>Object.keys(P().done).length;
const prochain=()=>{const d=P().done;for(let i=0;i<N;i++)if(!d[i])return i;return -1};

/* ---------- Accueil de l'espace ---------- */
function home(){entete('Retrouver ma liberté intérieure',SIG);const l=P(),n=faits(),k=prochain(),reg=l.regards[0],nd=Object.keys(l.defis).length;
  const pause=l.t&&Date.now()-l.t>4*864e5&&k>0;
  return `<div class="li-sig"><p>${H(PROMESSE)}</p></div>
  <button class="li-moment" data-li="moment"><b>${H("Je sens que je repars dans l'hypervigilance")}</b><small>2, 5 ou 10 minutes pour revenir vers ta vie</small></button>
  <div class="card li-parc"><span class="tag">Le parcours · 21 jours</span>
   ${pause?`<p class="mt sub">${H("Content{|e} de te retrouver. Tu reprends où tu veux : il n'y a pas de retard, seulement ton rythme.")}</p>`:''}
   <div class="gr-pbar mt"><i style="width:${n/N*100}%"></i></div><small class="li-pn">${n?`${n} jour${n>1?'s':''} sur ${N}`:'Trois semaines, à ton rythme'}</small>
   <div class="row mt">${k>=0?`<button class="main" data-li="jour" data-n="${k}">${n?'Continuer : jour '+(k+1):'Commencer le jour 1'}</button>`:`<button class="main" data-li="jours">${H('Revoir mes 21 jours')}</button>`}<button class="ghost" data-li="jours">Les 21 jours</button></div></div>
  <h2 class="hg-h">Les cinq piliers</h2>
  <div class="li-piliers">${L.PILIERS.map(([id,t,r,c],i)=>`<button class="li-pil" data-li="pilier" data-n="${id}" style="--c:${c}"><i>${i+1}</i><span><b>${H(t)}</b><small>${H(r)}</small></span>${ic('fleche','gr-ch')}</button>`).join('')}</div>
  <h2 class="hg-h">Mes progrès</h2>
  <div class="card li-prog">${progres()}<div class="row mt"><button class="ghost" data-lgo="li:regard">${reg&&Date.now()-reg.t<6*864e5?'Revoir mon regard sur la semaine':'Mon regard sur la semaine'}</button><button class="ghost" data-lgo="li:defis">Mes défis doux${nd?` (${nd})`:''}</button></div></div>
  <div class="card li-parler"><p>${H("Tu peux en parler avec ELYRA : elle t'aidera à ramener ton attention vers ta vie, sans multiplier les questions sur tes sensations. Si tu l'y autorises dans Mon espace, elle connaîtra ton avancement et tes objectifs.")}</p><button class="ghost" data-li="parler">Parler avec ELYRA</button></div>
  ${ligne('fiche:li-medecin')}
  <p class="note">${H("Ce programme s'inspire des TCC, de l'ACT et de la thérapie métacognitive. C'est un parcours d'initiation, pas un traitement : il ne remplace ni un médecin ni un psychologue. Aucun exercice ne te demande de provoquer une sensation.")}</p>`}

/* Progrès qualitatifs : des mots, pas de chiffres sur l'anxiété */
function progres(){const l=P(),reg=l.regards,act=new Set(reg.flatMap(r=>r.act||[])),nd=Object.keys(l.defis).length;const out=[];
  if(reg.length){const a=reg[0].r,b=reg[1]&&reg[1].r;const lab=id=>G((L.REGARD.find(x=>x[0]===id)||[,''])[1]).toLowerCase();
    const plus=b?L.REGARD.filter(([id])=>a[id]>(b[id]??0)).map(([id])=>id):[];const souvent=L.REGARD.filter(([id])=>a[id]===2).map(([id])=>id);
    if(plus.length)out.push(`<p>${H('Depuis ton regard précédent, plus souvent :')} ${plus.map(lab).map(esc).join(' ; ')}.</p>`);
    else if(souvent.length)out.push(`<p>${H('Cette semaine, plus souvent :')} ${souvent.map(lab).map(esc).join(' ; ')}.</p>`);
    else out.push(`<p>${H("Chaque petit pas compte, même quand il ne se voit pas encore. Tu es en chemin.")}</p>`)}
  if(act.size)out.push(`<p><small>Activités reprises</small> ${[...act].map(x=>esc(G(x))).join(', ')}</p>`);
  if(nd)out.push(`<p><small>Petites victoires</small> ${nd} défi${nd>1?'s':''} relevé${nd>1?'s':''}</p>`);
  return out.join('')||`<p class="sub">${H("Ici, pas de compteur de jours sans anxiété ni de série à tenir. Tu verras plutôt ce que tu retrouves : de l'attention, de la présence, du plaisir, des activités.")}</p>`}

/* ---------- Pilier ---------- */
function pilier(id){const p=L.PILIERS.find(x=>x[0]===id);if(!p)return home();entete(p[1],p[2]);
  return `${back()}<p class="gr-intro" style="--c:${p[3]}">${H(p[4])}</p>${id==='securite'?`<p class="gr-aide">${H("Choisis l'expérience qui te convient aujourd'hui. Aucune n'est obligatoire, et aucune ne te demande de contrôler ton souffle.")}</p>`:''}
  <div class="gr-list">${p[5].filter(go=>titre(go)[0]!==go).map(ligne).join('')}</div>`}

/* ---------- Le parcours ---------- */
const SEM=[['Semaine 1','Sortir du mode surveillance'],['Semaine 2','Retrouver confiance'],['Semaine 3','Retrouver ma liberté']];
function jours(){entete('Le parcours de 21 jours','Une initiation, à ton rythme : ralentir, recommencer ou prolonger, c\'est permis.');const d=P().done,k=prochain();
  return `${back()}${SEM.map(([s,t],w)=>`<h2 class="hg-h">${esc(s)} · ${esc(t)}</h2><div class="gr-jours">${L.JOURS.slice(w*7,w*7+7).map((j,ii)=>{const i=w*7+ii,f=d[i];return `<button class="gr-jour${f?' fait':''}${i===k?' cur':''}" data-li="jour" data-n="${i}"><i>${f?'✓':i+1}</i><span><b>${H(j[0])}</b><small>${H(titre(j[3][0])[0]===j[3][0]?j[3][1]:j[3][1])}</small></span></button>`}).join('')}</div>`).join('')}
  ${faits()?`<div class="row gr-nav"><button class="ghost" data-li="recommencer">Recommencer le parcours</button></div>`:''}`}
function jour(i){const j=L.JOURS[i];if(!j)return jours();const l=P(),f=l.done[i],act=l.act[i];entete('Jour '+(i+1)+' · '+j[0],SEM[Math.floor(i/7)][1]);
  return `${back()}<div class="gr-day li-day">
  <section class="gr-sec app"><span class="gr-lab">Aujourd'hui</span><p>${H(j[1])}</p></section>
  <section class="gr-sec sci"><span class="gr-lab">À comprendre</span><p>${H(j[2])}</p></section>
  <section class="gr-sec ex"><span class="gr-lab">L'expérience du jour</span>${ligne(j[3][0])}</section>
  <section class="gr-sec intro"><span class="gr-lab">Une question, si tu veux</span><p>${H(j[4])}</p><textarea id="liQ" rows="3" maxlength="2000" aria-label="Ta réponse" placeholder="Facultatif. Ta réponse ira dans ton journal d'évolution.">${esc(l.rep[i]||'')}</textarea></section>
  <section class="gr-sec app"><span class="gr-lab">La petite action</span><p>${H(j[5])}</p><button class="gr-chip${act?' on':''}" data-li="act" data-n="${i}">${act?'✓ Je m\'y engage':'Je m\'y engage'}</button></section>
  <div class="row gr-nav">${f?`<span class="gr-lu">Jour fait</span><button class="ghost" data-li="fin" data-n="${i}">Enregistrer ma réponse</button>`:`<button class="main" data-li="fin" data-n="${i}">Journée terminée</button>`}</div>
  <p class="note">${H("Tu peux faire un jour en plusieurs fois, le refaire, ou rester plusieurs jours sur la même étape.")}</p></div>`}
function finJour(i){const j=L.JOURS[i],txt=(($('#liQ')||{}).value||'').trim(),deja=P().done[i];
  save(l=>{if(!l.start)l.start=Date.now();l.done[i]=l.done[i]||Date.now();l.t=Date.now();l.rep[i]=txt});
  if(txt&&window.ElyraGrandir){try{const g=window.ElyraGrandir.P(),id='lib|'+i,ex=g.j.find(x=>x.pc===id);setP(()=>{if(ex){ex.rep=[[G(j[4]),txt]];ex.maj=Date.now()}else g.j.unshift({id:Date.now().toString(36),t:Date.now(),cat:'prise',titre:'Liberté intérieure · jour '+(i+1),txt:'',rep:[[G(j[4]),txt]],pc:id})})}catch(e){}}
  if(deja){toast('Réponse enregistrée');return render()}
  toast(faits()===N?'Parcours terminé. Bravo pour ce chemin !':'Jour '+(i+1)+' fait');ui.pile=[];ui.p='jours';ui.arg=null;render();try{window.scrollTo(0,0)}catch(e){}}

/* ---------- Défis doux ---------- */
function defis(){entete('Mes défis doux','De petits pas pour retrouver la vie, sans attendre d\'aller parfaitement bien.');const f=P().defis,fam=[...new Set(L.DEFIS.map(d=>d[0]))];
  const dj=(()=>{const c=L.DEFIS.map((d,i)=>i).filter(i=>!f[i]);if(!c.length)return -1;const d=new Date(),j=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);return c[j%c.length]})();
  return `${back()}${dj>=0?`<div class="card gr-defi"><span class="tag">Une idée pour aujourd'hui</span><h3 class="mt">${H(L.DEFIS[dj][1])}</h3><div class="row mt"><button class="main" data-li="defi" data-n="${dj}">Relevé !</button></div></div>`:''}
  <p class="gr-aide">${H("Choisis ceux qui te tentent, dans l'ordre que tu veux. Un défi pas encore relevé n'est pas un échec : il attend son moment. Ne fais que ce qui est sûr pour toi.")}</p>
  ${fam.map(fm=>`<h2 class="hg-h">${esc(fm)}</h2><div class="gr-list">${L.DEFIS.map((d,i)=>[d,i]).filter(([d])=>d[0]===fm).map(([d,i])=>`<button class="gr-obj gr-defl${f[i]?' fait':''}" data-li="defi" data-n="${i}"><i class="gr-ck" aria-pressed="${!!f[i]}">${f[i]?'✓':''}</i><span><b>${H(d[1])}</b>${f[i]?`<small>relevé le ${fmt(f[i])}</small>`:''}</span></button>`).join('')}</div>`).join('')}`}

/* ---------- Mon regard sur la semaine ---------- */
function regard(){entete('Mon regard sur la semaine','Facultatif. Pas de note sur l\'anxiété : ce que tu retrouves.');const l=P(),last=l.regards[0];
  if(last&&ui.arg!=='edit'&&Date.now()-last.t<6*864e5){return `${back()}<div class="card"><p class="sub">Ton regard du ${fmt(last.t)}</p>${progres()}</div>
    <p class="gr-aide">${H("On se retrouve dans quelques jours pour un nouveau regard. D'ici là, pas besoin de t'observer : vis ta semaine.")}</p><div class="row gr-nav"><button class="ghost" data-li="redit">Modifier</button></div>`}
  const r=ui.rr;return `${back()}<p class="gr-aide">${H("Pense à ta semaine en général, pas à tes sensations. Réponds au feeling, il n'y a pas de bonne réponse.")}</p>
  ${L.REGARD.map(([id,q])=>`<div class="gr-bq"><p>${H(q)}</p><div class="gr-bopts li-3">${L.REGARD_REP.map((x,v)=>`<button data-li="rr" data-n="${id}|${v}" aria-pressed="${r[id]===v}">${esc(x)}</button>`).join('')}</div></div>`).join('')}
  <h2 class="hg-h">Ce que j'ai repris cette semaine</h2><div class="gr-themes">${L.ACTIVITES.map(a=>{const n=G(a);return `<button class="gr-chip${ui.ract.includes(n)?' on':''}" data-li="ract" data-n="${esc(n)}">${esc(n)}</button>`}).join('')}</div>
  <textarea id="liRN" rows="2" maxlength="400" placeholder="Une petite victoire, si tu veux" aria-label="Une petite victoire" class="li-note"></textarea>
  <div class="row gr-nav"><button class="main" data-li="rsave" ${Object.keys(r).length===L.REGARD.length?'':'disabled'}>Enregistrer</button></div>`}

/* ---------- Je repars dans l'hypervigilance ---------- */
function moment(){entete("Je repars dans l'hypervigilance","Tu as bien fait de venir. On revient vers ta vie, sans analyser.");
  return `${back()}<p class="gr-aide">${H("Combien de temps as-tu ? ELYRA t'accompagne avec sa voix : accueillir, prendre du recul sur les pensées, tourner l'attention vers l'extérieur, puis reprendre ce que tu faisais.")}</p>
  <div class="li-durees">${[[2,'2 minutes','Revenir vite à ce que je faisais'],[5,'5 minutes','Accueillir, prendre du recul, revenir'],[10,'10 minutes','Prendre le temps de sortir de la spirale']].map(([m,t,d])=>`<button class="li-duree" data-li="momgo" data-n="${m}"><b>${t}</b><small>${H(d)}</small></button>`).join('')}</div>
  <h2 class="hg-h">Ou, sans écouter</h2><div class="gr-list">${ligne('ex:li_spirale')}${ligne('med:li_monde')}</div>
  <div class="card li-alerte"><p>${H("Si un symptôme est nouveau, différent ou inquiétant, ce n'est pas le moment de l'ignorer : appelle ton médecin, le 1733 la nuit et le week-end, ou le 112 en cas de signe d'alerte (douleur dans la poitrine, faiblesse d'un côté, difficulté à parler, perte de connaissance).")}</p>${ligne('fiche:li-medecin')}</div>`}

/* ---------- Rendu ---------- */
function render(){const box=$('#liBox');if(!box)return;P();let h='';
  try{h=ui.p==='pilier'?pilier(ui.arg):ui.p==='jours'?jours():ui.p==='jour'?jour(+ui.arg):ui.p==='defis'?defis():ui.p==='regard'?regard():ui.p==='moment'?moment():home()}
  catch(e){console.error(e);ui.p='home';h=home()}
  box.innerHTML=h;const v=document.getElementById('v-liberte');if(v){const b=v.querySelector('.back[data-back]');if(b)b.hidden=ui.p!=='home'}}
function ouvrir(p,arg){if(p==='home'||!p){ui.pile=[];ui.p='home';ui.arg=null;if(location.hash!=='#liberte'){ui.keep=true;location.hash='#liberte'}return render()}ui.pile=[];ui.p='home';ui.arg=null;page(p,arg)}

document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#v-liberte'))return;let b;
  if((b=e.target.closest('[data-lgo]')))return aller(b.dataset.lgo);
  if(!(b=e.target.closest('[data-li]')))return;const a=b.dataset.li,n=b.dataset.n;
  if(a==='retour')return retour();
  if(a==='moment')return page('moment');
  if(a==='momgo'){save(l=>{l.moments.unshift({t:Date.now(),d:+n});l.moments=l.moments.slice(0,60)});return A.doEx('med:li_moment'+n)}
  if(a==='jours')return page('jours');
  if(a==='jour')return page('jour',String(n));
  if(a==='pilier')return page('pilier',n);
  if(a==='parler'){const t=document.getElementById('talkHome');if(t)t.click();return}
  if(a==='act'){const v=($('#liQ')||{}).value;save(l=>{l.act[n]=l.act[n]?0:Date.now();l.t=Date.now();if(!l.start)l.start=Date.now()});render();if(v!=null&&$('#liQ'))$('#liQ').value=v;return}
  if(a==='fin')return finJour(+n);
  if(a==='recommencer'){if(b.dataset.ok){save(l=>{l.done={};l.act={};l.start=Date.now();l.t=Date.now()});toast('Parcours recommencé. Tes réponses restent dans ton journal.');return render()}b.dataset.ok=1;b.textContent='Sûr{e} ? Touche encore pour recommencer'.replace('{e}',A.st().prof.genre==='f'?'e':'');return}
  if(a==='defi'){const i=+n;save(l=>{if(l.defis[i])delete l.defis[i];else l.defis[i]=Date.now()});if(P().defis[i])toast('Bravo, petite victoire !');return render()}
  if(a==='rr'){const [id,v]=n.split('|');ui.rr[id]=+v;const y=window.scrollY;render();try{window.scrollTo(0,y)}catch(e){}return}
  if(a==='ract'){const i=ui.ract.indexOf(n);if(i<0)ui.ract.push(n);else ui.ract.splice(i,1);const y=window.scrollY,note=($('#liRN')||{}).value;render();if($('#liRN'))$('#liRN').value=note||'';try{window.scrollTo(0,y)}catch(e){}return}
  if(a==='rsave'){const note=(($('#liRN')||{}).value||'').trim();save(l=>{l.regards.unshift({t:Date.now(),r:{...ui.rr},act:ui.ract.slice(),note});l.regards=l.regards.slice(0,52)});
    if(note&&window.ElyraGrandir){try{const g=window.ElyraGrandir.P();setP(()=>{g.j.unshift({id:Date.now().toString(36),t:Date.now(),cat:'reussite',titre:'Une petite victoire',txt:note})})}catch(e){}}
    ui.rr={};ui.ract=[];ui.arg=null;toast('Merci. Bonne semaine à toi.');return render()}
  if(a==='redit'){ui.arg='edit';const r=P().regards[0];ui.rr={...r.r};ui.ract=(r.act||[]).slice();save(l=>{l.regards.shift()});return render()}});
addEventListener('hashchange',()=>{if(location.hash==='#liberte'){if(!ui.keep){ui.p='home';ui.arg=null;ui.pile=[]}ui.keep=false;render()}});
setTimeout(()=>{if(location.hash==='#liberte')render()},300);

/* Pour Mes programmes et pour ELYRA (seulement si la personne a accepté de partager son contexte) */
function info(){const n=faits();return {started:!!P().start||n>0,n,tot:N}}
function ctx(){const l=P();if(!l.start&&!faits())return '';const k=prochain(),L2=[`Elle suit le programme « Retrouver ma liberté intérieure » (sortir de l'hypervigilance corporelle) : ${faits()}/${N} jours faits${k>=0?', prochain : jour '+(k+1)+' « '+L.JOURS[k][0]+' »':''}.`];
  try{const g=window.ElyraGrandir.P(),o=g.j.find(x=>x.ex==='li_retrouver');if(o){const r=(o.rep||[]).map(x=>x[1]).join(' ; ');L2.push('Ce qu\'elle aimerait retrouver : '+r.slice(0,220))}}catch(e){}
  L2.push("Dans ce programme : aide-la à réorienter son attention vers l'extérieur et vers ses activités, ne multiplie pas les questions sur ses sensations, n'encourage pas les vérifications ni la réassurance répétée.");
  return L2.join('\n')}
window.ElyraLiberte={render,ouvrir,info,ctx,P,titre};
})();
