/* ELYRA — Santé & Équilibre : Ma nutrition et Scanner mes repas.
   Journal alimentaire, scanner photo (estimation approximative, toujours à confirmer), 4 parcours personnalisés.
   Valeurs nutritionnelles : estimations moyennes pour 100 g (tables de composition courantes), arrondies.
   Données : ST.prof.sante.nut = {par:[], al:[], tol:[], meds:[{n,h}], fod:{etape, essais:[]}}, ST.prof.sante.repas = [{id,t,moment,items:[{n,g}],src}] */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,$$,esc,G,setP}=A;
/* nom, kcal, protéines, glucides, lipides, fibres (pour 100 g), portion habituelle (g), étiquettes */
const ALI=[
 ['Riz blanc cuit',130,2.7,28,0.3,0.4,150,'f'],['Riz complet cuit',123,2.7,25,1,1.8,150,'f'],['Pâtes cuites',150,5,30,0.9,1.8,180,'f gl'],['Pâtes complètes cuites',140,5.5,26,1.2,4,180,'f gl'],
 ['Pain blanc',265,8.5,52,2,2.7,50,'f gl s'],['Pain complet',240,9,43,2.5,7,50,'f gl'],['Pain au levain',250,8.5,48,1.5,4,50,'f gl'],['Flocons d\'avoine',370,13,59,7,10,40,'f gl'],
 ['Pomme de terre cuite',85,2,18,0.1,1.8,200,'f'],['Patate douce cuite',90,2,20,0.2,3,200,'f'],['Quinoa cuit',120,4.4,21,1.9,2.8,150,'f'],['Lentilles cuites',115,9,17,0.4,8,150,'p f fod fe'],
 ['Pois chiches cuits',140,8,19,2.6,7.5,150,'p f fod fe'],['Haricots rouges cuits',125,8.5,17,0.5,7,150,'p f fod fe'],['Semoule cuite',115,4,23,0.2,1.4,150,'f gl'],
 ['Poulet grillé',165,31,0,3.6,0,120,'p'],['Dinde',135,29,0,1.5,0,120,'p'],['Bœuf haché 5 %',135,21,0,5,0,120,'p fe'],['Steak de bœuf',160,28,0,5,0,120,'p fe'],['Porc (filet)',145,26,0,4,0,120,'p'],
 ['Jambon blanc',115,20,1,3,0,40,'p'],['Saumon',200,20,0,13,0,120,'p po o3'],['Thon au naturel',115,26,0,1,0,80,'p po'],['Cabillaud',85,19,0,0.7,0,120,'p po'],['Sardines à l\'huile',210,24,0,12,0,60,'p po o3 ca'],
 ['Crevettes',100,21,0,1.5,0,100,'p cr'],['Œuf',145,12.5,0.7,10,0,55,'p oe'],['Tofu',125,13,2,7,1,100,'p so ca'],['Tempeh',190,19,9,11,5,100,'p so'],
 ['Yaourt nature',60,4,5,3,0,125,'p la ca'],['Yaourt grec',115,9,4,6,0,150,'p la ca'],['Skyr',62,11,4,0.2,0,150,'p la ca'],['Fromage blanc 0 %',50,8,4,0.2,0,100,'p la ca'],
 ['Lait demi-écrémé',46,3.3,4.8,1.6,0,200,'la ca'],['Boisson soja enrichie',40,3.3,2.5,1.8,0.5,200,'so ca'],['Boisson amande',15,0.5,0.3,1.1,0.3,200,'nu'],
 ['Fromage (emmental)',380,28,0,30,0,30,'p la ca'],['Mozzarella',250,18,1,19,0,60,'p la ca'],['Feta',265,14,1,21,0,30,'p la ca'],
 ['Brocoli',35,2.8,4,0.4,2.6,150,'l'],['Carotte',40,0.9,8,0.2,2.8,100,'l'],['Courgette',17,1.2,2.2,0.3,1,150,'l'],['Tomate',18,0.9,3.2,0.2,1.2,120,'l'],
 ['Salade verte',15,1.3,1.5,0.2,1.3,50,'l'],['Épinards',25,2.9,1.4,0.4,2.2,100,'l fe ca'],['Haricots verts',30,1.8,4.5,0.2,3.2,150,'l'],['Poivron',28,1,5,0.3,1.8,100,'l'],
 ['Concombre',13,0.7,2,0.1,0.6,100,'l'],['Chou-fleur',25,2,3,0.3,2.4,150,'l fod'],['Champignons',22,3,1.5,0.3,1.5,100,'l fod'],['Oignon',40,1.1,8,0.1,1.7,50,'l fod'],
 ['Ail',140,6,28,0.5,2,5,'l fod'],['Avocat',160,2,2,15,6.7,80,'l g'],['Betterave',45,1.6,8,0.2,2.8,100,'l fod'],['Petits pois',80,5,10,0.4,5.5,100,'l fod'],
 ['Pomme',52,0.3,12,0.2,2.4,150,'l fod'],['Banane',90,1.1,20,0.3,2.6,120,'l'],['Orange',47,0.9,9,0.1,2.2,150,'l'],['Fraises',33,0.7,6,0.3,2,150,'l'],
 ['Myrtilles',57,0.7,12,0.3,2.4,100,'l'],['Kiwi',60,1.1,11,0.5,3,80,'l'],['Poire',57,0.4,12,0.1,3.1,150,'l fod'],['Raisin',70,0.7,16,0.2,0.9,100,'l'],
 ['Amandes',600,21,9,52,12,25,'nu g ca'],['Noix',650,15,7,65,6.7,25,'nu g o3'],['Graines de chia',490,17,8,31,34,15,'g o3'],['Graines de lin moulues',530,18,2,42,27,10,'g o3'],
 ['Beurre de cacahuète',600,25,15,50,6,20,'ar g'],['Huile d\'olive',900,0,0,100,0,10,'g'],['Beurre',740,0.7,0.6,82,0,10,'g la'],
 ['Chocolat noir 70 %',580,8,33,43,11,20,'s g'],['Biscuits',470,6,68,19,2,30,'s gl'],['Céréales sucrées',390,7,80,4,4,40,'s gl'],['Confiture',250,0.4,60,0.1,1,20,'s'],
 ['Pizza',260,11,30,10,2,250,'f gl la'],['Frites',300,3.4,38,15,3.5,150,'f g'],['Soupe de légumes',35,1.2,5,1,1.5,300,'l'],['Houmous',250,8,14,18,6,50,'p fod se'],
 ['Crème légère',120,2.5,4,10,0,50,'la g'],['Crème fraîche',290,2,3,30,0,30,'la g'],
 ['Parmesan',400,35,0,28,0,20,'p la ca'],['Comté',410,28,0,34,0,30,'p la ca'],['Gruyère',410,29,0,33,0,30,'p la ca'],['Ricotta',150,9,3,11,0,60,'p la ca'],['Burrata',300,15,1,26,0,60,'p la ca'],['Halloumi',320,22,2,25,0,60,'p la ca'],
 ['Radis',16,0.7,2,0.1,1.6,50,'l'],['Roquette',25,2.6,2,0.7,1.6,30,'l'],['Mâche',21,2,1.4,0.4,1.8,40,'l'],['Petits pois',80,5,10,0.4,5,100,'l f fod'],['Betterave',43,1.6,8,0.2,2.8,100,'l'],
 ['Citron',30,1,3,0.3,2.8,30,'l'],['Gingembre',80,1.8,15,0.8,2,5,'l'],['Herbes et épices',0,0,0,0,0,2,''],['Lait de coco léger',75,0.7,2,7,0,100,'g'],
 ['Sarrasin cuit',92,3.4,20,0.6,2.7,150,'f'],['Sauce soja',55,8,5,0,0.8,10,'so gl'],['Bouillon de légumes',5,0.2,0.5,0.2,0,250,''],['Courge butternut',45,1,10,0.1,2,200,'l'],
 ['Chou kale',35,3,4,0.9,4,80,'l ca'],['Fenouil',31,1.2,4,0.2,3,100,'l'],['Fromage de chèvre frais',200,12,2,16,0,40,'p la'],['Pesto',450,5,6,45,2,20,'g nu la'],
 ['Sirop d\'érable',260,0,67,0.1,0,10,'s'],['Lait sans lactose',46,3.3,4.8,1.6,0,200,'ca'],['Yaourt sans lactose',60,4,5,3,0,125,'p ca'],['Graines de courge',560,30,10,46,6,15,'g fe'],
 ['Poivron rouge',30,1,6,0.3,2,100,'l'],['Riz basmati cuit',125,3,28,0.4,0.6,150,'f'],['Ciboulette',30,3,4,0.7,2.5,5,'l'],['Maïs',95,3.3,19,1.4,2.7,80,'f'],
 ['Jus d\'orange',45,0.7,10,0.2,0.2,200,'s'],['Soda sucré',42,0,10.6,0,0,330,'s'],['Café, thé (sans sucre)',1,0.1,0,0,0,200,''],['Eau',0,0,0,0,0,250,'']];
