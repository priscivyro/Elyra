/* ELYRA — Santé & Équilibre : Recettes & menus (bibliothèque, menus de la semaine, liste de courses).
   Valeurs nutritionnelles calculées à partir des grammes et de la table d'aliments (estimations).
   Données : ST.prof.sante.rec = {fav:[], pers:2, menu:{jours:[[pdj,dej,din,col]...], t}, courses:{coche:{}}, opts:{temps,col}} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,$$,esc,G,setP}=A;
/* id, nom, moment, préparation (min), cuisson (min), portions, étiquettes, ingrédients [nom, g pour la recette], étapes, substitutions
   étiquettes : exp express · prot riche en protéines · fib riche en fibres · ins résistance à l'insuline · has Hashimoto · dig pauvre en FODMAP · cyc phases du cycle · meno ménopause */
const R=[
 ['pdj1','Porridge pomme-cannelle et noix','pdj',5,5,1,'fib ins has meno',[['Flocons d\'avoine',40],['Lait demi-écrémé',200],['Pomme',80],['Noix',15],['Herbes et épices',1]],["Faire chauffer le lait avec les flocons 4 à 5 minutes en remuant.","Ajouter la pomme coupée en dés et la cannelle.","Parsemer de noix concassées."],"Lait végétal enrichi à la place du lait ; poire à la place de la pomme."],
 ['pdj2','Skyr, fruits rouges et graines de chia','pdj',5,0,1,'exp prot fib ins dig cyc',[['Skyr',150],['Myrtilles',80],['Graines de chia',10],['Amandes',10]],["Verser le skyr dans un bol.","Ajouter les myrtilles, les graines de chia et les amandes concassées."],"Yaourt sans lactose pour le confort digestif ; fraises à la place des myrtilles."],
 ['pdj3','Tartines complètes, œuf et avocat','pdj',8,5,1,'prot fib has cyc',[['Pain complet',60],['Œuf',55],['Avocat',50],['Tomate',60]],["Faire cuire l'œuf 6 minutes (mollet) ou au plat.","Écraser l'avocat sur le pain grillé, ajouter les tranches de tomate.","Déposer l'œuf, saler, poivrer."],"Pain au levain, souvent mieux toléré ; tofu brouillé à la place de l'œuf."],
 ['pdj4','Omelette épinards et chèvre','pdj',5,6,1,'exp prot ins has meno',[['Œuf',110],['Épinards',60],['Fromage de chèvre frais',20],['Huile d\'olive',5]],["Faire tomber les épinards dans l'huile 1 minute.","Ajouter les œufs battus, cuire à feu doux.","Ajouter le chèvre émietté, plier l'omelette."],"Feta ou tofu à la place du chèvre."],
 ['pdj5','Bowl banane, avoine et beurre de cacahuète','pdj',5,0,1,'exp fib cyc',[['Yaourt nature',125],['Flocons d\'avoine',30],['Banane',60],['Beurre de cacahuète',15]],["Mélanger le yaourt et les flocons.","Ajouter les rondelles de banane et le beurre de cacahuète."],"Purée d'amande en cas d'allergie à l'arachide ; yaourt sans lactose."],
 ['pdj6','Smoothie bowl doux sans lactose','pdj',5,0,1,'exp dig fib',[['Yaourt sans lactose',125],['Banane',60],['Fraises',80],['Graines de courge',10]],["Mixer le yaourt, la banane et la moitié des fraises.","Verser dans un bol, garnir du reste de fraises et des graines de courge."],"Kiwi à la place des fraises."],
 ['dej1','Bowl quinoa, poulet et légumes croquants','dej',15,15,2,'prot fib ins has cyc',[['Quinoa cuit',300],['Poulet grillé',240],['Concombre',100],['Tomate',150],['Avocat',80],['Huile d\'olive',10],['Citron',20]],["Cuire le quinoa et le laisser tiédir.","Griller le poulet et le couper en lamelles.","Disposer quinoa, légumes en dés, avocat et poulet.","Arroser d'huile d'olive et de jus de citron."],"Pois chiches à la place du poulet (version végétale) ; riz complet à la place du quinoa."],
 ['dej2','Salade de lentilles, feta et herbes','dej',15,0,2,'prot fib ins has',[['Lentilles cuites',300],['Feta',60],['Concombre',100],['Tomate',150],['Huile d\'olive',10],['Citron',20],['Herbes et épices',4]],["Égoutter les lentilles.","Ajouter les légumes en dés et la feta émiettée.","Assaisonner d'huile, citron, herbes."],"Tofu fumé à la place de la feta."],
 ['dej3','Wrap complet saumon, concombre et yaourt','dej',10,0,2,'exp prot o3 cyc meno',[['Pain complet',120],['Saumon',150],['Yaourt grec',80],['Concombre',100],['Salade verte',40]],["Mélanger le yaourt avec du concombre râpé, sel, poivre.","Garnir le pain de salade, saumon et sauce.","Rouler et couper en deux."],"Thon au naturel à la place du saumon."],
 ['dej4','Riz basmati, saumon et brocoli (doux pour le ventre)','dej',10,15,2,'prot dig has meno',[['Riz basmati cuit',300],['Saumon',240],['Brocoli',150],['Huile d\'olive',10],['Citron',20]],["Cuire le riz.","Cuire le saumon 12 minutes au four à 200 °C.","Cuire le brocoli vapeur (têtes surtout, mieux tolérées).","Servir avec huile d'olive et citron."],"Cabillaud à la place du saumon ; courgette à la place du brocoli."],
 ['dej5','Soupe veloutée de butternut et lentilles corail','dej',15,25,4,'fib meno has',[['Courge butternut',600],['Lentilles cuites',200],['Carotte',200],['Bouillon de légumes',800],['Lait de coco léger',150],['Herbes et épices',4]],["Couper la courge et les carottes en cubes.","Cuire 20 minutes dans le bouillon avec les lentilles.","Mixer avec le lait de coco, assaisonner (cumin, curcuma)."],"Sans lentilles et avec une protéine à part pour une version plus légère pour le ventre."],
 ['dej6','Tofu sauté, légumes et sarrasin','dej',15,15,2,'prot fib ins dig',[['Tofu',250],['Courgette',150],['Poivron rouge',150],['Sarrasin cuit',300],['Sauce soja',15],['Gingembre',5],['Huile d\'olive',10]],["Couper le tofu en cubes et le dorer à l'huile.","Ajouter courgette et poivron, puis le gingembre râpé.","Déglacer à la sauce soja, servir sur le sarrasin."],"Sauce soja sans gluten (tamari) en cas d'intolérance au gluten."],
 ['dej7','Assiette express œufs, pommes de terre et haricots verts','dej',10,15,2,'exp prot dig cyc',[['Œuf',220],['Pomme de terre cuite',300],['Haricots verts',300],['Huile d\'olive',10],['Ciboulette',5]],["Cuire les pommes de terre et les haricots verts.","Cuire les œufs 9 minutes, écaler, couper en deux.","Assaisonner d'huile et de ciboulette."],"Thon à la place des œufs."],
 ['din1','Poulet au four, patate douce et fenouil','din',15,35,2,'prot fib has meno',[['Poulet grillé',260],['Patate douce cuite',300],['Fenouil',200],['Huile d\'olive',15],['Herbes et épices',4]],["Couper patate douce et fenouil en morceaux.","Mettre sur une plaque avec le poulet, huile, herbes.","Cuire 35 minutes à 200 °C."],"Dinde ou tofu ferme à la place du poulet."],
 ['din2','Cabillaud, purée de carottes et épinards','din',15,20,2,'prot dig has meno',[['Cabillaud',260],['Carotte',300],['Pomme de terre cuite',200],['Épinards',150],['Huile d\'olive',10]],["Cuire carottes et pommes de terre, les écraser avec un filet d'huile.","Cuire le cabillaud à la poêle ou vapeur.","Faire tomber les épinards 2 minutes."],"Saumon pour plus d'oméga-3."],
 ['din3','Chili doux aux haricots rouges','din',15,25,4,'prot fib ins',[['Haricots rouges cuits',500],['Bœuf haché 5 %',300],['Tomate',400],['Poivron rouge',150],['Oignon',80],['Riz complet cuit',400],['Herbes et épices',5]],["Faire revenir l'oignon et le bœuf.","Ajouter poivron, tomates et épices, cuire 15 minutes.","Ajouter les haricots, cuire 10 minutes. Servir avec le riz."],"Version végétale : doubler les haricots, sans bœuf."],
 ['din4','Omelette courgettes et herbes, salade verte','din',10,10,2,'exp prot dig ins',[['Œuf',220],['Courgette',200],['Salade verte',80],['Huile d\'olive',10],['Herbes et épices',3]],["Faire revenir les courgettes en rondelles.","Verser les œufs battus avec les herbes.","Servir avec la salade."],"Ajouter du pain au levain pour un repas plus copieux."],
 ['din5','Saumon, quinoa et kale sautés','din',10,15,2,'prot o3 has meno cyc',[['Saumon',240],['Quinoa cuit',260],['Chou kale',120],['Huile d\'olive',10],['Citron',20]],["Cuire le quinoa.","Poêler le saumon 4 minutes de chaque côté.","Faire sauter le kale avec l'huile et le citron."],"Épinards à la place du kale."],
 ['din6','Curry de pois chiches et épinards','din',10,20,3,'fib prot ins meno',[['Pois chiches cuits',400],['Épinards',200],['Tomate',300],['Lait de coco léger',200],['Riz basmati cuit',450],['Herbes et épices',6]],["Faire revenir les épices dans un peu d'huile.","Ajouter tomates, lait de coco, pois chiches, cuire 15 minutes.","Ajouter les épinards, servir avec le riz."],"Tofu à la place des pois chiches pour le confort digestif."],
 ['din7','Bol réconfort riz, dinde et courgettes','din',10,15,2,'exp prot dig',[['Dinde',240],['Riz basmati cuit',300],['Courgette',200],['Huile d\'olive',10],['Ciboulette',5]],["Cuire le riz.","Saisir la dinde en lamelles, ajouter les courgettes.","Servir avec la ciboulette."],"Poulet à la place de la dinde."],
 ['col1','Pomme et amandes','col',2,0,1,'exp fib ins',[['Pomme',150],['Amandes',20]],["Couper la pomme, servir avec les amandes."],"Poire et noix ; kiwi pour une version pauvre en FODMAP."],
 ['col2','Houmous et bâtonnets de carotte','col',5,0,2,'exp fib prot',[['Houmous',100],['Carotte',200]],["Couper les carottes en bâtonnets, servir avec le houmous."],"Concombre à la place des carottes."],
 ['col3','Yaourt grec, kiwi et graines de courge','col',3,0,1,'exp prot dig cyc meno',[['Yaourt grec',150],['Kiwi',80],['Graines de courge',10]],["Couper le kiwi sur le yaourt, ajouter les graines."],"Yaourt sans lactose."],
 ['col4','Carré de chocolat noir et noix','col',1,0,1,'exp cyc',[['Chocolat noir 70 %',15],['Noix',15]],["Savourer lentement."],"Amandes à la place des noix."],
 ['col5','Œuf dur et tomates cerises','col',3,9,1,'exp prot dig ins',[['Œuf',55],['Tomate',100]],["Cuire l'œuf 9 minutes.","Servir avec les tomates et une pincée de sel."],"Mozzarella à la place de l'œuf."]];
