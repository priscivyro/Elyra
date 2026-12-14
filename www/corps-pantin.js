/* ELYRA — Personnage articulé (pantin) découpé dans les fiches de Priscilla (tools/pantin).
   Chaque pièce tourne autour de son articulation ; les coordonnées sont celles des fiches d'origine.
   Pose : { pièce: angle (degrés, sens horaire), 'pièce.d': [dx,dy], 'pièce.sx': échelle horizontale, root: [dx,dy] }.
   Une pièce « _loin » est la même pièce, plus sombre, dessinée derrière (l'autre jambe).
   API : ElyraPantin.monter(el, fig, anime) dessine dans un conteneur ; renvoie false si la figure n'existe pas. */
(function(){
const VUES={
 front:{mi:{f_epaule_g:'f_bras_g',f_epaule_d:'f_bras_d'},root:[511,398],sol:[511,730,110],ordre:[
  ['f_jambe_d','f_cuisse_d'],['f_jambe_g','f_cuisse_g'],['f_cuisse_d','root'],['f_cuisse_g','root'],['f_buste','root'],
  ['f_bras_d','f_buste'],['f_avbras_d','f_bras_d'],['f_bras_g','f_buste'],['f_avbras_g','f_bras_g'],['f_epaule_g','f_buste'],['f_epaule_d','f_buste'],['f_tete','f_buste']]},
 side:{root:[845,398],sol:[830,730,95],ordre:[
  ['s_cuisse_loin','root'],['s_jambe_loin','s_cuisse_loin'],['s_pied_loin','s_jambe_loin'],['s_buste','root'],
  ['s_cuisse','root'],['s_jambe','s_cuisse'],['s_pied','s_jambe'],['s_bras','s_buste'],['s_avbras','s_bras'],['s_tete','s_buste']]},
 assis:{root:[152,418],sol:[200,560,120],def:{'a_pied_loin.d':[9,-10]},decor:'fiche-postures_chaise',ordre:[
  ['a_cuisse_loin','root'],['a_jambe_loin','a_cuisse_loin'],['a_pied_loin','a_jambe_loin'],['a_bassin','root'],
  ['a_cuisse','root'],['a_jambe','a_cuisse'],['a_pied','a_jambe'],['a_buste','root'],['a_bras','a_buste'],['a_avbras','a_bras'],['a_tete','a_buste']]},
 sol:{root:[605,512],def:{'o_cuisse_loin.d':[1,-11]},decor:'fiche-postures_tapis',ordre:[
  ['o_tete','o_buste'],['o_cuisse_loin','o_buste',[605,512]],['o_jambe_loin','o_cuisse_loin'],['o_pied_loin','o_jambe_loin'],
  ['o_buste','root',[515,512]],['o_cuisse','o_buste',[605,512]],['o_jambe','o_cuisse'],['o_pied','o_jambe'],['o_bras','o_buste']]},
 face_assise:{mi:{fa_epaule_g:'fa_bras_g',fa_epaule_d:'fa_bras_d'},root:[431,620],sol:[431,1092,175],decor:'fiche-assise-face_chaise',ordre:[
  ['fa_jambes','root'],['fa_buste','root'],['fa_bras_d','fa_buste'],['fa_avbras_d','fa_bras_d'],['fa_bras_g','fa_buste'],['fa_avbras_g','fa_bras_g'],['fa_epaule_g','fa_buste'],['fa_epaule_d','fa_buste'],['fa_tete','fa_buste']]},
 quatre:{root:[1150,430],sol:[1120,562,170],ordre:[
  ['q_jambe','root'],['q_cuisse','root'],['q_bas','root'],['q_haut','q_bas'],['q_tete','q_haut'],
  ['q_bras','monde',null,{suit:'q_haut',bout:[1012,397]}]]}};
let J=null,IMG={},pret=null,echec=false;const enAttente=new Set();
function charger(){if(pret)return pret;
  if(!window.fetch||!window.DOMMatrix||!window.Image){echec=true;pret=Promise.resolve();return pret}
  pret=fetch('pantin/pieces.json').then(r=>r.json()).then(j=>{J=j;return Promise.all(Object.keys(j).map(n=>new Promise(ok=>{const i=new Image();i.onload=()=>ok();i.onerror=()=>ok();i.src='pantin/'+n+'.webp';IMG[n]=i})))})
   .catch(()=>{J=null;echec=true}).then(()=>{for(const f of enAttente)try{f()}catch(e){}enAttente.clear()});return pret}
const base=n=>n.replace('_loin','');
function matrices(vue,pose){const V=VUES[vue],M={},K={},D=V.ordre,parN=Object.fromEntries(D.map(x=>[x[0],x]));const r=pose.root||[0,0];
  const R0=new DOMMatrix().translate(r[0],r[1]);const W0=new DOMMatrix();
  const cin=n=>n==='root'?R0:n==='monde'?W0:(calc(n),K[n]);
  const calc=n=>{if(n==='root')return R0;if(n==='monde')return W0;if(M[n])return M[n];const [,par,pv,opt]=parN[n];const j=J[base(n)];const piv=pv||[j.px,j.py];
    let ang=pose[n]||(V.mi&&V.mi[n]?0.5*(pose[V.mi[n]]||0):0);let P=cin(par);/* l'épaule suit le bras à moitié */
    if(par!=='root'&&par!=='monde'){const a=calc(par).transformPoint(new DOMPoint(piv[0],piv[1])),b=P.transformPoint(new DOMPoint(piv[0],piv[1]));if(a.x!==b.x||a.y!==b.y)P=new DOMMatrix().translate(a.x-b.x,a.y-b.y).multiply(P)}
    if(opt&&opt.suit){const S=calc(opt.suit),b=opt.bout,t=S.transformPoint(new DOMPoint(b[0],b[1])),w=P.transformPoint(new DOMPoint(piv[0],piv[1]));
      ang+=(Math.atan2(t.y-w.y,t.x-w.x)-Math.atan2(b[1]-piv[1],b[0]-piv[0]))*180/Math.PI}
    const d=pose[n+'.d']||(V.mi&&V.mi[n]&&pose[V.mi[n]+'.d'])||(V.def&&V.def[n+'.d'])||[0,0]/* l'autre pied, un peu en retrait */,sx=pose[n+'.sx']||1,sy=pose[n+'.sy']||1;
    K[n]=P.translate(d[0],d[1]).translate(piv[0],piv[1]).rotate(ang).translate(-piv[0],-piv[1]);
    M[n]=K[n].translate(piv[0],piv[1]).scale(sx,sy).translate(-piv[0],-piv[1]);return M[n]};
  for(const [n] of D)calc(n);return M}
function lerp(a,b,u){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[k],y=b[k];
  if(Array.isArray(x)||Array.isArray(y)){const p=x||[0,0],q=y||[0,0];o[k]=[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u]}else{const n0=(k.endsWith('.sx')||k.endsWith('.sy'))?1:0,p=x??n0,q=y??n0;o[k]=p+(q-p)*u}}return o}
function poseA(fig,t){const k=fig.k||[{}],B=x=>Object.assign({},fig.base||{},x.p||{});if(k.length<2||t==null)return B(k[0]||{});
  const seg=k.map(x=>(x.t??2.4)+(x.h??0.4)),tot=seg.reduce((a,b)=>a+b,0);let u=((t%tot)+tot)%tot,i=0;while(u>seg[i]){u-=seg[i];i++}
  const a=B(k[i]),b=B(k[(i+1)%k.length]),h=k[i].h??0.4;if(u<=h)return a;const x=Math.min(1,(u-h)/(k[i].t??2.4));return lerp(a,b,.5-.5*Math.cos(Math.PI*x))}
/* Cadre : toutes les poses de la figure, décor compris */
const CAD=new WeakMap();
function cadre(fig){if(CAD.has(fig))return CAD.get(fig);const V=VUES[fig.v];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  const add=(m,j)=>{for(const [a,b] of [[j.x,j.y],[j.x+j.w,j.y],[j.x,j.y+j.h],[j.x+j.w,j.y+j.h]]){const p=m.transformPoint(new DOMPoint(a,b));x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}};
  const ks=(fig.k||[{}]).map(x=>Object.assign({},fig.base||{},x.p||{}));
  for(const p of ks){const M=matrices(fig.v,p);for(const [n] of V.ordre)add(M[n],J[base(n)])}
  if(V.decor&&J[V.decor])add(new DOMMatrix(),J[V.decor]);
  for(const b of fig.props||[]){x0=Math.min(x0,b[0]);y0=Math.min(y0,b[1]);x1=Math.max(x1,b[0]+b[2]);y1=Math.max(y1,b[1]+b[3])}
  if(V.sol)y1=Math.max(y1,V.sol[1]+10);
  const m=Math.max(x1-x0,y1-y0)*0.05,r=[x0-m,y0-m,x1+m,y1+m];CAD.set(fig,r);return r}
function dessiner(cv,fig,t){const ctx=cv.getContext('2d'),V=VUES[fig.v],W=cv.width,H=cv.height;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
  const [x0,y0,x1,y1]=cadre(fig),s=Math.min(W/(x1-x0),H/(y1-y0)),ox=(W-(x1-x0)*s)/2-x0*s,oy=(H-(y1-y0)*s)/2-y0*s;
  const B=new DOMMatrix().translate(ox,oy).scale(s);ctx.setTransform(B);ctx.imageSmoothingQuality='high';
  if(V.sol){const [cx,cy,rx]=V.sol;ctx.fillStyle='rgba(110,90,70,.13)';ctx.beginPath();ctx.ellipse(cx,cy,rx,rx*0.11,0,0,7);ctx.fill()}
  if(V.decor&&IMG[V.decor]){const j=J[V.decor];ctx.drawImage(IMG[V.decor],j.x,j.y)}
  for(const b of fig.props||[]){ctx.fillStyle='#E4D8C4';ctx.strokeStyle='#8C7F70';ctx.lineWidth=2.5;ctx.beginPath();ctx.roundRect(b[0],b[1],b[2],b[3],8);ctx.fill();ctx.stroke()}
  const M=matrices(fig.v,poseA(fig,t));
  for(const [n] of V.ordre){const j=J[base(n)],im=IMG[base(n)];if(!im||!im.complete||!im.naturalWidth)continue;
    ctx.setTransform(B.multiply(M[n]));if(n.endsWith('_loin'))ctx.filter='brightness(0.8)';ctx.drawImage(im,j.x,j.y);ctx.filter='none'}}
const reduit=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function monter(el,fig,anime,repli){if(!el||!fig||!VUES[fig.v])return false;if(echec&&!J){if(repli)repli();return true}
  const go=()=>{if(!J){if(repli)repli();return}if(!el.isConnected&&el._pt)return;const r=el.getBoundingClientRect(),dpr=Math.min(3,window.devicePixelRatio||1);
    let cv=el.querySelector('canvas.cf-pantin');if(!cv){el.innerHTML='';cv=document.createElement('canvas');cv.className='cf-pantin';cv.setAttribute('aria-hidden','true');el.appendChild(cv)}
    cv.width=Math.max(60,Math.round((r.width||120)*dpr));cv.height=Math.max(60,Math.round((r.height||120)*dpr));
    const k=fig.k||[];const t0=k.length>1?((k[0].t??2.4)+(k[0].h??0.4)):null;dessiner(cv,fig,t0);el._pt=1;
    if(!anime||k.length<2)return;let pause=false;el._cf={set p(v){pause=v}};const lent=reduit()?0.35:1;let acc=0,last=performance.now();
    const step=now=>{if(!el.isConnected)return;if(!pause&&!document.hidden)acc+=(now-last)/1000*lent;last=now;dessiner(cv,fig,acc);requestAnimationFrame(step)};requestAnimationFrame(step)};
  if(J&&Object.keys(IMG).length)go();else{enAttente.add(go);charger()}return true}

window.ElyraPantin={monter,dessiner,cadre,charger,VUES,poseA,get pret(){return !!J}};
charger();
})();