const AL=[['gl','Gluten'],['la','Lactose'],['nu','Fruits à coque'],['ar','Arachide'],['oe','Œuf'],['po','Poisson'],['cr','Crustacés'],['so','Soja'],['se','Sésame']];
const PAR={
 insuline:['Résistance à l\'insuline',"Associer à chaque repas des protéines, des fibres et des glucides plutôt complets aide à la satiété et à un équilibre plus stable. L'alimentation accompagne le suivi médical, elle ne guérit pas la résistance à l'insuline.",
  ["L'assiette idéale : la moitié en légumes, un quart en protéines, un quart en féculents plutôt complets.","Commencer le repas par des légumes ou des protéines, puis les féculents.","Préférer les fruits entiers aux jus, et garder les produits sucrés pour la fin d'un repas.","Bouger 10 minutes après le repas, si possible.","Pas de restriction sévère : les régimes très stricts ne tiennent pas dans la durée."]],
 hashimoto:['Hashimoto',"Un espace pour mieux manger avec Hashimoto, sans promesse de guérison. Aucun aliment ni régime ne soigne la thyroïdite ; une éviction (gluten, produits laitiers…) ne se fait que sur avis médical, s'il y a une raison individuelle.",
  ["Varier : protéines, légumes, fruits, céréales complètes, bonnes graisses.","Veiller au fer, au sélénium et à la vitamine D : le médecin peut les vérifier par une prise de sang.","Pas de complément d'iode ou autre sans avis médical : trop d'iode peut être néfaste.","Si tu prends un traitement thyroïdien, demande à ton médecin ou à ton pharmacien comment l'espacer du petit-déjeuner, du café, du calcium et du fer.","Noter ta fatigue et ton énergie aide à en parler à ton médecin."]],
 fodmap:['Confort digestif et FODMAP',"Les FODMAP sont des sucres que certains intestins digèrent mal. L'approche se fait en 3 étapes, idéalement avec un ou une diététicienne : réduction temporaire, réintroduction progressive, puis alimentation personnalisée. Elle n'est pas faite pour durer toujours.",
  ["Étape 1 (2 à 6 semaines) : réduire les aliments riches en FODMAP, sans supprimer tous les groupes.","Étape 2 : réintroduire un groupe à la fois, en petites quantités, et noter les réactions.","Étape 3 : garder ce que tu tolères, ne limiter que ce qui te gêne vraiment.","Une réaction après un repas ne prouve pas une intolérance : il faut plusieurs observations.","Douleurs fortes, sang dans les selles, perte de poids, fièvre : consulte un médecin."]],
 feminin:['Équilibre féminin',"Les besoins varient selon l'âge, le cycle, une grossesse, la ménopause, l'activité et l'état de santé : il n'y a pas de règle unique.",
  ["Protéines à chaque repas, pour l'énergie et les muscles.","Fer : viandes, poissons, légumineuses, épinards ; avec une source de vitamine C pour mieux l'absorber.","Calcium : produits laitiers ou boissons végétales enrichies, sardines, tofu, amandes.","Vitamine D : poissons gras, œufs ; en Belgique, un manque est fréquent en hiver, demande à ton médecin.","Oméga-3 : poissons gras, noix, graines de lin et de chia.","Fibres et eau : légumes, fruits, céréales complètes, et boire régulièrement."]]};
