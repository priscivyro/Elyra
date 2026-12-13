/* ELYRA — Corps & fascias : silhouettes animées des exercices (SVG, sans dépendance).
   Une silhouette stylisée (pas une planche anatomique) décrite par des angles d'articulations, animée lentement entre des poses.
   Vue de côté (« side », tournée vers la droite) ou de face (« front »). Repère : viewBox 0 0 200 200, sol à y = 188.
   Angles des membres en degrés : 0 = vers le bas, 90 = vers l'avant (côté) ou vers l'extérieur (face), 180 = vers le haut.
   Tronc : tr = inclinaison (côté : + vers l'avant ; face : + vers la droite), bd = arrondi du dos, hd = tête (côté : + menton vers la poitrine ;
   face : + penchée à droite), ht = rotation de la tête (face, −1 à 1), sh = haussement d'épaules, sf = épaules vers l'avant, tw = rotation du buste (face),
   la / ra = bras gauche / droit [bras, avant-bras], ll / rl = jambe gauche / droite [cuisse, jambe, pied], hip = [x, y], bel = ventre. */
(function(){
const LEN={T:46,N:7,R:10,UA:28,FA:26,TH:36,SH:34,FT:11,S:17,W:8};
const BASES={
 debout:{v:'side',hip:[96,118],tr:0,la:[4,8],ra:[-4,4],ll:[2,0,90],rl:[-2,0,90]},
 assis:{v:'side',hip:[86,153],tr:-4,la:[30,70],ra:[25,65],ll:[90,0,90],rl:[88,0,90],prop:'chaise'},
 sol:{v:'side',hip:[104,176],tr:-90,hd:0,la:[88,92],ra:[92,90],ll:[130,14,95],rl:[132,12,95],prop:'tapis'},
 quatre:{v:'side',hip:[86,152],tr:70,hd:-70,la:[0,0],ra:[3,0],ll:[0,-90,-90],rl:[-3,-90,-90],prop:'tapis'},
 genou:{v:'side',hip:[96,154],tr:0,la:[10,40],ra:[5,30],ll:[90,0,90],rl:[-25,-90,-90],prop:'tapis'},
 debout_f:{v:'front',hip:[100,118],tr:0,la:[8,4],ra:[8,4],ll:[3,0],rl:[3,0]},
 assis_f:{v:'front',hip:[100,146],tr:0,la:[12,-20],ra:[12,-20],ll:[6,0],rl:[6,0],legScale:0.62,prop:'chaise_f'}};
const rad=a=>a*Math.PI/180;
const add=(p,v,k=1)=>[p[0]+v[0]*k,p[1]+v[1]*k];
const limb=a=>[Math.sin(rad(a)),Math.cos(rad(a))];
const rot=(v,t)=>{const c=Math.cos(rad(t)),s=Math.sin(rad(t));return [v[0]*c-v[1]*s,v[0]*s+v[1]*c]};
const f1=x=>Math.round(x*10)/10;
const P=p=>f1(p[0])+' '+f1(p[1]);
function merge(base,pose){const o=JSON.parse(JSON.stringify(BASES[base]||BASES.debout));for(const k in pose)if(k!=='t'&&k!=='h')o[k]=Array.isArray(pose[k])?pose[k].slice():pose[k];return o}
function lerp(a,b,u){if(Array.isArray(a)&&Array.isArray(b))return a.map((x,i)=>lerp(x,b[i]??x,u));if(typeof a==='number'&&typeof b==='number')return a+(b-a)*u;return u<.5?a:b}
function mix(A,B,u){const o={};for(const k of new Set([...Object.keys(A),...Object.keys(B)]))o[k]=k in A&&k in B?lerp(A[k],B[k],u):(k in B?B[k]:A[k]);return o}
function props(p,v){if(p==='chaise')return `<g class="cf-prop"><path d="M60 156 H104 M64 156 V188 M100 156 V188 M60 156 V112"/></g>`;
  if(p==='chaise_f')return `<g class="cf-prop"><path d="M74 150 H126 M78 150 V188 M122 150 V188"/></g>`;
  if(p==='appui')return `<g class="cf-prop"><path d="M150 102 H166 M154 102 V188 M164 102 V188 M154 140 H164"/></g>`;
  if(p==='chaise_sol')return `<g class="cf-prop"><path d="M22 189 H182 M140 154 H186 M144 154 V188 M182 154 V188"/></g>`;
  if(p==='tapis')return `<g class="cf-prop"><path d="M22 189 H182"/></g>`;return ''}
/* Dessine une pose complète (objet déjà fusionné avec la base) */
function draw(o){const L=LEN,v=o.v||'side';const hip=o.hip,tr=o.tr||0;let s='';
  const dir=[Math.sin(rad(tr)),-Math.cos(rad(tr))];
  if(v==='side'){
    const back=[dir[1],-dir[0]],fwd=[-back[0],-back[1]];
    const shUp=add(add(add(hip,dir,L.T),fwd,o.sf||0),dir,o.sh||0);
    const mid=add(add(hip,dir,L.T/2),back,(o.bd||0)*16);
    const hdir=rot(dir,o.hd||0),neck=add(shUp,hdir,L.N),head=add(shUp,hdir,L.N+L.R+2);
    const arm=(a,far)=>{const e=add(shUp,limb(a[0]),L.UA),w=add(e,limb(a[1]),L.FA);return `<path class="cf-l${far?' cf-far':''}" d="M${P(shUp)} L${P(e)} L${P(w)}"/>`};
    const leg=(a,far)=>{const k=add(hip,limb(a[0]),L.TH),an=add(k,limb(a[1]),L.SH),ft=add(an,limb(a[2]??90),L.FT);return `<path class="cf-l${far?' cf-far':''}" d="M${P(hip)} L${P(k)} L${P(an)} L${P(ft)}"/>`};
    s+=arm(o.la,1)+leg(o.ll,1);
    s+=`<path class="cf-t cf-ts" d="M${P(hip)} Q${P(mid)} ${P(shUp)}"/><path class="cf-t" d="M${P(shUp)} L${P(neck)}"/>`;
    if(o.bel)s+=`<path class="cf-bel" d="M${P(add(add(hip,dir,10),fwd,2))} Q${P(add(add(hip,dir,20),fwd,6+o.bel*6))} ${P(add(add(hip,dir,30),fwd,2))}"/>`;
    s+=leg(o.rl,0)+arm(o.ra,0);
    s+=`<circle class="cf-h" cx="${f1(head[0])}" cy="${f1(head[1])}" r="${L.R}"/>`;
    const nose=add(head,rot(hdir,90),L.R-2.5);s+=`<circle class="cf-n" cx="${f1(nose[0])}" cy="${f1(nose[1])}" r="1.6"/>`;
  }else{
    const lat=[Math.cos(rad(tr)),Math.sin(rad(tr))],up=dir;const chest=add(hip,dir,L.T);const sw=L.S*(1-.45*Math.abs(o.tw||0));
    const shL=add(add(chest,lat,-sw),up,o.sh||0),shR=add(add(chest,lat,sw),up,o.sh||0);
    const hL=add(hip,lat,-L.W),hR=add(hip,lat,L.W);const ls=o.legScale||1;
    const base=add(chest,up,2),hdir=rot(up,o.hd||0),neck=add(base,hdir,L.N),head=add(base,hdir,L.N+L.R+2);
    const arm=(p,a,sg)=>{const d1=[sg*Math.sin(rad(a[0])),Math.cos(rad(a[0]))],e=add(p,d1,L.UA),d2=[sg*Math.sin(rad(a[1])),Math.cos(rad(a[1]))],w=add(e,d2,L.FA);return `<path class="cf-l" d="M${P(p)} L${P(e)} L${P(w)}"/>`};
    const leg=(p,a,sg)=>{const d1=[sg*Math.sin(rad(a[0])),Math.cos(rad(a[0]))],k=add(p,d1,L.TH*ls),d2=[sg*Math.sin(rad(a[1])),Math.cos(rad(a[1]))],an=add(k,d2,L.SH),ft=add(an,[sg,0],6);return `<path class="cf-l" d="M${P(p)} L${P(k)} L${P(an)} L${P(ft)}"/>`};
    s+=leg(hL,o.ll,-1)+leg(hR,o.rl,1);
    s+=`<path class="cf-t" d="M${P(hL)} L${P(shL)} M${P(hR)} L${P(shR)} M${P(shL)} Q${P(add(chest,up,4))} ${P(shR)} M${P(hL)} L${P(hR)} M${P(base)} L${P(neck)}"/>`;
    s+=arm(shL,o.la,-1)+arm(shR,o.ra,1);
    s+=`<circle class="cf-h" cx="${f1(head[0])}" cy="${f1(head[1])}" r="${L.R}"/>`;
    const ht=o.ht||0,side=rot(hdir,90),dn=rot(hdir,180);
    for(const sg of [-1,1]){const e=add(add(head,side,sg*3.6+ht*4.6),dn,-1.5),op=Math.max(0,1-Math.max(0,sg*ht)*1.1);s+=`<circle class="cf-n" cx="${f1(e[0])}" cy="${f1(e[1])}" r="1.4" opacity="${op.toFixed(2)}"/>`}
    const no=add(add(head,side,ht*6),dn,2.4);s+=`<circle class="cf-n" cx="${f1(no[0])}" cy="${f1(no[1])}" r="1.2"/>`;
  }
  return s}
/* Cadre ajusté à la silhouette (toutes les poses de l'exercice et l'accessoire), pour qu'elle remplisse la vignette */
const VB=new WeakMap();
function cadre(fig){if(VB.has(fig))return VB.get(fig);const k=fig.k||[{}];let s=props(fig.p||BASES[fig.b]?.prop,fig.v);for(const x of k)s+=draw(merge(fig.b||'debout',x));
let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const m of s.matchAll(/(-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g)){const x=+m[1],y=+m[2];if(x<-50||x>250||y<-50||y>250)continue;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  for(const m of s.matchAll(/cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)){const x=+m[1],y=+m[2];x0=Math.min(x0,x-12);x1=Math.max(x1,x+12);y0=Math.min(y0,y-12);y1=Math.max(y1,y+12)}
  if(!(x1>x0))return '0 0 200 200';x0-=16;y0-=16;x1+=16;y1=Math.max(y1+6,196);let w=x1-x0,h=y1-y0;if(w<h*0.8){const d=h*0.8-w;x0-=d/2;w=h*0.8}if(h<w*0.55){const d=w*0.55-h;y0-=d;h=w*0.55}
  const r=[x0,y0,w,h].map(v=>Math.round(v)).join(' ');VB.set(fig,r);return r}
function svg(fig,u){const k=fig.k||[{}],o=pose(fig,u);return `<svg viewBox="${cadre(fig)}" class="cf-svg" aria-hidden="true"><ellipse class="cf-ombre" cx="100" cy="190" rx="62" ry="4"/>${props(fig.p||BASES[fig.b]?.prop,fig.v)}<g class="cf-fig">${draw(o)}</g></svg>`}
/* Pose au temps u (secondes) dans une boucle d'images clés ; chaque clé a une durée t (transition vers la suivante) et un maintien h */
function pose(fig,u){const k=fig.k||[{}],B=x=>merge(fig.b||'debout',x);if(k.length<2||u==null)return B(k[0]||{});
  const seg=k.map(x=>(x.t??2.4)+(x.h??0.4)),tot=seg.reduce((a,b)=>a+b,0);let t=((u%tot)+tot)%tot,i=0;while(t>seg[i]){t-=seg[i];i++}
  const a=B(k[i]),b=B(k[(i+1)%k.length]),hold=k[i].h??0.4;if(t<=hold)return a;const x=Math.min(1,(t-hold)/(k[i].t??2.4)),e=.5-.5*Math.cos(Math.PI*x);return mix(a,b,e)}
/* Anime un conteneur ; s'arrête tout seul quand il quitte la page */
const reduit=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function animer(el,fig,opts){if(!el)return;const t0=performance.now();el.innerHTML=svg(fig,0);const g=()=>el.querySelector('.cf-fig');
  if((fig.k||[]).length<2)return;let pause=false;el._cf={set p(v){pause=v}};const lent=reduit()?0.35:1;let acc=0,last=t0;
  const step=now=>{if(!el.isConnected)return;if(!pause&&!document.hidden)acc+=(now-last)/1000*lent;last=now;const G=g();if(G)G.innerHTML=draw(pose(fig,acc));requestAnimationFrame(step)};requestAnimationFrame(step)}
window.ElyraCorpsFig={svg,animer,pose,draw,BASES,LEN};
})();
