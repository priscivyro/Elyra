/* ELYRA — Corps & fascias : silhouettes animées des exercices (SVG, sans dépendance).
   Une silhouette stylisée (pas une planche anatomique) décrite par des angles d'articulations, animée lentement entre des poses.
   Vue de côté (« side », tournée vers la droite) ou de face (« front »). Repère : viewBox 0 0 200 200, sol à y = 188.
   Angles des membres en degrés : 0 = vers le bas, 90 = vers l'avant (côté) ou vers l'extérieur (face), 180 = vers le haut.
   Tronc : tr = inclinaison (côté : + vers l'avant ; face : + vers la droite), bd = arrondi du dos, hd = tête (côté : + menton vers la poitrine ;
   face : + penchée à droite), ht = rotation de la tête (face, −1 à 1), sh = haussement d'épaules, sf = épaules vers l'avant, tw = rotation du buste (face),
   la / ra = bras gauche / droit [bras, avant-bras], ll / rl = jambe gauche / droite [cuisse, jambe, pied], hip = [x, y], bel = ventre. */
(function(){
const LEN={T:46,N:7,R:10,UA:28,FA:26,TH:36,SH:34,FT:11,S:15.5,W:8.6};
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
/* Jambe d'un seul tenant : tous les contours d'abord, puis les couleurs (pas de bosse au genou) */
function jambe(h,k,an,ft,far){const t8=lerp(h,k,0.78),F=far?' cf-far':'',L=(pts,w,c)=>`<path class="${c}${F}" d="M${pts.map(P).join(' L')}" stroke-width="${w}"/>`;
  return L([h,t8],15,'cf-o')+L([t8,k],13.4,'cf-o')+L([k,an],12,'cf-o')+L([an,ft],8.2,'cf-o')+L([h,t8],12.4,'cf-pantsl')+L([t8,k],10.8,'cf-pantsl')+L([k,an],9.4,'cf-pantsl')+L([an,ft],5.6,'cf-skinl')}
const rond=(p,r,c,far)=>`<circle class="${c} cf-ol${far?' cf-far':''}" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}"/>`;
function tete(head,hdir,R,front,ht){const fw=rot(hdir,90),dn=rot(hdir,180);const at=(phi,r)=>add(add(head,hdir,r*Math.cos(rad(phi))),fw,r*Math.sin(rad(phi)));let s='';
  if(!front){
    /* queue de cheval : attachée en haut à l'arrière, elle retombe dans le dos */
    const a0=at(-55,R*0.95),a1=at(-95,R*0.9);let g=[-fw[0]*0.45,1-fw[1]*0.45];const gl=Math.hypot(g[0],g[1])||1;g=[g[0]/gl,g[1]/gl];
    let tip=add(a1,g,R*2);if(tip[1]>189){tip=[tip[0]+(tip[0]>a1[0]?1:-1)*(tip[1]-189),189]}
    const nn=[-g[1],g[0]],mid=add(a1,g,R*1.05);s+=`<path class="cf-hair cf-ol" d="M${P(a0)} Q${P(add(mid,nn,R*0.75))} ${P(add(tip,nn,R*0.22))} Q${P(add(tip,g,R*0.25))} ${P(add(tip,nn,-R*0.22))} Q${P(add(mid,nn,-R*0.35))} ${P(a1)}Z"/>`;
    s+=rond(head,R,'cf-skin');
    const pts=[];for(let a=60;a>=-150;a-=12)pts.push(at(a,R+1.2));pts.push(at(-150,R+1.2));const inner=add(add(head,fw,-R*0.05),hdir,R*0.15);
    s+=`<path class="cf-hair cf-ol" d="M${P(pts[0])} L${pts.slice(1).map(P).join(' L')} Q${P(inner)} ${P(at(60,R+1.2))}Z"/>`;
    const ear=add(add(head,fw,-R*0.12),dn,R*0.2);s+=`<ellipse class="cf-skin cf-ol" cx="${f1(ear[0])}" cy="${f1(ear[1])}" rx="2" ry="2.8"/>`;
    const eye=add(add(head,fw,R*0.58),dn,-R*0.02);s+=`<circle class="cf-eye" cx="${f1(eye[0])}" cy="${f1(eye[1])}" r="1.3"/>`;
    const jo=add(add(head,fw,R*0.45),dn,R*0.35);s+=`<circle class="cf-joue" cx="${f1(jo[0])}" cy="${f1(jo[1])}" r="2.2"/>`;
    const m1=add(add(head,fw,R*0.66),dn,R*0.52),m2=add(add(head,fw,R*0.86),dn,R*0.45);s+=`<path class="cf-mouth" d="M${P(m1)} L${P(m2)}"/>`;
  }else{const sd=rot(hdir,90);
    /* chignon de la queue de cheval, visible au-dessus de la tête */
    const bun=add(add(head,hdir,R*0.95),sd,-ht*2);s+=`<ellipse class="cf-hair cf-ol" cx="${f1(bun[0])}" cy="${f1(bun[1])}" rx="${(R*0.5).toFixed(1)}" ry="${(R*0.38).toFixed(1)}"/>`;
    for(const sg of [-1,1]){const e=add(add(head,sd,sg*(R+0.4)),dn,R*0.1);s+=`<ellipse class="cf-skin cf-ol" cx="${f1(e[0])}" cy="${f1(e[1])}" rx="1.8" ry="2.6"/>`}
    s+=rond(head,R,'cf-skin');
    const pts=[];for(let a=-100;a<=100;a+=12.5)pts.push(at(a,R+1.2));const mid=add(add(head,hdir,R*0.5),sd,ht*3);
    s+=`<path class="cf-hair cf-ol" d="M${P(pts[0])} L${pts.slice(1).map(P).join(' L')} Q${P(add(add(head,hdir,R*0.3),sd,R*0.7))} ${P(mid)} Q${P(add(add(head,hdir,R*0.3),sd,-R*0.75))} ${P(pts[0])}Z"/>`;
    for(const sg of [-1,1]){const e=add(add(head,sd,sg*3.6+ht*4.6),dn,0.8),op=Math.max(0,1-Math.max(0,sg*ht)*1.1);s+=`<circle class="cf-eye" cx="${f1(e[0])}" cy="${f1(e[1])}" r="1.4" opacity="${op.toFixed(2)}"/>`;
      const j=add(add(head,sd,sg*5.6+ht*4),dn,3.6);s+=`<circle class="cf-joue" cx="${f1(j[0])}" cy="${f1(j[1])}" r="2" opacity="${op.toFixed(2)}"/>`}
    const m=add(add(head,sd,ht*5),dn,R*0.52);s+=`<path class="cf-mouth" d="M${P(add(m,sd,-2.3))} Q${P(add(m,dn,1.4))} ${P(add(m,sd,2.3))}"/>`}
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
      return seg([sho,e,w],6.2,'cf-skinl',far)+rond(h,3,'cf-skin',far)};
    const leg=(a,far)=>{const k=add(hip,limb(a[0]),L.TH),an=add(k,limb(a[1]),L.SH),ft=add(an,limb(a[2]??90),L.FT);
      return jambe(hip,k,an,ft,far)};
    s+=arm(o.la,1)+leg(o.ll,1);
    s+=seg([shUp,neck],6,'cf-skinl');
    const hb=add(hip,back,11.5),hf=add(hip,fwd,8.5),mb=add(mid,back,9),mf=add(mid,fwd,9+(o.bel||0)*2.5),sb=add(sho,back,9),sf=add(sho,fwd,8.5),top=add(shUp,dir,3.5);
    const ch=add(add(hip,dir,L.T*0.72),fwd,11.5);/* poitrine */
    s+=`<path class="cf-skin cf-ol" d="M${P(add(mid,fwd,8))} L${P(sf)} Q${P(add(top,fwd,3))} ${P(top)} Q${P(add(top,back,6))} ${P(sb)} L${P(add(mid,back,8))}Z"/>`;
    const tt=add(hip,dir,L.T*0.8),tb=add(tt,back,9),tf=add(tt,fwd,9.5);
    s+=`<path class="cf-shirt cf-ol" d="M${P(add(add(hip,dir,7),fwd,9))} Q${P(mf)} ${P(ch)} Q${P(add(ch,dir,3))} ${P(tf)} Q${P(add(tt,dir,2))} ${P(tb)} Q${P(mb)} ${P(add(add(hip,dir,7),back,10.5))}Z"/>`;
    s+=`<path class="cf-o" d="M${P(add(tt,back,1))} L${P(add(sho,dir,1))}" stroke-width="4.6"/><path class="cf-shirtl" d="M${P(add(tt,back,1))} L${P(add(sho,dir,1))}" stroke-width="2.4"/>`;
    s+=`<path class="cf-pants cf-ol" d="M${P(add(add(hip,dir,8),fwd,9))} L${P(add(add(hip,dir,8),back,10.5))} Q${P(add(add(hip,back,14),dir,-2))} ${P(add(add(hip,dir,-8),back,6))} L${P(add(add(hip,dir,-6),fwd,7))} Q${P(add(hf,dir,2))} ${P(add(add(hip,dir,8),fwd,9))}Z"/>`;
    s+=leg(o.rl,0)+arm(o.ra,0);
    s+=tete(head,hdir,L.R+0.5,false,0);
  }else{
    const lat=[Math.cos(rad(tr)),Math.sin(rad(tr))],up=dir;const chest=add(hip,dir,L.T);const sw=L.S*(1-.45*Math.abs(o.tw||0));
    const shL=add(add(chest,lat,-sw),up,o.sh||0),shR=add(add(chest,lat,sw),up,o.sh||0);
    const hL=add(hip,lat,-L.W),hR=add(hip,lat,L.W);const ls=o.legScale||1;
    const base=add(chest,up,2),hdir=rot(up,o.hd||0),neck=add(base,hdir,L.N+2),head=add(base,hdir,L.N+L.R+3);
    const arm=(p,a,sg)=>{const d1=[sg*Math.sin(rad(a[0])),Math.cos(rad(a[0]))],e=add(p,d1,L.UA),d2=[sg*Math.sin(rad(a[1])),Math.cos(rad(a[1]))],w=add(e,d2,L.FA),h=add(e,d2,L.FA+3),sl=add(p,d1,L.UA*0.48);
      return seg([p,e,w],6.2,'cf-skinl')+rond(h,3,'cf-skin')};
    const leg=(p,a,sg)=>{const d1=[sg*Math.sin(rad(a[0])),Math.cos(rad(a[0]))],k=add(p,d1,L.TH*ls),d2=[sg*Math.sin(rad(a[1])),Math.cos(rad(a[1]))],an=add(k,d2,L.SH),ft=add(an,[sg*4,1.5],1);
      return jambe(p,k,an,ft,false)};
    s+=leg(hL,o.ll,-1)+leg(hR,o.rl,1);
    s+=`<path class="cf-pants" d="M${P(add(add(hL,lat,-3.5),up,9))} L${P(add(add(hR,lat,3.5),up,9))} L${P(add(add(hR,lat,6.2),up,-1))} Q${P(add(hip,up,-15))} ${P(add(add(hL,lat,-6.2),up,-1))}Z"/>`;
    s+=seg([base,neck],6.5,'cf-skinl');
    const wL=add(add(hL,lat,-4),up,2),wR=add(add(hR,lat,4),up,2),cL=add(shL,lat,-1),cR=add(shR,lat,1);
    /* épaules et haut du buste (peau), puis le débardeur à fines bretelles */
    const wa=add(chest,up,-L.T*0.5);
    s+=`<path class="cf-skin cf-ol" d="M${P(add(wa,lat,-sw*0.7))} L${P(add(cL,up,-3))} Q${P(add(cL,up,3))} ${P(add(add(base,lat,-4),up,1))} Q${P(add(base,up,-3))} ${P(add(add(base,lat,4),up,1))} Q${P(add(cR,up,3))} ${P(add(cR,up,-3))} L${P(add(wa,lat,sw*0.7))}Z"/>`;
    const bL=add(add(chest,lat,-sw*0.52),up,0.5),bR=add(add(chest,lat,sw*0.52),up,0.5),aL=add(add(chest,lat,-sw*0.86),up,-9),aR=add(add(chest,lat,sw*0.86),up,-9),nk=add(chest,up,-9);
    s+=`<path class="cf-shirt cf-ol" d="M${P(wL)} Q${P(add(wa,lat,-sw*0.62))} ${P(aL)} Q${P(add(aL,up,5))} ${P(bL)} L${P(add(bL,lat,3))} Q${P(add(nk,lat,-3))} ${P(nk)} Q${P(add(nk,lat,3))} ${P(add(bR,lat,-3))} L${P(bR)} Q${P(add(aR,up,5))} ${P(aR)} Q${P(add(wa,lat,sw*0.62))} ${P(wR)} Z"/>`;
    s+=`<path class="cf-collier" d="M${P(add(add(base,lat,-3.5),up,-1))} Q${P(add(base,up,-6))} ${P(add(add(base,lat,3.5),up,-1))}"/>`;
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