const MOM=[['pdj','Petit-déjeuner'],['dej','Déjeuner'],['din','Dîner'],['col','Collation']];
const S=()=>{const P=A.st().prof;const s=P.sante;if(!s.nut||!s.nut.par)s.nut={par:[],al:[],tol:[],meds:[],fod:{etape:0,essais:[]}};if(!s.repas)s.repas=[];return s};
const find=n=>ALI.find(a=>a[0].toLowerCase()===String(n).toLowerCase());
const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z ]/g,' ');
function guess(nom){const q=norm(nom).split(/\s+/).filter(w=>w.length>2);let best=null,bs=0;
  for(const a of ALI){const t=norm(a[0]);let sc=0;for(const w of q)if(t.includes(w.slice(0,Math.max(4,w.length-1))))sc+=w.length;if(sc>bs){bs=sc;best=a}}return bs>=3?best:null}
const tags=a=>(a&&a[7]||'').split(' ');
function tot(items){const T={kcal:0,p:0,c:0,l:0,f:0};for(const it of items){const a=find(it.n);if(!a)continue;const k=it.g/100;T.kcal+=a[1]*k;T.p+=a[2]*k;T.c+=a[3]*k;T.l+=a[4]*k;T.f+=a[5]*k}
  for(const x in T)T[x]=Math.round(T[x]);return T}
