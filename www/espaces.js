/* ELYRA — Accueil rangé : le guide « Comment te sens-tu ? » en haut, une recherche visible, puis « Mes espaces » :
   8 grandes tuiles, chacune ouvre une page qui montre tout ce qu'elle contient. Rien n'est supprimé :
   chaque lien mène aux écrans existants. */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G}=A;
const I={ // petites icônes au trait
 souffle:'<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 14h15a3 3 0 1 1-3 3"/><path d="M3 19h6"/>',
 lotus:'<path d="M12 20c-4 0-8-2-9-6 3 0 6 1 9 4 3-3 6-4 9-4-1 4-5 6-9 6z"/><path d="M12 18c-2-3-2-7 0-11 2 4 2 8 0 11z"/>',
 main:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6"/><path d="M11 10V4a1.5 1.5 0 0 1 3 0v7"/><path d="M14 10V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 6-6 6-2.5 0-4-1.2-5.5-3.5L4 14a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',
 nuage:'<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"/>',
 corps:'<circle cx="12" cy="4.5" r="2"/><path d="M5 9l7 1.5L19 9M12 10.5V15l-3 6M12 15l3 6"/>',
 lune:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
 route:'<path d="M5 20c0-6 14-4 14-10a4 4 0 0 0-8 0"/><circle cx="5" cy="20" r="1.4"/><circle cx="11" cy="10" r="1.4"/>',
 coeur:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M8 11h2l1-2 2 4 1-2h2"/>',
 moi:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5"/>',
 etoile:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/><circle cx="12" cy="12" r="2.2"/>',
 loupe:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
 fleche:'<path d="M9 5l7 7-7 7"/>'};
