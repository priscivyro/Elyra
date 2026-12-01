/* ELYRA · le compagnon : la lumière d'ELYRA (la sphère dorée du logo), vivante (SVG, aucune dépendance, fonctionne hors ligne).
   ElyraMascotte.create(el,état) → mascotte ; états : repos, ecoute, reflexion, parole, respiration, joie, reconfort, sommeil.
   ElyraMascotte.face(el,opts) → même interface que ElyraFace (state, expr, level, talk, sync, quiet, destroy).
   La bouche suit le vrai niveau du son quand il est connu (level) ; sinon un rythme de syllabes (talk). */
(function(){
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let uid=0;
/* expressions : yeux (ouverts, heureux, fermés), ouverture, regard, sourire, bouche, joues, inclinaison, lumière */
const E={
 sourire:{eyes:'o',open:1,gx:0,gy:0,smile:.8,mouth:.12,w:11,ck:.35,tilt:0,glow:1,n:'Sourire chaleureux'},
 attentive:{eyes:'o',open:1.12,gx:0,gy:0,smile:.25,mouth:0,w:9,ck:.22,tilt:5,glow:1.05,n:'Attentive'},
 reflexion:{eyes:'o',open:.9,gx:4,gy:-4,smile:0,mouth:0,w:6,ck:.15,tilt:-4,glow:1.15,n:'Réflexion'},
 paisible:{eyes:'c',open:1,gx:0,gy:0,smile:.5,mouth:0,w:10,ck:.3,tilt:0,glow:.95,n:'Paisible'},
 fermes:{eyes:'c',open:1,gx:0,gy:0,smile:.15,mouth:0,w:8,ck:.15,tilt:0,glow:.9,n:'Yeux fermés'},
 joie:{eyes:'h',open:1,gx:0,gy:0,smile:1,mouth:.55,w:12,ck:.42,tilt:0,glow:1.25,n:'Joie'},
 curiosite:{eyes:'o',open:1.15,gx:-3,gy:-2,smile:.3,mouth:.35,w:6,ck:.25,tilt:9,glow:1.1,n:'Curiosité'},
 soutien:{eyes:'o',open:.78,gx:0,gy:1.5,smile:.55,mouth:0,w:10,ck:.4,tilt:-5,glow:1,n:'Soutien'},
 endormie:{eyes:'c',open:1,gx:0,gy:0,smile:0,mouth:.15,w:5,ck:.1,tilt:3,glow:.55,n:'Endormie'},
 encourage:{eyes:'o',open:.98,gx:0,gy:-1,smile:.95,mouth:.32,w:11,ck:.36,tilt:3,glow:1.15,n:'Encourageante'}};
/* états animés */
const S={
 repos:{n:'Repos',e:'sourire',halo:'#d8f3ee',cap:'Elle flotte, respire doucement, cligne des yeux et regarde autour d’elle.'},
 ecoute:{n:'Écoute',e:'attentive',halo:'#e4dcfb',cap:'Quand tu parles, elle te regarde, penche la tête, et sa lumière suit ta voix.'},
 reflexion:{n:'Réflexion',e:'reflexion',halo:'#e9e4fb',cap:'Son regard bouge un peu et sa lumière pulse pendant qu’elle prépare sa réponse.'},
 parole:{n:'Parole',e:'sourire',halo:'#dff4f0',cap:'Sa bouche suit la voix. Dans l’appli, elle suivra le vrai son de la voix naturelle ; ici, c’est une imitation.'},
 respiration:{n:'Respiration',e:'paisible',halo:'#dff4f0',cap:'Elle gonfle à l’inspiration et se dégonfle lentement à l’expiration, au rythme de l’exercice.'},
 joie:{n:'Joie',e:'joie',halo:'#fbefd0',cap:'Un petit rebond discret quand tu termines une étape.'},
 reconfort:{n:'Réconfort',e:'soutien',halo:'#fbe1de',cap:'Mouvements ralentis, regard doux, lumière chaude : elle est là, simplement.'},
 sommeil:{n:'Sommeil',e:'endormie',halo:'#d9d6ee',cap:'Yeux fermés, flottement très lent, lumière presque éteinte.'}};

function markup(id){return `<svg viewBox="0 0 240 250" class="masc" role="img" aria-label="ELYRA, une lumière qui t'accompagne">
<defs>
<radialGradient id="${id}o" cx=".38" cy=".34" r=".72"><stop offset="0" stop-color="#FFF4E4"/><stop offset=".45" stop-color="#F2CFA3"/><stop offset="1" stop-color="#D39A6A"/></radialGradient>
<radialGradient id="${id}h"><stop offset="0" class="hs" stop-color="#F3D9B5" stop-opacity=".75"/><stop offset=".55" class="hs" stop-color="#F3D9B5" stop-opacity=".25"/><stop offset="1" class="hs" stop-color="#F3D9B5" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9C79C"/><stop offset="1" stop-color="#C08E63"/></linearGradient>
<linearGradient id="${id}s" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7FA894"/><stop offset="1" stop-color="#C7DDCF"/></linearGradient>
<filter id="${id}f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>
<ellipse class="sh" cx="120" cy="236" rx="46" ry="6" fill="#292943" opacity=".12"/>
<g class="fl">
<circle class="ha" cx="120" cy="124" r="104" fill="url(#${id}h)"/>
<g class="ar"><path d="M52 132 C54 86 86 58 124 58 C156 58 182 78 190 108 C178 84 154 68 124 68 C92 68 62 92 52 132 Z" fill="url(#${id}g)" opacity=".75"/></g>
<path class="lf" d="M150 182 C152 158 168 138 192 128 C190 152 176 174 150 182 Z" fill="url(#${id}s)" opacity=".85"/>
<g class="bd"><circle class="co" cx="120" cy="124" r="52" fill="#FBE3C6" opacity=".5" filter="url(#${id}f)"/><circle class="orb" cx="120" cy="124" r="40" fill="url(#${id}o)"/>
<ellipse cx="106" cy="108" rx="13" ry="8" fill="#fff" opacity=".55" transform="rotate(-30 106 108)"/></g>
</g>
<g class="fx"></g>
</svg>`}

const lerp=(a,b,k)=>a+(b-a)*k;
const HALO={repos:'#F3D9B5',ecoute:'#CFC2F3',reflexion:'#D9CFF6',parole:'#F5D9B0',respiration:'#CFE3D6',joie:'#F5D58B',reconfort:'#F6C7B6',sommeil:'#B9B3E0'};
class Masc{
 constructor(host,state,opt){opt=opt||{};this.id='m'+(++uid);host.innerHTML=markup(this.id);this.svg=host.querySelector('svg');const q=s=>this.svg.querySelector(s),qa=s=>[...this.svg.querySelectorAll(s)];
  Object.assign(this,{sh:q('.sh'),fl:q('.fl'),ha:q('.ha'),ar:q('.ar'),lf:q('.lf'),bd:q('.bd'),co:q('.co'),fx:q('.fx'),hs:qa('.hs')});
  this.cur={...E[S[state]?S[state].e:'sourire']};this.state=null;this.t0=performance.now();this.squish=0;this.bounce=-9;this.talk=null;this.fxAt=0;this.static=!!opt.static;
  this.set(state);this.svg.addEventListener('click',()=>this.poke());}
 set(st){this.state=st;this.tgt={...E[S[st].e]};this.st0=performance.now();this.fx.innerHTML='';
  if(st==='joie')this.bounce=0;this.talk=st==='parole';if(st!=='parole'){this.seq=null;this.lvl=null}
  this.hs.forEach(s=>s.setAttribute('stop-color',HALO[st]||HALO.repos))}
 expr(name){if(E[name])this.tgt={...E[name]}}
 poke(){this.squish=1;if(this.state!=='sommeil'&&this.state!=='respiration'){this.tgt={...E.joie};clearTimeout(this.pk);this.pk=setTimeout(()=>{this.tgt={...E[S[this.state].e]}},900)}}
 frame(now){const t=(now-this.t0)/1000*(this.state==='reconfort'||this.state==='sommeil'?.55:1),c=this.cur,g=this.tgt;
  for(const key in g)if(typeof g[key]==='number')c[key]=lerp(c[key],g[key],.08);
  // respiration
  let br=Math.sin(t*1.15)*.5+.5;let cue='';
  if(this.state==='respiration'){const cyc=10,ph=((now-this.st0)/1000)%cyc;br=ph<4?(1-Math.cos(ph/4*Math.PI))/2:(1+Math.cos((ph-4)/6*Math.PI))/2;cue=ph<4?'Inspire…':'Expire…';br*=2.4}
  else br*=.5;
  if(this.brT){const k=Math.min(1,(now-this.brT.t0)/(this.brT.d*1000)),e=(1-Math.cos(k*Math.PI))/2;this.extBr=this.brT.from+(this.brT.to-this.brT.from)*e}
  if(this.extBr!=null)br=this.extBr*2.4;
  // la voix fait briller la lumière
  let mo=0;if(this.lvl!=null&&this.state==='parole'){mo=lerp(this._m||0,this.lvl*1.15,.45);this._m=mo}
  else if(this.seq){const k=Math.floor((now-this.seq.start)/this.seq.step);if(k>=0&&k<this.seq.a.length){mo=lerp(this._m||0,this.seq.a[k],.45);this._m=mo}else if(now-this.seq.start>this.seq.dur){this.seq=null;this._m=0}}
  let by=0;if(this.bounce>=0){const b=(now-this.st0)/1000;by=-Math.abs(Math.sin(b*5.2))*10*Math.exp(-b*1.6);if(b>3)this.bounce=-9}
  if(this.state==='joie'&&now>this.fxAt){this.fxAt=now+260;this.spark()}
  if(this.state==='sommeil'&&now>this.fxAt){this.fxAt=now+1800;this.zz()}
  this.squish=lerp(this.squish,0,.09);const sq=Math.sin(this.squish*Math.PI)*this.squish;
  const fy=RM?0:Math.sin(t*1.1)*(this.state==='sommeil'?3:5)+by,sc=1+br*.07+mo*.07+sq*.08;
  this.fl.setAttribute('transform',`translate(0 ${fy.toFixed(2)})`);
  this.bd.setAttribute('transform',`translate(120 124) scale(${sc.toFixed(4)}) translate(-120 -124)`);
  this.ar.setAttribute('transform',`rotate(${(RM?0:t*(this.state==='reflexion'?24:7)).toFixed(2)} 120 124)`);
  this.lf.setAttribute('transform',`rotate(${(RM?0:Math.sin(t*.8)*4).toFixed(2)} 150 182)`);
  this.sh.setAttribute('rx',(46-fy*.8).toFixed(1));this.sh.setAttribute('opacity',(.12-fy*.003).toFixed(3));
  const pulse=this.state==='reflexion'?.25*Math.sin(t*4.5):this.state==='ecoute'?.18*Math.sin(t*6):0,gl=c.glow+pulse+mo*.5;
  this.co.setAttribute('opacity',Math.max(.2,Math.min(1,gl*.6)).toFixed(3));this.ha.setAttribute('opacity',Math.max(.25,Math.min(1,gl*.85)).toFixed(3));
  this.ha.setAttribute('r',(96+br*10+pulse*14+mo*12).toFixed(1));this.svg.style.opacity=this.state==='sommeil'?.85:1;
  return cue}
 spark(){const s=document.createElementNS('http://www.w3.org/2000/svg','circle');const a=Math.random()*Math.PI*2,r=70+Math.random()*30;
  s.setAttribute('cx',120+Math.cos(a)*r);s.setAttribute('cy',130+Math.sin(a)*r*.8);s.setAttribute('r',2+Math.random()*2.5);s.setAttribute('fill',['#F5C96B','#F28C83','#A9DED0','#DCD5E8'][Math.floor(Math.random()*4)]);
  s.style.transition='opacity 1.2s, transform 1.2s';this.fx.appendChild(s);requestAnimationFrame(()=>{s.style.opacity=0;s.style.transform='translateY(-14px)'});setTimeout(()=>s.remove(),1300)}
 zz(){const z=document.createElementNS('http://www.w3.org/2000/svg','text');z.textContent='z';z.setAttribute('x',172);z.setAttribute('y',80);z.setAttribute('fill','#b7a9ff');z.setAttribute('font-size',18);z.setAttribute('font-family','DM Serif Display, serif');
  z.style.transition='opacity 3s, transform 3s';this.fx.appendChild(z);requestAnimationFrame(()=>{z.style.opacity=0;z.style.transform='translate(14px,-40px)'});setTimeout(()=>z.remove(),3100)}
}


const live=new Set();let raf=0;
function loop(now){raf=0;let any=false;for(const m of live){if(m.dead){live.delete(m);continue}if(!m.svg.isConnected){live.delete(m);continue}
  if(m.svg.getClientRects().length===0)continue;any=true;try{m.frame(now)}catch(e){}}
  if(live.size)raf=requestAnimationFrame(loop)}
function track(m){live.add(m);m.frame(performance.now());if(!raf)raf=requestAnimationFrame(loop)}
function create(host,state){const m=new Masc(host,S[state]?state:'repos');track(m);return m}
const MAPS={idle:'repos',listen:'ecoute',think:'reflexion',speak:'parole'};
const MAPE={neutre:'sourire',doux:'sourire',sourire:'sourire',attentif:'attentive',soucieux:'soutien'};
function face(host,opt){opt=opt||{};const wrap=document.createElement('div');wrap.className='fl fl-masc';wrap.dataset.state='idle';host.innerHTML='';host.appendChild(wrap);
  const m=create(wrap,'repos');m.svg.setAttribute('aria-label',opt.label||'ELYRA');
  const lipsFn=window.ElyraLive&&window.ElyraLive.lips;
  return{el:wrap,m,
    state(s){const k=MAPS[s]||s;if(S[k]&&m.state!==k)m.set(k);wrap.dataset.state=s},
    expr(e){const k=E[e]?e:MAPE[e];if(k)m.expr(k)},
    level(v){m.lvl=Math.max(0,Math.min(1,v))},
    talk(text,sec){const a=lipsFn?lipsFn(text):String(text).split('').map(c=>/[aeiouyéèêàâôîû]/i.test(c)?.8:/[ .,]/.test(c)?0:.25);
      m.lvl=null;m.seq={a,start:performance.now(),dur:sec*1000,step:Math.max(45,sec*1000/Math.max(1,a.length))}},
    sync(i,text){if(!m.seq)return;const k=Math.round(i/Math.max(1,text.length)*m.seq.a.length);m.seq.start=performance.now()-k*m.seq.step},
    quiet(){m.seq=null;m.lvl=null},
    destroy(){m.dead=true;live.delete(m)}}}
window.ElyraMascotte={create,face,expressions:E,states:S};
})();
