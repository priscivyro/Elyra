/* ELYRA — Santé & Équilibre : l'espace santé, avec ton accord, et « Mon cycle & mes hormones ».
   Données (sur le téléphone uniquement) : ST.prof.sante = {ok:{t,share}, stage, days:{'AAAA-MM-JJ':{f,sym,note}}, meno:{'AAAA-MM-JJ':{bc,sn,so,fa,hu,se,sg}}}
   Aucune prévision ne se fait sans données ; jamais d'hypothèse « 28 jours » ; les estimations sont présentées comme telles. */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,$$,esc,G,setP}=A;
const H=()=>{const P=A.st().prof;if(!P.sante)P.sante={ok:null,stage:'',days:{},meno:{}};if(!P.sante.jour)P.sante.jour={};return P.sante};
const DAY=864e5,iso=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')},
  dOf=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)},diff=(a,b)=>Math.round((dOf(b)-dOf(a))/DAY),add=(s,n)=>iso(dOf(s).getTime()+n*DAY+3600e3);
const STAGES=[['regulier','Mes cycles sont plutôt réguliers'],['irregulier','Mes cycles sont irréguliers'],['contra','Je prends une contraception hormonale'],['debut','Mes premières règles sont récentes'],
  ['peri','Je suis peut-être en périménopause'],['meno','Je suis ménopausée'],['aucun','Je n\'ai pas de règles pour une autre raison']];
const FLOW=[[1,'Léger'],[2,'Moyen'],[3,'Abondant'],[4,'Très abondant']];
const SYM=[['fatigue','Fatigue'],['irrit','Irritabilité'],['anx','Anxiété'],['ventre','Douleurs abdominales'],['seins','Seins sensibles'],['ballon','Ballonnements'],['tete','Maux de tête'],
  ['sommeil','Sommeil perturbé'],['appetit','Appétit modifié'],['emo','Sensibilité émotionnelle'],['libido','Libido changée']];
const MENO=[['bc','Bouffées de chaleur'],['sn','Sueurs nocturnes'],['so','Sommeil difficile'],['fa','Fatigue'],['hu','Humeur changeante'],['se','Sécheresse intime'],['ar','Douleurs articulaires']];
const PHASE={menstruelle:['Phase menstruelle','Les règles. Le corps se renouvelle : la fatigue est fréquente, la douceur est permise.','#E28B8B'],
  folliculaire:['Phase folliculaire (estimée)',"L'énergie remonte souvent progressivement après les règles.",'#7CCABB'],
  ovulatoire:['Autour de l\'ovulation (estimation)',"Une période possible d'ovulation. Ce n'est qu'une estimation : elle ne permet pas d'éviter une grossesse.",'#F5C96B'],
  luteale:['Phase lutéale (estimée)',"La seconde partie du cycle. Certaines personnes ressentent plus de tensions, de fatigue ou d'émotions avant les règles.",'#A891E0']};
let ui={v:'hub',mois:null,jour:null};

/* ---------- calculs du cycle ---------- */
function periodes(){const D=H().days;const j=Object.keys(D).filter(k=>D[k].f>0).sort();const P=[];
  for(const k of j){const L=P[P.length-1];if(L&&diff(L.fin,k)<=2)L.fin=k;else P.push({deb:k,fin:k})}return P}
function stats(){const P=periodes();const L=[];for(let i=1;i<P.length;i++){const n=diff(P[i-1].deb,P[i].deb);if(n>=15&&n<=60)L.push(n)}
  const moy=L.length?Math.round(L.reduce((a,b)=>a+b,0)/L.length):null,ec=L.length>1?Math.max(...L)-Math.min(...L):null;
  const dur=P.length?Math.round(P.reduce((a,p)=>a+diff(p.deb,p.fin)+1,0)/P.length):null;return{P,L,moy,ec,dur}}
// Prévisions seulement si : cycle naturel, au moins 2 cycles complets enregistrés, et variabilité raisonnable.
function prev(){const s=stats(),st=H().stage;if(!['regulier','irregulier','debut','peri'].includes(st)||s.L.length<2)return null;
  const last=s.P[s.P.length-1].deb,next=add(last,s.moy),ov=add(next,-14),large=st!=='regulier'||s.ec>7;return{next,ov,large,moy:s.moy,dur:s.dur||5,last}}
