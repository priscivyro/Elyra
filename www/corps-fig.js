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
/* Personnage illustré : peau, t-shirt, pantalon, cheveux, chaussures. Chaque membre est un trait épais posé sur un contour plus foncé. */
const seg=(pts,w,c,far)=>{const d='M'+pts.map(P).join(' L');return `<path class="cf-o${far?' cf-far':''}" d="${d}" stroke-width="${w+2.6}"/><path class="${c}${far?' cf-far':''}" d="${d}" stroke-width="${w}"/>`};
const rond=(p,r,c,far)=>`<circle class="${c} cf-ol${far?' cf-far':''}" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}"/>`;
function tete(head,hdir,R,front,ht){const fw=rot(hdir,90),dn=rot(hdir,180);const at=(phi,r)=>add(add(head,hdir,r*Math.cos(rad(phi))),fw,r*Math.sin(rad(phi)));let s='';
  if(!front){s+=rond(head,R,'cf-skin');
    const pts=[];for(let a=62;a>=-150;a-=12)pts.push(at(a,R+1.6));pts.push(at(-150,R+1.6));const inner=add(head,fw,-R*0.1);
    s+=`<path class="cf-hair cf-ol" d="M${P(pts[0])} L${pts.slice(1).map(P).join(' L')} Q${P(inner)} ${P(at(62,R+1.6))}Z"/>`;
    const ear=add(add(head,fw,-R*0.18),dn,R*0.18);s+=`<ellipse class="cf-skin cf-ol" cx="${f1(ear[0])}" cy="${f1(ear[1])}" rx="2.2" ry="3"/>`;
    const eye=add(add(head,fw,R*0.55),dn,-R*0.05);s+=`<circle class="cf-eye" cx="${f1(eye[0])}" cy="${f1(eye[1])}" r="1.25"/>`;
    const m1=add(add(head,fw,R*0.62),dn,R*0.5),m2=add(add(head,fw,R*0.85),dn,R*0.42);s+=`<path class="cf-mouth" d="M${P(m1)} L${P(m2)}"/>`;
  }else{s+=rond(head,R,'cf-skin');const sd=rot(hdir,90);
    for(const sg of [-1,1]){const e=add(add(head,sd,sg*(R+0.6)),dn,R*0.05);s+=`<ellipse class="cf-skin cf-ol" cx="${f1(e[0])}" cy="${f1(e[1])}" rx="2" ry="2.8"/>`}
    s+=rond(head,R,'cf-skin');
    const pts=[];for(let a=-104;a<=104;a+=13)pts.push(at(a,R+1.7));const mid=add(add(head,hdir,R*0.42),sd,ht*3);
    s+=`<path class="cf-hair cf-ol" d="M${P(pts[0])} L${pts.slice(1).map(P).join(' L')} Q${P(add(add(head,hdir,R*0.15),sd,R*0.8))} ${P(mid)} Q${P(add(add(head,hdir,R*0.2),sd,-R*0.9))} ${P(pts[0])}Z"/>`;
    for(const sg of [-1,1]){const e=add(add(head,sd,sg*3.7+ht*4.6),dn,0.6),op=Math.max(0,1-Math.max(0,sg*ht)*1.1);s+=`<circle class="cf-eye" cx="${f1(e[0])}" cy="${f1(e[1])}" r="1.3" opacity="${op.toFixed(2)}"/>`}
    const m=add(add(head,sd,ht*5),dn,R*0.5);s+=`<path class="cf-mouth" d="M${P(add(m,sd,-2.4))} Q${P(add(m,dn,1.3))} ${P(add(m,sd,2.4))}"/>`}
  return s}