const ic=(k,c)=>`<svg viewBox="0 0 24 24" class="${c||'es-ic'}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
/* [clé, titre, sous-titre, photo, icône, couleur, contenu [[titre, détail, lien]]] */
const ES=[
 ['pratiques','Toutes les pratiques','Méditation, respiration, EFT, yoga, nerf vague, acupression…','yogamatin','etoile','#8FA98F',[]],
 ['respirer','Respirer et nerf vague','Souffle, voix, retour au calme','vague','souffle','#7FA8B8',[
  ['Comment te sens-tu maintenant ?',"ELYRA te propose un enchaînement adapté",'#guide'],
  ['Nerf vague et équilibre nerveux','Comprendre, exercices, programmes, HRV','#vague'],
  ['Respiration 4-6','3 minutes pour ralentir','br:apaise'],['Cohérence cardiaque','6 respirations par minute','br:coh'],
  ['Fredonner','La voix qui apaise','med:vn_fredon'],["L'espace de respiration",'3 minutes, n\'importe où','med:pc_er3'],
  ['Découvrir son système nerveux','Programme de 7 jours','sp:vn7']]],
 ['mediter','Méditer','Séances, sons, pleine conscience','lac','lotus','#9C8FC9',[
  ['Ma bulle de calme','Toutes les séances, sons et musiques','#calme'],["L'Instant Présent",'Apprendre le silence intérieur','#instant'],
  ['Pleine conscience en 8 semaines','Un parcours guidé','#pleine'],['Regarder ses pensées','Sans s\'en mêler','med:meta_detache'],
  ['Bienveillance envers soi','De la douceur','med:pc_bienveillance']]],
 ['acupression','Acupression','Atlas des points, séances guidées','jardinzen','main','#C7A56A',[
  ['Médecine chinoise','Atlas, fiches, séances, rituels','#mtc'],['Anti-stress express','4 minutes, avec les poignets','mtc:antistress'],
  ["Quand tout s'agite",'3 minutes, discrètement','mtc:agitation'],['Nuque et cervicales','6 minutes','mtc:nuque'],['Avant le coucher','10 minutes au lit','mtc:coucher']]],
 ['anxiete','Anxiété et pensées','Inquiétudes, TAG, ruminations','nuages','nuage','#9C8FC9',[
  ['Retrouver ma liberté intérieure','Sortir de la surveillance du corps · 21 jours','#liberte'],["Apprivoiser l'anxiété",'Comprendre et outils TCC','#tcc'],['Programme anxiété généralisée','Le parcours TAG','#programme'],
  ["Mon moment d'inquiétude",'Ranger les inquiétudes','#inquietude'],["Mes pensées sur l'inquiétude",'Croyances, attention','#metacog'],
  ['Relaxation appliquée','Une détente express en 7 étapes','#appliquee'],['Mes moments à venir','Se préparer en douceur','#avance'],['Ma boîte à outils',"Ce qui t'aide, d'après toi",'#outils']]],
 ['corps','Corps et tensions','Relâcher, bouger, apaiser','etire','corps','#D08A7E',[
  ['Corps & fascias','Mobilité douce, routine du jour, jambes légères','#fascias'],['Relâcher le corps anxieux','Le programme de 30 jours','#relacher'],['Relaxation de Jacobson','Contracter, relâcher','med:jacobson'],
  ['Mon corps','Douleurs, tensions, sensations','#corps'],['Le balancement','Se bercer doucement','med:vn_balance'],['Yoga doux du matin','Pour se réveiller','med:yogamatin']]],
 ['sommeil','Sommeil','Soirées, endormissement, réveils','jardinnuit','lune','#7F86B8',[
  ['Mon sommeil','Routine, audios, journal des nuits','#sommeil'],['Détente profonde','8 minutes allongée','med:vn_profond'],
  ["S'endormir",'Une séance pour glisser','med:dodo'],['Acupression avant le coucher','Les points du soir','mtc:coucher'],['Sommeil et récupération','Programme de 7 soirs','sp:vnsommeil']]],
 ['programmes','Programmes','7, 14, 30 jours, sur mesure','route','route','#8DB48E',[
  ['Mes programmes','Tous les parcours, rangés par thème','#programmes'],['Un programme sur mesure','Composé selon tes besoins','#programmes'],
  ['Mon plan si ça revient','Mes signaux, et quoi faire','#rechute'],['Mes questionnaires','Anxiété, humeur, stress','#questionnaires']]],
 ['sante','Santé','Cycle, analyses, repas','sante','coeur','#C79A8E',[
  ['Santé et équilibre','Cycle, hormones, alimentation','#sante'],['Mes questionnaires','Suivre mon état','#questionnaires'],['Préparer ma consultation','Mes notes pour le médecin','#consult']]]];
/* Toutes les pratiques : [clé, titre, détail, source] — source = catégorie de séances, ou liste de liens */
const PRA=[
 ['Les techniques',[
  ['resp','Respiration','Cohérence cardiaque, 4-6, carré…','br'],
  ['vague','Nerf vague','Souffle, voix, détente du système nerveux',['#vague','Nerf vague et équilibre nerveux','Comprendre, 27 exercices, programmes'],'vague'],
  ['mtc','Acupression','Les points de médecine chinoise','mtc'],
  ['eft','EFT','Tapotements pour apaiser une émotion','eft'],
  ['mouvement','Yoga et mouvement','Étirements doux, yoga, marche','mouvement'],
  ['relax','Relaxation du corps','Jacobson, scan corporel, relâcher','corps','relacher'],
  ['pleine','Pleine conscience','Être là, sans juger',['#pleine','Pleine conscience en 8 semaines','Un parcours guidé'],'pleine'],
  ['hypnose','Hypnose douce','Se laisser guider','hypnose'],
  ['visu','Visualisations','Voyages intérieurs','visu'],
  ['sons','Sons de nature','Pluie, vagues, forêt…',['calme:sons','Ouvrir les sons','À mélanger et à laisser tourner']]]],
 ['Selon ce que tu vis',[
  ['stress','Apaiser le stress','Redescendre en douceur','stress'],
  ['sos','Moment de crise','Quand ça monte fort','sos'],
  ['pensees','Pensées qui tournent','Ruminations, inquiétudes','pensees'],
  ['emotions','Émotions','Colère, tristesse, culpabilité…','emotions'],
  ['confiance','Confiance en soi','Se soutenir','confiance'],
  ['moral','Moral bas','Quand tout pèse','moral'],
  ['liens','Les autres','Relations, solitude','liens'],
  ['quotidien','Au quotidien','Matin, pause, soir','quotidien'],
  ['sommeil','Sommeil','S\'endormir, se rendormir','sommeil','histoires'],
  ['longue','Séances longues','Pour prendre son temps','longue']]]];
const mins=m=>Math.max(1,Math.round((m.s||[]).reduce((a,x)=>a+(+x[1]||0),0)/60));
function famItems(f){const C=window.ELYRA_CONTENT||{},out=[];
 for(const src of f.slice(3)){
  if(Array.isArray(src))out.push(src);
  else if(src==='br')for(const [k,p] of Object.entries(C.presets||{}))out.push(['br:'+k,p.n,p.d+' min']);
  else if(src==='mtc'){out.push(['#mtc','Médecine chinoise','Atlas des points, fiches, rituels']);for(const x of (window.ElyraMTC&&ElyraMTC.SE)||[])out.push(['mtc:'+x.id,x.t,x.dur+' min'])}
  else if(src==='histoires')for(const m of C.stories||[])out.push(['med:'+m.k,m.t,'Histoire du soir']);
  else for(const m of (C.meds||[]).filter(m=>m.c===src))out.push(['med:'+m.k,m.t,mins(m)+' min'])}
 return out}
let ouvert=null;
function pratiques(){return PRA.map(([h,L])=>`<h2 class="hg-h">${esc(h)}</h2><div class="pr-list">${L.map(f=>{const it=famItems(f),on=ouvert===f[0];
 return `<div class="pr-fam${on?' on':''}"><button class="pr-h" data-pfam="${f[0]}" aria-expanded="${on}"><span><b>${esc(f[1])}</b><small>${esc(G(f[2]))}</small></span><i>${it.length}</i>${ic('fleche','pr-ch')}</button>
 ${on?`<div class="pr-items">${it.map(([go,t,d])=>`<button class="pr-it" data-ego="${esc(go)}"><b>${esc(G(t))}</b><small>${esc(G(d))}</small></button>`).join('')}</div>`:''}</div>`}).join('')}</div>`).join('')}
const PH=k=>`photos/${k}.webp`;
let cur=null;
function mesMeds(){const M=window.ElyraMesMeds;const L=M?M.groupes():[];if(!L.length)return '';
 return `<h2 class="hg-h">Mes méditations et podcasts</h2><div class="recg hg-recg">${L.map(([g,n,c,k])=>`<button data-mesmed="${g}" style="--rc:${c}"><b>${esc(n)}</b><small>${k}</small></button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mesmed]');if(b&&window.ElyraMesMeds)window.ElyraMesMeds.ouvrir(b.dataset.mesmed)});
function home(){const b=$('#homeTop');if(!b)return;moi();
 b.innerHTML=`<label class="hg-search">${ic('loupe')}<input id="hgQ" type="search" placeholder="Que cherches-tu ? (bureau, sommeil, angoisse…)" aria-label="Chercher dans ELYRA" autocomplete="off"></label>
  <div id="hgRes" class="hg-res" hidden></div>
  ${mesMeds()}
  <a class="hg-guide" href="#guide"><span class="hg-orb" aria-hidden="true"></span><span class="hg-t"><b>Comment te sens-tu maintenant ?</b><small>ELYRA te guide vers ce qui peut t'aider</small></span>${ic('fleche','hg-ch')}</a>
  <button class="hg-hyper" data-hyper="1">Je sens que je repars dans l'hypervigilance${ic('fleche','hg-ch')}</button>
  <h2 class="hg-h">Mes espaces</h2>
  <div class="hg-grid">${ES.map(([k,t,s,ph,i,c])=>`<a class="hg-tile${k==='pratiques'?' hg-wide':''}" href="#esp" data-esp="${k}" style="--ph:url(${PH(ph)});--c:${c}"><span class="hg-ti">${ic(i)}</span><span class="hg-tt"><b>${esc(t)}</b><small>${esc(s)}</small></span></a>`).join('')}<a class="hg-tile hg-wide gr-tuile" href="#grandir" style="--ph:url(photos/montgolfiere.webp);--c:#B5A36A"><span class="hg-ti">${ic('etoile')}</span><span class="hg-tt"><b>Grandir</b><small>Se comprendre, s'épanouir : émotions, valeurs, forces, journal</small></span></a></div>`}
function moi(){const m=$('#homeMoi');if(m)m.innerHTML=`<a class="hg-moi" href="#moi"><span class="hg-ti">${ic('moi')}</span><span><b>Moi</b><small>Journal, progrès, kit de secours, réglages</small></span>${ic('fleche','hg-ch')}</a>`}
function page(){const box=$('#espBox'),v=document.getElementById('v-esp');if(!box)return;const e=ES.find(x=>x[0]===cur)||ES[0];
 if(v){v.style.setProperty('--vph',`url(${PH(e[3])})`);const h=v.querySelector('h1'),p=v.querySelector('.sub');if(h)h.textContent=e[1];if(p)p.textContent=e[2]}
 if(e[0]==='pratiques'){box.innerHTML=pratiques()+autres(e);return}
 box.innerHTML=`<div class="es-list" style="--c:${e[5]}">${e[6].map(([t,d,go],i)=>`<button class="es-item${i?'':' es-first'}" data-ego="${esc(go)}"><span class="es-dot">${ic(i?e[4]:'fleche')}</span><span><b>${esc(G(t))}</b><small>${esc(G(d))}</small></span>${ic('fleche','hg-ch')}</button>`).join('')}</div>
  ${autres(e)}`}
function autres(e){return `<h2 class="hg-h">Les autres espaces</h2><div class="es-autres">${ES.filter(x=>x[0]!==e[0]).map(([k,t,,,i,c])=>`<button class="es-chip" data-esp2="${k}" style="--c:${c}">${ic(i)}<span>${esc(t)}</span></button>`).join('')}</div>`}
function aller(go){if(go.startsWith('sp:')||go.startsWith('pc:'))return window.ElyraTousProgrammes&&ElyraTousProgrammes.ouvrir(go);
 if(/^(med|br|mtc|sos|calme):/.test(go))return A.doEx(go);location.hash=go}
function resultats(){const q=$('#hgQ'),box=$('#hgRes');if(!q||!box||!window.ElyraRecherche)return;const v=q.value.trim();if(!v){box.hidden=true;box.innerHTML='';return}
 const R=ElyraRecherche.chercher(v);box.hidden=false;box._r=R;
 box.innerHTML=R.length?R.slice(0,8).map((x,i)=>`<button class="moi-r" data-hr="${i}"><small>${esc(x.type)}</small><b>${esc(x.t)}</b><span>${esc(x.d)}</span></button>`).join(''):`<p class="sub">Rien trouvé pour « ${esc(v)} ». Essaie : sommeil, tension, acupression, nerf vague.</p>`}
document.addEventListener('input',e=>{if(e.target.id==='hgQ')resultats()});
document.addEventListener('click',e=>{
 const hy=e.target.closest&&e.target.closest('[data-hyper]');if(hy){if(window.ElyraLiberte)window.ElyraLiberte.ouvrir('moment');return}
 const t=e.target.closest('[data-esp]');if(t){e.preventDefault();cur=t.dataset.esp;ouvert=null;if(location.hash==='#esp')page();else location.hash='#esp';window.scrollTo(0,0);return}
 const t2=e.target.closest('[data-esp2]');if(t2){cur=t2.dataset.esp2;ouvert=null;page();window.scrollTo(0,0);return}
 const f=e.target.closest('[data-pfam]');if(f){ouvert=ouvert===f.dataset.pfam?null:f.dataset.pfam;page();const o=document.querySelector(`[data-pfam="${f.dataset.pfam}"]`);if(o&&o.scrollIntoView)o.scrollIntoView({block:'nearest'});return}
 const g=e.target.closest('[data-ego]');if(g){aller(g.dataset.ego);return}
 const r=e.target.closest('#hgRes [data-hr]');if(r){const x=$('#hgRes')._r[+r.dataset.hr];$('#hgQ').value='';resultats();if(x)ElyraRecherche.ouvrir(x.go)}});
addEventListener('hashchange',()=>{if(location.hash==='#esp')page();if(/^#(accueil)?$/.test(location.hash))home()});
setTimeout(()=>{home();if(location.hash==='#esp')page()},250);
window.ElyraEspaces={home,page,ES,PRA,famItems,ouvrir:k=>{cur=k;location.hash='#esp';page()}};
})();