function phase(date){const s=stats(),p=prev(),k=date||iso(Date.now());if(!s.P.length)return null;
  const per=s.P.find(x=>k>=x.deb&&k<=x.fin);if(per)return['menstruelle',diff(per.deb,k)+1];
  if(!p)return null;const j=diff(p.last,k)+1;if(j<1||j>p.moy+10)return null;const ovj=p.moy-14;
  return[j<ovj-2?'folliculaire':j<=ovj+1?'ovulatoire':'luteale',j]}

/* ---------- écrans ---------- */
function render(v){const box=$('#santeBox');if(!box)return;const S=H();if(typeof v==='string')ui={v,mois:null,jour:null};
  if(ui.v==='rec'&&window.ElyraRecettes)return window.ElyraRecettes.render('liste');
  if(ui.v==='prog'&&window.ElyraProgrammes)return window.ElyraProgrammes.render(null);
  if(!S.ok)return consent(box);
  if(ui.v==='ana'&&window.ElyraAnalyses)return window.ElyraAnalyses.render('ana');
  if((ui.v==='nut'||ui.v==='repas')&&window.ElyraNutrition)return window.ElyraNutrition.render(ui.v);
  if(ui.v==='rec'&&window.ElyraRecettes)return window.ElyraRecettes.render('liste');
  if(ui.v==='prog'&&window.ElyraProgrammes)return window.ElyraProgrammes.render(null);
  if(ui.v==='cycle')return cycle(box);
  if(ui.v==='histo')return histo(box);
  box.innerHTML=dash()+`
   <div class="sa-grid">
    <button class="sa-tile on" data-sa="cycle"><b>Mon cycle & mes hormones</b><small>Calendrier, phases, symptômes, ménopause</small></button>
    <a class="sa-tile" href="#corps"><b>Mon corps & mes symptômes</b><small>Silhouette, sensations, historique</small></a>
    <button class="sa-tile" data-sa="histo"><b>Mon historique santé</b><small>Tes évolutions sur 30 jours</small></button>
    <button class="sa-tile" data-sa="ana"><b>Mes analyses</b><small>Prises de sang, glycémie, thyroïde, évolution</small></button>
    <button class="sa-tile" data-sa="nut"><b>Ma nutrition</b><small>Insuline, Hashimoto, FODMAP, équilibre féminin</small></button>
    <button class="sa-tile" data-sa="repas"><b>Scanner mes repas</b><small>Photo, estimation, journal alimentaire</small></button>
    <button class="sa-tile" data-sa="rec"><b>Recettes & menus</b><small>25 recettes, menus de la semaine, courses</small></button>
    <button class="sa-tile" data-sa="prog"><b>Mes programmes</b><small>Énergie, sommeil, digestion, ménopause…</small></button>
   </div>
   ${dashLog()}
   <div class="card"><h3>Mes données de santé</h3><p class="sub">Elles restent sur ce téléphone. ${S.ok.share?'Tu as accepté qu\'ELYRA en utilise un court résumé dans vos conversations.':'ELYRA ne les utilise pas dans vos conversations.'}</p>
    <label class="sw mt"><span>Partager un court résumé avec ELYRA</span><input type="checkbox" id="saShare" ${S.ok.share?'checked':''}></label>
    <div class="row mt"><button class="ghost" data-sa="export">Exporter (fichier)</button><button class="ghost" data-sa="efface">Effacer mes données santé</button></div>
    <p class="sub mt">Accord donné le ${new Date(S.ok.t).toLocaleDateString('fr-BE')}.</p></div>
   <p class="note">ELYRA est un outil de bien-être et d'information, pas un dispositif médical. Elle ne remplace pas ton médecin, ton ou ta gynécologue, ni un ou une diététicienne. Urgence : 112.</p>`}