function draw(o){const L=LEN,v=o.v||'side';const hip=o.hip,tr=o.tr||0;let s='';
  const dir=[Math.sin(rad(tr)),-Math.cos(rad(tr))];
  if(v==='side'){
    const back=[dir[1],-dir[0]],fwd=[-back[0],-back[1]];
    const shUp=add(add(add(hip,dir,L.T),fwd,o.sf||0),dir,o.sh||0);
    const mid=add(add(hip,dir,L.T/2),back,(o.bd||0)*16);
    const hdir=rot(dir,o.hd||0),neck=add(shUp,hdir,L.N+2),head=add(shUp,hdir,L.N+L.R+3);
    const sho=add(shUp,dir,-3);
    const arm=(a,far)=>{const e=add(sho,limb(a[0]),L.UA),w=add(e,limb(a[1]),L.FA),h=add(e,limb(a[1]),L.FA+3);const sl=add(sho,limb(a[0]),L.UA*0.44);
      return seg([sho,e,w],6.6,'cf-skinl',far)+seg([sho,sl],8.8,'cf-shirtl',far)+rond(h,3.1,'cf-skin',far)};
    const leg=(a,far)=>{const k=add(hip,limb(a[0]),L.TH),an=add(k,limb(a[1]),L.SH),ft=add(an,limb(a[2]??90),L.FT);
      return seg([hip,k],13,'cf-pantsl',far)+seg([k,an],10.5,'cf-pantsl',far)+seg([an,ft],6.4,'cf-shoel',far)};
    s+=arm(o.la,1)+leg(o.ll,1);
    s+=seg([shUp,neck],6,'cf-skinl');
    const hb=add(hip,back,10),hf=add(hip,fwd,9),mb=add(mid,back,11.5),mf=add(mid,fwd,11+(o.bel||0)*2.5),sb=add(sho,back,10),sf=add(sho,fwd,10),top=add(shUp,dir,3.5);
    s+=`<path class="cf-shirt cf-ol" d="M${P(hf)} Q${P(mf)} ${P(sf)} Q${P(add(top,fwd,3))} ${P(top)} Q${P(add(top,back,6))} ${P(sb)} Q${P(mb)} ${P(hb)} Z"/>`;
    s+=rond(hip,10,'cf-pants');
    s+=leg(o.rl,0)+arm(o.ra,0);
    s+=tete(head,hdir,L.R+0.5,false,0);
  }else{
    const lat=[Math.cos(rad(tr)),Math.sin(rad(tr))],up=dir;const chest=add(hip,dir,L.T);const sw=L.S*(1-.45*Math.abs(o.tw||0));
    const shL=add(add(chest,lat,-sw),up,o.sh||0),shR=add(add(chest,lat,sw),up,o.sh||0);
    const hL=add(hip,lat,-L.W),hR=add(hip,lat,L.W);const ls=o.legScale||1;
    const base=add(chest,up,2),hdir=rot(up,o.hd||0),neck=add(base,hdir,L.N+2),head=add(base,hdir,L.N+L.R+3);
    const arm=(p,a,sg)=>{const d1=[sg*Math.sin(rad(a[0])),Math.cos(rad(a[0]))],e=add(p,d1,L.UA),d2=[sg*Math.sin(rad(a[1])),Math.cos(rad(a[1]))],w=add(e,d2,L.FA),h=add(e,d2,L.FA+3),sl=add(p,d1,L.UA*0.48);
      return seg([p,e,w],6.4,'cf-skinl')+seg([add(p,d1,1.5),sl],8.4,'cf-shirtl')+rond(h,3.1,'cf-skin')};
    const leg=(p,a,sg)=>{const d1=[sg*Math.sin(rad(a[0])),Math.cos(rad(a[0]))],k=add(p,d1,L.TH*ls),d2=[sg*Math.sin(rad(a[1])),Math.cos(rad(a[1]))],an=add(k,d2,L.SH),ft=add(an,[sg*4,1.5],1);
      return seg([p,k],12.5,'cf-pantsl')+seg([k,an],10,'cf-pantsl')+seg([add(an,[0,-1],1),ft],7,'cf-shoel')};
    s+=leg(hL,o.ll,-1)+leg(hR,o.rl,1);
    s+=`<path class="cf-pants cf-ol" d="M${P(add(hL,lat,-6))} L${P(add(hR,lat,6))} L${P(add(add(hR,lat,5),up,-8))} L${P(add(add(hL,lat,-5),up,-8))}Z"/>`;
    s+=seg([base,neck],6.5,'cf-skinl');
    const wL=add(add(hL,lat,-4),up,2),wR=add(add(hR,lat,4),up,2),cL=add(shL,lat,-1),cR=add(shR,lat,1);
    s+=`<path class="cf-shirt cf-ol" d="M${P(wL)} Q${P(add(add(chest,up,-L.T*0.45),lat,-sw*0.78))} ${P(add(cL,up,-3))} Q${P(add(cL,up,3))} ${P(add(add(base,lat,-4),up,1))} Q${P(add(base,up,-3))} ${P(add(add(base,lat,4),up,1))} Q${P(add(cR,up,3))} ${P(add(cR,up,-3))} Q${P(add(add(chest,up,-L.T*0.45),lat,sw*0.78))} ${P(wR)} Z"/>`;
    s+=arm(shL,o.la,-1)+arm(shR,o.ra,1);
    s+=tete(head,hdir,L.R+0.5,true,o.ht||0);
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