/* Analyse pédagogique, toujours en estimation, adaptée aux parcours choisis. */
function avis(items){const N=S().nut,T=tot(items),tg=items.map(i=>tags(find(i.n))),has=t=>tg.some(x=>x.includes(t));const L=[];
  const prot=items.filter(i=>tags(find(i.n)).includes('p')).map(i=>i.n.toLowerCase()),fec=items.filter(i=>tags(find(i.n)).includes('f')).map(i=>i.n.toLowerCase());
  if(T.p>=20)L.push(`Bonne source de protéines${prot.length?' ('+prot.slice(0,2).join(', ')+')':''}.`);else L.push("Ce repas contient peu de protéines : tu pourrais ajouter un œuf, du yaourt, des légumineuses, du poisson ou de la viande.");
  if(T.f>=8)L.push('Bien pourvu en fibres.');else if(!has('l'))L.push("Une portion de légumes ou un fruit améliorerait encore son équilibre.");
  if(fec.length)L.push(`Sources de glucides : ${fec.slice(0,3).join(', ')}.`);
  if(has('s'))L.push('Quelques produits sucrés : pas de problème de temps en temps, idéalement en fin de repas.');
  if(N.par.includes('insuline')&&fec.length&&T.p<15)L.push("Pour ton parcours « résistance à l'insuline » : associer ces glucides à une protéine aiderait à mieux tenir jusqu'au repas suivant.");
  if(N.par.includes('fodmap')){const f=items.filter(i=>tags(find(i.n)).includes('fod')).map(i=>i.n.toLowerCase());if(f.length)L.push(`Pour ton confort digestif : ${f.join(', ')} ${f.length>1?'sont':'est'} plutôt riche${f.length>1?'s':''} en FODMAP. À observer, sans conclure trop vite.`)}
  if(N.par.includes('feminin')){if(has('fe'))L.push('Une source de fer, intéressante.');if(has('ca'))L.push('Une source de calcium.')}
  const bad=items.filter(i=>tags(find(i.n)).some(t=>N.al.includes(t)));if(bad.length)L.push(`Attention : ${bad.map(i=>i.n.toLowerCase()).join(', ')} ${bad.length>1?'contiennent':'contient'} un élément que tu as indiqué comme allergie ou intolérance.`);
  return L}