/* ---------- Mon équilibre aujourd'hui ---------- */
const DIG=[['bal','Ballonnements'],['nau','Nausées'],['ret','Rétention d\'eau'],['fat','Fatigue générale']],TR=[['n','Normal'],['c','Constipation'],['d','Diarrhée']];
const MOODN=['','À plat','Sous tension','Bof','Calme','Bien'],SLN=['','Très difficile','Difficile','Moyenne','Bonne','Très bonne'];
const items=(kind,days)=>A.st().items.filter(x=>(Array.isArray(kind)?kind.includes(x.kind):x.kind===kind)&&Date.now()-x.t<days*DAY);
function dash(){const S=H(),k=iso(Date.now()),J=S.jour[k]||{},ph=S.stage&&!['meno','aucun'].includes(S.stage)?phase():null;
  const hu=items(['humeur','journal'],1).find(x=>x.mood),sl=items('sommeil',2)[0],co=items('corps',7),pr=items('pratique',7);
  const t=(lab,val,sub)=>`<div class="sa-kpi"><small>${lab}</small><b>${val}</b>${sub?`<i>${sub}</i>`:''}</div>`;
  return `<div class="card sa-top"><span class="tag lav">Mon équilibre aujourd'hui</span>
   <div class="sa-kpis mt">${t('Humeur',hu?esc(MOODN[hu.mood]):'—',hu&&hu.stress!=null?'stress '+hu.stress+'/10':'à noter dans le journal')}
    ${t('Énergie',J.en!=null?J.en+'/10':'—','déclarée')}${t('Sommeil',sl?esc(SLN[sl.q]||'—'):'—',sl?'dernière nuit notée':'à noter dans Sommeil')}
    ${t(S.stage==='meno'||S.stage==='peri'?'Étape hormonale':'Cycle',ph?esc(PHASE[ph[0]][0].replace(' (estimée)','').replace(' (estimation)','')):S.stage==='meno'?'Ménopause':S.stage==='peri'?'Périménopause':'—',ph?'jour '+ph[1]+' · estimation':'')}
    ${t('Corps',co.length?co.length+' sensation'+(co.length>1?'s':''):'Rien de noté','7 derniers jours')}${t('Pratiques',pr.length,'cette semaine')}</div></div>`}
function dashLog(){const S=H(),k=iso(Date.now()),J=S.jour[k]||{};
  return `<div class="card"><h3>Noter ma journée en 20 secondes</h3>
    <p class="sub mt">Mon énergie</p><div class="row chips mt">${[0,2,4,6,8,10].map(x=>`<button data-saen="${x}" aria-pressed="${J.en===x}">${x}</button>`).join('')}</div>
    <div class="sa-cnt mt"><span>Verres d'eau : <b>${J.eau||0}</b></span><button class="ghost" data-sacnt="eau" data-x="-1" aria-label="Un verre de moins">−</button><button class="ghost" data-sacnt="eau" data-x="1" aria-label="Un verre de plus">+</button></div>
    <div class="sa-cnt"><span>Activité physique : <b>${J.act||0} min</b></span><button class="ghost" data-sacnt="act" data-x="-10" aria-label="Moins 10 minutes">−</button><button class="ghost" data-sacnt="act" data-x="10" aria-label="Plus 10 minutes">+</button></div>
    <p class="sub mt2">Ma digestion (0 = rien, 3 = fort)</p>${DIG.map(([v,n])=>`<div class="sa-sl"><span>${n}</span><div class="row chips">${[0,1,2,3].map(x=>`<button data-sadg="${v}" data-x="${x}" aria-pressed="${((J.dig||{})[v]||0)===x}">${x}</button>`).join('')}</div></div>`).join('')}
    <div class="sa-sl"><span>Transit</span><div class="row chips">${TR.map(([v,n])=>`<button data-satr="${v}" aria-pressed="${(J.dig||{}).tr===v}">${n}</button>`).join('')}</div></div>
    <p class="note">Tout s'enregistre dès que tu touches. Ce sont tes propres repères, pas des mesures médicales.</p></div>
   ${obs()}`}