const MOM=[['pdj','Petit-déjeuner'],['dej','Déjeuner'],['din','Dîner'],['col','Collation']];
const CAT=[['tout','Tout'],['pdj','Petit-déjeuner'],['dej','Déjeuner'],['din','Dîner'],['col','Collations'],['exp','Express'],['prot','Protéines'],['fib','Fibres'],['ins','Insuline'],['has','Hashimoto'],['dig','Digestif (FODMAP)'],['cyc','Phases du cycle'],['meno','Ménopause'],['fav','Mes favoris']];
const GRP=[['l','Fruits et légumes'],['p','Protéines'],['f','Féculents'],['la','Crèmerie'],['','Épicerie']];
const N=()=>window.ElyraNutrition,S=()=>{const s=A.st().prof.sante;if(!s.rec)s.rec={fav:[],pers:2,menu:null,courses:{coche:{}},opts:{temps:30,col:true,ex:[]}};return s};
const ali=n=>(N().ALI.find(a=>a[0]===n)||null),tg=a=>(a&&a[7]||'').split(' ');
const byId=id=>R.find(r=>r[0]===id);
const allerg=r=>{const t=new Set(r[7].flatMap(([n])=>tg(ali(n))));return [['gl','gluten'],['la','lactose'],['nu','fruits à coque'],['ar','arachide'],['oe','œuf'],['po','poisson'],['cr','crustacés'],['so','soja'],['se','sésame']].filter(([k])=>t.has(k))};
const ok=r=>{const s=S(),al=(s.nut&&s.nut.al)||[];return !allerg(r).some(([k])=>al.includes(k))};
const macro=(r,pers)=>{const T=N().tot(r[7].map(([n,g])=>({n,g})));const k=1/r[5];return{kcal:Math.round(T.kcal*k),p:Math.round(T.p*k),c:Math.round(T.c*k),l:Math.round(T.l*k),f:Math.round(T.f*k)}};
let ui={v:'',cat:'tout',q:'',id:null,pers:null};

