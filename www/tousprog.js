/* ELYRA — Mes programmes : un seul endroit pour les 25 programmes de l'appli (Relâcher le corps, TAG, parcours courts,
   programmes santé de 7, 14 et 30 jours), rangés par thème, avec ceux en cours en premier. */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G}=A;
const FAM=[['anx','🌀','Anxiété et pensées'],['corps','💪','Corps et tensions'],['som','🌙','Sommeil'],['moral','💛','Moral et émotions'],['quot','☀️','Énergie, travail, habitudes'],['sante','🌸','Santé et hormones']];
/* [source, id, thème] — les titres et la durée viennent de chaque module. */
const LISTE=[['rel','relacher','corps'],['tag','tag','anx'],['sp','serenite30','anx'],['sp','act14','anx'],
 ['pc','anx','anx'],['pc','panique','anx'],['pc','anticip','anx'],['pc','controle','anx'],['pc','rumi','anx'],['pc','perfection','anx'],['sp','securite','anx'],
 ['sp','tensions','corps'],['pc','sommeil','som'],['sp','dormir','som'],
 ['pc','confiance','moral'],['pc','emotions','moral'],['pc','soin','moral'],['pc','elan','moral'],
 ['pc','pro','quot'],['sp','energie','quot'],['sp','habitudes','quot'],
 ['sp','digestion','sante'],['sp','alimentation','sante'],['sp','peri','sante'],['sp','meno','sante']];
let filtre='';

function info([src,id,fam]){const P=A.st().prof;
  if(src==='rel'){const n=Object.keys((P.relach||{}).done||{}).length;return{t:'Relâcher le corps anxieux',d:'30 jours pour apaiser les tensions et l\'hypervigilance',len:'30 jours',n,tot:30,go:'#relacher',fam}}
  if(src==='tag'){const T=window.ELYRA_TAG,m=(P.tag&&P.tag.m)||{},n=T?T.mods.filter(x=>{const s=m[x.id]||{};return s.fini||(s.ex&&s.synth)}).length:0;
    return{t:'Programme TAG',d:'Apprivoiser l\'anxiété généralisée, inspiré des TCC et de l\'ACT',len:(T?T.mods.length:8)+' modules',n,tot:T?T.mods.length:8,go:'#programme',fam}}
  if(src==='pc'){const p=((window.ELYRA_CONTENT||{}).progs||[]).find(x=>x.id===id);if(!p)return null;const n=((P.prog||{}).done||{})[id]||[];
    return{t:G(p.n),d:G(p.d||''),len:p.s.length+' jours',n:n.length,tot:p.s.length,go:'pc:'+id,fam}}
  const E=window.ElyraProgrammes,p=E&&E.P.find(x=>x[0]===id);if(!p)return null;const n=Object.keys((((P.sante||{}).prog||{})[id]||{}).done||{}).length;
  return{t:G(p[1]),d:G(p[2]),len:p[4].length+' jours',n,tot:p[4].length,go:'sp:'+id,fam}}

function ouvrir(go){if(go.startsWith('#')){location.hash=go;return}
  if(go.startsWith('pc:')){location.hash='#parcours';setTimeout(()=>{const b=document.querySelector(`#progBox [data-prog="${go.slice(3)}"]`);if(b)b.click()},80);return}
  if(go.startsWith('sp:')){location.hash='#sante';setTimeout(()=>{try{window.ElyraSante.render('prog');window.ElyraProgrammes.render(go.slice(3));window.scrollTo(0,0)}catch(e){}},80)}}

function carte(x,i){const pc=Math.round(x.n/x.tot*100),fini=x.n>=x.tot;
  return `<button class="pga" data-pga="${i}"><span class="pga-h"><b>${esc(x.t)}</b><i>${esc(x.len)}</i></span><small>${esc(x.d)}</small>
   ${x.n?`<span class="pga-bar"><i style="width:${pc}%"></i></span><small class="pga-s">${fini?'✓ Terminé, tu peux le refaire quand tu veux':`${x.n} sur ${x.tot} · continuer`}</small>`:''}</button>`}
function render(){const box=$('#pgAll');if(!box)return;const L=LISTE.map(info).filter(Boolean);box._l=L;
  const cours=L.map((x,i)=>[x,i]).filter(([x])=>x.n>0&&x.n<x.tot);
  box.innerHTML=`${cours.length?`<h2 class="hub-h">▶️ En cours</h2>${cours.map(([x,i])=>carte(x,i)).join('')}`:`<div class="card mt"><p>Tu ne suis aucun programme pour l'instant. Si tu hésites, « 30 jours pour apprivoiser l'anxiété » est un bon point de départ : un petit pas par jour.</p><button class="main mt" data-pga="${L.findIndex(x=>x.go==='sp:serenite30')}">Commencer</button></div>`}
   <div class="row chips mt2" role="group" aria-label="Thèmes"><button data-pgf="" aria-pressed="${!filtre}">Tous</button>${FAM.map(([k,ic,n])=>`<button data-pgf="${k}" aria-pressed="${filtre===k}">${ic} ${esc(n)}</button>`).join('')}</div>
   ${FAM.filter(f=>!filtre||f[0]===filtre).map(([k,ic,n])=>`<h2 class="hub-h">${ic} ${esc(n)}</h2>${L.map((x,i)=>x.fam===k?carte(x,i):'').join('')}`).join('')}`}
document.addEventListener('click',e=>{const f=e.target.closest('#pgAll [data-pgf]');if(f){filtre=f.dataset.pgf;render();return}
  const b=e.target.closest('#pgAll [data-pga]');if(!b)return;const x=$('#pgAll')._l[+b.dataset.pga];if(x)ouvrir(x.go)});
addEventListener('hashchange',()=>{if(location.hash==='#programmes')render()});
if(location.hash==='#programmes')setTimeout(render,50);
window.ElyraTousProgrammes={render,LISTE,info};
})();
