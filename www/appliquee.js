/* ELYRA — La relaxation appliquée (Lars-Göran Öst), l'une des méthodes les mieux étudiées pour l'anxiété généralisée.
   Sept étapes, du repérage des premiers signaux jusqu'à une détente en quelques secondes, utilisée dans la vraie vie.
   On avance à son rythme : les critères sont des repères, jamais des examens.
   Données : ST.prof.ra = {e:étape en cours, log:[{t,e,av,ap}], obs:[{t,sit,sig,n}], rem:{on,hs:[]}} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G,setP}=A;
const P=()=>{const p=A.st().prof;if(!p.ra||typeof p.ra!=='object')p.ra={};const r=p.ra;if(typeof r.e!=='number')r.e=0;
  for(const k of ['log','obs'])if(!Array.isArray(r[k]))r[k]=[];if(!r.rem)r.rem={on:false,hs:['10:00','12:30','15:00','17:30','20:00']};return r};
const toast=m=>{try{A.toast(m)}catch(e){}};
const LN=()=>{try{return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications||null}catch(e){return null}};
/* [titre, séance, à quoi ça sert, comment pratiquer, repère pour passer à la suite] */
const E=[
 ['Repérer mes premiers signaux','ra_observe',"On ne peut pas se détendre au bon moment si on ne remarque pas l'anxiété qui arrive. Cette étape t'apprend à voir les tout premiers signes.","Écoute la séance une fois. Puis, chaque jour, note 1 à 3 moments où tu as senti une petite montée : la situation, le premier signal, son intensité.","Une semaine, ou une dizaine d'observations."],
 ['Contracter, puis relâcher','jacobson',"La relaxation de Jacobson t'apprend à sentir la différence entre un muscle tendu et un muscle relâché. C'est la base de tout le reste.","Deux fois par jour, à un moment calme. Note ta tension avant et après.","Une à deux semaines, quand tu te sens nettement plus {détendu|détendue} après la séance."],
 ['Relâcher sans contracter','ra_relache',"On va directement au relâchement, sans contracter d'abord. Plus court, plus discret.","Deux fois par jour. Continue de noter avant et après.","Quand tu arrives à te détendre en 5 à 7 minutes."],
 ['Le mot-signal','ra_signal',"On associe un mot, « calme », à la détente. Avec la répétition, le mot finit par déclencher le relâchement tout seul.","Deux fois par jour. Tu peux remplacer « calme » par un mot à toi.","Quand 2 à 3 minutes suffisent pour te détendre."],
 ['Détente en mouvement','ra_diff',"Rester {détendu|détendue} en faisant autre chose : assis{e}, debout, en marchant, en parlant. Seuls les muscles utiles travaillent.","Une fois par jour avec la séance, puis plusieurs fois dans la journée, pendant tes activités.","Quand tu remarques plus vite les tensions inutiles pendant la journée."],
 ['Relaxation éclair','ra_eclair',"Une détente en 20 à 30 secondes, n'importe où. C'est l'outil que tu utiliseras dans la vraie vie.","15 à 20 fois par jour, à des moments sans stress : avant d'ouvrir un mail, à un feu rouge, en buvant un verre d'eau. Les rappels peuvent t'aider.","Une à deux semaines, quand c'est devenu presque automatique."],
 ['Appliquer dans la vraie vie','ra_appli',"Au premier signal d'anxiété, tu fais ta relaxation éclair et tu restes dans la situation. Le but n'est pas de fuir, mais de traverser plus {détendu|détendue}.","Entraîne-toi d'abord en imagination avec la séance. Puis dans des situations réelles, en commençant par les plus faciles. Tu peux t'aider de tes moments à venir.","Ensuite, c'est à toi : continue une relaxation éclair par jour pour garder l'habitude."]];
let ui={log:false,obs:false};