function render(v){const box=$('#santeBox');if(!box)return;if(v)ui.v=v;if(ui.v==='recette')return fiche(box);if(ui.v==='menu')return menu(box);if(ui.v==='courses')return courses(box);return liste(box)}
const PH=id=>(window.ELYRA_RECPHOTOS||{})[id],cov=(r,big)=>{const p=PH(r[0]);return `<span class="rc-cov${big?' big':''} rc-${r[2]}${p?' ph':''}"${p?` style="background-image:url(photos/recettes/${r[0]}.webp)"`:''} aria-hidden="true"></span>`};
function carte(r){const m=macro(r),f=S().rec.fav.includes(r[0]);return `<button class="rc-c" data-rcid="${r[0]}">${cov(r)}<span><b>${esc(r[1])}</b><small>${r[3]+r[4]} min · ≈ ${m.kcal} kcal · ${m.p} g de protéines${f?' · ★':''}</small></span></button>`}
function liste(box){const s=S(),al=(s.nut&&s.nut.al)||[],q=ui.q.toLowerCase();
  const L=R.filter(r=>(ui.cat==='tout'||r[2]===ui.cat||r[6].split(' ').includes(ui.cat)||(ui.cat==='fav'&&s.rec.fav.includes(r[0])))&&(!q||r[1].toLowerCase().includes(q)||r[7].some(([n])=>n.toLowerCase().includes(q)))&&ok(r));
  const hid=R.length-R.filter(ok).length;
  box.innerHTML=`<button class="ghost" data-rc="hub">← Santé & Équilibre</button>
   <div class="card mt nu-top"><h2>Recettes & menus</h2><div class="row mt"><button class="main" data-rc="menu">Mes menus de la semaine</button><button class="ghost" data-rc="courses">Ma liste de courses</button></div></div>
   <input class="mt rc-q" id="rcQ" placeholder="Chercher une recette ou un ingrédient" value="${esc(ui.q)}" aria-label="Chercher une recette">
   <div class="scrollx chips mt">${CAT.map(([k,n])=>`<button data-rccat="${k}" aria-pressed="${ui.cat===k}">${esc(n)}</button>`).join('')}</div>
   ${hid?`<p class="note">${hid} recette${hid>1?'s':''} masquée${hid>1?'s':''} car incompatible${hid>1?'s':''} avec tes allergies ou intolérances (réglables dans Ma nutrition).</p>`:''}
   <div class="rc-list mt">${L.map(carte).join('')||'<p class="sub">Aucune recette ne correspond.</p>'}</div>
   <p class="note">Valeurs nutritionnelles par portion, estimées à partir des grammes indiqués.</p>`}
