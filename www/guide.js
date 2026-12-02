/* ELYRA — « Comment te sens-tu maintenant ? » : ELYRA compose un enchaînement d'exercices selon l'état, l'intensité
   et le temps disponible, l'explique, puis l'ajuste étape après étape selon ce que la personne ressent.
   Elle apprend ce qui aide CETTE personne (baisse moyenne de l'intensité par exercice et par état).
   Ce sont des suggestions, jamais un diagnostic. Le SOS reste toujours accessible.
   Données : ST.prof.guide = {eff:{'etat|exo':{n,s}}, hist:[{t,e,av,ap,st:[[exo,av,ap]]}]} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G,setP}=A;
const P=()=>{const p=A.st().prof;if(!p.guide||typeof p.guide!=='object')p.guide={};const g=p.guide;if(!g.eff||typeof g.eff!=='object')g.eff={};if(!Array.isArray(g.hist))g.hist=[];return g};
const toast=m=>{try{A.toast(m)}catch(e){}};
const MED=k=>((window.ELYRA_CONTENT||{}).meds||[]).find(m=>m.k===k);
/* Catalogue : [exo, titre, minutes, famille, pourquoi] — l'exo est lancé par ElyraApp.doEx (med:, br:, sos:, mtc:). */
const X={
 'br:apaise':['Respiration 4-6',3,'souffle',"Une expiration un peu plus longue que l'inspiration aide le corps à ralentir."],
 'br:coh':['Respiration lente, 6 par minute',5,'souffle',"Le souffle lent s'accompagne d'un ralentissement du cœur à chaque expiration."],
 'br:douce':['Respiration douce',2,'souffle',"Un souffle léger, quand les respirations longues sont inconfortables."],
 'br:dodo':['Respiration du soir',5,'souffle',"Un souffle lent pour préparer le sommeil."],
 'med:expiration':['Expiration prolongée',4,'souffle',"Allonger l'expiration, sans forcer."],
 'med:vn_diaph':['Respiration avec le ventre',5,'souffle',"Faire descendre le souffle dans le ventre."],
 'med:vn_fredon':['Fredonner',4,'voix',"La vibration et l'expiration longue occupent l'attention et ralentissent le souffle."],
 'med:vn_voo':['Le son « vou »',4,'voix',"Un son grave et long qui vibre dans le ventre."],
 'med:vn_chant':['Chanter doucement',4,'voix',"Tenir des sons doux allonge le souffle et donne un appui."],
 'med:vn_eau':["L'eau fraîche sur le visage",2,'corps',"Le froid sur le visage déclenche un réflexe qui ralentit le cœur. À éviter en cas de problème cardiaque."],
 'med:jacobsonexpress':['Relaxation musculaire express',3,'corps',"Contracter puis relâcher aide à sentir et lâcher la tension."],
 'med:jacobson':['Relaxation musculaire progressive',9,'corps',"Le corps entier, groupe par groupe."],
 'med:rc_trapezes':['Relâcher les épaules',4,'corps',"Les trapèzes portent souvent la tension."],
 'med:rc_machoire':['Relâcher la mâchoire',3,'corps',"Une mâchoire serrée entretient l'alerte."],
 'med:vn_balance':['Le balancement',4,'corps',"Se bercer, un geste naturel d'apaisement."],
 'med:etire':['Étirements doux',5,'corps',"Bouger un peu pour sortir de la raideur et de l'immobilité."],
 'mtc:antistress':['Acupression anti-stress',4,'acupression',"Les points des poignets et entre les sourcils, traditionnellement apaisants."],
 'mtc:mental':['Acupression détente mentale',5,'acupression',"Des points traditionnellement utilisés pour calmer le mental."],
 'mtc:agitation':['Acupression des poignets',3,'acupression',"Discret, avec les mains seulement."],
 'mtc:nuque':['Acupression nuque et épaules',6,'acupression',"Pour la nuque raide et le haut du dos."],
 'mtc:corps':['Acupression détente du corps',9,'acupression',"Des mains aux pieds, pour dénouer le corps."],
 'mtc:coucher':['Acupression avant le coucher',11,'acupression',"Les points du soir, au lit."],
 'sos:ground':['Ancrage 5-4-3-2-1',3,'ancrage',"Revenir au présent par les sens."],
 'med:vn_orient':["S'orienter",3,'ancrage',"Laisser le regard dire au corps : ici, pas de danger."],
 'med:vn_papillon':["L'étreinte du papillon",3,'ancrage',"Des tapotements alternés, doux et réguliers."],
 'med:rc_dehors':["Tourner l'attention vers l'extérieur",4,'ancrage',"Arrêter de surveiller le corps, regarder le monde."],
 'med:pc_er3':["L'espace de respiration",3,'esprit',"Trois minutes pour passer du pilote automatique à la présence."],
 'med:pc_souffle':['Attention au souffle',9,'esprit',"Revenir au souffle, encore et encore, sans se juger."],
 'med:meta_detache':["Regarder ses pensées sans s'en mêler",5,'esprit',"Laisser les pensées faire leur vie, sans les suivre."],
 'med:riviere':['Les pensées sur la rivière',5,'esprit',"Regarder passer les pensées."],
 'med:att_court':["Entraîner l'attention",6,'esprit',"Décrocher l'attention des pensées qui tournent."],
 'med:vn_sensations':['Apprivoiser les sensations',4,'esprit',"Observer une sensation sans la fuir. Seulement quand l'intensité est modérée."],
 'med:vn_retour':['Retour au calme',4,'esprit',"Aider le corps à redescendre après un moment difficile."],
 'med:tcd_tip':['Le froid et le souffle (TIP)',4,'corps',"Faire redescendre une émotion très forte par le corps."],
 'med:pc_bienveillance':['Bienveillance envers soi',9,'esprit',"De la douceur, quand on est dur avec soi."],
 'med:moral_activ':['Un petit pas vers le plaisir',5,'esprit',"Une petite action agréable aide souvent plus que d'attendre l'envie."],
 'med:vn_profond':['Détente profonde',8,'sommeil',"Un long moment allongé, pour tout relâcher."],
 'med:scandodo':['Scan du soir',7,'sommeil',"Parcourir le corps pour s'endormir."],
 'med:dodo':["S'endormir",6,'sommeil',"Une séance pour glisser vers le sommeil."],
 'med:pc_scan':['Scan du corps',20,'esprit',"Parcourir le corps avec une attention douce."]};
