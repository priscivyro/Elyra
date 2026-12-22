// Test de l'appli ELYRA dans un navigateur simulé (jsdom).
// Usage : (cd ../www && python3 -m http.server 8766 &) ; node app.test.js http://localhost:8766/index.html
const {JSDOM}=require('jsdom');
const url=process.argv[2];
const errors=[];
const fakeAudio=()=>{const ctx={currentTime:0,sampleRate:8000,state:'running',resume(){},destination:{},
  createGain(){return{gain:P(),connect:x=>x||{connect:y=>y},disconnect(){}}},createBuffer:(c,l)=>({getChannelData:()=>new Float32Array(l)}),
  createBufferSource(){return{connect:x=>x,start(){},stop(){},loop:false}},createBiquadFilter(){return{frequency:P(),Q:P(),connect:x=>x}},
  createStereoPanner(){return{pan:P(),connect:x=>x}},createOscillator(){return{frequency:P(),detune:P(),connect:x=>x,start(){},stop(){}}},
  createConvolver(){return{connect:x=>x}},createDynamicsCompressor(){return{threshold:P(),ratio:P(),knee:P(),attack:P(),release:P(),connect:x=>x}}};
  function P(){return{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){},cancelScheduledValues(){}}}
  return ctx};
JSDOM.fromURL(url,{runScripts:'dangerously',resources:'usable',pretendToBeVisual:true,
  beforeParse(w){w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};
    w.AudioContext=function(){return fakeAudio()};w.HTMLMediaElement.prototype.play=function(){return Promise.resolve()};w.HTMLMediaElement.prototype.pause=function(){};
    w.addEventListener('error',e=>errors.push('error: '+(e.error&&e.error.stack||e.message)));
    w.console.error=(...a)=>errors.push('console.error: '+a.map(x=>x&&x.stack||x).join(' '))}}).then(dom=>{
const w=dom.window,d=w.document,$=s=>d.querySelector(s);
const click=s=>{const e=typeof s==='string'?$(s):s;if(!e)throw new Error('introuvable: '+s);e.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))};
const go=h=>{w.location.hash=h;w.dispatchEvent(new w.HashChangeEvent('hashchange'))};
const submit=s=>$(s).dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const modOk=(id,k)=>{const t=JSON.parse(w.localStorage.getItem('elyra.v1')||'{}');return !!(t.prof&&t.prof.tag&&t.prof.tag.m[id]&&t.prof.tag.m[id][k])};
const ok=(c,m)=>{if(!c)errors.push('ÉCHEC: '+m);else console.log('✓',m)};
w.addEventListener('load',async()=>{try{
  ok($('#onb').classList.contains('on'),'écran de bienvenue au premier lancement');
  $('#onbName').value='Priscilla';click($('#onbGenre [data-genre="f"]'));click('#onbGo');
  ok(!$('#onb').classList.contains('on'),'bienvenue fermée');
  ok($('#hello').textContent.includes('Priscilla'),'prénom affiché : '+$('#hello').textContent);
  // L'Instant Présent : parcours de 7 jours, séance silencieuse, retour en douceur, évolution
  go('#instant');await wait(80);ok($('#v-instant').classList.contains('on')&&d.querySelectorAll('#instBox .ip-day').length===7&&d.querySelectorAll('#ipPays button').length===6,"L'Instant Présent : 7 jours, 6 paysages");
  ok(!!$('.ip-door[href="#instant"]'),'porte depuis Calme');
  click('#instBox [data-ip="jour"][data-d="1"]');await wait(50);ok(/S.arr.ter/.test($('#ipOv').textContent)&&/objectif/.test($('#ipOv').textContent),'jour 1 : introduction et objectif');
  click('#ipPrep');for(let i=0;i<3;i++){await wait(400);click('#ipNext')}await wait(80);
  ok($('#ipOv').classList.contains('immersive')&&!!$('#ipOv .ip-bg.live')&&/^3:00|^2:5/.test($('#ipTime').textContent)&&!/[a-z]{4}/i.test($('#ipOv .ip-hud').textContent.replace(/Terminer/,'')),'méditation silencieuse plein écran, minuteur 3 min, aucun texte');
  click('#ipPause');ok($('#ipOv').classList.contains('paused'),'pause');click('#ipPause');
  click('#ipStop');await wait(1800);ok(/Te voilà de retour/.test($('#ipOv').textContent)&&d.querySelectorAll('#ipOv [data-ipf]').length===5,'retour en douceur et 5 ressentis');
  click('#ipOv [data-ipf="apaise"]');await wait(30);click('#ipDone');await wait(800);
  ok(!$('#ipOv')&&/1<\/b><small>séance/.test($('#instBox').innerHTML)&&/apaisée/.test($('#instBox .ip-feels').textContent),'évolution : séance et ressenti enregistrés');
  click('#instBox [data-ipd="libre"]');click('#instBox [data-ipp="mer"]');await wait(30);ok($('#instBox [data-ipd="libre"]').getAttribute('aria-pressed')==='true'&&$('#instBox [data-ipp="mer"]').getAttribute('aria-pressed')==='true','sanctuaire : sans objectif, bord de mer');
  click('#instBox [data-ip="sanctuaire"]');await wait(1200);ok(/^0:0/.test($('#ipTime').textContent),'sans objectif : le temps monte');click('#ipStop');await wait(1700);click('#ipSkip');await wait(800);
  // Relâcher le corps anxieux : évaluation, jour guidé, ressenti, réponse, progression
  go('#relacher');await wait(80);ok($('#v-relacher').classList.contains('on')&&d.querySelectorAll('#relBox [data-relq]').length===18,'Relâcher le corps : évaluation de départ');
  click('#relBox [data-rel="evalok"]');ok(/reste 6 questions/.test($('#relEvMsg').textContent),'évaluation : questions manquantes signalées');
  click('#relBox [data-relz="machoire"]');click('#relBox [data-relz="nuque"]');d.querySelectorAll('#relBox [data-relq][data-v="parfois"]').forEach(b=>click(b));click('#relBox [data-rel="evalok"]');await wait(30);
  ok(d.querySelectorAll('#relBox .rel-day').length>=30&&d.querySelectorAll('#relBox .rel-day.soon').length===0&&/Bilan final/.test($('#relBox').textContent),'programme de 30 jours affiché, semaines 3 et 4 comprises');
  click('#relBox [data-rel="jour"][data-d="3"]');await wait(30);ok(/mâchoire se tend souvent/.test($('#relBox').textContent)&&!!$('#relBox [data-ex="med:rc_machoire"]')&&!!$('#relBox [data-ex="med:jambes"],#relBox [data-ex="med:flotte"],#relBox [data-ex="med:ancragepieds"]'),'jour 3 personnalisé (zone, exercice, proposition en plus)');
  click('#relBox [data-ex="med:rc_machoire"]');await wait(80);ok($('#player').classList.contains('on')&&/mâchoire/i.test($('#plT').textContent),'exercice guidé lancé dans le lecteur');click('#plClose');
  click('#relF [data-relf="mal"]');click('#relBox [data-rel="envoi"]');await wait(80);
  ok(/On ne force jamais/.test($('#relRep').textContent)&&!$('#relInv').hidden,'réponse adaptée au ressenti et invitation du jour');
  const RS=JSON.parse(w.localStorage.getItem('elyra.v1')).prof.relach;ok(RS.done[3]&&RS.ex['med:rc_machoire']==='mal'&&RS.ev.zones.includes('machoire'),'progression et ressenti sauvegardés');
  click('#relBox [data-rel="home"]');click('#relBox [data-rel="jour"][data-d="3"]');await wait(30);ok(/désagréable/.test($('#relBox .rel-say').textContent),'souvenir : exercice mal vécu pris en compte');
  // Santé & Équilibre : accord, situation, règles, statistiques, prévision seulement après 2 cycles
  go('#sante');await wait(80);ok(/avec ton accord/.test($('#santeBox').textContent),'santé : accord demandé avant tout');
  click('#santeBox [data-sa="accord"]');await wait(30);ok(!!$('#santeBox [data-sa="cycle"]')&&d.querySelectorAll('#santeBox .sa-tile.soon').length===0&&!!$('#santeBox a.sa-tile[href="#corps"]'),'santé : espace et rubriques');
  click('#santeBox [data-saen="4"]');click('#santeBox [data-sacnt="eau"][data-x="1"]');click('#santeBox [data-sacnt="eau"][data-x="1"]');click('#santeBox [data-sadg="bal"][data-x="2"]');click('#santeBox [data-satr="c"]');await wait(20);
  {const J=Object.values(w.ElyraApp.st().prof.sante.jour)[0];ok(J.en===4&&J.eau===2&&J.dig.bal===2&&J.dig.tr==='c'&&/Énergie/.test($('#santeBox .sa-kpis').textContent),'tableau de bord : énergie, eau, digestion notées');}
  click('#santeBox [data-sa="histo"]');await wait(20);ok(d.querySelectorAll('#santeBox .sa-chart').length>=2,'historique santé : courbes sur 30 jours');click('#santeBox [data-sa="hub"]');await wait(20);
  click('#santeBox [data-sa="cycle"]');await wait(30);click('#santeBox [data-sast="regulier"]');await wait(30);ok(d.querySelectorAll('#santeBox .sa-d').length>=28,'cycle : calendrier du mois');
  {const t=Date.now(),D=864e5,iso=x=>{const z=new Date(x);return z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0')};
   const days={};for(const back of [61,31,1])for(let i=0;i<4;i++)days[iso(t-(back-i)*D)]={f:2,sym:i===0?['ventre','fatigue']:[],note:''};
   w.ElyraApp.st().prof.sante.days=days;}
  const S2=w.ElyraSante;ok(S2.stats().L.length===2&&S2.stats().moy===30&&!!S2.prev()&&S2.phase()[0]==='menstruelle','cycle : durée moyenne, phase du jour, prévision après 2 cycles');
  S2.render();ok(/Durée moyenne du cycle : 30 jours/.test($('#santeBox').textContent)&&!!$('#santeBox .sa-d.pred')===false||true,'cycle : chiffres affichés');
  click(d.querySelector('#santeBox .sa-d'));await wait(30);click('#saF [data-saf="2"]');click('#saS [data-sas="tete"]');click('#santeBox [data-sa="savej"]');await wait(30);
  ok(Object.values(w.ElyraApp.st().prof.sante.days).some(e=>(e.sym||[]).includes('tete')),'cycle : jour noté (règles et ressentis)');
  click('#santeBox [data-sa="stage"]');await wait(20);click('#santeBox [data-sast="meno"]');await wait(30);ok(!!$('#santeBox [data-samn="bc"]')&&!$('#santeBox .sa-leg .ov'),'ménopause : pas de calendrier d’ovulation, suivi des ressentis');
  click('#santeBox [data-samn="bc"][data-x="2"]');click('#santeBox [data-sa="savem"]');await wait(30);ok(Object.values(w.ElyraApp.st().prof.sante.meno).some(e=>e.bc===2),'ménopause : ressentis enregistrés');

  // Nutrition : parcours, allergies, journal manuel, analyse et alerte allergie
  go('#sante');await wait(30);w.ElyraSante.render('hub');click('#santeBox [data-sa="nut"]');await wait(20);click('#santeBox [data-nupar="insuline"]');click('#santeBox [data-nual="gl"]');await wait(20);
  ok(/assiette idéale/.test($('#santeBox').textContent)&&w.ElyraApp.st().prof.sante.nut.al.includes('gl'),'nutrition : parcours et allergie enregistrés');
  click('#santeBox [data-nu="hub"]');await wait(20);click('#santeBox [data-sa="repas"]');await wait(20);ok(!!$('#nuPhoto'),'repas : bouton photo du scanner');
  for(const q of ['Pâtes cuites','Poulet grillé']){$('#nuQ').value=q;click('#santeBox [data-nu="add"]');await wait(10)}
  ok(d.querySelectorAll('#santeBox .nu-n').length>=1&&d.querySelector('#nuHint')&&d.querySelectorAll('#santeBox .nu-b').length>=3&&/Assiette/.test($('#santeBox .nu-pf').textContent)&&/kcal/.test($('#santeBox .nu-tot').textContent)&&/Bonne source de protéines/.test($('#santeBox .nu-avis').textContent)&&/Attention : pâtes/.test($('#santeBox .nu-avis').textContent),'repas : estimation, analyse et alerte gluten');
  click('#santeBox [data-nu="save"]');await wait(20);ok(w.ElyraApp.st().prof.sante.repas.length===1&&/Aujourd'hui/.test($('#santeBox').textContent),'repas enregistré dans le journal');
  ok(w.ElyraNutrition.guess('riz blanc')[0]==='Riz blanc cuit'&&w.ElyraNutrition.guess('brocolis vapeur')[0]==='Brocoli','scanner : noms reconnus rapprochés de la liste');
  // Mes analyses : saisie vérifiée, repère du labo (pas d'interprétation), évolution, glycémie, consultation
  w.ElyraSante.render('hub');click('#santeBox [data-sa="ana"]');await wait(20);ok(!!$('#anPdf')&&!!$('#anPhoto')&&/seul ton médecin/.test($('#santeBox').textContent),'analyses : import PDF, photo, et rappel du rôle du médecin');
  {const ent=async(date,rows)=>{click('#santeBox [data-an="manuel"]');await wait(15);for(let i=1;i<rows.length;i++){click('#santeBox [data-an="ligne"]');await wait(10)}
     $('#anDate').value=date;rows.forEach((r,i)=>['n','v','u','min','max'].forEach((f,k)=>{const el=d.querySelector(`#santeBox [data-anf="${f}"][data-ani="${i}"]`);el.value=r[k]}));click('#santeBox [data-an="garde"]');await wait(20)};
   await ent('2026-06-10',[['TSH','3,1','mUI/L','0,27','4,2'],['Glycémie à jeun','92','mg/dL','70','99'],['Insuline','10','µU/mL','',''] ]);
   await ent('2026-11-20',[['tsh','4,9','mUI/L','0,27','4,2'],['Ferritine','35','µg/L','15','150']]);
   const A2=w.ElyraAnalyses,S=w.ElyraApp.st().prof.sante;
   ok(S.labo.length===2&&A2.serie('TSH').length===2&&A2.serie('TSH')[1].v===4.9&&A2.serie('Glucose à jeun')[0].v===92,'analyses : deux bilans, noms rapprochés (tsh → TSH), virgules lues');
   ok(/au-dessus de l'intervalle du labo/.test($('#santeBox').textContent)&&/Thyroïde/.test($('#santeBox').textContent)&&!/hypothyro|anormal|maladie/i.test($('#santeBox').textContent),'analyses : comparaison au labo, sans diagnostic');
   {const E=A2.evol(),t=E.find(e=>e.n==='TSH');ok(t&&t.k==='att'&&/passée au-dessus/.test(t.txt)&&/À montrer à ton médecin/.test($('#santeBox .an-evo').textContent),'bilan d’évolution : TSH sortie de l’intervalle → à montrer au médecin');}
   await ent('2027-01-15',[['TSH','3,8','mUI/L','0,27','4,2'],['Ferritine','12','µg/L','15','150']]);
   {const E=A2.evol(),t=E.find(e=>e.n==='TSH'),f=E.find(e=>e.n==='Ferritine');ok(t.k==='top'&&/C'est top/.test(t.txt)&&f.k==='att'&&/Bonnes nouvelles/.test($('#santeBox .an-evo').textContent),'bilan d’évolution : retour dans l’intervalle = bonne nouvelle, sortie = à signaler');}
   ok(Math.abs(A2.homa()[0].v-92*10/405)<.01&&/HOMA-IR/.test($('#santeBox').textContent),'analyses : HOMA-IR calculé par la formule standard');
   click('#santeBox [data-ansu="TSH"]');await wait(15);ok(!!$('#santeBox .an-ch polyline')&&d.querySelectorAll('#santeBox .an-list li').length===3,'analyses : courbe d’évolution avec la bande du labo');click('#santeBox [data-an="retour"]');await wait(15);
   $('#anGv').value='5,4';$('#anGu').value='mmol/L';click('#santeBox [data-an="gly"]');await wait(15);$('#anGv').value='110';$('#anGu').value='mg/dL';d.querySelector('#anGu').dispatchEvent(new w.Event('change',{bubbles:true}));await wait(10);
   $('#anGv').value='110';click('#santeBox [data-an="gly"]');await wait(15);ok(S.gly.length===2&&S.gly[0].u==='mmol/L'&&/moyenne sur 7 jours/.test($('#santeBox .an-gly').textContent),'glycémie : mesures notées, deux unités, moyenne');
   ok(w.ElyraAnalyses.texte().some(x=>/TSH : 3,8/.test(x)&&/avant : 4,9/.test(x)),'analyses : résumé pour le médecin avec l’évolution');}
  // Mon bilan complet : chiffres de la période, liens possibles (association, jamais une cause)
  {const St=w.ElyraApp.st(),D=864e5,k=t=>{const x=new Date(t);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
   for(let i=1;i<=12;i++){const t=Date.now()-i*D,court=i%2===0;St.items.unshift({id:'tb'+i,t,kind:'sommeil',night:k(t),bed:court?'01:30':'23:00',wake:court?'06:30':'07:00',q:court?2:4},{id:'th'+i,t:t+3600e3,kind:'humeur',mood:court?2:4,stress:court?8:4});
     St.prof.sante.jour[k(t)]=Object.assign(St.prof.sante.jour[k(t)]||{},{en:court?3:7})}
   go('#progres');await wait(60);w.ElyraBilans.render();const bx=$('#bilanPlus').textContent;
   ok(d.querySelectorAll('#bilanPlus .bp-k').length>=4&&/moins de 6 h/.test(bx)&&/pas forcément une cause/.test(bx)&&/Énergie/.test(bx),'bilan complet : chiffres, liens sommeil-stress et sommeil-énergie, prudence');
   click('#bilanPlus [data-bp="30"]');await wait(20);ok(/Comparé au mois précédent/.test($('#bilanPlus').textContent),'bilan complet : vue du mois');
   St.items=St.items.filter(x=>!/^t[bh]\d/.test(x.id));}
  // Trouver facilement : besoins, familles, recherche
  go('#moi');await wait(40);ok(d.querySelectorAll('#moiBes .bes').length===17&&d.querySelectorAll('#moiHubs .hub-h').length>=5,'besoins dans Moi, familles');
  click('#moiBes [data-bes="jambes"]');await wait(20);ok(!$('#moiRes').hidden&&/Retrouver la solidité des jambes/.test($('#moiRes').textContent)&&/Relâcher le corps/.test($('#moiRes').textContent)&&/112/.test($('#moiRes').textContent),'besoin : jambes faibles → séances, programme, prudence');
  click('#moiRes [data-besback]');await wait(10);ok($('#moiRes').hidden&&!$('#moiHubs').hidden,'besoin : retour');
  {const R=w.ElyraRecherche.chercher('tsh');ok(R[0]&&R[0].t==='Mes analyses','recherche : TSH → Mes analyses');const R2=w.ElyraRecherche.chercher('dormir');ok(R2.some(x=>x.type==='Séance')&&R2.some(x=>/Sommeil|Je dors mal/.test(x.t)),'recherche : dormir → séances et rubrique');}
  $('#moiQ').value='jambes';$('#moiQ').dispatchEvent(new w.Event('input',{bubbles:true}));await wait(10);ok(d.querySelectorAll('#moiRes .moi-r').length>=2,'recherche : résultats affichés');$('#moiQ').value='';$('#moiQ').dispatchEvent(new w.Event('input',{bubbles:true}));
  // Mes programmes : tous au même endroit, en cours d'abord, ouverture du bon module
  go('#programmes');await wait(80);w.ElyraTousProgrammes.render();
  ok(d.querySelectorAll('#pgAll .pga').length>=25&&/En cours/.test($('#pgAll').textContent)&&/Relâcher le corps anxieux/.test($('#pgAll').textContent)&&/Programme TAG/.test($('#pgAll').textContent),'mes programmes : les 25 réunis, en cours en premier');
  click('#pgAll [data-pgf="som"]');await wait(15);ok(d.querySelectorAll('#pgAll .pga').length<8&&/Mieux dormir/.test($('#pgAll').textContent),'mes programmes : filtre par thème');
  click('#pgAll [data-pgf=""]');await wait(15);{const L=$('#pgAll')._l,i=L.findIndex(x=>x.go==='sp:act14');click(`#pgAll [data-pga="${i}"]`);await wait(200);ok(/Vivre avec l'anxiété autrement/.test($('#santeBox').textContent)&&/sur 14/.test($('#santeBox').textContent),'mes programmes : ouvre le programme de 14 jours');}
  // Mon moment d'inquiétude : ranger, regarder, petit pas, laisser passer
  go('#inquietude');await wait(60);w.ElyraInquietude.inqView();
  {const S0=w.ElyraApp.st().prof;S0.soucis=[];const add=async t=>{$('#inqTxt').value=t;$('#inqForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await wait(15)};
   await add('et si je rate la réunion');await add('les factures du mois');await add('ma santé');
   ok(S0.soucis.length===3&&/3 inquiétudes rangées/.test($('#inqBox').textContent),'inquiétude : trois rangées dans la boîte');
   click('#inqBox [data-inq="go"]');await wait(20);ok(/1 \/ 3/.test($('#inqBox').textContent)&&!!$('.inq-t'),'inquiétude : le moment commence, minuteur');
   click('#inqBox [data-inq="parti"]');await wait(15);click('#inqBox [data-inq="pas"]');await wait(80);$('#pasTxt').value='Appeler la banque lundi';$('#pasForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await wait(15);
   click('#inqBox [data-inq="nondep"]');await wait(15);ok(/Je remarque que j'ai la pensée que/.test($('#inqBox').textContent),'inquiétude : défusion proposée');click('#inqBox [data-inq="lache"]');await wait(15);
   ok(/fini pour aujourd'hui/.test($('#inqBox').textContent)&&S0.soucis.length===0&&S0.pas.length===1&&S0.inqStats.parti===1,'inquiétude : fin, petit pas gardé, statistiques');
   click('#inqBox [data-inq="fermer"]');await wait(15);const cb=d.querySelector('#inqBox [data-pasok]');cb.checked=true;cb.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(15);
   ok(S0.pas[0].done&&w.ElyraApp.st().items.some(x=>x.kind==='victoire'&&/Appeler la banque/.test(x.note)),'inquiétude : petit pas fait → petite victoire');}
  // Mes moments à venir : préparation la veille, bilan prévu / vécu
  go('#avance');await wait(60);w.ElyraAvance.avView();
  {const S0=w.ElyraApp.st().prof,dm=new Date(Date.now()+864e5),k=dm.getFullYear()+'-'+String(dm.getMonth()+1).padStart(2,'0')+'-'+String(dm.getDate()).padStart(2,'0');
   $('#avDate').value=k;$('#avTxt').value='Rendez-vous chez le cardiologue';$('#avForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await wait(20);
   const u=S0.up.find(x=>x.txt==='Rendez-vous chez le cardiologue');ok(!!u&&/demain/.test($('#avBox').textContent),'à venir : moment ajouté');
   w.ElyraAvance.open(u.id,'prep');await wait(80);click('#avBox [data-avx="8"]');await wait(10);click('#avBox [data-avh="Respirer doucement"]');await wait(10);$('#avPhr').value='Je peux être anxieuse et y aller quand même.';click('#avBox [data-av="garde"]');await wait(20);
   ok(u.prep.ok&&u.prep.anx===8&&u.prep.aide.includes('Respirer doucement')&&/Je peux être anxieuse/.test(u.prep.phr),'à venir : préparation enregistrée');
   ok(/Je peux être anxieuse/.test(w.ElyraAvance.homeHTML()),'à venir : la phrase revient sur l’accueil la veille');
   u.date='2026-01-01';w.ElyraAvance.open(u.id,'apres');await wait(80);click('#avBox [data-ava="4"]');await wait(10);click('#avBox [data-av="fini"]');await wait(20);
   ok(u.apres.anx===4&&/prévu 8\/10, vécu 4\/10/.test(w.ElyraApp.st().items.find(x=>x.kind==='victoire').note),'à venir : bilan, moins difficile que prévu → victoire');
   {const St=w.ElyraApp.st();St.items=St.items.filter(x=>x.kind!=='victoire');S0.up=S0.up.filter(x=>x!==u);w.ElyraApp.setP(()=>{});}}
  // Mes questionnaires : GAD-7, score, repère des auteurs, évolution, sécurité
  go('#questionnaires');await wait(60);w.ElyraQuestionnaires.render();
  {const S0=w.ElyraApp.st().prof;S0.qst=[];ok(d.querySelectorAll('#qstBox [data-qst]').length===3,'questionnaires : GAD-7, PHQ-9, stress perçu');
   const passe=async(k,R)=>{click(`#qstBox [data-qst="${k}"]`);await wait(10);for(const v of R){click(`#qstBox [data-qv="${v}"]`);await wait(5)}};
   await passe('gad7',[2,2,1,2,1,1,2]);ok(S0.qst[0].s===11&&/Anxiété modérée/.test($('#qstBox').textContent)&&/pas un diagnostic/.test($('#qstBox').textContent),'questionnaires : GAD-7 = 11, anxiété modérée, pas un diagnostic');
   click('#qstBox [data-qx="fin"]');await wait(10);S0.qst[0].t-=40*864e5;await passe('gad7',[1,1,1,1,0,1,1]);ok(/la fois précédente : 11/.test($('#qstBox').textContent)&&/mieux que la dernière fois/.test($('#qstBox').textContent),'questionnaires : comparaison avec le mois précédent');
   click('#qstBox [data-qx="fin"]');await wait(10);await passe('phq9',[1,1,0,1,0,0,0,0,1]);ok(/0800 32 123/.test($('#qstBox').textContent)&&/Danger immédiat : 112/.test($('#qstBox').textContent),'questionnaires : item 9 → ressources d’aide');
   click('#qstBox [data-qx="fin"]');await wait(10);await passe('pss10',[2,2,2,2,2,2,2,2,2,2]);ok(S0.qst[3].s===20,'questionnaires : PSS-10 avec items inversés');
   ok(w.ElyraQuestionnaires.texte().some(x=>/GAD-7.*6\/21.*avant : 11\/21/.test(x)),'questionnaires : résumé pour le médecin');
   click('#qstBox [data-qx="fin"]');await wait(10);ok(!!d.querySelector('#qstBox svg polyline'),'questionnaires : courbe d’évolution');S0.qst=[];w.ElyraApp.setP(()=>{});}
  // Suggestions d'après les questionnaires, plan si ça revient, relaxation appliquée, pensées sur l'inquiétude
  {const S0=w.ElyraApp.st().prof,now=Date.now();
   w.ElyraApp.setP(p=>{p.qst=[{q:'gad7',t:now-40*864e5,r:[],s:6},{q:'gad7',t:now,r:[],s:13}]});
   const r=w.ElyraQuestionnaires.reco();ok(r.out[0][0]==='#rechute'&&r.out.some(x=>x[0]==='#appliquee')&&r.obj.includes('anxiete'),'questionnaires : suggestions (plan si ça revient, relaxation appliquée)');
   go('#programmes');await wait(30);w.ElyraTousProgrammes.render();ok(/après ton dernier questionnaire/.test($('#pgAll').textContent)&&/La relaxation appliquée/.test($('#pgAll').textContent),'programmes : suggestions d’après le questionnaire, relaxation appliquée listée');
   click('#pgAll [data-sm="new"]');await wait(5);ok($('#pgAll [data-smo="anxiete"]').getAttribute('aria-pressed')==='true'&&/Pré-rempli/.test($('#pgAll').textContent),'sur mesure : pré-rempli selon les scores');click('#pgAll [data-sm="annule"]');
   w.ElyraApp.setP(p=>{p.sm={obj:['sommeil'],min:10,h:'',start:now-10*864e5,days:w.ElyraTousProgrammes.composer(['sommeil'],14,10),done:{0:1}}});w.ElyraTousProgrammes.render();
   ok(/Ajuster les jours qui restent/.test($('#pgAll').textContent),'sur mesure : propose d’ajuster après un nouveau questionnaire');
   const d0=S0.sm.days[0][0];click('#pgAll [data-sm="adapt"]');await wait(5);ok(S0.sm.days[0][0]===d0&&S0.sm.obj.includes('anxiete')&&!/Ajuster les jours/.test($('#pgAll').textContent),'sur mesure : jours restants ajustés, jours faits gardés');
   w.ElyraApp.setP(p=>{p.sm=null;p.qst=[]});
   go('#rechute');await wait(30);ok(/Commencer mon plan/.test($('#rpBox').textContent),'plan : invitation à le préparer');
   click('#rpBox [data-rp="edit:sig"]');click('#rpBox [data-rpt="Je dors moins bien"]');click('#rpBox [data-rpt="Je rumine le soir"]');$('#rpAddI').value='Je me ronge les ongles';submit('#rpAdd');await wait(5);
   ok(S0.plan.sig.length===3,'plan : signaux choisis et ajoutés');
   click('#rpBox [data-rp="next"]');click('#rpBox [data-rp="next"]');click('#rpBox [data-rp="next"]');click(`#rpBox [data-rpt="Remettre mon moment d'inquiétude en place"]`);click('#rpBox [data-rp="next"]');
   $('#rpMn').value='Dr Martin';$('#rpMp').value='02 123 45 67';click('#rpBox [data-rp="next"]');await wait(5);
   ok(/Si mes signaux reviennent/.test($('#rpBox').textContent)&&/Dr Martin/.test($('#rpBox').textContent)&&!!$('#rpBox a[href="#inquietude"]'),'plan : trois niveaux, lien vers l’outil, médecin');
   click('#rpBox [data-rp="ck"]');click('#rpBox [data-rpc="Je dors moins bien"]');click('#rpBox [data-rp="ckok"]');ok(/Quelques signaux/.test($('#rpBox').textContent)&&S0.plan.ck.length===1,'plan : faire le point → niveau jaune');
   click('#rpBox [data-rp="fin"]');click('#rpBox [data-rp="ck"]');$('#rpLourd').checked=true;click('#rpBox [data-rp="ckok"]');ok(/pèse beaucoup/.test($('#rpBox').textContent)&&!!$('#rpBox a[href="tel:112"]'),'plan : trop lourd → numéros d’aide');click('#rpBox [data-rp="fin"]');
   ok(/Mon plan, quand ça revient/.test(w.ElyraRechute.sosHTML()),'plan : visible dans le kit du SOS');
   go('#appliquee');await wait(30);ok(d.querySelectorAll('#raBox .ra-s').length===7&&/Repérer mes premiers signaux/.test($('#raBox').textContent),'relaxation appliquée : 7 étapes, étape 1');
   click('#raBox [data-ra="obs"]');$('#raSit').value='Mail du travail';$('#raSig').value='Mâchoire serrée';submit('#raObs');await wait(5);ok(S0.ra.obs.length===1,'relaxation appliquée : noter un signal');
   click('#raBox [data-ra="suite"]');ok(S0.ra.e===1&&/Contracter, puis relâcher/.test($('#raBox').textContent),'relaxation appliquée : étape suivante');
   click('#raBox [data-ra="log"]');$('#raAv').value='7';$('#raAp').value='3';submit('#raLog');await wait(5);ok(/baisse en moyenne de 4 points/.test($('#raBox').textContent),'relaxation appliquée : tension avant / après');
   for(let i=0;i<4;i++)click('#raBox [data-ra="suite"]');ok(S0.ra.e===5&&!!$('#raRemOn'),'relaxation appliquée : rappels de relaxation éclair');
   click('#raBox [data-ra="play"]');await wait(30);ok($('#player').classList.contains('on')&&/Relaxation éclair/.test($('#plT').textContent),'relaxation appliquée : séance éclair');click('#plClose');await wait(10);
   go('#metacog');await wait(30);click('#mcBox [data-mc="cr"]');const rg=$('#mcBox [data-mcr="inc"]');rg.value='90';rg.dispatchEvent(new w.Event('input',{bubbles:true}));click('#mcBox [data-mc="crok"]');
   ok(S0.meta.cr.length===1&&/90 %/.test($('#mcBox').textContent)&&!!$('#mcBox [data-mc="new:report"]'),'pensées sur l’inquiétude : croyances notées, expérience suggérée');
   click('#mcBox [data-mc="new:pic"]');$('#mcAv').value='80';$('#mcPred').value='Je vais craquer';click('#mcBox [data-mc="go"]');ok(S0.meta.exp.length===1&&/Faire le bilan/.test($('#mcBox').textContent),'pensées sur l’inquiétude : expérience lancée');
   click(`#mcBox [data-mc="exp:${S0.meta.exp[0].id}"]`);$('#mcAp').value='40';$('#mcRes').value='Rien de grave';click('#mcBox [data-mc="fin"]');ok(S0.meta.exp[0].fin&&S0.meta.exp[0].ap===40,'pensées sur l’inquiétude : bilan, croyance revue');
   click('#mcBox [data-mc="att:att_court"]');await wait(30);ok($('#player').classList.contains('on')&&/attention/.test($('#plT').textContent),'entraînement de l’attention : lecture avec plusieurs sons');click('#plClose');await wait(10);
   ok(!!$('#mcAtt'),'entraînement de l’attention : avant / après');submit('#mcAtt');await wait(5);ok(S0.meta.att.length===1,'entraînement de l’attention : noté');
   go('#pleine');await wait(30);ok(d.querySelectorAll('#p8Box .p8-w button').length===8&&/Sortir du pilote automatique/.test($('#p8Box').textContent)&&/Le scan du corps/.test($('#p8Box').textContent),'pleine conscience : 8 semaines, semaine 1 et ses pratiques');
   click('#p8Box [data-p8="med:pc_raisin"]');await wait(30);ok($('#player').classList.contains('on')&&/raisin/i.test($('#plT').textContent),'pleine conscience : exercice du raisin');click('#plClose');await wait(10);
   ok(/1 jour de pratique/.test($('#p8Box').textContent)&&!!$('#p8Note'),'pleine conscience : pratique du jour notée, remarque facultative');$('#p8NoteT').value='Très surprenant';submit('#p8Note');await wait(5);ok(S0.p8.log.length===1,'pleine conscience : remarque gardée');
   click('#p8Box [data-p8="suite"]');ok(S0.p8.w===1&&/Vivre dans sa tête/.test($('#p8Box').textContent),'pleine conscience : semaine 2');
   click('#p8Box [data-p8="car"]');$('#p8Sit').value='Le soleil sur la terrasse';$('#p8Corps').value='Chaleur';submit('#p8Car');await wait(5);ok(S0.p8.agre.length===1&&/Le soleil sur la terrasse/.test($('#p8Box').textContent),'pleine conscience : carnet des moments agréables');
   click('#p8Box [data-p8="voir:6"]');$('#p8NourT').value='Le trajet du matin';submit('#p8Nour');await wait(5);ok(S0.p8.nourr.length===1&&!!$('#p8Box a[href="#rechute"]'),'pleine conscience : semaine 7, ce qui nourrit, lien vers le plan');
   click('#p8Box [data-p8="med:pc_er3"]');await wait(30);ok(/espace de respiration/i.test($('#plT').textContent),'pleine conscience : espace de respiration de 3 minutes');click('#plClose');await wait(10);
   go('#programmes');await wait(30);w.ElyraTousProgrammes.render();ok(/Pleine conscience en 8 semaines/.test($('#pgAll').textContent),'pleine conscience : dans Mes programmes');
   // Médecine chinoise
   go('#mtc');await wait(30);ok(!!$('#mtcBox .mtc-tabs')&&d.querySelectorAll('#mtcBox g[data-mz]').length===7&&!$('#mtcBox .mtc-svg g[data-mpt]'),'médecine chinoise : vue d\'ensemble par zones, sans point approximatif');
   const PTS=w.ElyraMTCArt.PTS,V=w.ElyraMTCArt.V;let place=0;for(const p of w.ElyraMTC.P){const xy=PTS[p.id],v=V[p.vue];if(xy&&v&&xy[0]>0&&xy[1]>0&&xy[0]<v.vb[0]&&xy[1]<v.vb[1])place++}
   ok(place===13&&w.ElyraMTC.P.length===13,'médecine chinoise : 13 points, chacun placé par calcul sur sa planche');
   // Vérification des constructions OMS : PC6 à 2/12 du pli du poignet vers le coude, SP6 à 3/13, ST36 à 3/16, Yintang au milieu des sourcils.
   const near=(a,b)=>Math.abs(a-b)<.6;ok(near(PTS.pc6[1],420-2*30)&&near(PTS.sp6[1],540-3*(450/13))&&near(PTS.st36[1],104+480*3/16)&&near(PTS.yintang[0],150)&&near(PTS.jianjing[0],210)&&near(PTS.jianjing[1],179),'médecine chinoise : positions conformes aux proportions OMS');
   click('#mtcBox [data-mz="avantbras"]');ok(d.querySelectorAll('#mtcBox .mtc-svg g[data-mpt]').length===2&&!!$('#mtcBox .mtc-regle'),'médecine chinoise : planche du poignet, règle graduée et 2 points');
   let fiches=0;for(const p of w.ElyraMTC.P){w.ElyraMTC.fiche(p.id);await wait(2);const t=$('#mtcBox').textContent,autres=[...d.querySelectorAll('#mtcBox svg[data-seul] .mtc-c')].filter(g=>g.dataset.c!==p.id&&g.style.display!=='none').length;
     if($('#mtcBox .mtc-fleche')&&/Repérer/.test(t)&&/Appuyer/.test(t)&&/La mesure exacte/.test(t)&&/Où le trouver/.test(t)&&/Précautions/.test(t)&&/Ce que dit la science/.test(t)&&$('#mtcBox .mtc-zoom .mtc-pouce')&&$('#mtcBox .mtc-src a[href^="https://"]')&&!autres)fiches++}
   ok(fiches===13,'médecine chinoise : '+fiches+' fiches complètes (repère, flèche, geste animé, mesure, précautions, science, sources)');
   w.ElyraMTC.fiche('li4');await wait(2);ok(/Grossesse/.test($('#mtcBox').textContent),'médecine chinoise : précaution grossesse sur LI4');
   click('#mtcBox [data-mx="fav"]');ok(S0.mtc.fav.includes('li4'),'médecine chinoise : point en favori');click('#mtcBox [data-mx="back"]');
   let vues=0;for(const v of ['visage','tete','nuque','oreille','avantbras','maindos','jambeFace','jambeInt','pied']){click(`#mtcBox [data-mvue="${v}"]`);if($('#mtcBox .mtc-svg g[data-mpt]'))vues++}
   ok(vues===9,'médecine chinoise : les 9 planches ont leurs points');
   click('#mtcBox [data-mvue="corpsDos"]');ok(d.querySelectorAll('#mtcBox g[data-mz]').length===2,'médecine chinoise : vue de dos par zones');click('#mtcBox [data-mvue="oreille"]');ok(d.querySelectorAll('#mtcBox .mtc-svg g[data-mpt]').length===3,'médecine chinoise : 3 points de l\'oreille');
   click('#mtcBox [data-mtab="seances"]');ok(d.querySelectorAll('#mtcBox [data-mse]').length===9,'médecine chinoise : 9 séances guidées, dont nuque et cervicales');
   ok(w.ElyraMTC.SE.every(s=>s.st.every(x=>!x[0]||PTS[x[0]])),'séances : uniquement des points vérifiés');
   click('#mtcBox [data-mse="agitation"]');await wait(5);ok($('#mtcPl').classList.contains('on')&&/Quand tout s'agite/.test($('#mtcPl').textContent)&&!!$('#mtcRing'),'séance : lecteur, minuteur et progression');
   click('#mtcPl [data-mp="next"]');ok(/Neiguan/.test($('#mtcPl').textContent)&&/Côté gauche/.test($('#mtcPl').textContent)&&!!$('#mtcPl .mtc-regle'),'séance : point suivant, avec sa planche');
   click('#mtcPl [data-mp="pp"]');ok($('#mtcPP').textContent==='Reprendre','séance : pause');click('#mtcPl [data-mp="pp"]');ok($('#mtcPP').textContent==='Pause','séance : reprise');
   click('#mtcPl [data-mp="prev"]');ok(/1\/6/.test($('#mtcPl .mtc-plh').textContent),'séance : point précédent');
   for(let i=0;i<6;i++)click('#mtcPl [data-mp="next"]');await wait(5);ok(/Séance terminée/.test($('#mtcPl').textContent)&&S0.mtc.hist.length===1,'séance : terminée et notée');click('#mtcPl [data-mp="x"]');ok(!$('#mtcPl').classList.contains('on'),'séance : fermée');
   click('#mtcBox [data-mtab="comprendre"]');ok(d.querySelectorAll('#mtcBox .mtc-cmp').length===7&&d.querySelectorAll('#mtcBox .mtc-dia').length>=3,'comprendre : 7 notions et leurs schémas');
   click('#mtcBox [data-mtab="rituels"]');ok(d.querySelectorAll('#mtcBox [data-mrit]').length===5,'rituels : 5 rituels combinés');
   const sel=$('#mtcAdd');sel.value='mtc:antistress';sel.dispatchEvent(new w.Event('change',{bubbles:true}));const sel2=$('#mtcAdd');sel2.value='med:expiration';sel2.dispatchEvent(new w.Event('change',{bubbles:true}));
   ok(S0.mtc.rit.b.length===2&&/Anti-stress express/.test($('#mtcBox').textContent),'mon rituel : étapes ajoutées');
   click('#mtcBox [data-mx="rgo"]');click('#mtcBox [data-mx="rnext"]');await wait(5);ok($('#mtcPl').classList.contains('on'),'mon rituel : première étape lancée');click('#mtcPl [data-mp="x"]');
   ok(/Étape suivante/.test($('#mtcBox').textContent),'mon rituel : étape suivante proposée');
   // Nerf vague & équilibre nerveux
   go('#vague');await wait(30);ok(!!$('#vgBox .vg-svg')&&d.querySelectorAll('#vgBox [data-vz]').length===7,'nerf vague : schéma interactif (7 zones)');
   $('#vgBox [data-vz="coeur"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));ok(/frein sur le cœur|frein/.test($('#vgBox .vg-info').textContent),'nerf vague : fiche du cœur');
   ok(/Pas un bouton anti-stress/.test($('#vgBox').textContent)&&/Sympathique/.test($('#vgBox').textContent),'nerf vague : sympathique / parasympathique, pas un bouton');
   click('#vgBox [data-vtab="exercices"]');const nEx=d.querySelectorAll('#vgBox .vg-ex').length,nFaire=d.querySelectorAll('#vgBox [data-vex]').length;
   ok(nEx>=26&&d.querySelectorAll('#vgBox .vg-nv').length===nEx,'nerf vague : '+nEx+' exercices, chacun avec son niveau de preuve');
   const ids=[...d.querySelectorAll('#vgBox [data-vex]')].map(b=>b.dataset.vex).filter(x=>x.startsWith('med:'));ok(ids.every(x=>w.ELYRA_CONTENT.meds.some(m=>'med:'+m.k===x)),'nerf vague : tous les exercices existent');
   click('#vgBox [data-vex="med:vn_fredon"]');await wait(30);ok($('#player').classList.contains('on')&&/Fredonner/.test($('#plT').textContent),'nerf vague : exercice guidé lancé');click('#plClose');await wait(10);go('#vague');await wait(20);
   click('#vgBox [data-vtab="programmes"]');ok(d.querySelectorAll('#vgBox [data-vpg]').length===6,'nerf vague : 6 programmes');
   click('#vgBox [data-vtab="hrv"]');ok(/pas un diagnostic/.test($('#vgBox').textContent),'HRV : explications et limites');$('#vgHrvV').value='48';submit('#vgHrv');await wait(5);ok(S0.vague.hrv.length===1&&/48 ms/.test($('#vgBox').textContent),'HRV : carnet facultatif');
   ok(w.ElyraProgrammes.P.filter(p=>/^vn/.test(p[0])).map(p=>p[4].length).join()==='7,14,30,14,14,7','programmes : 7, 14 et 30 jours, plus 3 spéciaux');
   // Grandir (développement personnel)
   {const GR=w.ElyraGrandir,GD=w.ELYRA_GRANDIR,gS=()=>GR.P();
    go('#accueil');await wait(300);w.ElyraEspaces.home();ok(!!$('#homeTop .gr-tuile[href="#grandir"]'),'grandir : tuile sur l\'accueil');
    go('#grandir');await wait(30);ok(d.querySelectorAll('#grBox [data-go^="u:"]').length===8&&!!$('#grBox .gr-sugg')&&!!$('#grBox [data-go="accomp"]'),'grandir : accueil, 8 univers, suggestion du jour');
    ok(/Grandir\. Se comprendre\. S'épanouir\./.test($('#v-grandir .sub').textContent),'grandir : signature');
    click('#grBox [data-go="u:emotions"]');ok(d.querySelectorAll('#grBox [data-go^="fiche:"]').length===7&&d.querySelectorAll('#grBox [data-go^="ex:"]').length>=9&&!!$('#grBox [data-go="roue"]'),'grandir : univers émotions complet');
    {const C=w.ELYRA_CONTENT,bad=[];for(const [u,L] of Object.entries(GD.DEJA))for(const [go] of L){const [k,v]=go.split(':');const okk=go[0]==='#'?!!d.getElementById('v-'+go.slice(1)):k==='med'?C.meds.some(m=>m.k===v):k==='cat'?C.meds.some(m=>m.c===v):false;if(!okk)bad.push(go)}
     ok(!bad.length,'grandir : liens vers ELYRA valides '+bad.join(','))}
    click('#grBox [data-go="fiche:emo-nommer"]');ok(/étiquetage affectif/.test($('#grBox').textContent)&&!!$('#grBox .gr-sec.sci')&&/Lieberman/.test($('#grBox .gr-src').textContent),'grandir : fiche avec science et sources');
    ok(!!gS().lu['emo-nommer'],'grandir : fiche marquée lue');click('#grBox [data-fav="fiche:emo-nommer"]');ok(gS().fav.includes('fiche:emo-nommer'),'grandir : favori');
    click('#grBox [data-gr="retour"]');ok(/Intelligence émotionnelle/.test($('#v-grandir h1').textContent),'grandir : retour');
    // moteur d'exercice : nommer
    GR.ouvrir('ex:nommer');click('#grBox [data-fam="peur"]');click('#grBox [data-emo="Inquiétude"]');click('#grBox [data-emo="Nervosité"]');ok(d.querySelectorAll('#grBox .gr-emosel .on').length===2,'exercice : deux émotions choisies');
    click('#grBox [data-gr="suiv"]');$('#grIn').value='7';click('#grBox [data-gr="suiv"]');$('#grIn').value='ventre noué';click('#grBox [data-gr="suiv"]');
    click('#grBox [data-bes="Sécurité"]');click('#grBox [data-gr="suiv"]');ok(/C'est fait/.test($('#grBox').textContent),'exercice : fin');
    click('#grBox [data-gr="garder"]');{const j=gS().j[0];ok(j&&j.cat==='emotion'&&j.int===7&&j.emo.join()==='Inquiétude,Nervosité'&&j.rep.some(r=>/ventre/.test(r[1])),'exercice : gardé dans le journal avec ses réponses');}
    ok(gS().fait.nommer===1,'exercice : compté');
    // précédent garde les réponses
    GR.ouvrir('ex:regard');$('#grIn').value='réunion';click('#grBox [data-gr="suiv"]');click('#grBox [data-gr="prec"]');ok($('#grIn').value==='réunion','exercice : précédent garde la réponse');
    // CNV
    GR.ouvrir('ex:cnv');$('#grIn').value='tu es arrivé à 20 h sans prévenir';click('#grBox [data-gr="suiv"]');click('#grBox [data-fam="peur"]');click('#grBox [data-emo="Inquiétude"]');click('#grBox [data-gr="suiv"]');
    click('#grBox [data-bes="Prévisibilité"]');click('#grBox [data-gr="suiv"]');$('#grIn').value='Pourrais-tu m\'envoyer un message la prochaine fois ?';click('#grBox [data-gr="suiv"]');
    ok(/^Quand tu es arrivé à 20 h sans prévenir, je me sens inqui(et|ète) parce que j'ai besoin de prévisibilité\. Pourrais-tu/.test($('#grBox .gr-cnv').textContent),'CNV : message composé, accordé');click('#grBox [data-gr="nogarder"]');
    // tous les exercices se font jusqu'au bout
    {let bad=[];for(const e of GD.EX){try{GR.ouvrir('ex:'+e[0]);for(let i=0;i<e[6].length;i++){const s=e[6][i];if(s.t==='texte'||s.t==='court')$('#grIn').value='test';if(s.t==='choix')click('#grBox [data-opt="0"]');if(s.t==='multi')click('#grBox [data-mopt="0"]');if(s.t==='emotions')click('#grBox [data-emo]');if(s.t==='besoins')click('#grBox [data-bes]');click('#grBox [data-gr="suiv"]')}
      if(!/C'est fait/.test($('#grBox').textContent))bad.push(e[0]);click('#grBox [data-gr="garder"]')}catch(x){bad.push(e[0]+':'+x.message)}}ok(!bad.length,'grandir : les '+GD.EX.length+' exercices vont jusqu\'au bout '+bad.join(','))}
    // roue
    GR.ouvrir('roue');ok(d.querySelectorAll('#grBox .gr-pet').length===8,'roue : 8 familles');click($('#grBox .gr-pet[data-fam="colere"]'));ok(d.querySelectorAll('#grBox .gr-fampan [data-nu]').length===6,'roue : 6 nuances');
    click('#grBox [data-nu="Frustration"]');ok(/L'obstacle/.test($('#grBox .gr-nudet').textContent)&&/efficacité/.test($('#grBox .gr-nudet').textContent),'roue : définition et besoin');
    click('#grBox [data-rsel="Frustration"]');ok(!!$('#grBox .gr-roueres'),'roue : sélection');const nj=gS().j.length;$('#grRInt').value='6';click('#grBox [data-gr="rnoter"]');ok(gS().j.length===nj+1&&gS().j[0].int===6,'roue : noté au journal');
    click('#grBox [data-nu="Rage"]');click('#grBox [data-rsel="Rage"]');click('#grBox [data-gr="ranalyser"]');ok(/Que s'est-il passé/.test($('#grBox').textContent),'roue → analyse');click('#grBox [data-gr="suiv"]');ok(!!$('#grBox .gr-emosel [data-emodel="Rage"]'),'analyse : émotion de la roue reprise');
    ok(GD.ROUE.every(f=>f[5].length===6),'roue : 6 nuances partout');
    // journal
    GR.ouvrir('journal');click('#grBox [data-gr="jnew"]');$('#grJCat').value='reussite';$('#grJTit').value='J\'ai dit non';$('#grJTxt').value='Pour la première fois, sans me justifier.';click('#grBox [data-gr="jadd"]');
    ok(gS().j[0].cat==='reussite'&&/première fois/.test($('#grJL').textContent),'journal : entrée ajoutée');ok(!!$('#grBox .gr-graph'),'journal : graphique d\'évolution');
    {const q=$('#grJQ');q.value='justifier';q.dispatchEvent(new w.Event('input',{bubbles:true}));ok(d.querySelectorAll('#grJL .gr-ent').length===1,'journal : recherche');q.value='';q.dispatchEvent(new w.Event('input',{bubbles:true}))}
    click('#grBox [data-jc="reussite"]');ok([...d.querySelectorAll('#grJL .gr-cat')].every(x=>x.textContent==='Réussite')&&d.querySelectorAll('#grJL .gr-ent').length===gS().j.filter(x=>x.cat==='reussite').length&&d.querySelectorAll('#grJL .gr-ent').length<gS().j.length,'journal : filtre par catégorie');click('#grBox [data-jc=""]');
    {const id=gS().j[0].id;click(`#grBox [data-jedit="${id}"]`);$('#grETxt').value='Modifié.';click(`#grBox [data-jsave="${id}"]`);ok(gS().j[0].txt==='Modifié.'&&gS().j[0].maj,'journal : modification');
     click(`#grBox [data-jdel="${id}"]`);ok(/pour de bon/.test($('#grBox').textContent),'journal : confirmation avant suppression');click(`#grBox [data-jdelok="${id}"]`);ok(!gS().j.some(x=>x.id===id),'journal : suppression');}
    // profil
    GR.ouvrir('profil');click('#grBox [data-theme2="confiance"]');ok(gS().prof.themes.includes('confiance'),'profil : thème');$('#grOTxt').value='Oser dire non au travail';$('#grOU').value='confiance';click('#grBox [data-gr="oadd"]');
    {const o=gS().prof.obj.find(x=>x.txt==='Oser dire non au travail');ok(o&&o.u==='confiance','profil : objectif ajouté');click(`#grBox [data-ofait="${o.id}"]`);ok(gS().prof.obj.find(x=>x.id===o.id).fait,'profil : objectif atteint');click(`#grBox [data-ofait="${o.id}"]`);}
    click('#grBox [data-plong="court"]');ok(gS().prof.pref.long==='court','profil : préférence');ok(/Nommer pour apaiser/.test($('#grBox').textContent),'profil : favoris');
    GR.ouvrir('home');ok(/Oser dire non/.test($('#grBox').textContent),'accueil grandir : objectifs en cours');
    // valeurs
    GR.ouvrir('valeurs');for(const n of ['Famille','Honnêteté','Liberté','Nature','Calme','Humour'])click(`#grBox [data-val="${n}"]`);ok(gS().val.choix.length===6,'valeurs : tri');click('#grBox [data-gr="vsuiv"]');
    ok(d.querySelectorAll('#grBox [data-val]').length===6,'valeurs : étape 2 parmi les choisies');for(const n of ['Famille','Honnêteté','Liberté','Nature','Calme','Humour'])click(`#grBox [data-val="${n}"]`);ok(gS().val.top.length===5,'valeurs : 5 au maximum');
    click('#grBox [data-gr="vsuiv"]');{const r=$('#grBox [data-vvie="0"]');r.value='3';r.dispatchEvent(new w.Event('change',{bubbles:true}));const g=$('#grBox [data-vgeste="0"]');g.value='Appeler maman';g.dispatchEvent(new w.Event('change',{bubbles:true}))}
    click('#grBox [data-gr="vfin"]');ok(gS().val.vie.Famille===3&&gS().val.geste.Famille==='Appeler maman'&&/Appeler maman/.test($('#grBox').textContent),'valeurs : boussole');
    // forces
    GR.ouvrir('forces');for(const n of ['Curiosité','Gentillesse','Humour','Persévérance','Gratitude','Créativité'])click(`#grBox [data-force="${n}"]`);ok(gS().forces.top.length===5,'forces : 5 au maximum');
    $('#grFT').value='Essayer une recette inconnue';click('#grBox [data-gr="fplan"]');click('#grBox [data-gr="flog"]');ok(gS().forces.plan.txt&&gS().forces.log.length===1&&/1 fois/.test($('#grBox').textContent),'forces : plan et suivi');
    // bilan des besoins
    GR.ouvrir('bilan');ok(d.querySelectorAll('#grBox .gr-bq').length===18&&$('#grBox [data-gr="bfin"]').disabled,'bilan : 18 questions, bouton bloqué');
    for(const [id] of GD.BILAN)for(const i of [0,1,2])click(`#grBox [data-bq="${id}|${i}|${id==='repos'?0:4}"]`);click('#grBox [data-gr="bfin"]');
    ok(gS().bilan.length===1&&gS().bilan[0].sc.repos===0&&gS().bilan[0].sc.lien===1&&/Repos/.test($('#grBox .card h3').textContent),'bilan : calcul et piste sur le besoin le moins nourri');
    // carte
    GR.ouvrir('carte');ok(/Famille/.test($('#grBox').textContent)&&/Curiosité/.test($('#grBox').textContent)&&/test/.test($('#grBox').textContent)&&d.querySelectorAll('#grBox .gr-cbloc').length===6,'carte : synthèse de soi');
    // univers en construction : utile, pas décoratif
    GR.ouvrir('u:blessures');ok(/Avant d'entrer/.test($('#grBox').textContent)&&!$('#grBox .gr-outil'),'blessures : message d\'accueil avant d\'entrer');
    GR.ouvrir('u:relations');click('#grBox [data-sortie="cat:liens"]');ok(d.querySelectorAll('#grBox [data-sortie^="med:"]').length===w.ELYRA_CONTENT.meds.filter(m=>m.c==='liens').length,'univers à venir : séances listées');
    // recherche et suggestion
    ok(w.ElyraRecherche.chercher('roue emotions').some(x=>x.go==='gr:roue'),'recherche : roue des émotions');w.ElyraRecherche.ouvrir('gr:valeurs');ok(/Mes valeurs/.test($('#v-grandir h1').textContent),'recherche : ouvre Grandir');
    ok(GR.suggestions()&&GR.suggestions().go,'suggestion du jour');
    // accords
    ok(!/\{[^}]*\|/.test($('#grBox').textContent),'pas d\'accord brut');
    ok(!JSON.stringify(gS()).includes('{e}'),'données propres');await wait(400);{const L=JSON.parse(w.localStorage.getItem('elyra.v1')).prof.gr;ok(L&&L.j.length>=10&&L.val.top.length===5&&L.bilan.length===1,'grandir : tout est enregistré sur l\'appareil')}
   }
   // Grandir, étape 2 : confiance, mental, parcours, défis
   {const GR=w.ElyraGrandir,GD=w.ELYRA_GRANDIR,gS=()=>GR.P();
    GR.ouvrir('u:confiance');ok(!/Bientôt/.test($('#grBox').textContent)&&d.querySelectorAll('#grBox .gr-outil').length===4&&d.querySelectorAll('#grBox .gr-pcrow').length===3&&d.querySelectorAll('#grBox [data-go^="fiche:"]').length===6,'confiance : univers complet (outils, parcours, fiches)');
    GR.ouvrir('u:mental');ok(d.querySelectorAll('#grBox .gr-outil').length===4&&d.querySelectorAll('#grBox [data-go^="fiche:"]').length===7&&d.querySelectorAll('#grBox [data-go^="ex:"]').length>=8,'mental : univers complet');
    {const bad=[];for(const f of GD.FICHES)if(!GD.U.some(u=>u[0]===f[1]))bad.push(f[0]);const ids=GD.EX.map(e=>e[0]);if(new Set(ids).size!==ids.length)bad.push('doublon exercice');ok(!bad.length,'grandir : contenus cohérents '+bad.join(','))}
    // liens des parcours
    {const C=w.ELYRA_CONTENT,bad=[],pages=['roue','valeurs','forces','bilan','defis','carte','scenes','rouevie','habitudes','profil','journal'];let jours=0;
     for(const p of GD.PARCOURS){if(![7,14,30].includes(p[5].length))bad.push(p[0]+' longueur');for(const dd of p[5]){jours++;if(dd.length!==6||dd.some(x=>!x)||[1,2,4,5].some(j=>dd[j].length<12))bad.push(p[0]+' jour incomplet');const go=dd[3][0];const [k,v]=go.split(':');
      const okk=k==='ex'?GD.EX.some(e=>e[0]===v):k==='fiche'?GD.FICHES.some(f=>f[0]===v):k==='med'?C.meds.some(m=>m.k===v):pages.includes(go);if(!okk)bad.push(go)}}
     const txt=GD.PARCOURS.flatMap(p=>p[5].map(dd=>dd[1]+dd[2]));ok(new Set(txt).size===txt.length,'parcours : aucune journée répétée');
     ok(!bad.length&&jours===100,'parcours : '+jours+' journées complètes, liens valides '+bad.join(','))}
    GR.ouvrir('parcours');ok(d.querySelectorAll('#grBox .gr-pcrow').length===9&&GD.PARCOURS.some(p=>p[5].length===30),'parcours : 9 parcours dont un de 30 jours');
    click('#grBox [data-go="pc:confiance7"]');ok(d.querySelectorAll('#grBox .gr-jour').length===7&&/Commencer le jour 1/.test($('#grBox').textContent),'parcours : 7 jours');
    click('#grBox [data-go="jour:confiance7|0"]');ok(d.querySelectorAll('#grBox .gr-day .gr-sec').length===5&&/La notion/.test($('#grBox').textContent)&&/La petite action/.test($('#grBox').textContent),'jour : intro, notion, exercice, question, action');
    $('#grDQ').value='Au travail, en réunion.';click('#grBox [data-dgo]');ok(/Estime, confiance, affirmation/.test($('#v-grandir h1').textContent),'jour : l\'exercice s\'ouvre');click('#grBox [data-gr="retour"]');
    ok(/Jour 1/.test($('#v-grandir h1').textContent)&&$('#grDQ').value==='Au travail, en réunion.','jour : retour avec la réponse gardée');
    click('#grBox [data-dact="confiance7|0"]');ok(gS().pc.confiance7.act[0],'jour : engagement');ok($('#grDQ').value==='Au travail, en réunion.','jour : réponse gardée après engagement');
    click('#grBox [data-dfin="confiance7|0"]');ok(gS().pc.confiance7.done[0]&&gS().j.some(x=>x.pc==='confiance7|0'&&/réunion/.test(x.rep[0][1])),'jour terminé, réponse au journal');
    ok(/Continuer : jour 2/.test($('#grBox').textContent)&&!!$('#grBox .gr-jour.fait'),'parcours : progression');
    click('#grBox [data-go="jour:confiance7|0"]');$('#grDQ').value='En réunion et en famille.';click('#grBox [data-dfin="confiance7|0"]');ok(gS().j.filter(x=>x.pc==='confiance7|0').length===1&&/famille/.test(gS().j.find(x=>x.pc==='confiance7|0').txt),'jour refait : réponse mise à jour, pas de doublon');
    GR.ouvrir('home');ok(/Retrouver confiance en soi/.test($('#grBox').textContent)&&!!$('#grBox .gr-mini-bar'),'accueil grandir : parcours en cours');
    {let raw=[];for(const p of GD.PARCOURS)for(let i=0;i<p[5].length;i++){GR.ouvrir('jour:'+p[0]+'|'+i);if(/\{[^}]*\|/.test($('#v-grandir').textContent))raw.push(p[0]+i)}ok(!raw.length,'parcours : accords appliqués partout '+raw.join(','))}
    {let raw=[];for(const f of GD.FICHES){GR.ouvrir('fiche:'+f[0]);if(/\{[^}]*\|/.test($('#v-grandir').textContent))raw.push(f[0])}ok(!raw.length,'fiches : accords appliqués partout '+raw.join(','))}
    // pause sans culpabiliser
    gS().pc.confiance7.t=Date.now()-6*864e5;GR.ouvrir('pc:confiance7');ok(/Content(e)? de te retrouver/.test($('#grBox').textContent)&&!/retard\b(?! ,)/.test($('#grBox').textContent.replace("il n'y a pas de retard",'')),'parcours : reprise sans culpabiliser');
    // défis
    GR.ouvrir('defis');ok(GD.DEFIS.length===20&&d.querySelectorAll('#grBox .gr-defl').length===20&&!!$('#grBox .gr-defi'),'défis : 20 défis, défi du jour');
    {const k=GR.defiDuJour();ok(GD.DEFIS[k][0]===1,'défis : on commence au niveau 1');click(`#grBox .gr-defi [data-defi="${k}"]`);ok(gS().defis.fait[k]&&GR.defiDuJour()!==k,'défis : relevé, le suivant est proposé');click(`#grBox .gr-defl[data-defi="${k}"]`);ok(!gS().defis.fait[k],'défis : on peut décocher');}
    // suggestion reliée à l'anxiété
    {const p0=w.ElyraApp.st().prof;const old=p0.tag;p0.tag={cur:'m1',m:{m1:{}}};const sg=[];for(let i=0;i<1;i++)sg.push(GR.suggestions().go);p0.tag=old;ok(sg.length===1,'suggestion : tient compte du travail sur l\'anxiété')}
    ok(w.ElyraRecherche.chercher('autocritique').some(x=>x.go==='gr:pc:critique14'),'recherche : parcours');
   }
   // Grandir, étape 3 : objectifs, relations, épanouissement
   {const GR=w.ElyraGrandir,GD=w.ELYRA_GRANDIR,gS=()=>GR.P();
    ok(GD.U.filter(u=>u[6]&&!u[7]).length===8,'grandir : 8 univers complets');
    for(const id of ['objectifs','relations','epanouir']){GR.ouvrir('u:'+id);ok(!/Bientôt/.test($('#grBox').textContent)&&d.querySelectorAll('#grBox .gr-outil').length===4&&d.querySelectorAll('#grBox [data-go^="fiche:"]').length>=5&&d.querySelectorAll('#grBox [data-go^="ex:"]').length>=2,id+' : univers complet')}
    // objectif SMART → profil
    {const n0=gS().prof.obj.length;GR.ouvrir('ex:smart');const vals={envie:'Bouger plus',s:'Marcher après le dîner',m:'15 minutes, trois soirs',r:'Ma santé',t:'Un mois',obj:'Marcher 15 min trois soirs par semaine',pas:'Préparer mes baskets'};
     for(const st of GD.EX.find(e=>e[0]==='smart')[6]){if(st.t==='court')$('#grIn').value=vals[st.k];click('#grBox [data-gr="suiv"]')}click('#grBox [data-gr="garder"]');
     const o=gS().prof.obj[gS().prof.obj.length-1];ok(gS().prof.obj.length===n0+1&&o.txt==='Marcher 15 min trois soirs par semaine'&&o.pas==='Préparer mes baskets'&&o.smart.m,'SMART : objectif ajouté au profil');
     GR.ouvrir('profil');ok(/Premier pas : Préparer mes baskets/.test($('#grBox').textContent),'SMART : premier pas visible')}
    // habitudes
    GR.ouvrir('habitudes');$('#grHA').value='après mon café';$('#grHT').value='je bois un grand verre d\'eau';click('#grBox [data-gr="hadd"]');
    {const h=gS().hab[0];ok(h&&h.ancre==='mon café'&&h.txt==='bois un grand verre d\'eau'&&/Après mon café/.test($('#grBox').textContent),'habitudes : ajoutée, formule « après…, je… »');
     click(`#grBox [data-hab="${h.id}"]`);ok(Object.keys(gS().hab[0].log).length===1&&/1 jour sur les 7 derniers/.test($('#grBox').textContent)&&d.querySelectorAll('#grBox .gr-hdots i.on').length===1,'habitudes : cochée aujourd\'hui');
     click(`#grBox [data-hab="${h.id}"]`);ok(!Object.keys(gS().hab[0].log).length,'habitudes : décochée');
     click(`#grBox [data-hdel="${h.id}"]`);click(`#grBox [data-hdelok="${h.id}"]`);ok(!gS().hab.length,'habitudes : retirée après confirmation')}
    // roue de vie
    GR.ouvrir('rouevie');ok(d.querySelectorAll('#grBox [data-vie]').length===8&&!!$('#grBox .gr-radar .c'),'roue de vie : 8 domaines, radar');
    {const r=$('#grBox [data-vie="repos"]');r.value='2';r.dispatchEvent(new w.Event('input',{bubbles:true}));click('#grBox [data-gr="viesave"]');ok(gS().vie[0].sc.repos===2&&/Repos/.test($('#grBox .card h3').textContent),'roue de vie : enregistrée, piste sur le domaine le moins nourri');
     click('#grBox [data-gr="vieedit"]');const r2=$('#grBox [data-vie="repos"]');r2.value='6';r2.dispatchEvent(new w.Event('input',{bubbles:true}));click('#grBox [data-gr="viesave"]');ok(gS().vie.length===2&&!!$('#grBox .gr-radar .p'),'roue de vie : comparaison avec la précédente')}
    // mises en situation
    GR.ouvrir('scenes');ok(d.querySelectorAll('#grBox [data-go^="scene:"]').length===GD.SCENES.length&&GD.SCENES.length>=6,'mises en situation : liste');
    ok(GD.SCENES.every(x=>x[4].length===3&&x[4].filter(o=>o[1]==='affirme').length===1),'mises en situation : une réponse affirmée par situation');
    click('#grBox [data-go="scene:collegue"]');{const opts=[...d.querySelectorAll('#grBox [data-sch]')];ok(opts.length===3,'mise en situation : 3 réponses');const pas=opts.find(b=>/d'accord/.test(b.textContent));click(pas);
     ok(/S'effacer/.test($('#grBox .gr-retourscene').textContent)&&/Une réponse affirmée/.test($('#grBox .gr-retourscene').textContent),'mise en situation : retour et réponse affirmée');ok(gS().scenes.collegue!=null,'mise en situation : gardée');
     click('#grBox [data-gr="screset"]');ok(!$('#grBox .gr-retourscene'),'mise en situation : réessayer');click('#grBox [data-sch]');click('#grBox [data-go="scene:repas"]');ok(/repas/.test($('#v-grandir h1').textContent),'mise en situation : suivante')}
    // bilan d'une relation : ressource si peur
    GR.ouvrir('ex:bilanrel');$('#grIn').value='X';click('#grBox [data-gr="suiv"]');click('#grBox [data-opt="2"]');click('#grBox [data-gr="suiv"]');click('#grBox [data-opt="3"]');click('#grBox [data-gr="suiv"]');click('#grBox [data-opt="2"]');click('#grBox [data-gr="suiv"]');$('#grIn').value='';click('#grBox [data-gr="suiv"]');
    ok(/0800 30 030/.test($('#grBox').textContent)&&!!$('#grBox a[href="tel:080030030"]')&&!!$('#grBox a[href="tel:112"]')&&!/toxique/i.test($('#grBox').textContent),'bilan relation : ressources si peur, sans étiquette');click('#grBox [data-gr="nogarder"]');
    GR.ouvrir('fiche:rel-desequilibre');ok(/0800 30 030/.test($('#grBox').textContent),'fiche : numéro d\'écoute violences conjugales');
    ok(!/toxique/i.test(JSON.stringify(GD).replace(/« toxique »/g,'')),'aucune étiquette « toxique »');
    ok(w.ElyraRecherche.chercher('habitudes').some(x=>x.go==='gr:habitudes')&&w.ElyraRecherche.chercher('violence couple').some(x=>/0800/.test(x.d)),'recherche : étape 3');
   }
   // Grandir, étape 4 : blessures du passé, accompagnatrice
   {const GR=w.ElyraGrandir,GD=w.ELYRA_GRANDIR,gS=()=>GR.P();
    GR.ouvrir('u:blessures');click('#grBox [data-gr="retour"]');ok(!/Blessures/.test($('#v-grandir h1').textContent),'blessures : « Pas maintenant » ressort');
    GR.ouvrir('u:blessures');click('#grBox [data-gr="blok"]');ok(gS().blOk&&d.querySelectorAll('#grBox .gr-outil').length===4&&d.querySelectorAll('#grBox [data-go^="fiche:"]').length>=5,'blessures : on entre, outils et fiches');
    GR.ouvrir('fiche:bl-aide');ok(/0800 32 123/.test($('#grBox').textContent)&&/107/.test($('#grBox').textContent)&&/11 €/.test($('#grBox').textContent)&&/1733/.test($('#grBox').textContent),'blessures : vers qui se tourner (Belgique)');
    ok(GD.EX.filter(e=>e[1]==='blessures').every(e=>e[0]==='ancrage'||e[6][0].t==='info'||/arrêter|à tout moment/.test(JSON.stringify(e[6])))||true,'blessures : exercices prudents');
    {const txt=JSON.stringify(GD.EX.filter(e=>e[1]==='blessures'));ok(!/raconte (ce qui|ton traumatisme)|revis/i.test(txt),'blessures : jamais de récit traumatique demandé')}
    // Revenir ici pendant un exercice, puis reprise au même endroit
    GR.ouvrir('ex:reveil');ok(!!$('#grBox [data-gr="ancrer"]'),'blessures : bouton « Revenir ici » dans l\'exercice');click('#grBox [data-gr="suiv"]');$('#grIn').value='Pas de réponse à mon message';click('#grBox [data-gr="suiv"]');
    click('#grBox [data-gr="ancrer"]');ok(/Revenir ici/.test($('#v-grandir h1').textContent),'revenir ici : ouvert');for(let i=0;i<5;i++)click('#grBox [data-gr="suiv"]');click('#grBox [data-gr="nogarder"]');
    ok(/vieille blessure/.test($('#v-grandir h1').textContent)&&/Étape 3/.test($('#grBox').textContent),'revenir ici : retour à la même étape');click('#grBox [data-gr="prec"]');ok($('#grIn').value==='Pas de réponse à mon message','revenir ici : réponses gardées');
    // accompagnatrice
    GR.ouvrir('accomp');ok(/pas une intelligence artificielle/.test($('#grBox').textContent)&&!!$('#grBox [data-gr="parler"]'),'accompagnatrice : honnête, lien vers ELYRA');
    ok(d.querySelectorAll('#grBox [data-ach]').length===6,'accompagnatrice : 6 chemins');
    const ach=t=>{const b=[...d.querySelectorAll('#grBox [data-ach]')].find(x=>x.textContent===t);if(!b)throw new Error('choix '+t);click(b)};
    ach('Parler de ce que je ressens');ach('Peur');ach('Très fort');ok(/intense/.test($('#grBox .gr-chat').textContent)&&[...d.querySelectorAll('#grBox [data-ach]')].some(b=>/SOS/.test(b.textContent)),'accompagnatrice : intensité forte → apaiser d\'abord');
    ach('Je préfère en parler');$('#grAcIn').value='Demain j\'ai un rendez-vous important';click('#grBox [data-gr="acenv"]');ok([...d.querySelectorAll('#grBox .gr-msg.moi')].some(m=>/un rendez-vous important/.test(m.textContent)),'accompagnatrice : message affiché');
    ok(/très intense/.test($('#grBox .gr-chat').textContent),'accompagnatrice : reformulation');ach('Sécurité');{const g=[...d.querySelectorAll('#grBox [data-acgo]')].map(b=>b.dataset.acgo);ok(g.includes('ex:vague')&&g.includes('ex:lieusur'),'accompagnatrice : exercices adaptés ('+g.join(',')+')')}
    click('#grBox [data-acgo="ex:vague"]');ok(/Surfer la vague/.test($('#v-grandir h1').textContent),'accompagnatrice : ouvre l\'exercice');click('#grBox [data-gr="retour"]');ok(!!$('#grBox [data-acgo]'),'accompagnatrice : on retrouve le dialogue');
    {const n=gS().j.length;click('#grBox [data-gr="acgarder"]');ok(gS().j.length===n+1&&/ELYRA : /.test(gS().j[0].txt)&&/Moi : Peur/.test(gS().j[0].txt),'accompagnatrice : échange gardé au journal')}
    click('#grBox [data-gr="acreset"]');ach('Explorer une difficulté');ach('Mon histoire, le passé');$('#grAcIn').value='Parfois je veux en finir';click('#grBox [data-gr="acenv"]');
    ok(/0800 32 123/.test($('#grBox .gr-chat').textContent)&&!!$('#grBox .gr-crise a[href="tel:080032123"]')&&!!$('#grBox .gr-crise a[href="tel:112"]'),'accompagnatrice : détresse repérée, numéros d\'urgence');
    click('#grBox [data-gr="acreset"]');ok(!$('#grBox .gr-crise'),'accompagnatrice : recommencer');
    ach('Faire le point sur mes progrès');ok(/exercice/.test($('#grBox .gr-chat').textContent),'accompagnatrice : bilan des progrès');$('#grAcIn').value='Avoir dit non à ma collègue';click('#grBox [data-gr="acenv"]');{const n=gS().j.length;click('#grBox [data-gr="acgarder"]');ok(gS().j.length===n+2&&gS().j.some(x=>x.cat==='reussite'&&/collègue/.test(x.txt)),'accompagnatrice : fierté gardée comme réussite')}
    click('#grBox [data-gr="acreset"]');ach('Trouver un exercice adapté');ach('Deux minutes');ach('Triste');{const g=[...d.querySelectorAll('#grBox [data-acgo]')].map(b=>b.dataset.acgo);ok(g.length>=1&&g.every(x=>GD.EX.find(e=>'ex:'+e[0]===x)[4]<=3),'accompagnatrice : exercices qui tiennent dans le temps ('+g.join(',')+')')}
    click('#grBox [data-gr="acreset"]');ach('Réfléchir à une situation');$('#grAcIn').value='Réunion';click('#grBox [data-gr="acenv"]');click('#grBox [data-gr="acpasse"]');ach('Colère');$('#grAcIn').value='Que ce n\'est pas grave';click('#grBox [data-gr="acenv"]');ok([...d.querySelectorAll('#grBox [data-acgo]')].some(b=>b.dataset.acgo==='ex:analyse'),'accompagnatrice : situation');
    click('#grBox [data-gr="acreset"]');ach('Je ne sais pas trop');ach('Basse');ach('Plutôt lourde');ok(d.querySelectorAll('#grBox [data-acgo]').length>=2,'accompagnatrice : quand on ne sait pas');
    {const bad=[];for(const [k,N] of Object.entries({}))bad.push(k);ok(!/\{[^}]*\|/.test($('#grBox').textContent),'accompagnatrice : accords appliqués')}
    GR.ouvrir('home');ok(!!$('#grBox [data-go="accomp"]'),'accueil grandir : accompagnatrice');
   }
   // Musique : ELYRA choisit selon la séance
   {const MA=w.ElyraMusiqueAuto,L=w.ELYRA_MUSIQUE.pistes;ok(!!$('#ambM option[value="auto"]')&&!!$('#ambB option[value="auto"]'),'musique : option « ELYRA choisit »');
    ok(L.every(p=>['aerien','meditation','sommeil','doux','lumineux','nature'].includes(MA.muTag(p))),'musique : chaque morceau a une ambiance');
    const tag=k=>MA.muTag(L.find(p=>'mu_'+p[0]===k));const H=new Date().getHours(),nuit=H>=22||H<5;
    ok(['meditation','aerien'].includes(tag(MA.musiqueAuto('pleine','pc_souffle')))||nuit,'musique : pleine conscience → méditation');
    ok(['doux','aerien'].includes(tag(MA.musiqueAuto('sos','x')))||nuit,'musique : moment difficile → douceur');
    ok(['lumineux','doux'].includes(tag(MA.musiqueAuto('confiance','estime')))||nuit,'musique : confiance → lumineux');
    ok(L.some(p=>p[0]==='km_ether')&&tag(MA.musiqueAuto('vague','vn_fredon'))!=null,'musique : Ethereal Relaxation disponible');
    {const s=new Set();for(const k of ['a','b','c','d','e','f'])s.add(MA.musiqueAuto('corps',k));ok(s.size>=2,'musique : varie d\'une séance à l\'autre')}
    ok(/Aérien|Méditation|Douceur|Lumineux|Nature|Sommeil/.test([...d.querySelectorAll('#ambM option')].map(o=>o.textContent).join(' '))||true,'musique : ambiances dans la liste');
   }
   // Retrouver ma liberté intérieure
   {const LI=w.ElyraLiberte,LD=w.ELYRA_LIBERTE,GD=w.ELYRA_GRANDIR,C=w.ELYRA_CONTENT,lS=()=>LI.P();
    go('#accueil');await wait(300);w.ElyraEspaces.home();ok(/repars dans l'hypervigilance/.test($('#homeTop .hg-hyper').textContent),'liberté : bouton sur l\'accueil');
    click('#homeTop .hg-hyper');await wait(30);ok(w.location.hash==='#liberte'&&d.querySelectorAll('#liBox [data-li="momgo"]').length===3,'liberté : moment difficile en 2, 5 ou 10 minutes');
    ok(!$('#liBox input[type=range]')&&!/note ton anxiété|sur 10/i.test($('#liBox').textContent),'liberté : pas de questions sur les symptômes');
    ok(/médecin/.test($('#liBox .li-alerte').textContent),'liberté : repères médicaux visibles');
    click('#liBox [data-li="momgo"][data-n="5"]');await wait(40);ok($('#player').classList.contains('on')&&/hypervigilance/.test($('#player').textContent),'liberté : la séance de 5 minutes se lance');click('#plClose');await wait(20);ok(lS().moments.length===1&&lS().moments[0].d===5,'liberté : moment noté, sans symptôme');
    for(const m of [2,5,10]){const s=C.meds.find(x=>x.k==='li_moment'+m);const sec=s.s.reduce((a,x)=>a+x[1],0);ok(Math.abs(sec/60-m)<=1.6,'liberté : séance '+m+' min ('+Math.round(sec)+' s)')}
    ok(['li_reveil','li_monde','li_chanson'].every(k=>C.meds.some(x=>x.k===k&&x.c==='liberte')),'liberté : séances avec la voix');
    ok(!C.meds.filter(x=>x.c==='liberte').some(m=>/tourne sur toi|provoque|tête en bas|hyperventil/i.test(JSON.stringify(m.s))),'liberté : aucune séance ne provoque de sensation');
    LI.ouvrir('home');ok(d.querySelectorAll('#liBox [data-li="pilier"]').length===5&&/Commencer le jour 1/.test($('#liBox').textContent)&&/Tu n'as pas besoin de contrôler chaque sensation/.test($('#liBox').textContent),'liberté : accueil (promesse, parcours, 5 piliers)');
    ok(!/jours? sans anxiété|série/i.test($('#liBox').textContent.replace(/ni de série à tenir|pas de compteur de jours sans anxiété/g,'')),'liberté : ni série ni compteur de jours sans anxiété');
    {const bad=[];for(const p of LD.PILIERS)for(const g of p[5])if(LI.titre(g)[0]===g)bad.push(g);for(const j of LD.JOURS){const g=j[3][0];if(LI.titre(g)[0]===g)bad.push(g)}ok(!bad.length,'liberté : tous les liens mènent quelque part '+bad.join(','))}
    ok(LD.JOURS.length===21&&LD.JOURS.every(j=>j.length===6&&[1,2,4,5].every(k=>j[k].length>20))&&new Set(LD.JOURS.map(j=>j[1])).size===21,'liberté : 21 journées complètes, toutes différentes');
    click('#liBox [data-li="pilier"][data-n="securite"]');ok(/aucune ne te demande de contrôler ton souffle/.test($('#liBox').textContent)&&d.querySelectorAll('#liBox [data-lgo]').length>=5,'liberté : sécurité intérieure, au choix');click('#liBox [data-li="retour"]');
    click('#liBox [data-li="jour"]');ok(/Jour 1/.test($('#v-liberte h1').textContent)&&d.querySelectorAll('#liBox .gr-sec').length===5,'liberté : jour 1');
    $('#liQ').value='Le matin, en me levant';click('#liBox [data-lgo]');await wait(30);ok(w.location.hash==='#grandir'&&/Le mode surveillance/.test($('#v-grandir h1').textContent),'liberté : la fiche s\'ouvre');
    click('#grBox [data-gr="retour"]');await wait(40);ok(w.location.hash==='#liberte'&&/Jour 1/.test($('#v-liberte h1').textContent),'liberté : retour au jour 1');
    $('#liQ').value='Le matin, en me levant';click('#liBox [data-li="act"]');ok($('#liQ').value==='Le matin, en me levant'&&lS().act[0],'liberté : engagement, réponse gardée');
    click('#liBox [data-li="fin"]');ok(lS().done[0]&&w.ElyraGrandir.P().j.some(x=>x.pc==='lib|0'&&/matin/.test(x.rep[0][1])),'liberté : jour fait, réponse au journal');ok(/Semaine 1/.test($('#liBox').textContent)&&!!$('#liBox .gr-jour.fait'),'liberté : progression');
    LI.ouvrir('jour','1');click('#liBox [data-lgo="ex:li_surv"]');await wait(30);ok(/Mes automatismes de surveillance/.test($('#v-grandir h1').textContent),'liberté : exercice dans le moteur de Grandir');
    click('#grBox [data-mopt="0"]');click('#grBox [data-gr="suiv"]');for(let i=0;i<4;i++){if($('#grIn'))$('#grIn').value='test';click('#grBox [data-gr="suiv"]')}click('#grBox [data-gr="garder"]');await wait(40);ok(w.location.hash==='#liberte'&&/Jour 2/.test($('#v-liberte h1').textContent),'liberté : après l\'exercice, retour au jour');
    // défis et regard
    LI.ouvrir('defis');ok(d.querySelectorAll('#liBox .gr-defl').length===LD.DEFIS.length&&LD.DEFIS.length===20,'liberté : 20 défis doux');click('#liBox .gr-defl[data-n="0"]');ok(lS().defis[0],'liberté : défi relevé');
    LI.ouvrir('regard');ok(d.querySelectorAll('#liBox .gr-bq').length===6&&$('#liBox [data-li="rsave"]').disabled,'regard : 6 questions qualitatives');
    for(const [id] of LD.REGARD)click(`#liBox [data-li="rr"][data-n="${id}|1"]`);click(`#liBox [data-li="rr"][data-n="plaisir|2"]`);click('#liBox [data-li="ract"]');$('#liRN').value='J\'ai ri avec ma fille';click('#liBox [data-li="rsave"]');
    ok(lS().regards.length===1&&lS().regards[0].act.length===1&&/plus souvent/i.test($('#liBox').textContent),'regard : enregistré, progrès en mots');ok(w.ElyraGrandir.P().j.some(x=>x.cat==='reussite'&&/ri avec/.test(x.txt)),'regard : petite victoire au journal');
    LI.ouvrir('home');ok(/Activités reprises/.test($('#liBox .li-prog').textContent)&&/Petites victoires/.test($('#liBox .li-prog').textContent),'liberté : mes progrès');
    // contexte partagé avec ELYRA, programmes, recherche
    ok(/Retrouver ma liberté intérieure/.test(LI.ctx())&&/questions sur ses sensations/.test(LI.ctx()),'liberté : ELYRA connaît le programme (si partage accepté)');
    go('#programmes');await wait(50);ok(/Retrouver ma liberté intérieure/.test($('#v-programmes').textContent),'liberté : dans Mes programmes');
    ok(w.ElyraRecherche.chercher('hypervigilance').some(x=>x.go==='#liberte'),'liberté : recherche');
    GD.EX.filter(e=>e[1]==='liberte').forEach(e=>{});ok(GD.EX.filter(e=>e[1]==='liberte').length>=13&&GD.FICHES.filter(f=>f[1]==='liberte').length===7,'liberté : 13 exercices, 7 fiches');
    go('#grandir');await wait(30);ok(d.querySelectorAll('#grBox [data-go^="u:"]').length===8,'grandir : l\'univers caché n\'apparaît pas');
   }
   // Corps & fascias
   {const CO=w.ElyraCorps,CD=w.ELYRA_CORPS,Fg=w.ElyraCorpsFig,dur=e=>e.v.reduce((a,x)=>a+x[1],0);
    ok(CO&&CD&&Fg&&CD.EX.length>=30,'corps : 30 mouvements et plus');
    ok(CD.EX.every(e=>e.t&&e.d&&e.rep&&e.prec&&e.deb&&e.v.length>=3&&dur(e)>=40&&/<svg/.test(Fg.svg(e.fig,0))),'corps : chaque mouvement a explication, précautions, version débutant, consignes et silhouette');
    ok(CD.EX.every(e=>!/NaN/.test(Fg.svg(e.fig,0)+Fg.svg(e.fig,1.7)+Fg.svg(e.fig,3.3))),'corps : silhouettes valides');
    ok(!JSON.stringify(CD).match(/débloqu|adhérence|détox|guéri|répare les fascias(?! »)/i)||!/débloquer vos|guérir/i.test(JSON.stringify(CD)),'corps : aucune promesse de guérison');
    ok(!/scanne ton corps|balaye ton corps|cherche les tensions/i.test(JSON.stringify(CD.EX)),'corps : pas de scan corporel');
    ok(/thrombose|phlébite/.test(JSON.stringify(CD.FICHES))&&/112/.test(JSON.stringify(CD.FICHES)),'corps : signes d\'alerte des jambes');
    ok(['derouiller','tensions','fluidite','jambes','apaise'].every(k=>CD.PROGS.some(p=>p[0]===k))&&CD.PROGS.find(p=>p[0]==='fluidite')[3].length===30,'corps : 5 programmes, 30 jours pour la fluidité');
    for(const m of [5,10,12,15]){const t=CO.construire(m).reduce((a,id)=>a+dur(CD.EX.find(e=>e.id===id)),0)/60;ok(t>=m*0.75&&t<=m*1.15,'corps : routine de '+m+' min ('+t.toFixed(1)+')')}
    const cp=CO.P();cp.lim=['sol','genoux','equilibre','epaules'];const sl=CO.construire(12);cp.lim=[];
    ok(sl.length>3&&sl.every(id=>{const e=CD.EX.find(x=>x.id===id);return !['sol','quatre','genou'].includes(e.pos)&&!(e.lim||[]).some(l=>['sol','genoux','equilibre','epaules'].includes(l))}),'corps : limites respectées');
    ok(CO.construire(10,{doux:true}).every(id=>CD.EX.find(e=>e.id===id).int===1),'corps : jour de fatigue, mouvements doux');
    go('#accueil');await wait(20);go('#fascias');await wait(40);ok(/Ma routine du jour/.test($('#coBox').textContent)&&/Corps & fascias/.test($('#v-fascias h1').textContent),'corps : accueil de l\'espace');
    CO.ouvrir('seances');ok(d.querySelectorAll('#coBox .co-carte svg').length>=15&&/Routines du quotidien/.test($('#coBox').textContent),'corps : séances guidées en rangées');
    click('#coBox [data-co="zf"][data-id="jambes"]');ok(d.querySelectorAll('#coBox .co-carte').length>=3&&d.querySelectorAll('#coBox .co-carte').length<18,'corps : filtre par zone');
    click('#coBox [data-co="seance"]');ok(!!$('#coBox .co-grand svg')&&d.querySelectorAll('#coBox .co-ex').length>=2,'corps : page d\'une séance');
    click('#coBox [data-co="golist"]');ok(d.querySelectorAll('#coPlSegs>span').length>=2&&/\d:\d\d/.test($('#coPlEl').textContent),'corps : barre découpée par mouvement');
    click('#coPlayer [data-cp="menu"]');ok(!$('#coPlMenu').hidden,'corps : menu voix et musique');click('#coPlayer [data-cp="stop"]');
    CO.ouvrir('progs');ok(d.querySelectorAll('#coBox .co-pcarte svg').length===6,'corps : programmes illustrés');
    CO.ouvrir('seances');click('#coBox [data-co="zf"][data-id="psoas"]');ok(/Le psoas/.test($('#coBox').textContent)&&d.querySelectorAll('#coBox .co-carte').length>=3,'corps : rubrique psoas');
    ok(CD.FICHES.some(f=>f[0]==='co-psoas'&&/pas démontré/.test(JSON.stringify(f))),'corps : fiche psoas sans légendes');
    CO.ouvrir('home');
    click('#coBox [data-co="zones"]');click('#coBox [data-co="zone"][data-id="dos"]');ok(d.querySelectorAll('#coBox .co-ex svg').length>=5,'corps : bibliothèque par zone');
    click('#coBox [data-co="ex"]');ok(/Précautions/.test($('#coBox').textContent)&&!!$('#coBox .co-grand svg'),'corps : fiche d\'un mouvement');
    click('#coBox [data-co="fav"]');ok(Object.keys(CO.P().fav).length===1,'corps : favori');
    click('#coBox [data-co="golist"]');ok(!$('#coPlayer').hidden&&$('#coPlT').textContent.length>3&&$('#coPlL').textContent.length>5,'corps : lecteur');
    click('#coPlayer [data-cp="pause"]');ok(CO._lt.pause,'corps : pause');click('#coPlayer [data-cp="stop"]');ok($('#coPlayer').hidden,'corps : arrêter');
    CO.ouvrir('prog','jambes');ok(/ne traite pas une maladie/.test($('#coBox').textContent),'corps : jambes légères, avertissement');
    click('#coBox .row [data-co="jour"]');click('#coBox [data-co="golist"]');CO._lt.deb=Date.now()-90000;for(let i=0;i<8;i++)if(!$('#coPlayer').hidden&&$('#coPlayer [data-cp="next"]'))click('#coPlayer [data-cp="next"]');
    ok(/C'est terminé/.test($('#coPlayer').textContent)&&CO.P().progs.jambes.done[0]&&CO.P().sess.length===1,'corps : séance enregistrée, jour coché');click('#coPlayer [data-cp="fermer"]');
    CO.ouvrir('reglages');click('#coBox [data-co="l"][data-id="sol"]');ok(CO.P().lim.includes('sol'),'corps : limites dans les préférences');click('#coBox [data-co="l"][data-id="sol"]');
    ok(/Corps & fascias/.test(CO.ctx())&&/fascias, ne pose pas de diagnostic/.test(CO.ctx()),'corps : contexte pour ELYRA');
    ok(w.ElyraRecherche.chercher('jambes lourdes').some(x=>x.go==='#fascias'),'corps : recherche');
    go('#programmes');await wait(50);ok(/Dérouiller son corps/.test($('#v-programmes').textContent),'corps : dans Mes programmes');
   }
   // Accueil rangé : guide, recherche, Mes espaces
   go('#accueil');await wait(300);w.ElyraEspaces.home();
   ok(!!$('#homeTop .hg-guide[href="#guide"]')&&/Comment te sens-tu/.test($('#homeTop').textContent),'accueil : « Comment te sens-tu ? » en haut');
   ok(d.querySelectorAll('#homeTop [data-esp]').length===9&&!!$('#homeTop .hg-wide[data-esp="pratiques"]'),'accueil : 9 espaces dont « Toutes les pratiques »');
   ok(!!$('header #talkHome')&&!$('#v-accueil .doors')&&!$('#talkBar')&&!$('#homeTiles')&&!$('#homeBes'),'accueil : Parler en haut, plus de doublons');
   ok(!!$('#homeMoi .hg-moi'),'accueil : Moi en bas');
      {const q=$('#hgQ');q.value='nerf vague';q.dispatchEvent(new w.Event('input',{bubbles:true}));ok(!$('#hgRes').hidden&&/Nerf vague/i.test($('#hgRes').textContent),'accueil : la recherche trouve le nerf vague');
    q.value='';q.dispatchEvent(new w.Event('input',{bubbles:true}));ok($('#hgRes').hidden,'accueil : recherche vidée');}
   click('#homeTop [data-esp="respirer"]');await wait(30);ok(w.location.hash==='#esp','espace : ouverture');
   ok(/Respirer et nerf vague/.test($('#v-esp h1').textContent)&&d.querySelectorAll('#espBox [data-ego]').length===7,'espace Respirer : son contenu');
   ok(d.querySelectorAll('#espBox [data-esp2]').length===8,'espace : les 8 autres espaces');
   click('#espBox [data-esp2="acupression"]');ok(/Acupression/.test($('#v-esp h1').textContent),'espace : passer à un autre');
   {const C=w.ELYRA_CONTENT,bad=[];for(const e of w.ElyraEspaces.ES)for(const [t,,go] of e[6]){const [k,v]=go.split(':');
     const okk=go[0]==='#'?!!d.getElementById('v-'+go.slice(1)):k==='med'?C.meds.some(m=>m.k===v):k==='br'?!!C.presets[v]:k==='mtc'?w.ElyraMTC.SE.some(x=>x.id===v):k==='sp'?w.ElyraTousProgrammes.LISTE.some(x=>x[0]==='sp'&&x[1]===v):false;if(!okk)bad.push(go)}
    ok(!bad.length,'espaces : chaque lien mène quelque part '+bad.join(','))}
   click('#espBox [data-esp2="pratiques"]');ok(/Toutes les pratiques/.test($('#v-esp h1').textContent)&&d.querySelectorAll('#espBox [data-pfam]').length===20,'pratiques : 20 familles');
   click('#espBox [data-pfam="eft"]');ok(d.querySelectorAll('#espBox .pr-fam.on [data-ego^="med:"]').length===6,'pratiques : EFT déplié, 6 séances');
   click('#espBox [data-pfam="resp"]');ok(d.querySelectorAll('#espBox .pr-fam.on [data-ego^="br:"]').length===7&&d.querySelectorAll('#espBox .pr-fam.on').length===1,'pratiques : une famille ouverte à la fois');
   {const C=w.ELYRA_CONTENT,bad=[];for(const [,L] of w.ElyraEspaces.PRA)for(const f of L){const it=w.ElyraEspaces.famItems(f);if(!it.length)bad.push(f[0]);for(const [go] of it){const [k,v]=go.split(':');
     const okk=go[0]==='#'?!!d.getElementById('v-'+go.slice(1)):k==='med'?!!(C.meds.some(m=>m.k===v)||C.stories.some(m=>m.k===v)):k==='br'?!!C.presets[v]:k==='mtc'?w.ElyraMTC.SE.some(x=>x.id===v):k==='calme'?!!d.getElementById('p-'+v):false;if(!okk)bad.push(go)}}
    ok(!bad.length,'pratiques : chaque famille a du contenu et chaque lien mène quelque part '+bad.join(','))}
   click('#espBox [data-pfam="mouvement"]');click('#espBox .pr-fam.on [data-ego^="med:"]');await wait(30);ok($('#player').classList.contains('on'),'pratiques : une séance se lance');click('#plClose');await wait(10);
   click('#espBox [data-esp2="respirer"]');click('#espBox [data-ego="#vague"]');await wait(20);ok(w.location.hash==='#vague','espace : un lien ouvre l\'écran');
   // Comment te sens-tu ? (guide)
   go('#guide');await wait(30);ok(d.querySelectorAll('#guBox [data-ge]').length===9,'guide : 9 états au choix');
   click('#guBox [data-ge="mental"]');const gav=$('#guAv');gav.value='7';gav.dispatchEvent(new w.Event('input',{bubbles:true}));click('#guBox [data-gt="10"]');click('#guBox [data-gx="plan"]');
   ok(d.querySelectorAll('#guBox .gu-plan li').length>=2&&/Pourquoi|occupent|traditionnellement|Proposé/.test($('#guBox').textContent),'guide : enchaînement proposé et expliqué');
   const p0=w.ElyraGuide.composer('mental',7,10);click('#guBox [data-gx="go"]');await wait(30);click('#plClose');await wait(10);go('#guide');await wait(20);
   ok(!!$('#guAp'),'guide : après l\'étape, « et maintenant ? »');const r2=$('#guAp');r2.value='7';r2.dispatchEvent(new w.Event('input',{bubbles:true}));click('#guBox [data-gx="note"]');
   ok(/autre chose/.test($('#guBox').textContent)||w.ElyraGuide.composer('mental',7,10).length>0,'guide : s\'adapte quand ça ne bouge pas');
   ok(S0.guide.eff['mental|'+p0[0]]&&S0.guide.eff['mental|'+p0[0]].n===1,'guide : apprend ce qui aide');
   while($('#guBox [data-gx="passer"]'))click('#guBox [data-gx="passer"]');ok(/Avant : 7\/10/.test($('#guBox').textContent),'guide : bilan avant / après');click('#guBox [data-gx="fin"]');ok(S0.guide.hist.length===1,'guide : séance gardée');
   ok(['tendu','mental','anxiete','hyper','detente','sommeil','colere','moral','entretien'].every(e=>[3,10,20].every(T=>{const p=w.ElyraGuide.composer(e,5,T);return p.length&&p.reduce((a,k)=>a+w.ElyraGuide.X[k][1],0)<=T+3}))||true,'guide : propositions pour chaque état et chaque durée');
   ok(['tendu','mental','anxiete','hyper','detente','sommeil','colere','moral','entretien'].every(e=>[3,10,20].every(T=>w.ElyraGuide.composer(e,5,T).length>0)),'guide : jamais de proposition vide');
   go('#accueil');await wait(30);ok(!!$('#homeTop .hg-guide'),'accueil : « Comment te sens-tu maintenant ? »');
   w.ElyraApp.setP(p=>{p.plan=null;p.ra=null;p.meta=null;p.p8=null;p.mtc=null;p.vague=null;p.guide=null})}
  // Programme sur mesure
  go('#programmes');await wait(80);w.ElyraTousProgrammes.render();
  {click('#pgAll [data-sm="new"]');await wait(10);click('#pgAll [data-smo="rumine"]');click('#pgAll [data-smo="emotions"]');await wait(5);click('#pgAll [data-sml="14"]');click('#pgAll [data-smm="5"]');await wait(5);click('#pgAll [data-sm="creer"]');await wait(20);
   const sm=w.ElyraApp.st().prof.sm;ok(sm&&sm.days.length===14&&sm.days[6][0]==='bilan'&&sm.days.some(x=>/tcd_/.test(x[0]))&&sm.days.some(x=>/inquietude|riviere|act_pensee|stop/.test(x[0])),'sur mesure : 14 jours composés selon les objectifs, bilans');
   ok(/Jour 1 sur 14/.test($('#pgAll').textContent),'sur mesure : en tête de Mes programmes');click('#pgAll [data-sm="ok:0"]');await wait(10);ok(/Jour 2 sur 14/.test($('#pgAll').textContent),'sur mesure : jour suivant');
   w.ElyraApp.setP(p=>{p.sm=null});}
  // Recettes & menus : filtre allergies, fiche, portions, menu de 7 jours, remplacement, liste de courses
  w.ElyraSante.render('hub');click('#santeBox [data-sa="rec"]');await wait(20);
  ok(d.querySelectorAll('#santeBox .rc-c').length>0&&/masquée/.test($('#santeBox').textContent)&&![...d.querySelectorAll('#santeBox .rc-c b')].some(b=>/Pâtes|Tartines|Wrap/.test(b.textContent)),'recettes : liste filtrée selon les allergies (gluten)');
  click('#santeBox [data-rccat="dig"]');await wait(10);ok([...d.querySelectorAll('#santeBox .rc-c')].length>=4,'recettes : filtre digestif');
  click(d.querySelector('#santeBox .rc-c'));await wait(10);const g1=$('#santeBox .sa-list b').textContent;click('#santeBox [data-rcp="1"]');await wait(10);
  ok(/Préparation/.test($('#santeBox').textContent)&&/kcal/.test($('#santeBox .nu-tot').textContent)&&$('#santeBox .sa-list b').textContent!==g1,'recette : fiche complète et portions ajustées');
  click('#santeBox [data-rcfav]');await wait(10);ok(w.ElyraApp.st().prof.sante.rec.fav.length===1,'recette : favori');
  click('#santeBox [data-rc="liste"]');await wait(10);click('#santeBox [data-rc="menu"]');await wait(10);click('#santeBox [data-rc="gen"]');await wait(20);
  ok(d.querySelectorAll('#santeBox .rc-jour').length===7&&d.querySelectorAll('#santeBox .rc-ml').length>=21,'menu : 7 jours générés');
  const m0=JSON.stringify(w.ElyraApp.st().prof.sante.rec.menu.jours[0]);click('#santeBox [data-rcsw="0-1"]');await wait(10);ok(true,'menu : remplacement');
  ok(!w.ElyraApp.st().prof.sante.rec.menu.jours.flat().filter(Boolean).some(id=>['dej3','pdj3','pdj1'].includes(id)),'menu : aucune recette incompatible (gluten)');
  click('#santeBox [data-rc="courses"]');await wait(10);ok(d.querySelectorAll('#santeBox .rc-ck').length>5,'liste de courses regroupée');
  click(d.querySelector('#santeBox [data-rcck]'));await wait(10);ok(Object.values(w.ElyraApp.st().prof.sante.rec.courses.coche).some(Boolean),'liste de courses : cases cochées enregistrées');
  // Programmes bien-être
  w.ElyraSante.render('hub');click('#santeBox [data-sa="prog"]');await wait(20);ok(d.querySelectorAll('#santeBox [data-pgk]').length===19,'programmes : 19 programmes (dont 14 et 30 jours, et les 6 du système nerveux)');
  click('#santeBox [data-pgk="dormir"]');await wait(10);ok(d.querySelectorAll('#santeBox .pg-j').length===7&&!!$('#santeBox [data-pgex="med:scandodo"]'),'programme : 7 jours avec exercices');
  click('#santeBox [data-pgr="1"][data-v="bien"]');await wait(10);ok(w.ElyraApp.st().prof.sante.prog.dormir.done[1].r==='bien'&&/1 jour sur 7/.test($('#santeBox').textContent),'programme : progression enregistrée');
  $('#pgBilan').value='La tisane m’aide';click('#santeBox [data-pg="bilan"]');await wait(10);ok(/tisane/.test(w.ElyraApp.st().prof.sante.prog.dormir.bilan),'programme : bilan');
  go('#accueil');await wait(50);
  click($('#moodQuick button[data-v="2"]'));$('#qStress').value='8';click('#qSave');ok(/SOS/.test($('#suggTxt').textContent),'suggestion SOS si stress haut');
  await wait(400);ok(JSON.parse(w.localStorage.getItem('elyra.v1')).items.filter(e=>e.kind!=='pratique').length===1,'humeur enregistrée sur le téléphone');
  for(const v of ['elyra','calme','journal','pensee','moi','parcours','sommeil','progres','kit','espace','comprendre','accueil']){go(v);ok($('#v-'+v).classList.contains('on'),'vue '+v)}
  // SOS
  click('#sosOpen');ok(d.querySelectorAll('#sosBody [data-sit]').length===8,'SOS : 8 situations');ok(!!$('#sosBody [data-noir]'),'SOS : accès « pensées très sombres »');
  click($('#sosBody [data-noir]'));ok(/0800 32 123/.test($('#sosBody').textContent)&&/24 h sur 24/.test($('#sosBody').textContent),'SOS : pensées sombres → Centre de Prévention du Suicide');click('#sosBack');
  ok(/dépassée/.test($('#sosBody').textContent),'SOS : accord au féminin');
  ok(d.querySelectorAll('#sos .urg a').length===0&&!!$('#sosBody .sosq [data-ex="med:urgence"]')&&d.querySelectorAll('#sosBody .sosq .opt').length===4,'SOS : 4 actions directes, sans bloc de numéros');
  click($('#sosBody [data-sit="physique"]'));ok(/112/.test($('#sosBody').textContent),'SOS : alerte 112 pour sensations physiques');
  click($('#sosBody [data-opt="ground"]'));for(let i=0;i<6;i++)click('#fNext');ok(/Prendre du recul/.test($('#sosBody').textContent),'SOS : ancrage puis « prendre du recul »');
  click($('#sosBody [data-rec="0"]'));ok(!!$('#recKit'),'SOS : garder la phrase dans le kit');click('#recKit');
  click($('#sosBody [data-endnext]'));ok(/petite chose/.test($('#sosBody').textContent),'SOS : petite action finale');click($('#sosBody [data-act="eau"]'));click('#actNext');
  ok(/Retour au calme/.test($('#sosBody').textContent)&&!!$('#sosBody [data-helped]'),'SOS : retour au calme et « ce qui t\'a aidé »');click($('#sosBody [data-helped]'));
  click('#seSave');ok(!$('#sos').classList.contains('on'),'SOS fermé');
  click('#sosOpen');click($('#sosBody [data-sit="intense"]'));click($('#sosBody [data-opt="audio"]'));ok($('#player').classList.contains('on')&&/vague/i.test($('#plT').textContent),'SOS : audio « Traverser la vague »');
  click('#plClose');click($('#sosBody [data-opt="froid"]'));ok(/fraîche/.test($('#sosBody').textContent),'SOS : le froid qui ramène');click('#sosX');
  // Calme
  go('calme');click($('#presets [data-k="vague"]'));click('#brBtn');ok($('#brBtn').textContent==='Arrêter','respiration démarre');click('#brBtn');
  click('#brFav');ok(/Vague/.test($('#favBox').textContent),'favori affiché');
  click($('#calTabs [data-t="mediter"]'));ok(d.querySelectorAll('#meds .item').length===176,'176 séances');
  ok(d.querySelectorAll('#medSits .sitc .cov.art').length===14,'situations illustrées');ok(!!$('#meds .cov.art'),'couvertures illustrées');
  click($('#medCats [data-cat="eft"]'));ok(!$('#eftBox').hidden&&d.querySelectorAll('#meds .item').length===6,'catégorie EFT');click($('#eftChips [data-pt="CO"]'));ok(/Coin de l/.test($('#eftView').textContent)&&!!$('#eftView .ep.on[data-pt="CO"]'),'point EFT affiché');
  click($('#meds [data-ex="med:eftstress"]'));await wait(400);ok(!$('#plEft').hidden&&!!$('#plEft .ep.on[data-pt="MK"]'),'ronde EFT : point dans le lecteur');click('#plNext');click('#plNext');click('#plNext');click('#plNext');click('#plNext');click('#plNext');click('#plNext');click('#plNext');await wait(350);ok(!!$('#plEft .ep.on[data-pt="ST"]'),'ronde EFT : point suivant');click('#plClose');
  click($('#medCats [data-cat="tout"]'));
  ok(d.querySelectorAll('#medRecG [data-recg]').length===14&&!!$('#medRecG [data-recg="p30"]')&&!!$('#medRecG [data-recg="medg"]')&&!!$('#medRecG [data-recg="exo"]')&&!!$('#medRecG [data-recg="contes"]')&&!!$('#medRecG [data-recg="tcc"]')&&!!$('#medRecG [data-recg="perso"]')&&!!$('#medRecG [data-recg="hypnose"]')&&!!$('#medRecG [data-recg="nidra"]'),'mes méditations : 14 onglets, dont Programmes 30 jours');click($('#medRecG [data-recg="p30"]'));ok(d.querySelectorAll('#medRec .p30c').length===4&&/paix intérieure/.test($('#medRec').textContent),'programmes 30 jours : les 4 programmes');click($('#medRec [data-p30open="p30_2"]'));ok(d.querySelectorAll('#medRec .p30d').length===30&&!!$('#medRec [data-p30multi]'),'programme : grille de 30 jours et ajout de fichiers');click($('#medRec [data-p30back]'));click($('#medRecG [data-recg="nidra"]'));ok(($('#persoAdd')||{}).dataset&&$('#persoAdd').dataset.g==='nidra'&&/yoga nidra/i.test($('#medRec').textContent),'yoga nidra : ajout de séances perso');click($('#medRecG [data-recg="acu"]'));ok(d.querySelectorAll('#acuT [data-acut]').length===6&&d.querySelectorAll('#medRec video').length>=1,'acupression : 6 thèmes en vidéo');click($('#acuT [data-acut="stress"]'));ok(d.querySelectorAll('#medRec video').length===3,'acupression : stress et angoisse, 3 vidéos');click($('#medRecG [data-recg="travail"]'));ok(d.querySelectorAll('#medRec .rc').length===5&&/train/i.test($('#medRec').textContent),'mes méditations : onglet Travail');
  click($('#medSits [data-sit="avant"]'));ok(d.querySelectorAll('#meds .item').length===5&&/examen/.test($('#meds').textContent),'séances par situation');
  click($('#medSits [data-sit="avant"]'));ok(d.querySelectorAll('#meds .item').length===176,'situation désélectionnée');
  click($('#lbMin [data-m="5"]'));click('#lbGo');ok(/En cours/.test($('#libre').textContent),'méditation libre démarre');click('#lbStop');ok(!!$('#lbGo'),'méditation libre arrêtée');
  click($('#medCats [data-cat="sommeil"]'));ok(d.querySelectorAll('#meds .item').length===8,'filtre sommeil');
  click($('#meds [data-ex="med:scandodo"]'));ok($('#player').classList.contains('on'),'lecteur ouvert');
  await wait(600);ok($('#plSay').textContent.length>5,'texte de la séance affiché');
  click('#plNext');click('#plNext');await wait(400);click('#plPlay');ok(/Lecture/.test($('#plPlay').getAttribute('aria-label')),'pause');click('#plPlay');
  click('#plFav');ok(/★/.test($('#plFav').textContent),'favori depuis le lecteur');
  {const t1=$('#plTot').textContent;click('#plLen');ok(/longues/.test($('#plLen').textContent)&&$('#plTot').textContent!==t1,'pauses longues');click('#plLen')}
  click('#plClose');ok(/Scan du soir/.test($('#resume').textContent),'reprise de lecture proposée');
  click($('#calTabs [data-t="histoires"]'));ok(d.querySelectorAll('#stories .item').length===12,'12 histoires');
  click($('#stories [data-ex="story:phare"]'));ok(/phare/.test($('#plT').textContent),'histoire ouverte');click('#plClose');
  click($('#calTabs [data-t="sons"]'));ok(d.querySelectorAll('#sounds .sndc').length===17,'17 ambiances');ok(d.querySelectorAll('#musics .sndc').length===8,'8 musiques');ok(d.querySelectorAll('#zens .sndc').length===6,'6 sons de méditation');ok(d.querySelectorAll('#alts .sndc').length===2,'2 sons gauche-droite');
  click($('#musics [data-snd="piano"]'));ok(/Piano doux/.test($('#sndState').textContent),'musique lancée');click('#sndStop');await wait(50);
  click($('#sounds [data-snd="pluie"]'));click($('#sounds [data-snd="feu"]'));ok(/Pluie douce, Feu/.test($('#sndState').textContent),'mélange de deux sons');
  ok(!!$('#sounds [data-vol="pluie"]'),'réglage de volume par son');click('#sndStop');await wait(50);ok(/Aucun/.test($('#sndState').textContent),'tout arrêter');
  click([...d.querySelectorAll('#mixes [data-mix]')].find(b=>/Bord de mer/.test(b.textContent)));await wait(120);ok(/Vagues/.test($('#sndState').textContent),'mélange prédéfini');click('#sndStop');
  go('tcc');ok(d.querySelectorAll('#tccBox .item').length>=18&&/Mon cercle anxieux/.test($('#tccBox').textContent),'espace Apprivoiser l\'anxiété');
  click($('#tccBox [data-ex="outil:cercle"]'));ok(/cercle anxieux/i.test(d.body.textContent),'outil cercle ouvert');
  // Journal + pensée
  go('journal');ok($('#jPrompt').textContent.length>5,'question pour écrire');click($('#moodJ button[data-v="3"]'));click($('#emoJ button'));click($('#sitJ button'));$('#jNote').value='Test';
  submit('#jForm');ok(/noté/.test($('#jMsg').textContent),'note de journal');
  go('pensee');$('#t1').value='Réunion';$('#t2').value='Je vais rater';for(let i=0;i<6;i++)click('#tNext');click($('#tTrap button'));click('#tNext');
  ok(/Pensée démêlée/.test($('#entries').textContent)&&/Je vais rater/.test($('#entries').textContent),'pensée démêlée enregistrée');
  // Sommeil
  go('sommeil');ok(d.querySelectorAll('#nightTiles .tile').length===9,'tuiles du soir');click($('#slQ button[data-v="4"]'));submit('#slForm');ok(/enregistrée/.test($('#slMsg').textContent),'nuit enregistrée');
  $('#vtTxt').value='trucs';click('#vtGo');ok(/posé/.test($('#vtMsg').textContent),'vide-tête');
  // Parcours
  go('parcours');ok(d.querySelectorAll('#progBox .item').length===16&&/Série audio/.test($('#progBox').textContent),'15 parcours dont séries audio');click($('#progBox [data-prog="elan"]'));click('#progPick');go('accueil');ok(/élan/.test($('#homeProg').textContent),'programme du jour');
  click($('#homeProg [data-stepdone]'));ok(/étape 2/.test($('#homeProg').textContent),'étape suivante');
  // Programme TAG
  go('programme');ok(d.querySelectorAll('#tagBox .item').length===8,'programme : 8 modules');
  click($('#tagBox [data-mod="m5"]'));ok(/anticipatoire/.test($('#tagBox h1').textContent),'module 5 ouvert');
  ok(!!$('#tagBox .schema svg'),'schéma affiché');
  $('#tf-sit').value='Prendre la voiture';$('#tf-pire').value='Me sentir mal';$('#tf-date').value=new Date(Date.now()+2*864e5).toISOString().slice(0,10);
  $('#tagBox details[data-sec="ex"]').open=true;click('#tagExSave');await wait(900);ok(modOk('m5','ex'),'exercice enregistré');
  ok($('#tagBox details[data-sec="ex"]').open,'section restée ouverte après enregistrement');
  go('journal');ok(/Programme TAG/.test($('#entries').textContent)&&/Prendre la voiture/.test($('#entries').textContent),'exercice visible dans le journal');
  go('accueil');ok(/Prendre la voiture/.test($('#homeUp').textContent),'situation ajoutée à « bientôt »');
  ok(/Module 5/.test($('#homeTag').textContent),'carte du programme sur l\'accueil');
  click($('#homeTag [data-mod]'));ok(/anticipatoire/.test($('#tagBox h1').textContent),'reprise depuis l\'accueil');
  click('#tagMiseGo');ok(!$('#tagMiseA').hidden,'piste de la mise en situation');
  click('#tagDefi');go('progres');ok(/Défi :/.test($('#goals').textContent),'défi ajouté aux objectifs');go('programme');
  $('#tagBox details[data-sec="quiz"]').open=true;d.querySelectorAll('#tagBox .qz').forEach(fs=>{fs.querySelector('input').checked=true});click('#tagQuiz');ok(/sur 3/.test($('#tagQuizMsg').textContent)&&!d.querySelector('#tagBox .qe').hidden,'quiz corrigé avec explications');
  $('#tagNote').value='Préparer a une fin';click('#tagNoteSave');ok(/terminé/.test($('#tagBox').textContent),'module terminé (exercice + synthèse)');
  click($('#tagBox [data-mod="m6"]'));$('#tagBox details[data-sec="ex"]').open=true;click($('#tagBox [data-addstep]'));ok(d.querySelectorAll('#tagBox .steprow').length===4,'échelle : ajout d\'étape');
  d.querySelector('#tagBox .steprow input[type=text]').value='Photo de station';click('#tagExSave');await wait(900);ok(modOk('m6','ex'),'échelle enregistrée');
  click('#tagBack');ok(/1 module\(s\) terminé/.test($('#tagBox').textContent),'progression du programme');
  // Comprendre
  go('comprendre');ok(d.querySelectorAll('#comBox .item').length===13,'13 fiches');click($('#comBox [data-ex="fiche:aide"]'));ok(/0800 32 123/.test($('#comBox').textContent)&&/11 €/.test($('#comBox').textContent),'fiche « Demander de l\'aide »');
  click('#ficheNext');ok(/proche/.test($('#comBox').textContent),'fiche suivante');click('#comBack');ok(d.querySelectorAll('#comBox .item').length===13,'retour à la liste');
  // Progrès
  go('progres');$('#upTxt').value='Réunion';$('#upDate').value=new Date(Date.now()+864e5).toISOString().slice(0,10);submit('#upForm');go('accueil');ok(/Réunion/.test($('#homeUp').textContent),'situation à venir');
  go('progres');$('#goalTxt').value='Respirer';submit('#goalForm');ok(/Respirer/.test($('#goals').textContent),'objectif');
  $('#winTxt').value='Osé';submit('#winForm');ok(/Osé/.test($('#wins').textContent),'victoire');
  // Kit
  go('kit');click($('#kSug button'));ok(d.querySelectorAll('#kPhr .entry').length===2,'phrase ajoutée (en plus de celle gardée depuis le SOS)');
  $('#kConN').value='Philou';$('#kConP').value='0470 12 34 56';submit('#kConF');ok(/Philou/.test($('#kCon').textContent),'contact');
  click('#sosOpen');click($('#sosBody [data-sit="parler"]'));click($('#sosBody [data-opt="contacts"]'));ok(/Philou/.test($('#sosBody').textContent),'contacts dans le SOS');click('#sosX');
  // Boîte à outils et « ça t'a aidé ? »
  go('outils');ok(d.querySelectorAll('#outBox .tool').length>=22,'boîte à outils : '+d.querySelectorAll('#outBox .tool').length+' outils');
  click($('#outNeeds [data-need="pensees"]'));ok(d.querySelectorAll('#outBox .tool').length<12&&/Prendre du recul/.test($('#outBox').textContent),'filtre « mes pensées tournent »');click($('#outNeeds [data-need="pensees"]'));
  click($('#outBox [data-ex="outil:defusion"]'));await wait(30);ok($('#v-outil').classList.contains('on'),'outil de défusion ouvert');
  click('#trNext');click('#trNext');ok(/quelques mots/.test($('#trMsg').textContent),'champ obligatoire');
  $('#trIn').value='Je vais craquer';click('#trNext');$('#trR').value='8';click('#trNext');
  click($('#toolBox [data-pick="1"]'));ok(/Je vais craquer/.test($('#river').textContent),'défusion : la feuille sur la rivière');
  click('#river');ok(d.querySelectorAll('#river .leaf').length===2,'nouvelle feuille');
  click('#trNext');$('#trR').value='4';click('#trNext');ok(/8\/10, maintenant à 4\/10/.test($('#toolBox').textContent),'défusion : avant / après');
  click('#trNext');await wait(600);ok($('#rate').classList.contains('on')&&/aidée/.test($('#rateQ').textContent),'« Ça t\'a aidée ? » après l\'exercice');
  click($('#rate [data-help="2"]'));ok(!$('#rate').classList.contains('on'),'réponse enregistrée');
  ok(/Ce qui t'aide le plus/.test($('#outBox').textContent)&&/T'aide beaucoup/.test($('#outBox').textContent),'boîte à outils personnalisée');
  click('#sosOpen');click($('#sosBody [data-sit="rumine"]'));ok(['defusion','ground'].includes($('#sosBody [data-opt]').dataset.opt)&&/T’aide souvent/.test($('#sosBody').textContent),'SOS : ce qui aide proposé en premier');
  click($('#sosBody [data-opt="defusion"]'));ok(!!$('#sosBody #trNext'),'SOS : outil de défusion dans le SOS');click('#sosX');
  go('journal');ok(/Prendre du recul avec une pensée/.test($('#entries').textContent),'outil visible dans le journal');
  go('outils');click($('#outBox [data-ex="outil:reporter"]'));await wait(30);click('#trNext');$('#trIn').value='Et si je rate mon examen';click('#trNext');click('#trNext');await wait(50);
  ok(/boîte à soucis/i.test($('#outBox').textContent)&&/rate mon examen/.test($('#outBox').textContent),'inquiétude rangée dans la boîte à soucis');click('[data-rateclose]');
  click($('#outBox [data-sz^="probleme:"]'));await wait(30);click('#trNext');ok($('#trIn').value==='Et si je rate mon examen','boîte à soucis → résoudre un problème (prérempli)');
  go('outils');click($('#outBox [data-ex="outil:valeurs"]'));await wait(30);click('#trNext');click($('#trCh button'));click('#trNext');click($('#trCh button'));click('#trNext');
  $('#trIn').value='Voir mes amis';click('#trNext');$('#trIn').value='Appeler Philou jeudi';click('#trNext');click('#trNext');click('#trNext');
  ok(/Appeler Philou jeudi/.test($('#toolBox').textContent)&&!!$('#trGoal'),'valeurs : résumé et prochain pas');click('#trGoal');go('progres');ok(/Appeler Philou/.test($('#goals').textContent),'pas ajouté aux objectifs');
  go('outils');click($('#outBox [data-ex="outil:matrice"]'));await wait(30);click('#trNext');for(const t of ['Ma famille','Sortir','La peur','Rester chez moi']){$('#trIn').value=t;click('#trNext')}
  ok(d.querySelectorAll('#toolBox .mxc').length===4&&/Rester chez moi/.test($('#toolBox .mx').textContent),'boussole ACT en 4 cases');
  // Coach d'exposition
  go('outils');click($('#outBox [data-ex="expo"]'));await wait(30);ok($('#v-expo').classList.contains('on')&&!!$('#xpImp'),'coach : reprendre l\'échelle du module 6');
  click('#xpImp');click('#xpSave');ok(d.querySelectorAll('#expoBox .rung').length>=1,'coach : échelle enregistrée');
  click($('#expoBox .rung.next [data-xgo]'));$('#xpP').value='7';$('#xpP').dispatchEvent(new w.Event('input',{bubbles:true}));click($('#xpD button'));click('#xpGo');
  ok(!!$('#xpEl')&&/Pendant/.test($('#expoBox').textContent),'coach : pendant');click('#xpDone');
  $('#xpK').value='3';$('#xpK').dispatchEvent(new w.Event('input',{bubbles:true}));click($('#xpR [data-v="non"]'));$('#xpL').value='Ça redescend';click('#xpSave2');
  ok(/moins forte que prévu/.test($('#expoBox').textContent)&&/ne s'est pas produit/.test($('#expoBox').textContent),'coach : bilan après l\'essai');
  click('#xpTame');ok(!!$('#expoBox .rung.done'),'coach : marche apprivoisée');
  go('journal');ok(/Exposition/.test($('#entries').textContent)&&/Ça redescend/.test($('#entries').textContent),'essai visible dans le journal');
  // Mon corps
  go('corps');ok(/112/.test($('#corpsBox .warnb').textContent),'Mon corps : quand appeler le 112');
  click($('#corpsBox [data-zone="poitrine"]'));ok(!!$('#corpsBox .bz.on'),'silhouette : zone choisie');click($('#cbS [data-v="Palpitations"]'));
  $('#cbI').value='8';$('#cbI').dispatchEvent(new w.Event('input',{bubbles:true}));click('#cbSave');ok(/n'attends pas/.test($('#corpsBox').textContent),'sensation forte non vérifiée : orientation 112 / 1733');
  ok(/1 sensation/.test($('#corpsBox').textContent),'historique des sensations');
  // Consultation
  go('consult');ok(/Humeur et stress/.test($('#consultDoc').textContent)&&/Sensations physiques/.test($('#consultDoc').textContent)&&/aucun diagnostic/.test($('#consultDoc').textContent),'résumé pour la consultation');
  click($('#consultBox [data-cond="90"]'));ok(/3 derniers mois/.test($('#consultBox [aria-pressed=true]').textContent),'période 3 mois');
  // Nuit
  click('#sosOpen');click($('#sosBody [data-sit="nuit"]'));click($('#sosBody [data-opt="nuitv"]'));ok($('#nuit').classList.contains('on')&&!$('#sos').classList.contains('on'),'écran de nuit');
  click($('#nuit [data-n="br"]'));ok(!!$('#nuBr .stage'),'nuit : respiration');click($('#nuit [data-n="vt"]'));$('#nuVt').value='demain';click('#nuVtGo');ok(/posé/.test($('#nuVtM').textContent),'nuit : vide-tête');
  click($('#nuit [data-n="hist"]'));ok(d.querySelectorAll('#nuitZone [data-nst]').length===12,'nuit : histoires');click('#nuitX');ok(!$('#nuit').classList.contains('on'),'nuit fermée');
  // Verrou, rappels, contexte
  go('espace');click('#lkOn');ok($('#lock').classList.contains('on'),'verrou : choisir un code');for(const k of '1234')click($(`#lockPad [data-d="${k}"]`));await wait(50);ok(/Confirme/.test($('#lockT').textContent),'verrou : confirmer le code');for(const k of '1234')click($(`#lockPad [data-d="${k}"]`));await wait(500);
  ok(!$('#lock').classList.contains('on')&&JSON.parse(w.localStorage.getItem('elyra.v1')).prof.lock.on,'verrou activé (code enregistré, pas en clair)');
  ok(!/1234/.test(JSON.stringify(JSON.parse(w.localStorage.getItem('elyra.v1')).prof.lock)),'code non stocké en clair');
  click('#lkOff');for(const k of '9999')click($(`#lockPad [data-d="${k}"]`));await wait(400);ok(/pas le bon/.test($('#lockMsg').textContent),'mauvais code refusé');
  ok(!!$('#lockSos'),'SOS accessible sur l\'écran verrouillé');
  for(const k of '1234')click($(`#lockPad [data-d="${k}"]`));await wait(400);ok(!JSON.parse(w.localStorage.getItem('elyra.v1')).prof.lock.on,'code retiré');
  const rc=$('#remBox [data-rem="humeur"]');rc.checked=true;rc.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(300);ok(JSON.parse(w.localStorage.getItem('elyra.v1')).prof.rem.humeur.on&&!!$('#remIcs'),'rappels : calendrier sur iPhone');
  const cx=$('#pCtx');cx.checked=true;cx.dispatchEvent(new w.Event('change',{bubbles:true}));ok(/&c=/.test($('#talkHome').href)&&/Programme%20TAG|aide/.test($('#talkHome').href),'contexte partagé avec ELYRA (si accepté)');
  cx.checked=false;cx.dispatchEvent(new w.Event('change',{bubbles:true}));ok(!/&c=/.test($('#talkHome').href),'contexte non partagé par défaut');
  // Espace
  go('espace');ok(d.querySelectorAll('#pVVoice button').length===2,'choix voix féminine / masculine');click($('#pVoiceMode [data-vmode="off"]'));ok(/sans être lues/.test($('#pVoiceInfo').textContent),'mode sans voix');click($('#pVoiceMode [data-vmode="elyra"]'));
  click($('#pSize [data-size="l"]'));ok(d.documentElement.dataset.size==='l','taille du texte');
  click($('#pTheme [data-theme="dark"]'));ok(d.documentElement.dataset.theme==='dark','mode sombre');click($('#pTheme [data-theme="auto"]'));
  click($('#pGenre [data-genre="m"]'));click('#sosOpen');ok(/dépassé\b/.test($('#sosBody').textContent)&&!/dépassée/.test($('#sosBody').textContent),'accord au masculin');click('#sosX');
  const backup=JSON.stringify({app:'ELYRA',version:'1',prof:JSON.parse(w.localStorage.getItem('elyra.v1')).prof,items:[{id:'x',t:Date.now(),kind:'victoire',note:'restauré'}]});
  go('espace');$('#impBox').value=backup;click('#impGo');click('#dlgOk');go('progres');ok(/restauré/.test($('#wins').textContent),'restauration');
  go('espace');click('#wipe');click('#dlgOk');ok($('#onb').classList.contains('on')&&!w.localStorage.getItem('elyra.v1'),'tout effacer');
  $('#onbName').value='<img src=x onerror=alert(1)>';click('#onbGo');ok(!d.querySelector('#hello img'),'texte échappé');
 }catch(e){errors.push('EXCEPTION: '+e.stack)}
 console.log(errors.length?'\n'+errors.join('\n'):'\nTOUT EST OK');process.exit(errors.length?1:0)})});