function fiche(box){const r=byId(ui.id);if(!r)return liste(box);const s=S(),pers=ui.pers||r[5],k=pers/r[5],m=macro(r),al=allerg(r),f=s.rec.fav.includes(r[0]);
  box.innerHTML=`<button class="ghost" data-rc="liste">← Recettes</button>
   <div class="card mt">${cov(r,1)}${PH(r[0])?`<p class="rc-cred">Photo : ${esc(PH(r[0]).a||'auteur inconnu')} · ${esc(PH(r[0]).l)}${PH(r[0]).s?` · <a href="${esc(PH(r[0]).s)}" target="_blank" rel="noopener">source</a>`:''} · illustration, pas forcément la recette exacte</p>`:''}<h2 class="mt">${esc(r[1])}</h2>
    <p class="sub">${esc((MOM.find(x=>x[0]===r[2])||['',''])[1])} · préparation ${r[3]} min${r[4]?` · cuisson ${r[4]} min`:''}</p>
    <div class="nu-tot mt"><b>≈ ${m.kcal} kcal</b><span>Protéines ${m.p} g</span><span>Glucides ${m.c} g</span><span>Lipides ${m.l} g</span><span>Fibres ${m.f} g</span><span>(par portion)</span></div>
    ${al.length?`<p class="mt"><b>Allergènes :</b> ${esc(al.map(a=>a[1]).join(', '))}</p>`:'<p class="mt sub">Aucun allergène majeur parmi les ingrédients listés.</p>'}
    <div class="row mt"><button class="ghost" data-rcfav="${r[0]}" aria-pressed="${f}">${f?'★ Dans mes favoris':'☆ Ajouter aux favoris'}</button><button class="ghost" data-rcadd="${r[0]}">Ajouter à ma liste de courses</button></div></div>
   <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h3>Ingrédients</h3><div class="sa-cnt" style="margin:0"><button class="ghost" data-rcp="-1" aria-label="Une portion de moins">−</button><span><b>${pers}</b> portion${pers>1?'s':''}</span><button class="ghost" data-rcp="1" aria-label="Une portion de plus">+</button></div></div>
    <ul class="sa-list">${r[7].map(([n,g])=>`<li>${esc(n)} : <b>${Math.round(g*k)} g</b></li>`).join('')}</ul></div>
   <div class="card"><h3>Préparation</h3><ol class="rc-steps">${r[8].map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>
   <div class="card"><h3>Substitutions possibles</h3><p>${esc(r[9])}</p></div>`;window.scrollTo(0,0)}