function stats(e){const L=P().log.filter(x=>x.e===e);if(!L.length)return null;const d=L.map(x=>x.av-x.ap);return {n:L.length,m:Math.round(d.reduce((a,b)=>a+b,0)/d.length*10)/10}}
function render(){const box=$('#raBox');if(!box)return;const r=P(),e=Math.min(r.e,E.length-1),[t,k,quoi,comment,repere]=E[e],s=stats(e);
  box.innerHTML=`<div class="ra-steps" role="list" aria-label="Les 7 étapes">${E.map((x,i)=>`<button role="listitem" class="ra-s${i<e?' ok':i===e?' on':''}" data-ra="voir:${i}" aria-label="Étape ${i+1} : ${esc(x[0])}${i<e?', faite':i===e?', en cours':''}">${i<e?'✓':i+1}</button>`).join('')}</div>
  <div class="card mt"><span class="tag">Étape ${e+1} sur ${E.length}</span><h2 class="mt">${esc(t)}</h2><p>${esc(G(quoi))}</p>
   <h3 class="mt2">Comment pratiquer</h3><p>${esc(G(comment))}</p>
   <p class="sub"><b>Repère pour passer à la suite :</b> ${esc(G(repere))}</p>
   <div class="row mt"><button class="main" data-ra="play">Écouter la séance</button>${e===0?`<button class="ghost" data-ra="obs">Noter un signal</button>`:`<button class="ghost" data-ra="log">J'ai pratiqué</button>`}</div>
   ${s?`<p class="note mt">${s.n} pratique${s.n>1?'s':''} à cette étape${s.m>0?` · ta tension baisse en moyenne de ${String(s.m).replace('.',',')} point${s.m>=2?'s':''}`:''}.</p>`:''}
   ${e===0&&r.obs.length?`<p class="note mt">${r.obs.length} observation${r.obs.length>1?'s':''} notée${r.obs.length>1?'s':''}.</p>`:''}</div>
  ${ui.log?logForm():''}${ui.obs?obsForm():''}
  ${e===5?remHTML():''}
  ${e===0&&r.obs.length?obsList():''}
  <div class="row mt">${e<E.length-1?`<button class="ghost" data-ra="suite">Passer à l'étape ${e+2}</button>`:''}${e>0?`<button class="ghost" data-ra="recul">Revenir à l'étape ${e}</button>`:''}</div>
  <details class="card mt"><summary><b>À propos de cette méthode</b></summary>
   <p>${esc(G("La relaxation appliquée a été mise au point par le psychologue suédois Lars-Göran Öst. Elle fait partie des approches recommandées pour l'anxiété généralisée. Habituellement, le parcours prend 8 à 12 semaines : prends ton temps, il n'y a pas de retard possible."))}</p>
   <p>${esc(G("Au début, il arrive que la détente rende plus {attentif|attentive} à son cœur ou à sa respiration, et que ça inquiète un peu. C'est fréquent et sans danger. Garde les yeux ouverts, fais plus court, et reviens-y doucement."))}</p>
   <p class="sub">Ce parcours ne remplace pas un accompagnement par un professionnel. Si une sensation physique t'inquiète, parles-en à ton médecin. Danger immédiat : 112.</p></details>`}
function logForm(){return `<form class="card" id="raLog"><h3>Ta tension, de 0 à 10</h3>
  <label class="f">Avant la séance <output id="raAvO">5</output><input type="range" id="raAv" min="0" max="10" value="5"></label>
  <label class="f mt">Après la séance <output id="raApO">3</output><input type="range" id="raAp" min="0" max="10" value="3"></label>
  <div class="row mt"><button class="main">Enregistrer</button><button type="button" class="ghost" data-ra="nolog">Annuler</button></div></form>`}
function obsForm(){return `<form class="card" id="raObs"><h3>Un premier signal</h3>
  <label class="f">La situation<input id="raSit" maxlength="120" placeholder="Ex. en lisant un mail du travail" autocomplete="off"></label>
  <label class="f mt">Le premier signal<input id="raSig" maxlength="120" placeholder="Ex. mâchoire serrée, pensée « et si… »" autocomplete="off"></label>
  <label class="f mt">Intensité <output id="raNO">3</output><input type="range" id="raN" min="0" max="10" value="3"></label>
  <div class="row mt"><button class="main">Noter</button><button type="button" class="ghost" data-ra="noobs">Annuler</button></div></form>`}
function obsList(){const L=P().obs.slice(-8).reverse(),cpt={};P().obs.forEach(o=>{const k=o.sig.toLowerCase().trim();if(k)cpt[k]=(cpt[k]||0)+1});const top=Object.entries(cpt).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>1).slice(0,3);
  return `<div class="card"><h3>Mes observations</h3>${top.length?`<p class="sub">${esc(G('Tes signaux les plus fréquents : '))}${top.map(x=>`<b>${esc(x[0])}</b> (${x[1]})`).join(', ')}.</p>`:''}
   <ul class="an-list">${L.map(o=>`<li><span>${esc(o.sit||'—')}<small class="sub"> · ${esc(o.sig)}</small></span><b>${o.n}</b></li>`).join('')}</ul></div>`}