function obs(){const S=H(),L=[],last=n=>[...Array(n)].map((_,i)=>S.jour[iso(Date.now()-i*DAY)]||{});const w=last(7);
  const bal=w.filter(j=>(j.dig||{}).bal>=2).length;if(bal>=2)L.push(`Tu as noté des ballonnements marqués ${bal} jours cette semaine. Si tu veux, on pourra regarder ensemble ce que tu as mangé ces jours-là (le journal alimentaire arrive bientôt). Si ça s'accompagne de douleurs, de perte de poids ou de sang dans les selles, parles-en à un médecin.`);
  const en=w.filter(j=>j.en!=null);if(en.length>=3&&en.reduce((a,j)=>a+j.en,0)/en.length<=4)L.push("Ton énergie déclarée est plutôt basse ces derniers jours. Prends soin de ton repos. Si la fatigue dure plusieurs semaines, parles-en à ton médecin : elle peut avoir beaucoup de causes, pas seulement le stress.");
  const sl=items('sommeil',7).filter(x=>x.q&&x.q<=2).length;if(sl>=3)L.push(`${sl} nuits difficiles notées cette semaine. L'espace Sommeil peut t'aider à retrouver un rythme plus doux.`);
  const eau=w.filter(j=>j.eau!=null&&j.eau>0);if(eau.length>=3&&eau.reduce((a,j)=>a+j.eau,0)/eau.length<4)L.push("Tu notes peu de verres d'eau ces derniers jours. Un verre au réveil et un à chaque repas, c'est déjà un bon début.");
  const ph=S.stage&&!['meno','aucun'].includes(S.stage)?phase():null;if(ph&&ph[0]==='menstruelle'&&en.length&&en[0].en<=4)L.push("Tu es en période de règles et ton énergie est basse aujourd'hui : c'est fréquent. Ce n'est qu'une observation, pas une explication certaine.");
  const co=items('corps',7).filter(x=>x.verif!=='oui');if(co.length>=3)L.push(`Tu as noté ${co.length} sensations physiques pas encore vérifiées cette semaine. Il peut être utile d'en parler à ton médecin : « Préparer une consultation » t'aide à tout résumer.`);
  return L.length?`<div class="card"><h3>Ce que je remarque</h3>${L.map(x=>`<p class="sa-obs">${esc(G(x))}</p>`).join('')}<p class="note">Ce sont des observations sur ce que tu as noté, jamais un diagnostic.</p></div>`:''}
function histo(box){const S=H(),N=30,ks=[...Array(N)].map((_,i)=>iso(Date.now()-(N-1-i)*DAY));
  const ser=(f,mx,col,lab)=>{const v=ks.map(f);if(!v.some(x=>x!=null))return '';const W=300,h=60,bw=W/N;
    return `<h3 class="mt2">${lab}</h3><svg viewBox="0 0 ${W} ${h}" class="sa-chart" role="img" aria-label="${lab} sur 30 jours">${v.map((x,i)=>x==null?'':`<rect x="${i*bw+1}" y="${h-x/mx*h}" width="${bw-2}" height="${Math.max(1,x/mx*h)}" rx="1.5" fill="${col}"/>`).join('')}</svg>`};
  const day=k=>A.st().items.filter(x=>iso(x.t)===k);
  const moodOf=k=>{const x=day(k).find(y=>y.mood);return x?x.mood:null},slOf=k=>{const x=day(k).find(y=>y.kind==='sommeil');return x&&x.q?x.q:null},coOf=k=>{const n=day(k).filter(y=>y.kind==='corps').length;return n||null};
  const c=[ser(k=>(S.jour[k]||{}).en??null,10,'#F5C96B','Énergie déclarée'),ser(moodOf,5,'#7966D9','Humeur'),ser(slOf,5,'#42BFB0','Qualité du sommeil'),ser(k=>((S.jour[k]||{}).dig||{}).bal||null,3,'#F28C83','Ballonnements'),ser(coOf,4,'#A891E0','Sensations physiques notées'),ser(k=>(S.jour[k]||{}).eau||null,10,'#7CB8E8',"Verres d'eau")].join('');
  box.innerHTML=`<button class="ghost" data-sa="hub">← Santé & Équilibre</button><div class="card mt"><h2>Mon historique santé</h2><p class="sub">Les 30 derniers jours, d'après ce que tu as noté. Une barre absente veut juste dire : rien de noté ce jour-là.</p>
   ${c||'<p class="sub mt">Pas encore assez de données. Note ta journée quelques jours, et tes évolutions apparaîtront ici.</p>'}
   <p class="note">Ce sont des statistiques descriptives, pas des mesures médicales.</p></div>`}