/* ---------- menus de la semaine ---------- */
const JOURS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
function gen(){const s=S(),o=s.rec.opts,par=(s.nut&&s.nut.par)||[];const pref={insuline:'ins',hashimoto:'has',fodmap:'dig',feminin:''};const want=par.map(p=>pref[p]).filter(Boolean);
  const pool=mo=>R.filter(r=>r[2]===mo&&ok(r)&&(r[3]+r[4])<=(o.temps||999)&&(!par.includes('fodmap')||r[6].includes('dig')||mo==='col'&&r[6].includes('dig')));
  const pick=(mo,used)=>{let P=pool(mo);if(!P.length)P=R.filter(r=>r[2]===mo&&ok(r));if(!P.length)return null;
    P=P.map(r=>[r,(want.filter(w=>r[6].includes(w)).length+1)*(1/(1+(used[r[0]]||0)*3))*(0.6+Math.random()*0.8)]).sort((a,b)=>b[1]-a[1]);const r=P[0][0];used[r[0]]=(used[r[0]]||0)+1;return r[0]};
  const used={};return JOURS.map(()=>[pick('pdj',used),pick('dej',used),pick('din',used),o.col?pick('col',used):null])}
function menu(box){const s=S(),M=s.rec.menu,o=s.rec.opts;
  box.innerHTML=`<button class="ghost" data-rc="liste">← Recettes</button>
   <div class="card mt nu-top"><h2>Mes menus de la semaine</h2><p class="sub">Les menus tiennent compte de tes parcours et de tes allergies (Ma nutrition). Rien n'est imposé : tu peux remplacer chaque plat.</p>
    <p class="sub mt">Temps de préparation maximum</p><div class="row chips mt">${[[15,'15 min'],[30,'30 min'],[60,'1 h']].map(([v,n])=>`<button data-rct="${v}" aria-pressed="${o.temps===v}">${n}</button>`).join('')}</div>
    <label class="sw mt"><span>Ajouter une collation</span><input type="checkbox" id="rcCol" ${o.col?'checked':''}></label>
    <div class="sa-cnt"><span>Pour <b>${s.rec.pers}</b> personne${s.rec.pers>1?'s':''}</span><button class="ghost" data-rcpp="-1" aria-label="Une personne de moins">−</button><button class="ghost" data-rcpp="1" aria-label="Une personne de plus">+</button></div>
    <button class="main mt" data-rc="gen">${M?'Générer un nouveau menu':'Générer mon menu'}</button></div>
   ${M?M.jours.map((j,i)=>`<div class="card rc-jour"><h3>${JOURS[i]}</h3>${j.map((id,m)=>id?`<div class="rc-ml"><small>${MOM[m][1]}</small><button class="rc-lk" data-rcid="${id}">${esc(byId(id)[1])}</button><button class="ghost rc-sw" data-rcsw="${i}-${m}" aria-label="Remplacer">↻</button></div>`:'').join('')}
     <p class="note">Base de la journée ≈ ${j.filter(Boolean).reduce((a,id)=>a+macro(byId(id)).kcal,0)} kcal par personne : complète selon ta faim (pain, fruit, féculents, produit laitier). Les besoins varient d'une personne à l'autre.</p></div>`).join('')+'<button class="main" data-rc="courses">Voir ma liste de courses</button>':''}
   <p class="note">Les menus sont des idées équilibrées, pas un régime. En cas de maladie, de grossesse ou de traitement, demande conseil à un ou une diététicienne.</p>`}