function remHTML(){const r=P().rem;return `<div class="card"><h3>Mes rappels de relaxation éclair</h3><p class="sub">${esc(G("Quelques petits rappels répartis dans la journée, pour en faire une habitude. Tu peux les couper quand tu veux."))}</p>
  <label class="sw mt" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="raRemOn" ${r.on?'checked':''}><span>Activer les rappels</span></label>
  <div class="row mt" style="gap:8px">${r.hs.map((h,i)=>`<input type="time" data-rah="${i}" value="${esc(h)}" aria-label="Rappel ${i+1}" style="flex:1 1 90px">`).join('')}</div>
  ${LN()?'':'<p class="note">Les rappels fonctionnent dans l\'appli Android.</p>'}</div>`}
async function rappels(){const ln=LN();if(!ln)return;const r=P().rem;try{await ln.cancel({notifications:[0,1,2,3,4,5].map(i=>({id:42000+i}))});if(!r.on)return;
  let q=await ln.checkPermissions();if(q.display!=='granted')q=await ln.requestPermissions();if(q.display!=='granted')return;
  await ln.schedule({notifications:r.hs.filter(Boolean).slice(0,6).map((h,i)=>{const [a,b]=h.split(':').map(Number);return {id:42000+i,title:'Relaxation éclair',body:'Une expiration, « calme », et relâche les épaules. Vingt secondes.',schedule:{on:{hour:a,minute:b},allowWhileIdle:true},extra:{go:'appliquee'}}})})}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('#raBox [data-ra]');if(!b)return;const [a,x]=b.dataset.ra.split(':'),r=P();
  if(a==='play'){ui.log=r.e>0;ui.obs=false;render();A.doEx('med:'+E[Math.min(r.e,E.length-1)][1]);return}
  if(a==='log'){ui.log=true;ui.obs=false;render();setTimeout(()=>{const f=$('#raLog');f&&f.scrollIntoView({block:'center'})},50);return}
  if(a==='obs'){ui.obs=true;ui.log=false;render();setTimeout(()=>{const i=$('#raSit');i&&i.focus()},50);return}
  if(a==='nolog'||a==='noobs'){ui.log=ui.obs=false;return render()}
  if(a==='suite'){setP(()=>{P().e=Math.min(E.length-1,P().e+1)});ui.log=ui.obs=false;toast('Étape '+(P().e+1)+' : '+E[P().e][0]);render();window.scrollTo(0,0);return}
  if(a==='recul'){setP(()=>{P().e=Math.max(0,P().e-1)});ui.log=ui.obs=false;render();window.scrollTo(0,0);return}
  if(a==='voir'){const i=+x;if(i===r.e)return;if(i<r.e||(window.confirm?window.confirm(`Aller à l'étape ${i+1} ? Tu peux revenir en arrière quand tu veux.`):true)){setP(()=>{P().e=i});ui.log=ui.obs=false;render()}}});
document.addEventListener('submit',e=>{
  if(e.target.id==='raLog'){e.preventDefault();const av=+$('#raAv').value,ap=+$('#raAp').value;setP(()=>{const q=P();q.log.push({t:Date.now(),e:q.e,av,ap});q.log=q.log.slice(-400)});ui.log=false;
    toast(ap<av?'Noté. Ta tension a baissé, bravo.':'Noté. Chaque pratique compte, même quand la tension ne bouge pas.');render()}
  if(e.target.id==='raObs'){e.preventDefault();const sig=$('#raSig').value.trim();if(!sig){toast('Note au moins le premier signal.');return}
    setP(()=>{const q=P();q.obs.push({t:Date.now(),sit:$('#raSit').value.trim().slice(0,120),sig:sig.slice(0,120),n:+$('#raN').value});q.obs=q.obs.slice(-200)});ui.obs=false;toast('Noté. Tu apprends à les voir plus tôt.');render()}});
document.addEventListener('input',e=>{const o={raAv:'raAvO',raAp:'raApO',raN:'raNO'}[e.target.id];if(o){const x=document.getElementById(o);if(x)x.value=e.target.value}});
document.addEventListener('change',e=>{if(e.target.id==='raRemOn'){setP(()=>{P().rem.on=e.target.checked});rappels();if(e.target.checked)toast('Rappels activés.');return}
  if(e.target.matches&&e.target.matches('[data-rah]')){const i=+e.target.dataset.rah;setP(()=>{P().rem.hs[i]=e.target.value});rappels()}});
addEventListener('hashchange',()=>{if(location.hash==='#appliquee')render()});
setTimeout(()=>{if(location.hash==='#appliquee')render()},300);
function info(){const r=P();return {n:r.e+(r.e===E.length-1&&r.log.some(x=>x.e===r.e)?1:0),tot:E.length,started:r.e>0||r.log.length||r.obs.length}}
window.ElyraAppliquee={render,info,E,rappels};
})();
