/* ELYRA — Mes progrès : bilan de la semaine ou du mois, tous modules confondus.
   Humeur, stress, sommeil, énergie, pratiques, activité, puis des « liens possibles » entre ces données
   (ex. stress plus haut après les nuits courtes). Ce sont des associations observées dans les notes de la personne :
   jamais une cause, jamais un diagnostic. Les données santé ne sont utilisées que si l'espace santé a été accepté. */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G}=A;
const DAY=864e5,key=t=>{const x=new Date(t);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const avg=a=>{const b=a.filter(x=>x!=null&&!isNaN(x));return b.length?b.reduce((x,y)=>x+y,0)/b.length:null};
const f1=v=>v==null?'—':(Math.round(v*10)/10).toString().replace('.',',');
const hm=(b,w)=>{if(!b||!w)return null;const [h1,m1]=b.split(':').map(Number),[h2,m2]=w.split(':').map(Number);if(isNaN(h1)||isNaN(h2))return null;let d=(h2*60+m2)-(h1*60+m1);if(d<=0)d+=1440;return d/60};
let per=7;

/* Une ligne par jour, avec tout ce qui a été noté ce jour-là. */
function jours(n){const P=A.st().prof,I=A.st().items,S=P.sante&&P.sante.ok?P.sante:null,D={},now=Date.now();
  for(let i=0;i<n;i++){const k=key(now-i*DAY);D[k]={k,st:[],mo:[],prat:0,min:0,sos:0}}
  for(const x of I){const k=key(x.t),d=D[k];if(!d)continue;
    if(x.stress!=null&&x.kind!=='sos')d.st.push(+x.stress);if(x.mood)d.mo.push(+x.mood);
    if(x.kind==='pratique'||x.kind==='outil'){d.prat++;d.min+=+x.min||0}if(x.kind==='sos')d.sos++;
    if(x.kind==='sommeil'){const dd=D[x.night]||d;dd.sq=+x.q||null;dd.sh=hm(x.bed,x.wake)}}
  if(S){for(const k in D){const J=(S.jour||{})[k];if(J){if(J.en!=null)D[k].en=+J.en;if(J.act)D[k].act=+J.act;if(J.dig){const g=['bal','nau','ret','fat'].reduce((a,v)=>a+(+J.dig[v]||0),0);D[k].dig=g}}
      try{const ph=window.ElyraSante&&window.ElyraSante.phase(k);if(ph)D[k].ph=ph[0]}catch(e){}}
    const N=window.ElyraNutrition;if(N&&N.profil)for(const r of S.repas||[]){const d=D[key(r.t)];if(!d)continue;try{const pic=N.profil(r.items).some(b=>b[2]==='Pic possible');d.rep=(d.rep||0)+1;if(pic)d.pic=(d.pic||0)+1}catch(e){}}}
  return Object.values(D).map(d=>({...d,s:avg(d.st),m:avg(d.mo)})).sort((a,b)=>a.k<b.k?-1:1)}

function kpis(n){const all=jours(2*n),cur=all.slice(n),prev=all.slice(0,n);
  const m=(L,f)=>avg(L.map(f)),T=[
   ['Humeur','/5',m(cur,d=>d.m),m(prev,d=>d.m),1],['Stress déclaré','/10',m(cur,d=>d.s),m(prev,d=>d.s),-1],
   ['Sommeil','/5',m(cur,d=>d.sq),m(prev,d=>d.sq),1],['Durée de sommeil',' h',m(cur,d=>d.sh),m(prev,d=>d.sh),1],
   ['Énergie','/10',m(cur,d=>d.en),m(prev,d=>d.en),1]];
  const pr=cur.reduce((a,d)=>a+d.prat,0),mi=cur.reduce((a,d)=>a+d.min,0),ac=cur.reduce((a,d)=>a+(d.act||0),0),jr=cur.filter(d=>d.st.length||d.mo.length||d.prat||d.sq!=null||d.en!=null).length;
  return {T,pr,mi,ac,jr,cur}}
function tendance(c,p,sens){if(c==null||p==null)return '';const d=c-p;if(Math.abs(d)<(Math.abs(c)>6?.5:.3))return '<i class="bp-t">stable</i>';
  const mieux=d*sens>0;return `<i class="bp-t ${mieux?'up':'down'}">${d>0?'↗':'↘'} ${mieux?'mieux':'un peu moins bien'} qu'avant</i>`}
function spark(L,f,max){const P=L.map((d,i)=>[i,f(d)]).filter(p=>p[1]!=null);if(P.length<2)return '';const w=280,h=56,X=i=>6+i*(w-12)/(L.length-1),Y=v=>h-6-(v/max)*(h-12);
  return `<svg class="bp-sp" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline fill="none" stroke="var(--lav,#9B8FD1)" stroke-width="2" stroke-linejoin="round" points="${P.map(p=>X(p[0])+','+Y(p[1])).join(' ')}"/>${P.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="2.5" fill="var(--lav,#9B8FD1)"/>`).join('')}</svg>`}

/* Liens possibles sur 60 jours : on compare deux groupes de jours, avec au moins 3 jours dans chacun. */
function liens(){const D=jours(60),out=[],nxt={};D.forEach((d,i)=>nxt[d.k]=D[i+1]);
  const cmp=(A1,B1,f,seuil)=>{const a=A1.map(f).filter(v=>v!=null),b=B1.map(f).filter(v=>v!=null);if(a.length<3||b.length<3)return null;const x=avg(a),y=avg(b);return Math.abs(x-y)>=seuil?[x,y,a.length+b.length]:null};
  let r;
  if(r=cmp(D.filter(d=>d.sh!=null&&d.sh<6),D.filter(d=>d.sh!=null&&d.sh>=7),d=>d.s,1))out.push([`Les jours qui suivent une nuit de moins de 6 h, ton stress déclaré est en moyenne de ${f1(r[0])}/10, contre ${f1(r[1])}/10 après une nuit de 7 h ou plus.`,r[2],'sommeil']);
  if(r=cmp(D.filter(d=>d.sq!=null&&d.sq>=4),D.filter(d=>d.sq!=null&&d.sq<=2),d=>d.en,1.5))out.push([`Après les nuits que tu notes comme bonnes, ton énergie est en moyenne de ${f1(r[0])}/10, contre ${f1(r[1])}/10 après les nuits difficiles.`,r[2],'sommeil']);
  if(r=cmp(D.filter(d=>d.prat>0),D.filter(d=>!d.prat),d=>d.s,1))out.push([r[0]<r[1]?`Les jours où tu prends un moment pour toi (exercice, respiration…), ton stress déclaré est en moyenne de ${f1(r[0])}/10, contre ${f1(r[1])}/10 les autres jours.`:`Tu fais plus souvent un exercice les jours où ton stress est haut (${f1(r[0])}/10 contre ${f1(r[1])}/10) : c'est bien, tu utilises tes outils quand tu en as besoin.`,r[2],'pratique']);
  if(r=cmp(D.filter(d=>(d.act||0)>=20),D.filter(d=>d.en!=null&&!d.act),d=>d.m,.5))out.push([`Les jours avec au moins 20 minutes d'activité physique, ton humeur est en moyenne de ${f1(r[0])}/5, contre ${f1(r[1])}/5 sans activité notée.`,r[2],'activite']);
  const lut=D.filter(d=>d.ph==='luteale'||d.ph==='menstruelle'),fol=D.filter(d=>d.ph==='folliculaire'||d.ph==='ovulatoire');
  if(r=cmp(lut,fol,d=>d.s,1))out.push([`Pendant la fin de ton cycle et tes règles, ton stress déclaré est en moyenne de ${f1(r[0])}/10, contre ${f1(r[1])}/10 en première moitié de cycle (phases estimées).`,r[2],'cycle']);
  if(r=cmp(lut,fol,d=>d.en,1.5))out.push([`Ton énergie est en moyenne de ${f1(r[0])}/10 en fin de cycle et pendant les règles, contre ${f1(r[1])}/10 en première moitié de cycle (phases estimées).`,r[2],'cycle']);
  if(r=cmp(D.filter(d=>(d.dig||0)>=3),D.filter(d=>d.dig===0),d=>d.s,1))out.push([`Les jours où ta digestion est plus difficile, ton stress déclaré est en moyenne de ${f1(r[0])}/10, contre ${f1(r[1])}/10 les jours sans gêne. Le stress et le ventre se parlent souvent dans les deux sens.`,r[2],'digestion']);
  if(r=cmp(D.filter(d=>d.pic>0),D.filter(d=>d.rep&&!d.pic),d=>d.en,1.5))out.push([`Les jours avec un repas « pic possible », ton énergie est en moyenne de ${f1(r[0])}/10, contre ${f1(r[1])}/10 les autres jours où tu as noté tes repas.`,r[2],'repas']);
  return out}