/* États : [clé, libellé, trois phases (corps → relâcher → esprit), chacune avec ses exercices candidats dans l'ordre conseillé]. */
const E=[
 ['tendu','Je me sens très {tendu|tendue}',[['br:apaise','med:vn_diaph','med:expiration'],['med:jacobsonexpress','mtc:nuque','med:rc_trapezes','med:rc_machoire','med:vn_balance'],['med:pc_er3','med:vn_orient','med:pc_souffle']]],
 ['mental',"Mon mental ne s'arrête pas",[['med:vn_fredon','br:coh','med:vn_voo'],['mtc:mental','mtc:antistress'],['med:meta_detache','med:riviere','med:att_court','med:pc_er3']]],
 ['anxiete',"Je sens une montée d'anxiété",[['br:apaise','med:expiration','br:douce'],['sos:ground','med:vn_papillon','mtc:agitation'],['med:vn_retour','med:pc_er3']]],
 ['hyper','Je suis en hypervigilance',[['med:vn_orient','med:rc_dehors','br:douce'],['med:vn_balance','med:vn_papillon','mtc:antistress'],['med:vn_sensations','med:pc_souffle','med:pc_er3']]],
 ['detente',"Je n'arrive pas à me détendre",[['br:coh','med:vn_diaph','med:vn_fredon'],['mtc:corps','med:jacobson','med:vn_balance'],['med:vn_profond','med:pc_scan']]],
 ['sommeil','Je veux préparer mon sommeil',[['br:dodo','med:vn_fredon'],['mtc:coucher'],['med:vn_profond','med:scandodo','med:dodo']]],
 ['colere','Je suis {irrité|irritée}, en colère',[['br:apaise','med:vn_eau','med:tcd_tip'],['med:vn_balance','med:jacobsonexpress','med:etire'],['med:pc_er3','med:vn_retour']]],
 ['moral',"J'ai le moral bas, je suis {fatigué|fatiguée}",[['med:vn_chant','br:coh'],['med:etire','mtc:corps'],['med:moral_activ','med:pc_bienveillance']]],
 ['entretien','Je veux entretenir mon équilibre',[['br:coh','med:vn_diaph'],['med:vn_fredon','med:vn_chant','mtc:generale'],['med:pc_souffle','med:pc_er3']]]];