/* ---------- Profil du repas : des repères qualitatifs, jamais un faux score ---------- */
const COMPLET=/complet|avoine|quinoa|sarrasin|lentille|pois chiche|haricot|patate douce/i,TRANSFO=/frites|pizza|biscuit|céréales sucrées|soda|jambon|confiture/i;
function profil(items){const T=tot(items),A=items.map(i=>({i,a:find(i.n),t:tags(find(i.n))})),has=t=>A.some(x=>x.t.includes(t)),nom=re=>A.some(x=>re.test(x.i.n));
  const B=[];const leg=has('l'),prot=T.p>=15,fec=has('f'),sucre=has('s')||nom(TRANSFO);
  // Équilibre de l'assiette
  const manque=[!prot&&'protéines',!leg&&'légumes ou fruits',!fec&&'féculents'].filter(Boolean);
  B.push(['🍽️','Assiette',manque.length?(manque.length>1?'À compléter':'Presque complète'):'Complète',manque.length?'Il manque : '+manque.join(', ')+'.':'Protéines, légumes et féculents sont réunis.']);
  // Glycémie (estimation à partir de la composition)
  const stable=(prot||T.f>=6)&&!sucre,pic=sucre&&!prot&&T.f<5;
  B.push(['📈','Glycémie (estimation)',pic?'Pic possible':stable?'Plutôt stable':'Moyenne',pic?'Sucres rapides sans protéines ni fibres pour les accompagner.':stable?'Protéines et fibres ralentissent l\'absorption des glucides.':'Ajouter des fibres ou une protéine aiderait.']);
  // Profil anti-inflammatoire (repère inspiré du modèle méditerranéen)
  let pts=0;if(leg)pts+=2;if(has('o3'))pts+=2;if(nom(/huile d'olive|noix|amande|graines/i))pts++;if(nom(COMPLET))pts++;if(has('fe')&&leg)pts++;if(sucre)pts-=2;if(nom(/frites|pizza/i))pts-=1;
  B.push(['🌿','Profil anti-inflammatoire',pts>=4?'Très bon':pts>=2?'Bon':'À améliorer',pts>=4?'Légumes, bonnes graisses et aliments peu transformés.':pts>=2?'Une bonne base : des légumes ou des oméga-3 en plus l\'amélioreraient.':'Peu de légumes, ou des produits sucrés ou transformés.']);
  // Accord avec la phase du cycle (si le cycle est suivi) : repères populaires, peu prouvés
  try{const ph=window.ElyraSante&&window.ElyraSante.phase();if(ph){const ok={menstruelle:[has('fe'),'Un apport en fer, utile pendant les règles.','Pendant les règles, une source de fer (lentilles, viande, épinards) est souvent conseillée.'],
    folliculaire:[prot&&leg,'Protéines et légumes frais : de quoi soutenir l\'énergie qui remonte.','Ajoute des protéines et des légumes frais pour accompagner l\'énergie qui remonte.'],
    ovulatoire:[T.f>=6&&leg,'Riche en fibres et en légumes.','Des fibres et des légumes en plus seraient bienvenus.'],
    luteale:[nom(COMPLET)||nom(/noix|amande|chocolat noir|graines/i),'Des glucides complets ou des oléagineux, souvent appréciés avant les règles.','Avant les règles, des glucides complets et des oléagineux aident souvent à tenir la journée.']}[ph[0]];
    if(ok)B.push(['🌙','Accord avec ta phase ('+{menstruelle:'règles',folliculaire:'folliculaire',ovulatoire:'ovulation',luteale:'lutéale'}[ph[0]]+')',ok[0]?'Bon accord':'Accord partiel',ok[0]?ok[1]:ok[2]])}}catch(e){}
  return B}
function profilHTML(items,img){const B=profil(items),c=b=>/Complète|Plutôt stable|Très bon|Bon accord|Bon$/.test(b[2])?'ok':/À compléter|Pic possible|À améliorer/.test(b[2])?'bof':'moy';
  return `<div class="nu-pf${img?' ph':''}" ${img?`style="--img:url(${img})"`:''}><div class="nu-pfc">${B.map(b=>`<div class="nu-b ${c(b)}"><div><span>${b[0]}</span> <b>${esc(b[1])}</b><em>${esc(b[2])}</em></div><small>${esc(b[3])}</small></div>`).join('')}
   <p class="nu-pfn">Repères estimés par ELYRA à partir des aliments et des grammes, pas une mesure médicale.</p></div></div>`}

/* ---------- écrans ---------- */
let ui={v:'',moment:'dej',items:[],src:'manuel',msg:'',busy:false,img:null};
function render(v){const box=$('#santeBox');if(!box)return;if(v)ui.v=v;if(ui.v==='repas')return repas(box);if(ui.v==='nut')return nut(box)}
function ligne(it,i){const a=find(it.n),k=it.g/100;return `<div class="nu-it"><span><input class="nu-n" list="nuList" value="${esc(it.n)}" data-nun="${i}" aria-label="Nom de l'aliment (modifiable)">${it.sur&&it.sur!=='haute'?` <i class="nu-q">à vérifier</i>`:''}<small>${a?`≈ ${Math.round(a[1]*k)} kcal · P ${Math.round(a[2]*k)} g · G ${Math.round(a[3]*k)} g · L ${Math.round(a[4]*k)} g · F ${Math.round(a[5]*k)} g`:'pas dans ma liste : valeurs inconnues'}</small></span>
  <input type="number" min="0" max="1500" step="10" value="${it.g}" data-nug="${i}" aria-label="Grammes de ${esc(it.n)}"><span class="nu-g">g</span><button class="del" data-nudel="${i}" aria-label="Retirer">✕</button></div>`}
function repas(box){const R=S().repas,today=new Date().toDateString(),auj=R.filter(r=>new Date(r.t).toDateString()===today),T=tot(auj.flatMap(r=>r.items)),url=A.voixUrl();
  const cur=tot(ui.items),av=ui.items.length?avis(ui.items):[];
  box.innerHTML=`<button class="ghost" data-nu="hub">← Santé & Équilibre</button>
  <div class="card mt nu-top"><h2>Mon repas</h2><div class="row chips mt">${MOM.map(([k,n])=>`<button data-numo="${k}" aria-pressed="${ui.moment===k}">${n}</button>`).join('')}</div>
   <input id="nuHint" class="mt2 nu-hint" placeholder="Ce qu'il y a dans l'assiette (facultatif) : ex. concombre, parmesan" aria-label="Aide pour le scanner" value="${esc(ui.hint||'')}"><div class="row mt2"><label class="btn main nu-cam">📷 Scanner mon repas<input type="file" accept="image/*" capture="environment" id="nuPhoto" hidden></label></div>
   ${!url?'<p class="note">Le scanner a besoin du petit serveur ELYRA (la conversation à voix haute). En attendant, tu peux ajouter les aliments à la main.</p>':'<p class="note">ELYRA reconnaît les aliments visibles et estime les portions. C\'est approximatif : vérifie et corrige avant d\'enregistrer.</p>'}
   ${ui.busy?'<p class="sub mt" role="status">ELYRA regarde ta photo…</p>':''}${ui.msg?`<p class="sub mt" role="status">${esc(ui.msg)}</p>`:''}
   <div class="mt">${ui.items.map(ligne).join('')||'<p class="sub">Aucun aliment pour l\'instant.</p>'}</div>
   <div class="nu-add mt"><input list="nuList" id="nuQ" placeholder="Ajouter un aliment (ex. riz, poulet, pomme…)" aria-label="Ajouter un aliment"><datalist id="nuList">${ALI.map(a=>`<option value="${esc(a[0])}">`).join('')}</datalist><button class="ghost" data-nu="add">Ajouter</button></div>
   ${ui.items.length?`<div class="nu-tot mt"><b>≈ ${cur.kcal} kcal</b><span>Protéines ${cur.p} g</span><span>Glucides ${cur.c} g</span><span>Lipides ${cur.l} g</span><span>Fibres ${cur.f} g</span></div>
    ${profilHTML(ui.items,ui.img)}<div class="nu-avis mt">${av.map(x=>`<p>${esc(G(x))}</p>`).join('')}</div><p class="note">Estimations à partir de valeurs moyennes : les quantités réelles peuvent varier.</p>
    <button class="main mt" data-nu="save">Enregistrer dans mon journal</button>`:''}</div>
  <div class="card"><h3>Aujourd'hui</h3>${auj.length?`<div class="nu-tot mt"><b>≈ ${T.kcal} kcal</b><span>P ${T.p} g</span><span>G ${T.c} g</span><span>L ${T.l} g</span><span>F ${T.f} g</span></div>
   ${auj.map(r=>`<details class="nu-rp"><summary><span>${r.img?`<img src="${r.img}" alt="">`:''}<span><small>${esc((MOM.find(m=>m[0]===r.moment)||['',''])[1])}${r.src==='photo'?' · scanné':''}</small><b>${esc(r.items.map(i=>i.n).join(', '))}</b></span></span></summary>${profilHTML(r.items,r.img)}<p class="sub">${esc(r.items.map(i=>`${i.n} (${i.g} g)`).join(', '))}</p><button class="del" data-nurm="${esc(r.id)}">Supprimer</button></details>`).join('')}`
   :'<p class="sub">Rien de noté aujourd\'hui.</p>'}<p class="note">Ce journal sert à observer, pas à compter chaque calorie. Aucun objectif de restriction.</p></div>`}

function nut(box){const N=S().nut;
  box.innerHTML=`<button class="ghost" data-nu="hub">← Santé & Équilibre</button>
  <div class="card mt nu-top"><h2>Ma nutrition</h2><p class="sub">Choisis un ou plusieurs parcours. Ils adaptent les conseils et l'analyse de tes repas.</p>
   <div class="row chips mt">${Object.entries(PAR).map(([k,[n]])=>`<button data-nupar="${k}" aria-pressed="${N.par.includes(k)}">${esc(n)}</button>`).join('')}</div>
   <h3 class="mt2">Mes allergies et intolérances</h3><div class="row chips mt">${AL.map(([k,n])=>`<button data-nual="${k}" aria-pressed="${N.al.includes(k)}">${esc(n)}</button>`).join('')}</div>
   <p class="note">ELYRA te prévient si un repas contient un de ces éléments. Ce n'est pas un diagnostic d'allergie.</p></div>
  ${N.par.map(k=>{const [n,intro,pts]=PAR[k];return `<div class="card"><h3>${esc(n)}</h3><p>${esc(intro)}</p><ul class="sa-list">${pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${k==='hashimoto'?meds():''}${k==='fodmap'?fod():''}</div>`}).join('')||'<div class="card"><p class="sub">Choisis un parcours pour voir ses conseils.</p></div>'}
  <p class="note">Ces informations sont générales. Elles ne remplacent pas ton médecin, ton endocrinologue ou un ou une diététicienne, surtout en cas de maladie, de traitement ou de grossesse.</p>`}
function meds(){const M=S().nut.meds;return `<h3 class="mt2">Mes médicaments (rappel personnel)</h3>${M.map((m,i)=>`<div class="entry"><div><b>${esc(m.n)}</b> <small>à ${esc(m.h)}</small></div><button class="del" data-numd="${i}">Retirer</button></div>`).join('')}
  <div class="nu-add mt"><input id="nuMn" placeholder="Nom du médicament" maxlength="60"><input id="nuMh" type="time" value="07:00" aria-label="Heure de prise"><button class="ghost" data-nu="med">Ajouter</button></div>
  <p class="note">Rappel général : certains traitements de la thyroïde se prennent à jeun et s'espacent du café, du calcium, du fer ou de certains compléments. Vérifie les délais exacts avec ton médecin ou ton pharmacien. ELYRA ne modifie jamais un traitement.</p>`}
function fod(){const F=S().nut.fod;return `<h3 class="mt2">Mon étape FODMAP</h3><div class="row chips mt">${['Pas commencé','1. Réduction','2. Réintroduction','3. Personnalisation'].map((n,i)=>`<button data-nufe="${i}" aria-pressed="${F.etape===i}">${n}</button>`).join('')}</div>
  ${F.etape===2?`<h3 class="mt2">Mes essais de réintroduction</h3>${F.essais.map((e,i)=>`<div class="entry"><div><b>${esc(e.a)}</b> <small>${esc(new Date(e.t).toLocaleDateString('fr-BE'))} · ${esc(['Bien toléré','Un peu gênant','Mal toléré'][e.r]||'')}</small></div><button class="del" data-nufd="${i}">Retirer</button></div>`).join('')}
   <div class="nu-add mt"><input id="nuFa" placeholder="Aliment réintroduit (ex. pomme)" maxlength="40"><select id="nuFr" aria-label="Réaction"><option value="0">Bien toléré</option><option value="1">Un peu gênant</option><option value="2">Mal toléré</option></select><button class="ghost" data-nu="essai">Noter</button></div>
   <p class="note">Un seul essai ne suffit pas pour conclure : réessaie plus tard, en petite quantité.</p>`:''}`}

/* ---------- photo : réduite sur le téléphone, puis envoyée au serveur ELYRA ---------- */
async function scan(file){const url=A.voixUrl();if(!url){ui.msg='Le scanner a besoin du petit serveur ELYRA.';render();return}
  ui.busy=true;ui.msg='';render();
  try{const img=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)});
    const sz=(m,q)=>{const k=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q)};
    ui.img=sz(360,.7);const big=sz(896,.82);
    const r=await fetch(url+'/scan',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({img:big,aide:ui.hint||''})});const j=await r.json();
    if(!r.ok)throw new Error(j.error||'scan');
    const L=(j.items||[]).map(x=>{const a=guess(x.nom);return{n:a?a[0]:x.nom,g:x.grammes||(a?a[6]:100),sur:a?x.sur:'faible'}});
    ui.items=ui.items.concat(L);ui.src='photo';ui.msg=L.length?`J'ai reconnu ${L.length} aliment${L.length>1?'s':''}${j.desc?' (« '+j.desc.slice(0,120)+' »)':''}. Vérifie : tu peux toucher un nom pour le corriger, et ajuster les grammes.`:"Je n'ai pas reconnu d'aliment sur cette photo. Tu peux les ajouter à la main : la photo reste jointe au repas.";
  }catch(e){ui.msg=e&&e.message==='quota'?"La limite gratuite du jour est atteinte. Réessaie demain, ou ajoute les aliments à la main.":"Je n'ai pas réussi à analyser la photo. Tu peux réessayer ou ajouter les aliments à la main."}
  ui.busy=false;render()}

