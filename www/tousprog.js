/* ELYRA — Mes programmes : un seul endroit pour les 36 programmes de l'appli (Relâcher le corps, TAG, parcours courts,
   programmes santé de 7, 14 et 30 jours), rangés par thème, avec ceux en cours en premier. */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G}=A;
const FAM=[['anx','🌀','Anxiété et pensées'],['vague','🫁','Système nerveux'],['liens','🤝','Relations et proches'],['corps','💪','Corps et tensions'],['som','🌙','Sommeil'],['moral','💛','Moral et émotions'],['quot','☀️','Énergie, travail, habitudes'],['sante','🌸','Santé et hormones']];
/* [source, id, thème] — les titres et la durée viennent de chaque module. */
const LISTE=[['lib','liberte','anx'],['co','derouiller','corps'],['co','tensions','corps'],['co','fluidite','corps'],['co','jambes','corps'],['co','apaise','corps'],['co','psoas','corps'],['sp','vn7','vague'],['sp','vn14','vague'],['sp','vn30','vague'],['sp','vntag','vague'],['sp','vnhyper','vague'],['sp','vnsommeil','vague'],['rel','relacher','corps'],['tag','tag','anx'],['p8','pleine','anx'],['ra','appliquee','anx'],['mc','metacog','anx'],['sp','serenite30','anx'],['sp','act14','anx'],
 ['pc','anx','anx'],['pc','panique','anx'],['pc','anticip','anx'],['pc','controle','anx'],['pc','rumi','anx'],['pc','perfection','anx'],['sp','securite','anx'],
 ['sp','tensions','corps'],['pc','sommeil','som'],['sp','dormir','som'],
 ['sp','relations','liens'],['sp','emotions','anx'],['pc','confiance','moral'],['pc','emotions','moral'],['pc','soin','moral'],['pc','elan','moral'],
 ['pc','pro','quot'],['sp','energie','quot'],['sp','habitudes','quot'],
 ['sp','digestion','sante'],['sp','alimentation','sante'],['sp','peri','sante'],['sp','meno','sante']];
let filtre='';

function info([src,id,fam]){const P=A.st().prof;
  if(src==='co'){const R=window.ElyraCorps,D=window.ELYRA_CORPS;if(!R||!D)return null;const p=D.PROGS.find(x=>x[0]===id);if(!p)return null;const s=(R.P().progs||{})[id]||{},n=Object.keys(s.done||{}).length;return{t:p[1],d:p[2],len:p[3].length+' jours',n,tot:p[3].length,go:'co:'+id,fam}}
  if(src==='lib'){const R=window.ElyraLiberte;if(!R)return null;const i=R.info();return{t:'Retrouver ma liberté intérieure',d:'Réapprendre à vivre sans surveiller constamment son corps',len:'21 jours',n:i.n,tot:i.tot,go:'#liberte',fam}}
  if(src==='rel'){const n=Object.keys((P.relach||{}).done||{}).length;return{t:'Relâcher le corps anxieux',d:'30 jours pour apaiser les tensions et l\'hypervigilance',len:'30 jours',n,tot:30,go:'#relacher',fam}}
  if(src==='tag'){const T=window.ELYRA_TAG,m=(P.tag&&P.tag.m)||{},n=T?T.mods.filter(x=>{const s=m[x.id]||{};return s.fini||(s.ex&&s.synth)}).length:0;
    return{t:'Programme TAG',d:'Apprivoiser l\'anxiété généralisée, inspiré des TCC et de l\'ACT',len:(T?T.mods.length:8)+' modules',n,tot:T?T.mods.length:8,go:'#programme',fam}}
  if(src==='p8'){const R=window.ElyraPleine;if(!R)return null;const i=R.info();return{t:'Pleine conscience en 8 semaines',d:'Inspiré de la MBSR et de la MBCT : une pratique guidée chaque semaine, et l\'espace de respiration',len:'8 semaines',n:i.started?i.n:0,tot:i.tot,go:'#pleine',fam}}
  if(src==='ra'){const R=window.ElyraAppliquee;if(!R)return null;const i=R.info();return{t:'La relaxation appliquée',d:'7 étapes pour apprendre une détente express, à utiliser dans la vraie vie',len:'7 étapes',n:i.started?i.n:0,tot:i.tot,go:'#appliquee',fam}}
  if(src==='mc'){const M=window.ElyraMetacog;if(!M)return null;const i=M.info();return{t:"Mes pensées sur l'inquiétude",d:"Revoir ses croyances sur l'inquiétude et entraîner son attention (approche métacognitive)",len:'à ton rythme',n:i.started?i.n:0,tot:i.tot,go:'#metacog',fam}}
  if(src==='pc'){const p=((window.ELYRA_CONTENT||{}).progs||[]).find(x=>x.id===id);if(!p)return null;const n=((P.prog||{}).done||{})[id]||[];
    return{t:G(p.n),d:G(p.d||''),len:p.s.length+' jours',n:n.length,tot:p.s.length,go:'pc:'+id,fam}}
  const E=window.ElyraProgrammes,p=E&&E.P.find(x=>x[0]===id);if(!p)return null;const n=Object.keys((((P.sante||{}).prog||{})[id]||{}).done||{}).length;
  return{t:G(p[1]),d:G(p[2]),len:p[4].length+' jours',n,tot:p[4].length,go:'sp:'+id,fam}}