/* ---------- liste de courses ---------- */
function besoin(){const s=S(),M=s.rec.menu,T={};const add=(n,g)=>{T[n]=(T[n]||0)+g};
  if(M)for(const j of M.jours)for(const id of j)if(id){const r=byId(id);for(const [n,g] of r[7])add(n,g*s.rec.pers/r[5])}
  for(const [id,p] of Object.entries(s.rec.extra||{})){const r=byId(id);if(r)for(const [n,g] of r[7])add(n,g*p/r[5])}
  return T}
function courses(box){const s=S(),T=besoin(),C=s.rec.courses.coche||{};const grp=n=>{const t=tg(ali(n));return t.includes('l')?'l':t.includes('p')&&!t.includes('la')?'p':t.includes('f')?'f':t.includes('la')||t.includes('ca')&&!t.includes('l')?'la':''};
  const lignes=Object.entries(T).filter(([n])=>!['Eau','Herbes et épices'].includes(n)).sort((a,b)=>a[0].localeCompare(b[0],'fr'));
  box.innerHTML=`<button class="ghost" data-rc="liste">← Recettes</button>
   <div class="card mt nu-top"><h2>Ma liste de courses</h2><p class="sub">Calculée à partir de ton menu${Object.keys(s.rec.extra||{}).length?' et des recettes ajoutées':''}, pour ${s.rec.pers} personne${s.rec.pers>1?'s':''}. Les quantités sont arrondies.</p>
    ${lignes.length?'<button class="ghost mt" data-rc="vider">Tout décocher</button>':''}</div>
   ${lignes.length?GRP.map(([k,n])=>{const L=lignes.filter(([x])=>grp(x)===k);return L.length?`<div class="card"><h3>${n}</h3>${L.map(([x,g])=>`<label class="rc-ck"><input type="checkbox" data-rcck="${esc(x)}" ${C[x]?'checked':''}><span>${esc(x)}</span><b>${g>=1000?(Math.round(g/100)/10)+' kg':Math.max(5,Math.round(g/5)*5)+' g'}</b></label>`).join('')}</div>`:''}).join('')
    :'<div class="card"><p class="sub">Ta liste est vide. Génère un menu ou ajoute une recette.</p><button class="main mt" data-rc="menu">Mes menus de la semaine</button></div>'}
   ${Object.keys(s.rec.extra||{}).length?'<button class="ghost" data-rc="viderx">Retirer les recettes ajoutées à la main</button>':''}`}