document.addEventListener('click',e=>{const b=e.target.closest('#santeBox [data-nu],#santeBox [data-numo],#santeBox [data-nudel],#santeBox [data-nurm],#santeBox [data-nupar],#santeBox [data-nual],#santeBox [data-numd],#santeBox [data-nufe],#santeBox [data-nufd]');if(!b)return;const d=b.dataset;
  if(d.numo){ui.moment=d.numo;render();return}
  if(d.nudel!=null){ui.items.splice(+d.nudel,1);render();return}
  if(d.nurm){setP(()=>{S().repas=S().repas.filter(r=>r.id!==d.nurm)});render();return}
  if(d.nupar){setP(()=>{const N=S().nut;N.par=N.par.includes(d.nupar)?N.par.filter(x=>x!==d.nupar):[...N.par,d.nupar]});render();return}
  if(d.nual){setP(()=>{const N=S().nut;N.al=N.al.includes(d.nual)?N.al.filter(x=>x!==d.nual):[...N.al,d.nual]});render();return}
  if(d.numd!=null){setP(()=>{S().nut.meds.splice(+d.numd,1)});render();return}
  if(d.nufe!=null){setP(()=>{S().nut.fod.etape=+d.nufe});render();return}
  if(d.nufd!=null){setP(()=>{S().nut.fod.essais.splice(+d.nufd,1)});render();return}
  const a=d.nu;
  if(a==='hub'){ui.v='';window.ElyraSante&&window.ElyraSante.render('hub')}
  else if(a==='add'){const q=$('#nuQ').value.trim();if(!q)return;const f=find(q)||guess(q);ui.items.push({n:f?f[0]:q,g:f?f[6]:100,sur:'haute'});render();setTimeout(()=>$('#nuQ')&&$('#nuQ').focus(),0)}
  else if(a==='save'){if(!ui.items.length)return;const it=ui.items.map(x=>({n:x.n,g:Math.max(0,+x.g||0)}));setP(()=>{const R=S().repas;R.unshift({id:'r'+Date.now().toString(36),t:Date.now(),moment:ui.moment,items:it,src:ui.src,img:ui.img||undefined});let n=0;for(const r of R)if(r.img&&++n>40)delete r.img;S().repas=R.slice(0,1500)});
    ui.items=[];ui.src='manuel';ui.img=null;ui.hint='';ui.msg='Repas enregistré.';render()}
  else if(a==='med'){const n=$('#nuMn').value.trim();if(!n)return;setP(()=>{S().nut.meds.push({n:n.slice(0,60),h:$('#nuMh').value||'07:00'})});render()}
  else if(a==='essai'){const x=$('#nuFa').value.trim();if(!x)return;setP(()=>{S().nut.fod.essais.unshift({a:x.slice(0,40),r:+$('#nuFr').value,t:Date.now()})});render()}});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.nun!=null){const it=ui.items[+e.target.dataset.nun],v=e.target.value.trim();if(it&&v){const a=find(v)||guess(v);it.n=a?a[0]:v;if(a&&it.n!==v)it.g=it.g||a[6];it.sur='haute';render()}return}
  if(e.target.id==='nuHint'){ui.hint=e.target.value.trim().slice(0,200);return}
  if(e.target.id==='nuPhoto'&&e.target.files&&e.target.files[0])scan(e.target.files[0]);
  if(e.target.dataset&&e.target.dataset.nug!=null){const i=+e.target.dataset.nug;if(ui.items[i]){ui.items[i].g=Math.max(0,Math.min(1500,+e.target.value||0));render()}}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='nuQ'){e.preventDefault();const b=$('#santeBox [data-nu="add"]');b&&b.click()}});

/* Pour ELYRA (avec l'accord santé) : parcours choisis et repas du jour, en bref. */
function ctx(){const s=A.st().prof.sante;if(!s||!s.ok||!s.ok.share||!s.nut)return '';const N=s.nut;const today=new Date().toDateString();const r=(s.repas||[]).filter(x=>new Date(x.t).toDateString()===today);
  const par=N.par.map(k=>PAR[k][0].toLowerCase()),al=N.al.map(k=>(AL.find(a=>a[0]===k)||['',k])[1].toLowerCase());
  return [par.length?'Parcours nutrition : '+par.join(', '):'',al.length?'allergies ou intolérances indiquées : '+al.join(', '):'',r.length?'repas notés aujourd\'hui : '+r.map(x=>x.items.map(i=>i.n.toLowerCase()).join(', ')).join(' / '):''].filter(Boolean).join(' ; ')}
window.ElyraNutrition={render,ctx,tot,avis,guess,ALI,profil};
})();