function ouvrir(go){if(go.startsWith('#')){location.hash=go;return}
  if(go.startsWith('co:')){if(window.ElyraCorps)window.ElyraCorps.ouvrir('prog',go.slice(3));return}
  if(go.startsWith('pc:')){location.hash='#parcours';setTimeout(()=>{const b=document.querySelector(`#progBox [data-prog="${go.slice(3)}"]`);if(b)b.click()},80);return}
  if(go.startsWith('sp:')){location.hash='#sante';setTimeout(()=>{try{window.ElyraSante.render('prog');window.ElyraProgrammes.render(go.slice(3));window.scrollTo(0,0)}catch(e){}},80)}}


/* ---------- Mon programme sur mesure : quelques objectifs, une durée, du temps par jour → un parcours composé pour toi ---------- */
const OBJ=[['anxiete','Apaiser mon anxiété',['respi','act_place','act_ciel','minute','pression','rc_accueil','longsecu','hypvolume','expiration']],
 ['rumine','Moins ruminer',['riviere','act_pensee','stop','nuages','reportguide','penseeslit'],'#inquietude'],
 ['sommeil','Mieux dormir',['dodo','scandodo','penseeslit','reveil','hypdodo','longdodo','soir']],
 ['tensions','Relâcher les tensions',['rc_lacher','rc_machoire','rc_trapezes','rc_basdos','jacobsonexpress','epaules','longtension']],
 ['corps','Moins surveiller mon corps',['rc_alarme','rc_differer','rc_ordinaire','rc_accueil','flotte','jambes','rc_marche']],
 ['emotions','Gérer les émotions fortes',['tcd_tip','tcd_sens','tcd_faits','tcd_accept','tcd_oppose','tcd_sage']],
 ['anticip','Moins anticiper',['avant','rc_anticip','exposeprep','attente','examen'],'#avance'],
 ['liens','Mes relations',['lien_besoin','lien_limite','lien_dispute','lien_proche','lien_aidant']],
 ['moral','Retrouver de l\'élan',['moral_activ','moral_lourd','moral_repos','moral_batterie','gratitude','douceur']],
 ['confiance','Confiance en moi',['estime','force','act_valeurs','act_pas','hypconfiance','eftestime']]];
const MED=k=>((window.ELYRA_CONTENT||{}).meds||[]).find(m=>m.k===k),dur=m=>m.s.reduce((a,x)=>a+x[1],0)/60;
const SM=()=>A.st().prof.sm||null;let smEdit=null;
const reco=()=>{try{return window.ElyraQuestionnaires.reco()}catch(e){return {out:[],obj:[],min:10,t:0}}};
const objN=o=>(OBJ.find(x=>x[0]===o)||[,''])[1];
function composer(obj,len,min){const pools=obj.map(o=>{const d=OBJ.find(x=>x[0]===o);return {o:d,L:d[2].map(MED).filter(m=>m&&dur(m)<=min+1.5)}}).filter(x=>x.L.length),J=[];
  for(let i=0;i<len;i++){if((i+1)%7===0||i===len-1){J.push(['bilan',i===len-1?'Bilan de ton programme':'Bilan de la semaine']);continue}
    const P=pools[i%pools.length],k=Math.floor(i/pools.length),tool=P.o[3];
    if(tool&&i%5===3){J.push([tool,tool==='#inquietude'?"Ton moment d'inquiétude":'Préparer un moment à venir']);continue}
    const m=P.L[k%P.L.length];J.push(['med:'+m.k,G(m.t)])}
  return J}