function consent(box){box.innerHTML=`<div class="card sa-top"><h2>Ton espace santé, avec ton accord</h2>
  <p class="mt">Ici, tu pourras suivre ton cycle, tes hormones, ton corps, ton alimentation et tes analyses. Ce sont des données très personnelles : voici comment ELYRA les protège.</p>
  <ul class="sa-list"><li><b>Elles restent sur ton téléphone.</b> Personne d'autre ne les voit, aucune n'est envoyée sur Internet.</li>
   <li><b>Tu choisis</b> si ELYRA peut s'en servir, en résumé, dans vos conversations. Tu peux changer d'avis à tout moment.</li>
   <li><b>Tu peux tout exporter ou tout effacer</b>, quand tu veux.</li>
   <li><b>Ce n'est pas un outil médical :</b> pas de diagnostic, les prévisions sont des estimations, et elles ne servent pas de contraception.</li></ul>
  <label class="sw mt"><span>Autoriser ELYRA à utiliser un court résumé dans nos conversations</span><input type="checkbox" id="saShare0"></label>
  <button class="main mt2" data-sa="accord">J'ai compris et j'accepte</button></div>`}

function cycle(box){const S=H();
  if(!S.stage){box.innerHTML=`<button class="ghost" data-sa="hub">← Santé & Équilibre</button><div class="card mt"><h2>Où en es-tu ?</h2><p class="sub">Pour adapter ce que je te montre. Tu pourras le changer quand tu veux.</p>
    <div class="sa-col mt">${STAGES.map(([k,n])=>`<button data-sast="${k}">${esc(n)}</button>`).join('')}</div></div>`;return}
  const meno=S.stage==='meno',s=stats(),p=prev(),today=iso(Date.now());
  const m=ui.mois||today.slice(0,7);const [y,mo]=m.split('-').map(Number);const first=new Date(y,mo-1,1),n=new Date(y,mo,0).getDate(),off=(first.getDay()+6)%7;
  const predJ=new Set();if(p){for(let i=0;i<p.dur;i++)predJ.add(add(p.next,i))}const ovJ=new Set();if(p&&S.stage!=='contra')for(let i=-2;i<=1;i++)ovJ.add(add(p.ov,i));
  let cal='';for(let i=0;i<off;i++)cal+='<span></span>';
  for(let d=1;d<=n;d++){const k=`${m}-${String(d).padStart(2,'0')}`,e=S.days[k]||{},me=S.meno[k];
    const cls=[e.f>0?'flow f'+e.f:'',!e.f&&predJ.has(k)?'pred':'',!e.f&&ovJ.has(k)&&!meno?'ov':'',k===today?'auj':'',(e.sym&&e.sym.length)||me?'sym':''].filter(Boolean).join(' ');
    cal+=`<button class="sa-d ${cls}" data-saj="${k}" aria-label="${d}">${d}</button>`}
  const nom=first.toLocaleDateString('fr-BE',{month:'long',year:'numeric'});
  box.innerHTML=`<button class="ghost" data-sa="hub">← Santé & Équilibre</button>
   <div class="card mt"><div class="row" style="justify-content:space-between;align-items:center"><button class="ghost" data-sam="-1" aria-label="Mois précédent">‹</button><h2 style="text-transform:capitalize">${esc(nom)}</h2><button class="ghost" data-sam="1" aria-label="Mois suivant">›</button></div>
    <div class="sa-cal mt"><i>L</i><i>M</i><i>M</i><i>J</i><i>V</i><i>S</i><i>D</i>${cal}</div>
    <div class="sa-leg mt"><span><i class="flow f2"></i>Règles</span>${p?'<span><i class="pred"></i>Règles prévues (estimation)</span>':''}${p&&S.stage!=='contra'&&!meno?'<span><i class="ov"></i>Ovulation possible (estimation)</span>':''}<span><i class="sym"></i>Ressentis notés</span></div>
    <p class="sub mt">Touche un jour pour noter ${meno?'tes ressentis':'tes règles ou tes ressentis'}.</p></div>
   <div class="card" id="saJour" ${ui.jour?'':'hidden'}>${ui.jour?jour(ui.jour):''}</div>
   ${meno||S.stage==='peri'?menoCard():''}
   ${!meno?`<div class="card"><h3>Mon cycle en chiffres</h3>${s.P.length?`<ul class="sa-list"><li>Règles enregistrées : <b>${s.P.length}</b> fois</li>${s.moy?`<li>Durée moyenne du cycle : <b>${s.moy} jours</b>${s.ec!=null?` (de ${Math.min(...s.L)} à ${Math.max(...s.L)} jours)`:''}</li>`:''}${s.dur?`<li>Durée moyenne des règles : <b>${s.dur} jour${s.dur>1?'s':''}</b></li>`:''}
     ${p?`<li>Prochaines règles : <b>vers le ${dOf(p.next).toLocaleDateString('fr-BE',{day:'numeric',month:'long'})}</b>${p.large?' (estimation large, ton cycle varie)':' (estimation)'}</li>`:`<li>Les prévisions apparaîtront après 2 cycles complets enregistrés. ELYRA ne suppose jamais un cycle de 28 jours.</li>`}</ul>`
     :'<p class="sub">Pas encore de règles enregistrées. Touche le premier jour de tes dernières règles dans le calendrier.</p>'}
     ${S.stage==='contra'?'<p class="note">Avec une contraception hormonale, les saignements ne sont pas toujours de « vraies » règles, et il n\'y a en général pas d\'ovulation : ELYRA n\'affiche donc pas de fenêtre d\'ovulation.</p>':''}
     <p class="note">Les phases et prévisions sont des estimations. Elles ne permettent pas d'éviter une grossesse.</p></div>`:''}
   ${symHist()}
   <div class="card"><h3>Ma situation</h3><p class="sub">${esc((STAGES.find(x=>x[0]===S.stage)||['',''])[1])}</p><button class="ghost mt" data-sa="stage">Changer</button></div>
   <div class="card sa-alert"><h3>Quand consulter ?</h3><p>Parle à un médecin si tes règles sont très abondantes (une protection pleine en moins d'une heure, plusieurs heures de suite), très douloureuses au point de t'empêcher de vivre, si tu saignes entre les règles, après un rapport, ou <b>après la ménopause</b>, ou si ton cycle change beaucoup sans raison. En cas de malaise, de douleur intense ou de saignement très important : <b>112</b>.</p></div>`}

function jour(k){const S=H(),e=S.days[k]||{f:0,sym:[],note:''},meno=S.stage==='meno';const dt=dOf(k).toLocaleDateString('fr-BE',{weekday:'long',day:'numeric',month:'long'});
  return `<h3 style="text-transform:capitalize">${esc(dt)}</h3>
   ${meno?'':`<p class="sub mt">Règles</p><div class="row chips mt" id="saF"><button data-saf="0" aria-pressed="${!e.f}">Pas de règles</button>${FLOW.map(([v,n])=>`<button data-saf="${v}" aria-pressed="${e.f===v}">${n}</button>`).join('')}</div>`}
   ${meno?'':`<p class="sub mt2">Ressentis</p><div class="row chips mt" id="saS">${SYM.map(([v,n])=>`<button data-sas="${v}" aria-pressed="${(e.sym||[]).includes(v)}">${esc(n)}</button>`).join('')}</div>`}
   <textarea id="saNote" class="mt" maxlength="500" placeholder="Une note, si tu veux…">${esc(e.note||'')}</textarea>
   <div class="row mt"><button class="main" data-sa="savej">Enregistrer</button><button class="ghost" data-sa="closej">Fermer</button></div><p class="sub" id="saMsg" role="status"></p>`}

function menoCard(){const S=H(),k=ui.jour||iso(Date.now()),e=S.meno[k]||{};
  return `<div class="card"><h3>Mes ressentis${ui.jour?' de ce jour':" d'aujourd'hui"}</h3><p class="sub">De 0 (rien) à 3 (fort). Ça permet de voir l'évolution, sans jugement.</p>
   ${MENO.map(([v,n])=>`<div class="sa-sl"><span>${esc(n)}</span><div class="row chips">${[0,1,2,3].map(x=>`<button data-samn="${v}" data-x="${x}" aria-pressed="${(e[v]||0)===x}">${x}</button>`).join('')}</div></div>`).join('')}
   ${S.stage==='meno'?`<label class="sw mt"><span>J'ai eu un saignement</span><input type="checkbox" id="saSg" ${e.sg?'checked':''}></label>`:''}
   <button class="main mt" data-sa="savem" data-k="${k}">Enregistrer</button><p class="sub" id="saMsgM" role="status"></p>
   ${menoChart()}</div>`}
function menoChart(){const S=H(),ks=Object.keys(S.meno).sort().slice(-30);if(ks.length<2)return '';
  const W=300,h=70,bw=W/30;return `<h3 class="mt2">30 derniers jours</h3><svg viewBox="0 0 ${W} ${h+14}" class="sa-chart" role="img" aria-label="Évolution des bouffées de chaleur et du sommeil">
   ${ks.map((k,i)=>{const e=S.meno[k],b=(e.bc||0)/3*h,s=(e.so||0)/3*h;return `<rect x="${i*bw+1}" y="${h-b}" width="${bw/2-1}" height="${b}" fill="#F28C83" rx="1"/><rect x="${i*bw+bw/2}" y="${h-s}" width="${bw/2-1}" height="${s}" fill="#7966D9" rx="1"/>`}).join('')}
   <text x="0" y="${h+12}" font-size="9" fill="currentColor">${esc(dOf(ks[0]).toLocaleDateString('fr-BE'))}</text></svg>
   <div class="sa-leg"><span><i style="background:#F28C83"></i>Bouffées de chaleur</span><span><i style="background:#7966D9"></i>Sommeil difficile</span></div>`}
function symHist(){const S=H(),c={};for(const e of Object.values(S.days))for(const s of e.sym||[])c[s]=(c[s]||0)+1;const L=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6);if(!L.length)return '';
  const mx=L[0][1];return `<div class="card"><h3>Mes ressentis les plus fréquents</h3><div class="sa-bars mt">${L.map(([k,n])=>`<div><span>${esc((SYM.find(x=>x[0]===k)||['',k])[1])}</span><i style="width:${Math.round(n/mx*100)}%"></i><b>${n}</b></div>`).join('')}</div>
   <p class="note">Ce sont des comptes de ce que tu as noté, pas un diagnostic.</p></div>`}

/* ---------- interactions ---------- */
const save=f=>setP(p=>f(H()));
document.addEventListener('click',e=>{const b=e.target.closest('#santeBox [data-saen],#santeBox [data-sacnt],#santeBox [data-sadg],#santeBox [data-satr],#santeBox [data-sa],#santeBox [data-sast],#santeBox [data-saj],#santeBox [data-sam],#santeBox [data-saf],#santeBox [data-sas],#santeBox [data-samn]');if(!b)return;const S=H();
  const today=iso(Date.now()),J=()=>{const S=H();return S.jour[today]=S.jour[today]||{}};
  if(b.dataset.saen!=null){save(()=>{J().en=+b.dataset.saen});render();return}
  if(b.dataset.sacnt){save(()=>{const j=J(),k=b.dataset.sacnt;j[k]=Math.max(0,Math.min(k==='eau'?20:300,(j[k]||0)+(+b.dataset.x)))});render();return}
  if(b.dataset.sadg){save(()=>{const j=J();j.dig=j.dig||{};j.dig[b.dataset.sadg]=+b.dataset.x});render();return}
  if(b.dataset.satr){save(()=>{const j=J();j.dig=j.dig||{};j.dig.tr=j.dig.tr===b.dataset.satr?'':b.dataset.satr});render();return}
  if(b.dataset.sast){save(S=>{S.stage=b.dataset.sast});render();return}
  if(b.dataset.saj){ui.jour=b.dataset.saj;render();const j=$('#saJour');if(j&&!j.hidden)j.scrollIntoView({behavior:'smooth',block:'center'});return}
  if(b.dataset.sam){const [y,m]=(ui.mois||iso(Date.now()).slice(0,7)).split('-').map(Number);const d=new Date(y,m-1+(+b.dataset.sam),1);ui.mois=iso(d).slice(0,7);render();return}
  if(b.dataset.saf!=null){$$('#saF [data-saf]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(b.dataset.sas){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');return}
  if(b.dataset.samn){$$(`#santeBox [data-samn="${b.dataset.samn}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  const a=b.dataset.sa;
  if(a==='accord'){save(S=>{S.ok={t:Date.now(),share:$('#saShare0').checked,hist:[{t:Date.now(),share:$('#saShare0').checked}]}});render()}
  else if(a==='cycle'){ui.v='cycle';render();window.scrollTo(0,0)}
  else if(a==='histo'){ui.v='histo';render();window.scrollTo(0,0)}
  else if(a==='nut'||a==='repas'||a==='rec'||a==='prog'||a==='ana'){ui.v=a;render();window.scrollTo(0,0)}
  else if(a==='hub'){ui={v:'hub',mois:null,jour:null};render();window.scrollTo(0,0)}
  else if(a==='stage'){save(S=>{S.stage=''});render()}
  else if(a==='closej'){ui.jour=null;render()}
  else if(a==='savej'){const k=ui.jour,f=+(($('#saF [aria-pressed="true"]')||{dataset:{saf:0}}).dataset.saf||0),sym=$$('#saS [aria-pressed="true"]').map(x=>x.dataset.sas),note=$('#saNote').value.trim();
    save(S=>{if(!f&&!sym.length&&!note)delete S.days[k];else S.days[k]={f,sym,note}});const msg=f>=4?'Enregistré. Si tes règles sont très abondantes plusieurs heures de suite ou si tu te sens mal, parles-en à un médecin (urgence : 112).':'Enregistré.';ui.jour=null;render();A.toast&&A.toast(msg);const c=$('#santeBox .sa-cal');if(c&&f>=4){const n=document.createElement('p');n.className='note';n.textContent=msg;c.after(n)}}
  else if(a==='savem'){const k=b.dataset.k,e={};for(const [v] of MENO){const x=$(`#santeBox [data-samn="${v}"][aria-pressed="true"]`);e[v]=x?+x.dataset.x:0}const sg=$('#saSg');if(sg&&sg.checked)e.sg=1;
    save(S=>{S.meno[k]=e});render();const m=$('#saMsgM');if(m)m.textContent=e.sg?"Enregistré. Un saignement après la ménopause doit toujours être montré à un médecin, même s'il est léger.":'Enregistré.'}
  else if(a==='export'){const blob=new Blob([JSON.stringify({exporte:new Date().toISOString(),sante:H()},null,1)],{type:'application/json'});const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download='elyra-sante.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
  else if(a==='efface'){if(window.confirm&&!window.confirm('Effacer toutes tes données santé de ce téléphone ? Cette action est définitive.'))return;setP(p=>{p.sante={ok:null,stage:'',days:{},meno:{},jour:{},nut:null,repas:[]}});ui={v:'hub',mois:null,jour:null};render()}});
document.addEventListener('change',e=>{if(e.target.id==='saShare'){save(S=>{S.ok.share=e.target.checked;(S.ok.hist=S.ok.hist||[]).push({t:Date.now(),share:e.target.checked})});render()}});
window.addEventListener('hashchange',()=>{if(location.hash==='#sante')render()});

/* Court résumé pour la conversation, uniquement avec l'accord explicite. */
function ctx(){const S=A.st().prof.sante;if(!S||!S.ok||!S.ok.share||!S.stage)return '';const st=(STAGES.find(x=>x[0]===S.stage)||['',''])[1];
  const ph=!['meno','aucun'].includes(S.stage)?phase():null;const rec=Object.entries(S.days).filter(([k])=>diff(k,iso(Date.now()))<=7).flatMap(([,e])=>e.sym||[]);
  const rs=[...new Set(rec)].map(k=>(SYM.find(x=>x[0]===k)||['',''])[1].toLowerCase()).slice(0,5);
  const J=S.jour&&S.jour[iso(Date.now())]||{},dg=J.dig||{};const ex=[J.en!=null?'énergie '+J.en+'/10':'',dg.bal>=2?'ballonnements':'',dg.tr==='c'?'constipation':dg.tr==='d'?'diarrhée':''].filter(Boolean);
  return `Santé (partagé avec son accord) : ${st.toLowerCase()}${ex.length?' ; aujourd\'hui : '+ex.join(', '):''}${ph?' ; '+PHASE[ph[0]][0].toLowerCase()+', jour '+ph[1]:''}${rs.length?' ; ressentis notés cette semaine : '+rs.join(', '):''}. Ce sont des estimations, jamais un diagnostic.`}
render();
window.ElyraSante={render,ctx,phase,stats,prev};
})();