document.addEventListener('click',e=>{const b=e.target.closest('#santeBox [data-rc],#santeBox [data-rcid],#santeBox [data-rccat],#santeBox [data-rcfav],#santeBox [data-rcadd],#santeBox [data-rcp],#santeBox [data-rct],#santeBox [data-rcpp],#santeBox [data-rcsw]');if(!b)return;const d=b.dataset,s=S();
  if(d.rcid){ui.id=d.rcid;ui.pers=null;render('recette');return}
  if(d.rccat){ui.cat=d.rccat;render();return}
  if(d.rcfav){setP(()=>{const F=S().rec.fav;S().rec.fav=F.includes(d.rcfav)?F.filter(x=>x!==d.rcfav):[...F,d.rcfav]});render();return}
  if(d.rcadd){setP(()=>{const r=byId(d.rcadd),x=S().rec.extra=S().rec.extra||{};x[d.rcadd]=(x[d.rcadd]||0)+(ui.pers||r[5])});b.textContent='Ajouté à la liste ✓';return}
  if(d.rcp){const r=byId(ui.id);ui.pers=Math.max(1,Math.min(12,(ui.pers||r[5])+(+d.rcp)));render();return}
  if(d.rct){setP(()=>{S().rec.opts.temps=+d.rct});render();return}
  if(d.rcpp){setP(()=>{S().rec.pers=Math.max(1,Math.min(10,S().rec.pers+(+d.rcpp)))});render();return}
  if(d.rcsw){const [i,m]=d.rcsw.split('-').map(Number);setP(()=>{const M=S().rec.menu,cur=M.jours[i][m],mo=MOM[m][0];const P=R.filter(r=>r[2]===mo&&ok(r)&&r[0]!==cur);if(P.length)M.jours[i][m]=P[Math.floor(Math.random()*P.length)][0]});render();return}
  const a=d.rc;
  if(a==='hub'){ui.v='';window.ElyraSante&&window.ElyraSante.render('hub')}
  else if(a==='liste'||a==='menu'||a==='courses'){render(a);window.scrollTo(0,0)}
  else if(a==='gen'){setP(()=>{S().rec.menu={jours:gen(),t:Date.now()};S().rec.courses={coche:{}}});render()}
  else if(a==='vider'){setP(()=>{S().rec.courses.coche={}});render()}
  else if(a==='viderx'){setP(()=>{S().rec.extra={}});render()}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='rcCol'){setP(()=>{S().rec.opts.col=t.checked});render()}
  else if(t.dataset&&t.dataset.rcck!=null){setP(()=>{S().rec.courses.coche[t.dataset.rcck]=t.checked})}});
document.addEventListener('input',e=>{if(e.target.id==='rcQ'){ui.q=e.target.value;const pos=e.target.selectionStart;render();const q=$('#rcQ');if(q){q.focus();q.setSelectionRange(pos,pos)}}});
window.ElyraRecettes={render,R,gen,macro,open:id=>{ui.id=id;ui.pers=null;render('recette')}};
})();