function smHTML(){const sm=SM();if(smEdit)return smForm();
  if(!sm)return `<div class="card sm-new"><h2 style="margin:0">Mon programme sur mesure</h2><p class="sub">Choisis ce qui compte pour toi, ELYRA compose un parcours avec les séances et les outils qui y répondent.</p><button class="main mt" data-sm="new">Créer mon programme</button></div>`;
  const n=Object.keys(sm.done).length,i=sm.days.findIndex((_,j)=>!sm.done[j]),d=sm.days[i];
  return `<div class="card sm-card"><span class="tag">Sur mesure · ${sm.obj.map(o=>(OBJ.find(x=>x[0]===o)||[,''])[1]).join(' · ')}</span>
   ${(()=>{const r=reco();return i>=0&&r.t>Math.max(sm.start,sm.adj||0)&&r.obj.length&&r.obj.join()!==sm.obj.join()?`<div class="sm-adapt mt"><p>${esc(G(`D'après ton dernier questionnaire, tu pourrais mettre l'accent sur : ${r.obj.map(objN).join(', ').toLowerCase()}. Ajuster les jours qui restent ?`))}</p><div class="row"><button class="main sm" data-sm="adapt">Ajuster</button><button class="ghost sm" data-sm="noadapt">Garder tel quel</button></div></div>`:''})()}
   <h2 class="mt">${i<0?'Programme terminé, bravo !':`Jour ${i+1} sur ${sm.days.length}`}</h2>
   <span class="pga-bar"><i style="width:${Math.round(n/sm.days.length*100)}%"></i></span>
   ${d?`<p class="mt">${esc(d[1])}</p><div class="row mt">${d[0]==='bilan'?`<button class="main" data-sm="bilan:${i}">Faire mon bilan</button>`:`<button class="main" data-sm="go:${i}">Commencer</button><button class="ghost" data-sm="ok:${i}">C'est fait</button>`}</div>`:''}
   <details class="mt"><summary>Tout le programme</summary><ul class="an-list">${sm.days.map((x,j)=>`<li><span>${j+1}. ${esc(x[1])}</span>${sm.done[j]?'<b>✓</b>':''}</li>`).join('')}</ul></details>
   <div class="row mt"><button class="ghost" data-sm="edit">Modifier</button><button class="ghost" data-sm="stop">Arrêter ce programme</button></div></div>`}