function render(){const box=$('#bilanPlus');if(!box)return;const P=A.st().prof,{T,pr,mi,ac,jr,cur}=kpis(per),obsOn=!!P.anticip;
  const vide=!jr;const L=obsOn?liens():[];
  box.innerHTML=`<div class="row chips"><button data-bp="7" aria-pressed="${per===7}">Ma semaine</button><button data-bp="30" aria-pressed="${per===30}">Mon mois</button></div>
   ${vide?`<p class="sub mt">Rien de noté sur ${per===7?'ces 7':'ces 30'} derniers jours. Ce n'est pas grave : le bilan se remplira tout seul quand tu noteras ton humeur, ton sommeil ou ton énergie.</p>`:`
   <p class="sub mt">${esc(G(`Tu as noté quelque chose ${jr} jour${jr>1?'s':''} sur ${per}${pr?`, avec ${pr} moment${pr>1?'s':''} pour toi (${mi} min)`:''}${ac?` et ${ac} min d'activité physique`:''}.`))}</p>
   <div class="bp-grid mt">${T.filter(t=>t[2]!=null).map(([n,u,c,p,s])=>`<div class="bp-k"><small>${esc(n)}</small><b>${f1(c)}<span>${u}</span></b>${tendance(c,p,s)}</div>`).join('')}</div>
   ${[['Stress',d=>d.s,10],['Humeur',d=>d.m,5],['Sommeil',d=>d.sq,5],['Énergie',d=>d.en,10]].map(([n,f,mx])=>{const sv=spark(cur,f,mx);return sv?`<div class="bp-row"><small>${n}</small>${sv}</div>`:''}).join('')}
   <p class="note">Comparé ${per===7?'à la semaine précédente':'au mois précédent'}. Une période plus difficile n'est pas un échec : c'est une information.</p>`}
   <h3 class="mt2">Liens possibles</h3>
   ${!obsOn?'<p class="sub">Les observations sont désactivées (Mon espace).</p>':L.length?L.map(([t,n])=>`<div class="obs">${esc(t)}<small>Observé sur ${n} jours de tes notes. Une association possible, pas forcément une cause.</small></div>`).join(''):`<p class="sub">Pas encore assez de notes pour voir des liens. Plus tu notes ton humeur, ton sommeil, ton énergie${P.sante&&P.sante.ok?', ta digestion et tes repas':''}, plus ELYRA pourra en repérer, sans pression.</p>`}
   ${P.sante&&P.sante.ok?'':'<p class="note">En acceptant l\'espace Santé & Équilibre, ton énergie, ton cycle, ta digestion et tes repas pourront aussi entrer dans ce bilan.</p>'}`}
document.addEventListener('click',e=>{const b=e.target.closest('#bilanPlus [data-bp]');if(!b)return;per=+b.dataset.bp;render()});
window.ElyraBilans={render,liens,jours,kpis};
})();