X['mtc:generale']=['Acupression relaxation générale',15,'acupression',"La séance la plus complète, de la tête aux pieds."];
const ok=k=>{const [t,v]=k.split(':');if(t==='med')return !!MED(v);if(t==='mtc')return !!(window.ElyraMTC&&ElyraMTC.SE.some(s=>s.id===v));return true};
let ui=null;   // {e, av, T, plan:[exo], i, cur, last, fin}
const eff=(e,k)=>{const g=P().eff,a=g[e+'|'+k],b=g['*|'+k];const m=x=>x&&x.n?x.s/x.n:null;return m(a)!=null?m(a):m(b)!=null?m(b)*.6:null};
/* Compose l'enchaînement : on parcourt les phases, en privilégiant ce qui a aidé, en respectant le temps et l'intensité. */
function composer(e,av,T,sans){const st=E.find(x=>x[0]===e);if(!st)return [];const ph=st[2].map(L=>L.filter(k=>ok(k)&&X[k]&&!(sans||[]).includes(k)&&!(k==='med:vn_sensations'&&av>5)));
  const score=(k,i)=>{const f=eff(e,k);return (f!=null?f*2:0)-i*.6-(lastUsed(k)?.8:0)};
  const best=L=>L.map((k,i)=>[k,score(k,i)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const order=T<=4?(av>=6?[0]:[e==='sommeil'?2:1]):T<=12?[0,1,2]:[0,1,2,2];
  const plan=[];let tot=0;const fams=new Set();
  const fit=k=>tot+X[k][1]<=T+3;
  for(const p of order){const L=best(ph[p]||[]).filter(k=>!plan.includes(k)&&fit(k));const c=L.find(k=>!fams.has(X[k][2]))||L[0];
    if(!c)continue;plan.push(c);tot+=X[c][1];fams.add(X[c][2])}
  if(!plan.length){const c=best(ph.flat()).filter(fit)[0]||ph.flat().sort((a,b)=>X[a][1]-X[b][1])[0];if(c)plan.push(c)}
  return plan}
const lastUsed=k=>{const h=P().hist[P().hist.length-1];return h&&h.st.some(s=>s[0]===k)};
function noter(k,av,ap){setP(()=>{const g=P().eff;for(const key of [ui.e+'|'+k,'*|'+k]){const x=g[key]||{n:0,s:0};x.n++;x.s+=av-ap;g[key]=x}})}

function render(){const box=$('#guBox');if(!box)return;
  if(!ui||ui.etape==='etat'){ui=ui||{etape:'etat'};
    box.innerHTML=`<div class="card"><h2>Comment te sens-tu maintenant ?</h2><p class="sub">Choisis ce qui ressemble le plus à ce que tu vis.</p>
     <div class="gu-etats">${E.map(([k,l])=>`<button class="pga" data-ge="${k}"><span class="pga-h"><b>${esc(G(l))}</b></span></button>`).join('')}</div></div>
     <div class="card flat"><p style="margin:0">${esc(G("Si c'est une crise intense ou si tu as peur pour ta sécurité, va directement au SOS."))}</p><button class="ghost mt" data-gx="sos">Ouvrir le SOS</button></div>${histHTML()}`;return}
  if(ui.etape==='intens'){box.innerHTML=`<div class="card"><h2>${esc(G(E.find(x=>x[0]===ui.e)[1]))}</h2>
    <label class="f mt">À quel point, de 0 à 10 ? <output id="guAvO">${ui.av}</output><input type="range" id="guAv" min="0" max="10" value="${ui.av}"></label>
    <h3 class="mt2">Combien de temps as-tu ?</h3><div class="row chips mt">${[[3,'3 minutes'],[10,'10 minutes'],[20,'20 minutes']].map(([v,l])=>`<button data-gt="${v}" aria-pressed="${ui.T===v}">${l}</button>`).join('')}</div>
    <div class="row mt2"><button class="main" data-gx="plan">Voir ce qu'ELYRA propose</button><button class="ghost" data-gx="retour">Retour</button></div></div>`;return}
  if(ui.etape==='plan'||ui.etape==='run'){const fort=ui.av>=8&&['anxiete','hyper','colere','tendu'].includes(ui.e);
    box.innerHTML=`${fort?`<div class="card rp-n rp-r"><p style="margin:0">${esc(G("C'est intense. Commence par un exercice court ; si ça ne redescend pas, le SOS est là, ou parle à quelqu'un."))}</p><div class="row mt"><button class="ghost sm" data-gx="sos">SOS</button><a class="btn ghost sm" href="tel:107">Télé-Accueil 107</a></div></div>`:''}
     <div class="card"><h2>Ton enchaînement</h2><p class="sub">${esc(G("Proposé selon ce que tu ressens et ce qui t'a aidé{e} jusqu'ici. Rien d'obligatoire : tu peux passer une étape ou t'arrêter quand tu veux."))}</p>
      <ol class="gu-plan">${ui.plan.map((k,i)=>{const x=X[k],s=ui.st[i];return `<li class="${i<ui.i?'fait':i===ui.i?'cur':''}"><b>${esc(G(x[0]))}</b> <small class="sub">· ${x[1]} min</small><br><small>${esc(G(x[3]))}</small>${s?`<br><small class="sub">✓ ${s[1]} → ${s[2]}</small>`:''}</li>`}).join('')}</ol>
      ${ui.i<ui.plan.length?(ui.etape==='run'&&ui.lance?`<div class="gu-apres"><label class="f">Et maintenant, de 0 à 10 ? <output id="guApO">${ui.cur}</output><input type="range" id="guAp" min="0" max="10" value="${ui.cur}"></label><div class="row mt"><button class="main" data-gx="note">C'est noté</button><button class="ghost" data-gx="relance">Relancer l'exercice</button></div></div>`
        :`<div class="row mt"><button class="main" data-gx="go">${ui.i?'Étape suivante':'Commencer'} : ${esc(G(X[ui.plan[ui.i]][0]))}</button>${ui.i?'':`<button class="ghost" data-gx="autre">Autre proposition</button>`}<button class="ghost" data-gx="passer">Passer</button></div>`)
       :finHTML()}
      ${ui.msg?`<p class="gu-msg mt">${esc(G(ui.msg))}</p>`:''}</div>
     <p class="note">${esc("ELYRA ne diagnostique pas l'état de ton système nerveux : elle propose, et apprend de tes réponses. Danger immédiat : 112.")}</p>`;return}}
function finHTML(){const d=ui.av-ui.cur;
  return `<div class="gu-fin"><h3>${d>=2?'Bravo, ça a redescendu.':d>0?'Un peu mieux, c\'est déjà ça.':'Ça reste difficile.'}</h3><p>Avant : ${ui.av}/10 · Maintenant : ${ui.cur}/10</p>
   ${d<=0?`<p class="sub">${esc(G("Certains jours, rien ne fait vraiment redescendre, et ce n'est pas ta faute. Tu peux en parler à ELYRA, à un proche, ou utiliser le SOS si ça monte."))}</p><div class="row mt"><a class="btn ghost" href="#elyra">Parler à ELYRA</a><button class="ghost" data-gx="sos">SOS</button></div>`:''}
   <div class="row mt"><button class="main" data-gx="fin">Terminer</button><button class="ghost" data-gx="encore">Encore un exercice</button></div></div>`}
function histHTML(){const H=P().hist.slice(-5).reverse();if(!H.length)return '';
  const top=Object.entries(P().eff).filter(([k,v])=>k.startsWith('*|')&&v.n>=2&&X[k.slice(2)]).map(([k,v])=>[k.slice(2),v.s/v.n]).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return `<div class="card"><h3>Ce qui t'aide le plus</h3>${top.length?`<ul class="rp-l">${top.map(([k,m])=>`<li>${esc(G(X[k][0]))} <small class="sub">(− ${String(Math.round(m*10)/10).replace('.',',')} en moyenne)</small></li>`).join('')}</ul>`:`<p class="sub">${esc("ELYRA l'apprendra au fil de tes réponses.")}</p>`}
   <p class="note">${H.length} dernière${H.length>1?'s':''} fois : ${H.map(h=>`${h.av}→${h.ap}`).join(', ')}</p></div>`}
function lancer(){const k=ui.plan[ui.i];ui.lance=true;ui.etape='run';ui.msg='';render();A.doEx(k)}
function adapter(){/* Pas de mieux après une étape : on remplace la suivante par une autre famille d'exercices. */
  const next=ui.plan[ui.i];if(!next)return;const fam=X[ui.plan[ui.i-1]][2];if(X[next][2]!==fam)return;
  const st=E.find(x=>x[0]===ui.e),alt=st[2].flat().filter(k=>ok(k)&&X[k]&&!ui.plan.includes(k)&&X[k][2]!==fam&&!(k==='med:vn_sensations'&&ui.cur>5));
  if(alt.length){ui.plan[ui.i]=alt[0];ui.msg="Ça n'a pas encore bougé : on essaie autre chose pour la suite."}}
document.addEventListener('input',e=>{const o={guAv:'guAvO',guAp:'guApO'}[e.target.id];if(o){const x=document.getElementById(o);if(x)x.value=e.target.value;if(e.target.id==='guAv')ui.av=+e.target.value;else ui.cur=+e.target.value}});
document.addEventListener('click',e=>{if(!e.target.closest('#guBox'))return;
  const s=e.target.closest('[data-ge]');if(s){ui={etape:'intens',e:s.dataset.ge,av:5,T:10};render();window.scrollTo(0,0);return}
  const t=e.target.closest('[data-gt]');if(t){ui.T=+t.dataset.gt;render();return}
  const b=e.target.closest('[data-gx]');if(!b)return;const a=b.dataset.gx;
  if(a==='sos'){const s=document.getElementById('sosOpen');s&&s.click();return}
  if(a==='retour'){ui={etape:'etat'};return render()}
  if(a==='plan'){ui.plan=composer(ui.e,ui.av,ui.T);ui.i=0;ui.st=[];ui.cur=ui.av;ui.etape='plan';ui.t=Date.now();render();window.scrollTo(0,0);return}
  if(a==='autre'){const p=composer(ui.e,ui.av,ui.T,ui.plan);if(p.length){ui.plan=p;ui.msg=''}else ui.msg="C'est déjà ce qui convient le mieux pour l'instant.";return render()}
  if(a==='go'){ui.avStep=ui.cur;return lancer()}
  if(a==='relance'){A.doEx(ui.plan[ui.i]);return}
  if(a==='passer'){ui.i++;ui.lance=false;ui.etape='plan';return render()}
  if(a==='note'){const k=ui.plan[ui.i],av=ui.avStep,ap=ui.cur;ui.st[ui.i]=[k,av,ap];noter(k,av,ap);ui.i++;ui.lance=false;ui.etape='plan';
    if(ap<=2&&ui.i<ui.plan.length)ui.msg="Tu es déjà bien redescendu{e}. Tu peux t'arrêter là, ou continuer si ça te fait du bien.";else if(ap>=av)adapter();else ui.msg='';
    if(ap>=9)ui.msg="C'est encore très fort. Le SOS est là, et tu peux appeler Télé-Accueil (107) pour parler.";return render()}
  if(a==='encore'){const extra=composer(ui.e,ui.cur,4,ui.plan)[0];if(extra){ui.plan.push(extra);ui.msg=''}else ui.msg="Tu as déjà fait les exercices proposés pour cet état.";return render()}
  if(a==='fin'){const h={t:Date.now(),e:ui.e,av:ui.av,ap:ui.cur,st:ui.st.filter(Boolean)};setP(()=>{const g=P();g.hist.push(h);g.hist=g.hist.slice(-200)});
    toast(ui.cur<ui.av?'Bravo pour ce moment pour toi.':'Merci d\'avoir pris ce temps.');ui={etape:'etat'};render();window.scrollTo(0,0)}});
addEventListener('hashchange',()=>{if(location.hash==='#guide'){if(!ui||ui.etape==='fin')ui={etape:'etat'};render()}});
setTimeout(()=>{if(location.hash==='#guide')render()},300);
/* Petite carte d'accueil. */
function home(){const b=$('#homeGuide');if(!b)return;b.innerHTML=`<a class="card vg-guide" href="#guide"><b>Comment te sens-tu maintenant ?</b><small>ELYRA te propose un enchaînement adapté : souffle, acupression, méditation…</small></a>`}
addEventListener('hashchange',()=>{if(/^#(accueil)?$/.test(location.hash))home()});setTimeout(home,300);
window.ElyraGuide={render,composer,E,X,home};
})();