function smForm(){const f=smEdit;
  return `<div class="card"><h2 style="margin:0">Mon programme sur mesure</h2>
   ${f.auto?`<p class="note">Pré-rempli d'après tes derniers questionnaires. Change ce que tu veux.</p>`:''}
   <h3 class="mt2">Ce qui compte pour moi (jusqu'à 3)</h3><div class="row chips">${OBJ.map(o=>`<button data-smo="${o[0]}" aria-pressed="${f.obj.includes(o[0])}">${esc(o[1])}</button>`).join('')}</div>
   <h3 class="mt2">Combien de jours</h3><div class="row chips">${[7,14,21,30].map(n=>`<button data-sml="${n}" aria-pressed="${f.len===n}">${n} jours</button>`).join('')}</div>
   <h3 class="mt2">Temps par jour</h3><div class="row chips">${[5,10,15].map(n=>`<button data-smm="${n}" aria-pressed="${f.min===n}">${n} min</button>`).join('')}</div>
   <label class="f mt2">Me le rappeler chaque jour à (facultatif)<input type="time" id="smH" value="${esc(f.h||'')}"></label>
   <div class="row mt2"><button class="main" data-sm="creer" ${f.obj.length?'':'disabled'}>Composer mon programme</button><button class="ghost" data-sm="annule">Annuler</button></div></div>`}
async function smRappel(h){try{const ln=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;if(!ln)return;await ln.cancel({notifications:[{id:41000}]});if(!h)return;
  const [a,b]=h.split(':').map(Number);let q=await ln.checkPermissions();if(q.display!=='granted')q=await ln.requestPermissions();if(q.display!=='granted')return;
  await ln.schedule({notifications:[{id:41000,title:'ELYRA',body:'Ton programme sur mesure t\'attend : quelques minutes pour toi.',schedule:{on:{hour:a,minute:b},allowWhileIdle:true},extra:{go:'programmes'}}]})}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('#pgAll [data-sm],#pgAll [data-smo],#pgAll [data-sml],#pgAll [data-smm]');if(!b)return;const d=b.dataset;
  if(d.smo){const i=smEdit.obj.indexOf(d.smo);if(i>=0)smEdit.obj.splice(i,1);else if(smEdit.obj.length<3)smEdit.obj.push(d.smo);return render()}
  if(d.sml){smEdit.len=+d.sml;return render()}if(d.smm){smEdit.min=+d.smm;return render()}
  const [a,i]=(d.sm||'').split(':');const sm=SM();
  if(a==='new'||a==='edit'){const r=reco();smEdit=sm?{obj:sm.obj.slice(),len:sm.days.length,min:sm.min,h:sm.h}:{obj:r.obj.slice(),len:14,min:r.obj.length?r.min:10,h:'',auto:r.obj.length>0};return render()}
  if(a==='adapt'){const r=reco();if(!r.obj.length||!sm)return;A.setP(()=>{const nd=composer(r.obj,sm.days.length,Math.min(sm.min,r.min));sm.days=sm.days.map((x,j)=>sm.done[j]?x:nd[j]);sm.obj=r.obj;sm.min=Math.min(sm.min,r.min);sm.adj=Date.now()});return render()}
  if(a==='noadapt'){A.setP(()=>{sm.adj=Date.now()});return render()}
  if(a==='annule'){smEdit=null;return render()}
  if(a==='creer'){const h=($('#smH')||{}).value||'';const f=smEdit;A.setP(p=>{p.sm={obj:f.obj,min:f.min,h,start:Date.now(),days:composer(f.obj,f.len,f.min),done:{}}});smEdit=null;smRappel(h);return render()}
  if(a==='stop'){if(window.confirm&&!window.confirm('Arrêter ce programme ? Tes séances faites restent dans ton historique.'))return;A.setP(p=>{p.sm=null});smRappel('');return render()}
  if(a==='go'){const x=sm.days[+i];A.setP(()=>{sm.done[+i]=Date.now()});if(x[0].startsWith('med:'))A.doEx(x[0]);else location.hash=x[0];return}
  if(a==='ok'){A.setP(()=>{sm.done[+i]=Date.now()});return render()}
  if(a==='bilan'){A.setP(()=>{sm.done[+i]=Date.now()});location.hash='#journal';return}});

function carte(x,i){const pc=Math.round(x.n/x.tot*100),fini=x.n>=x.tot;
  return `<button class="pga" data-pga="${i}"><span class="pga-h"><b>${esc(x.t)}</b><i>${esc(x.len)}</i></span><small>${esc(x.d)}</small>
   ${x.n?`<span class="pga-bar"><i style="width:${pc}%"></i></span><small class="pga-s">${fini?'✓ Terminé, tu peux le refaire quand tu veux':`${x.n} sur ${x.tot} · continuer`}</small>`:''}</button>`}
function render(){const box=$('#pgAll');if(!box)return;const L=LISTE.map(info).filter(Boolean);box._l=L;
  const cours=L.map((x,i)=>[x,i]).filter(([x])=>x.n>0&&x.n<x.tot);
  const qr=window.ElyraQuestionnaires&&!smEdit?window.ElyraQuestionnaires.recoHTML('D\u2019après ton dernier questionnaire'):'';
  box.innerHTML=`${smHTML()}${qr}${cours.length?`<h2 class="hub-h">▶️ En cours</h2>${cours.map(([x,i])=>carte(x,i)).join('')}`:`<div class="card mt"><p>Tu ne suis aucun programme pour l'instant. Si tu hésites, « 30 jours pour apprivoiser l'anxiété » est un bon point de départ : un petit pas par jour.</p><button class="main mt" data-pga="${L.findIndex(x=>x.go==='sp:serenite30')}">Commencer</button></div>`}
   <div class="row chips mt2" role="group" aria-label="Thèmes"><button data-pgf="" aria-pressed="${!filtre}">Tous</button>${FAM.map(([k,ic,n])=>`<button data-pgf="${k}" aria-pressed="${filtre===k}">${ic} ${esc(n)}</button>`).join('')}</div>
   ${FAM.filter(f=>!filtre||f[0]===filtre).map(([k,ic,n])=>`<h2 class="hub-h">${ic} ${esc(n)}</h2>${L.map((x,i)=>x.fam===k?carte(x,i):'').join('')}`).join('')}`}
document.addEventListener('click',e=>{const f=e.target.closest('#pgAll [data-pgf]');if(f){filtre=f.dataset.pgf;render();return}
  const b=e.target.closest('#pgAll [data-pga]');if(!b)return;const x=$('#pgAll')._l[+b.dataset.pga];if(x)ouvrir(x.go)});
addEventListener('hashchange',()=>{if(location.hash==='#programmes')render()});
if(location.hash==='#programmes')setTimeout(render,50);
window.ElyraTousProgrammes={render,LISTE,info,composer,OBJ,ouvrir};
})();
