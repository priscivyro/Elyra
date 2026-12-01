/* ELYRA — Santé & Équilibre : Mes analyses et ma glycémie.
   Bilans sanguins importés (PDF lu sur le téléphone avec pdf.js, ou photo d'une page), recopiés par le petit serveur puis VÉRIFIÉS par la personne.
   Aucune interprétation médicale : on compare seulement chaque valeur à l'intervalle de référence écrit par le laboratoire.
   Données : ST.prof.sante.labo = [{id,date,src,items:[{n,v,u,min,max,txt}]}], ST.prof.sante.gly = [{t,v,u,m,note}], ST.prof.sante.glyCible = {min,max} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,setP}=A;
const H=()=>{const P=A.st().prof;P.sante=P.sante||{};const S=P.sante;if(!S.labo)S.labo=[];if(!S.gly)S.gly=[];return S};
const DAY=864e5,iso=t=>new Date(t).toISOString().slice(0,10),fr=d=>new Date(d+(d.length===10?'T12:00':'')).toLocaleDateString('fr-BE',{day:'numeric',month:'short',year:'numeric'});
const nf=v=>v==null?'—':String(Math.round(v*100)/100).replace('.',',');

/* Catalogue : nom courant, famille, synonymes (l'ordre compte : HbA1c avant hémoglobine, ferritine avant fer). */
const CAT=[
 ['TSH','Thyroïde',/\btsh\b|thyr[eé]o.?stimul/i],['T4 libre','Thyroïde',/t4\s*l|\bft4|thyroxine\s+libre|^t4\b/i],['T3 libre','Thyroïde',/t3\s*l|\bft3|triiodo|^t3\b/i],
 ['Anticorps anti-TPO','Thyroïde',/tpo|peroxydase/i],['Anticorps anti-thyroglobuline','Thyroïde',/thyroglobul|anti.?tg\b/i],
 ['HbA1c','Glycémie & insuline',/hba1c|glyqu|glycosyl/i],['Glucose à jeun','Glycémie & insuline',/glyc[ée]mie|glucose/i],['Insuline','Glycémie & insuline',/insulin/i],
 ['Ferritine','Fer & vitamines',/ferritin/i],['Fer sérique','Fer & vitamines',/^fer\b|fer\s+s[ée]rique|\bsideremi/i],['Saturation de la transferrine','Fer & vitamines',/satur/i],
 ['Vitamine D','Fer & vitamines',/vitamine?\s*d\b|25.?oh|calcif[eé]diol/i],['Vitamine B12','Fer & vitamines',/b12|cobalamin/i],['Folates','Fer & vitamines',/folate|acide folique|\bb9\b/i],
 ['Cholestérol total','Lipides',/cholest[ée]rol\s+total|^cholest[ée]rol$/i],['HDL','Lipides',/\bhdl/i],['LDL','Lipides',/\bldl/i],['Triglycérides','Lipides',/triglyc/i],
 ['CRP','Inflammation',/\bcrp|c.?r[ée]active/i],
 ['Hémoglobine','Prise de sang générale',/h[ée]moglobine|^hb$/i],['Globules blancs','Prise de sang générale',/leucocyt|globules\s+blancs|\bgb\b/i],['Plaquettes','Prise de sang générale',/plaquet|thrombocyt/i],
 ['Créatinine','Reins & foie',/cr[ée]atinin/i],['ALAT (GPT)','Reins & foie',/alat|\balt\b|\bgpt\b/i],['ASAT (GOT)','Reins & foie',/asat|\bast\b|\bgot\b/i],['Gamma-GT','Reins & foie',/gamma|\bggt\b|\bγ/i],
 ['FSH','Hormones',/\bfsh\b/i],['LH','Hormones',/\blh\b/i],['Œstradiol','Hormones',/[oœ]estradiol|estradiol/i],['Progestérone','Hormones',/progest/i],['Prolactine','Hormones',/prolactin/i],['Cortisol','Hormones',/cortisol/i]];
const FAM=['Thyroïde','Glycémie & insuline','Fer & vitamines','Lipides','Inflammation','Prise de sang générale','Reins & foie','Hormones','Autres'];
const canon=n=>{const s=String(n||'').trim();for(const c of CAT)if(c[2].test(s))return c;return null};
const nomDe=n=>{const c=canon(n);return c?c[0]:String(n||'').trim()},famDe=n=>{const c=canon(n);return c?c[1]:'Autres'};
const MOM=[['jeun','À jeun'],['avant','Avant un repas'],['apres','2 h après un repas'],['coucher','Au coucher'],['autre','Autre moment']];
const mg=g=>g.u==='mmol/L'?g.v*18.016:g.v;

let ui={v:'',rev:null,busy:false,msg:'',suivi:null,gu:null,gm:'jeun'};

/* Toutes les mesures d'un paramètre, de la plus ancienne à la plus récente. */
function serie(nom){const L=[];for(const b of H().labo)for(const it of b.items)if(nomDe(it.n)===nom&&it.v!=null)L.push({d:b.date,v:it.v,u:it.u,min:it.min,max:it.max});return L.sort((a,b)=>a.d<b.d?-1:1)}
function noms(){const s=new Set();for(const b of H().labo)for(const it of b.items)s.add(nomDe(it.n));return [...s]}
/* Position par rapport à l'intervalle du laboratoire : un repère factuel, pas une interprétation. */
function pos(x){if(x.v==null)return null;if(x.max!=null&&x.v>x.max)return['haut','au-dessus de l\'intervalle du labo'];if(x.min!=null&&x.v<x.min)return['bas','en dessous de l\'intervalle du labo'];if(x.min!=null||x.max!=null)return['ok','dans l\'intervalle du labo'];return null}
function homa(){const out=[];for(const b of H().labo){const g=b.items.find(i=>nomDe(i.n)==='Glucose à jeun'&&i.v!=null),ins=b.items.find(i=>nomDe(i.n)==='Insuline'&&i.v!=null);if(!g||!ins)continue;
  const gm=/mmol/i.test(g.u)?g.v*18.016:/g\/l/i.test(g.u)&&g.v<5?g.v*100:g.v;if(!/u|µ|mu/i.test(ins.u||'µU'))continue;out.push({d:b.date,v:gm*ins.v/405})}return out.sort((a,b)=>a.d<b.d?-1:1)}

/* Petit graphique : courbe + bande de l'intervalle du labo (ou de la cible donnée par le médecin). */
function chart(P,band,w=320,h=120){if(P.length<1)return '';const vs=P.map(p=>p.y).concat(band?band.filter(x=>x!=null):[]),lo=Math.min(...vs),hi=Math.max(...vs),pad=(hi-lo||Math.abs(hi)||1)*.15,a=lo-pad,b=hi+pad;
  const X=i=>P.length<2?w/2:12+i*(w-24)/(P.length-1),Y=v=>h-10-(v-a)/(b-a)*(h-20);
  const bd=band&&(band[0]!=null||band[1]!=null)?`<rect x="0" y="${Y(band[1]!=null?band[1]:b)}" width="${w}" height="${Math.max(2,Y(band[0]!=null?band[0]:a)-Y(band[1]!=null?band[1]:b))}" fill="var(--sage,#9CB8A6)" opacity=".18" rx="6"/>`:'';
  return `<svg class="an-ch" viewBox="0 0 ${w} ${h}" role="img" aria-label="Évolution">${bd}<polyline fill="none" stroke="var(--lav,#9B8FD1)" stroke-width="2.5" stroke-linejoin="round" points="${P.map((p,i)=>X(i)+','+Y(p.y)).join(' ')}"/>
   ${P.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.y)}" r="3.5" fill="var(--lav,#9B8FD1)"><title>${esc(p.l||'')} : ${nf(p.y)}</title></circle>`).join('')}</svg>`}

/* ---------- Lecture d'un PDF ou d'une photo ---------- */
async function pdfjs(){const m=await import(new URL('lib/pdfjs/pdf.min.js',location.href).href);m.GlobalWorkerOptions.workerSrc=new URL('lib/pdfjs/pdf.worker.min.js',location.href).href;return m}
async function lirePdf(file){const P=await pdfjs(),doc=await P.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise,n=Math.min(doc.numPages,15),pages=[];
  for(let i=1;i<=n;i++){const pg=await doc.getPage(i),tc=await pg.getTextContent(),L={};for(const it of tc.items){if(!it.str||!it.str.trim())continue;const y=Math.round(it.transform[5]/3);(L[y]=L[y]||[]).push([it.transform[4],it.str,it.width||it.str.length*4.5])}
    // Les colonnes sont séparées par « | » pour que le résultat du jour se distingue des anciens résultats.
    pages.push(Object.keys(L).sort((a,b)=>b-a).map(y=>{const W=L[y].sort((a,b)=>a[0]-b[0]);let t='',px=null;for(const [x,w,wd] of W){t+=(px!=null&&x-px>12?'  |  ':px!=null?' ':'')+w;px=x+wd}return t}).join('\n'))}
  const tout=pages.join('\n');if(tout.replace(/\s/g,'').length>120){
    // Chaque page est lue séparément (avec l'en-tête de la première, qui donne la date et le nom des colonnes).
    const l0=pages[0].split('\n'),hi=l0.findIndex(l=>/r[ée]sultat|analyse|param[eè]tre|examen/i.test(l)),tete=l0.slice(0,hi>=0?Math.min(hi+1,12):6).join('\n');return{textes:pages.filter(p=>p.replace(/\s/g,'').length>40).map((p,i)=>i?`[En-tête du bilan, pour la date et le nom des colonnes : n'en recopie aucune valeur]\n${tete}\n[Page ${i+1} : recopie les résultats de cette page]\n${p}`:p)}}
  // PDF scanné (des images, pas de texte) : on photographie ses pages.
  const imgs=[];for(let i=1;i<=Math.min(doc.numPages,3);i++){const pg=await doc.getPage(i),vp=pg.getViewport({scale:1}),k=1400/vp.width,v2=pg.getViewport({scale:k}),c=document.createElement('canvas');c.width=v2.width;c.height=v2.height;
    await pg.render({canvasContext:c.getContext('2d'),viewport:v2}).promise;imgs.push(c.toDataURL('image/jpeg',.85))}return{imgs}}
function photo(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.85))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
async function envoyer(body){const r=await fetch(A.voixUrl()+'/labo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'labo');return j}
async function importer(file,kind){if(!A.voixUrl()){ui.msg="La lecture automatique a besoin du petit serveur ELYRA. Tu peux saisir tes valeurs à la main.";return render()}
  ui.busy=true;ui.msg=kind==='pdf'?'ELYRA lit ton PDF…':'ELYRA lit ta photo…';render();
  try{let R=[],date=null;
    if(kind==='pdf'){const p=await lirePdf(file);if(p.textes){let k=0;for(const t of p.textes){ui.msg=`ELYRA lit ton PDF… page ${++k} sur ${p.textes.length}`;render();const j=await envoyer({texte:t});R=R.concat(j.resultats||[]);date=date||j.date}
      const vu=new Set();R=R.filter(x=>{const c=nomDe(x.nom).toLowerCase();if(vu.has(c))return false;vu.add(c);return true})}else for(const im of p.imgs){const j=await envoyer({img:im});R=R.concat(j.resultats);date=date||j.date}}
    else{const j=await envoyer({img:await photo(file)});R=j.resultats;date=j.date}
    ui.rev={date:date||iso(Date.now()),src:kind,items:R.map(x=>({n:nomDe(x.nom),v:x.valeur,u:x.unite||'',min:x.min,max:x.max,txt:x.texte||null}))};
    ui.msg=R.length?`J'ai recopié ${R.length} valeur${R.length>1?'s':''}. Compare chaque ligne avec ton document avant d'enregistrer : la lecture automatique peut se tromper.`:"Je n'ai trouvé aucune valeur lisible. Tu peux les saisir à la main.";
    if(!R.length)ui.rev={date:iso(Date.now()),src:'manuel',items:[{n:'',v:null,u:'',min:null,max:null}]};
  }catch(e){ui.msg=e&&e.message==='quota'?"La limite gratuite du jour est atteinte. Réessaie demain, ou saisis tes valeurs à la main.":"Je n'ai pas réussi à lire ce document. Tu peux réessayer, prendre une photo nette de chaque page, ou saisir à la main."}
  ui.busy=false;render()}

/* ---------- Écrans ---------- */
function render(v){const box=$('#santeBox');if(!box)return;if(typeof v==='string'&&v!==ui.v){ui.v=v;ui.suivi=null}if(ui.suivi)return suivi(box);
  const S=H(),url=A.voixUrl();
  box.innerHTML=`<button class="ghost" data-sa="hub">← Santé & Équilibre</button>
  <div class="card mt an-top"><h2>Mes analyses</h2><p class="sub">Garde tes prises de sang au même endroit et vois leur évolution. ELYRA recopie tes résultats et les compare à l'intervalle de référence de ton laboratoire ; seul ton médecin peut les interpréter.</p>
   <div class="row mt2 an-btns"><label class="btn main">📄 Importer un PDF<input type="file" accept="application/pdf,.pdf" id="anPdf" hidden></label><label class="btn ghost">📷 Photo d'une page<input type="file" accept="image/*" capture="environment" id="anPhoto" hidden></label><button class="ghost" data-an="manuel">✍️ Saisir à la main</button></div>
   <p class="note">${url?'Le PDF est lu sur ton téléphone ; seul son texte part vers le petit serveur ELYRA pour être recopié, et rien n\'y est gardé.':'La lecture automatique a besoin du petit serveur ELYRA. La saisie à la main fonctionne toujours.'}</p>
   ${ui.busy?`<p class="sub mt" role="status">${esc(ui.msg)}</p>`:ui.msg?`<p class="sub mt" role="status">${esc(ui.msg)}</p>`:''}</div>
  ${ui.rev?revue():''}
  ${bilanHTML()}${valeurs()}
  ${glyc()}
  ${S.labo.length?`<div class="card"><h3>Mes bilans</h3>${S.labo.slice().sort((a,b)=>a.date<b.date?1:-1).map(b=>`<details class="an-bil"><summary><b>${esc(fr(b.date))}</b> <small>${b.items.length} valeur${b.items.length>1?'s':''} · ${{pdf:'PDF',photo:'photo',manuel:'saisi à la main'}[b.src]||''}</small></summary>
    <ul>${b.items.map(i=>`<li>${esc(i.n)} : <b>${i.v!=null?nf(i.v):esc(i.txt||'—')}</b> ${esc(i.u||'')}${i.min!=null||i.max!=null?` <small>(labo : ${nf(i.min)} – ${nf(i.max)})</small>`:''}</li>`).join('')}</ul>
    <div class="row"><button class="ghost" data-anedit="${esc(b.id)}">Corriger</button><button class="del" data-andel="${esc(b.id)}">Supprimer ce bilan</button></div></details>`).join('')}</div>`:''}
  <div class="card"><h3>Pour mon médecin</h3><p class="sub">Tes dernières valeurs et ta glycémie s'ajoutent au résumé de consultation, que tu peux lire, copier ou partager.</p>
   <div class="row mt"><a class="btn main" href="#consult">Préparer ma consultation</a>${S.labo.length||S.gly.length?'<button class="ghost" data-an="copie">Copier mes résultats</button>':''}</div></div>
  <p class="note">ELYRA ne pose aucun diagnostic et ne remplace pas ton médecin. Une valeur hors de l'intervalle du labo n'est pas forcément un problème, et une valeur dedans n'exclut rien : parles-en avec ton médecin. Urgence : 112.</p>`}

function revue(){const R=ui.rev;return `<div class="card an-rev"><h3>Vérifie avant d'enregistrer</h3><p class="sub">Compare chaque ligne avec ton document. Tu peux tout corriger.</p>
  <label class="f">Date du prélèvement<input type="date" id="anDate" value="${esc(R.date)}" max="${iso(Date.now())}"></label>
  <datalist id="anNoms">${CAT.map(c=>`<option value="${esc(c[0])}">`).join('')}</datalist>
  <div class="an-rows">${R.items.map((x,i)=>`<div class="an-row"><input list="anNoms" data-anf="n" data-ani="${i}" value="${esc(x.n)}" placeholder="Paramètre" aria-label="Paramètre">
   <input inputmode="decimal" data-anf="v" data-ani="${i}" value="${x.v!=null?nf(x.v):esc(x.txt||'')}" placeholder="Valeur" aria-label="Valeur"><input data-anf="u" data-ani="${i}" value="${esc(x.u||'')}" placeholder="Unité" aria-label="Unité">
   <span class="an-ref"><input inputmode="decimal" data-anf="min" data-ani="${i}" value="${x.min!=null?nf(x.min):''}" placeholder="min labo" aria-label="Minimum du labo">–<input inputmode="decimal" data-anf="max" data-ani="${i}" value="${x.max!=null?nf(x.max):''}" placeholder="max labo" aria-label="Maximum du labo"></span>
   <button class="del" data-anrm="${i}" aria-label="Retirer cette ligne">✕</button></div>`).join('')}</div>
  <button class="ghost mt" data-an="ligne">+ Ajouter une ligne</button>
  <div class="row mt2"><button class="main" data-an="garde">Enregistrer ce bilan</button><button class="ghost" data-an="annule">Annuler</button></div></div>`}

/* Bilan d'évolution : on compare la dernière mesure à la précédente, en se repérant à l'intervalle du labo.
   « Monter » ou « baisser » n'est ni bien ni mal en soi (le HDL ou la vitamine D qui montent, c'est souvent souhaité) : seul le rapprochement ou l'éloignement de l'intervalle sert de repère. */
function evol(){const out=[];for(const n of noms()){const s=serie(n),l=s[s.length-1];if(!l||s.length<2)continue;const p=[...s].reverse().find(x=>x!==l&&x.u===l.u&&x.d<l.d);if(!p)continue;
  const mi=l.min!=null?l.min:p.min,ma=l.max!=null?l.max:p.max,rel=p.v?(l.v-p.v)/Math.abs(p.v):0,sens=Math.abs(rel)<.05?'stable':rel>0?'augmenté':'diminué',pc=Math.round(Math.abs(rel)*100);
  const dist=v=>ma!=null&&v>ma?(v-ma):mi!=null&&v<mi?(mi-v):0,where=v=>ma!=null&&v>ma?'haut':mi!=null&&v<mi?'bas':'in',a=where(p.v),b=where(l.v);
  const mv=sens==='stable'?'est stable':`a ${sens} de ${pc} %`,base={n,p,l,txt:''};
  if(mi==null&&ma==null)out.push({...base,k:'neutre',txt:`${mv} (de ${nf(p.v)} à ${nf(l.v)} ${l.u||''}). Ton labo n'a pas indiqué d'intervalle pour la situer.`});
  else if(a!=='in'&&b==='in')out.push({...base,k:'top',txt:`est revenue dans l'intervalle du labo (de ${nf(p.v)} à ${nf(l.v)} ${l.u||''}). C'est top !`});
  else if(a!=='in'&&b!=='in'&&a===b&&dist(l.v)<dist(p.v)*.95)out.push({...base,k:'mieux',txt:`se rapproche de l'intervalle du labo (de ${nf(p.v)} à ${nf(l.v)} ${l.u||''}). C'est encourageant.`});
  else if(a==='in'&&b!=='in')out.push({...base,k:'att',txt:`${mv} et est passée ${b==='haut'?'au-dessus':'en dessous'} de l'intervalle du labo (de ${nf(p.v)} à ${nf(l.v)} ${l.u||''}). À montrer à ton médecin.`});
  else if(a!=='in'&&b!=='in'&&(a!==b||dist(l.v)>dist(p.v)*1.05))out.push({...base,k:'att',txt:`s'éloigne de l'intervalle du labo (de ${nf(p.v)} à ${nf(l.v)} ${l.u||''}). À montrer à ton médecin.`});
  else if(a!=='in')out.push({...base,k:'neutre',txt:`${mv} et reste ${b==='haut'?'au-dessus':'en dessous'} de l'intervalle du labo (${nf(l.v)} ${l.u||''}). À garder à l'œil avec ton médecin.`});
  else out.push({...base,k:'ok',txt:`${mv} et reste dans l'intervalle du labo (${nf(l.v)} ${l.u||''}). 👍`})}
  return out}
function bilanHTML(){const E=evol();if(!E.length)return '';const G=[['top','🎉 Bonnes nouvelles',E.filter(e=>e.k==='top'||e.k==='mieux')],['att','👀 À montrer à ton médecin',E.filter(e=>e.k==='att')],['ok','🌿 Stable ou dans les repères',E.filter(e=>e.k==='ok'||e.k==='neutre')]];
  const dl=E.map(e=>e.l.d).sort().pop(),dp=E.map(e=>e.p.d).sort()[0];
  return `<div class="card an-evo"><h3>Mon bilan d'évolution</h3><p class="sub">Ton dernier bilan comparé au précédent (${esc(fr(dp))} → ${esc(fr(dl))}), en prenant comme repère l'intervalle de référence de ton labo.</p>
   ${G.filter(g=>g[2].length).map(([k,t,L])=>`<h4 class="an-fam">${t}</h4>${L.map(e=>`<p class="an-e ${k}"><b>${esc(e.n)}</b> ${esc(e.txt)}</p>`).join('')}`).join('')}
   <p class="note">Une hausse ou une baisse n'est pas bonne ou mauvaise en soi : ELYRA regarde seulement si la valeur se rapproche ou s'éloigne de l'intervalle du labo. Ton médecin seul peut dire ce que ça signifie pour toi.</p></div>`}
function valeurs(){const N=noms();if(!N.length)return '';const by={};for(const n of N)(by[famDe(n)]=by[famDe(n)]||[]).push(n);
  return `<div class="card"><h3>Mes valeurs</h3><p class="sub">La dernière mesure de chaque paramètre. Touche une ligne pour voir son évolution.</p>
   ${FAM.filter(f=>by[f]).map(f=>`<h4 class="an-fam">${esc(f)}</h4>${by[f].map(n=>{const s=serie(n),l=s[s.length-1];if(!l)return '';const p=pos(l),prv=s[s.length-2];
     const tr=prv&&prv.u===l.u?(l.v>prv.v*1.03?'↗':l.v<prv.v*.97?'↘':'→'):'';
     return `<button class="an-v" data-ansu="${esc(n)}"><span><b>${esc(n)}</b><small>${esc(fr(l.d))}${s.length>1?` · ${s.length} mesures ${tr}`:''}</small></span><span class="an-val"><b>${nf(l.v)}</b> <small>${esc(l.u||'')}</small>${p?`<i class="an-p ${p[0]}">${esc(p[1])}</i>`:''}</span></button>`}).join('')}`).join('')}
   ${(()=>{const h=homa();if(!h.length)return '';const l=h[h.length-1];return `<p class="sub mt">HOMA-IR calculé avec la formule standard (glucose à jeun × insuline ÷ 405), bilan du ${esc(fr(l.d))} : <b>${nf(l.v)}</b>. Un repère à discuter avec ton médecin, pas un diagnostic.</p>`})()}</div>`}

function suivi(box){const n=ui.suivi,s=serie(n),l=s[s.length-1]||{};const units=[...new Set(s.map(x=>x.u))];
  box.innerHTML=`<button class="ghost" data-an="retour">← Mes analyses</button><div class="card mt"><h2>${esc(n)}</h2><p class="sub">${esc(famDe(n))} · ${s.length} mesure${s.length>1?'s':''}</p>
   ${chart(s.filter(x=>x.u===l.u).map(x=>({y:x.v,l:fr(x.d)})),[l.min,l.max])}
   ${l.min!=null||l.max!=null?`<p class="note">Bande verte : l'intervalle de référence de ton labo lors du dernier bilan (${nf(l.min)} – ${nf(l.max)} ${esc(l.u||'')}). Il peut changer d'un labo à l'autre.</p>`:''}
   ${units.length>1?'<p class="note">Certaines mesures ont une autre unité : elles sont listées mais pas dans la courbe.</p>':''}
   <ul class="an-list">${s.slice().reverse().map(x=>{const p=pos(x);return `<li><span>${esc(fr(x.d))}</span><b>${nf(x.v)} ${esc(x.u||'')}</b>${p?`<i class="an-p ${p[0]}">${esc(p[1])}</i>`:''}</li>`}).join('')}</ul></div>
   <p class="note">Pour comprendre une évolution, parles-en avec ton médecin : lui seul peut l'interpréter avec ton histoire.</p>`}

function glyc(){const S=H(),G=S.gly.slice().sort((a,b)=>a.t-b.t),u=ui.gu||(G.length?G[G.length-1].u:'mg/dL'),c=S.glyCible||{};
  const conv=v=>u==='mmol/L'?v/18.016:v,last=G.filter(g=>g.t>Date.now()-30*DAY);
  const moy=m=>{const L=last.filter(g=>g.m===m&&g.t>Date.now()-7*DAY);return L.length?[L.reduce((a,g)=>a+mg(g),0)/L.length,L.length]:null};
  return `<div class="card an-gly"><h3>Ma glycémie</h3><p class="sub">Pour noter tes mesures au lecteur de glycémie, si tu en fais.</p>
   <div class="row chips mt">${MOM.map(([k,nm])=>`<button data-angm="${k}" aria-pressed="${ui.gm===k}">${nm}</button>`).join('')}</div>
   <div class="row mt an-gin"><input id="anGv" inputmode="decimal" placeholder="Valeur" aria-label="Valeur de glycémie"><select id="anGu" aria-label="Unité">${['mg/dL','mmol/L'].map(x=>`<option ${x===u?'selected':''}>${x}</option>`).join('')}</select><button class="main" data-an="gly">Noter</button></div>
   ${last.length>1?chart(last.map(g=>({y:+conv(mg(g)).toFixed(1),l:new Date(g.t).toLocaleString('fr-BE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})})),c.min!=null||c.max!=null?[c.min!=null?conv(c.min):null,c.max!=null?conv(c.max):null]:null):''}
   ${last.length?`<ul class="an-list">${MOM.map(([k,nm])=>{const m=moy(k);return m?`<li><span>${nm} · moyenne sur 7 jours</span><b>${nf(conv(m[0]))} ${u}</b><small>${m[1]} mesure${m[1]>1?'s':''}</small></li>`:''}).join('')}</ul>
    <details class="mt"><summary>Mes dernières mesures</summary><ul class="an-list">${G.slice(-12).reverse().map(g=>`<li><span>${esc(new Date(g.t).toLocaleString('fr-BE',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))} · ${esc((MOM.find(m=>m[0]===g.m)||['',''])[1])}</span><b>${nf(g.v)} ${esc(g.u)}</b><button class="del" data-angd="${g.t}" aria-label="Supprimer">✕</button></li>`).join('')}</ul></details>`:''}
   <details class="mt"><summary>Ma cible, si mon médecin m'en a donné une</summary><div class="row mt an-gin"><input id="anCmin" inputmode="decimal" placeholder="min" value="${c.min!=null?nf(conv(c.min)):''}" aria-label="Cible minimum"><input id="anCmax" inputmode="decimal" placeholder="max" value="${c.max!=null?nf(conv(c.max)):''}" aria-label="Cible maximum"><span class="sub">${u}</span><button class="ghost" data-an="cible">Garder</button></div>
    <p class="note">ELYRA n'invente pas de cible : elle affiche seulement celle que tu notes ici.</p></details></div>`}

const num=s=>{const t=String(s==null?'':s).trim().replace(',','.');if(!t)return null;const n=+t.replace(/[^0-9.\-]/g,'');return isFinite(n)&&/\d/.test(t)?n:null};
function lireRevue(){const R=ui.rev;if(!R)return;const d=$('#anDate');if(d&&d.value)R.date=d.value;
  document.querySelectorAll('#santeBox [data-anf]').forEach(el=>{const it=R.items[+el.dataset.ani],f=el.dataset.anf;if(!it)return;
    if(f==='n'||f==='u')it[f]=el.value.trim().slice(0,f==='n'?60:20);else if(f==='v'){const v=num(el.value);it.v=v;it.txt=v==null&&el.value.trim()?el.value.trim().slice(0,40):null}else it[f]=num(el.value)})}
function texte(){const S=H(),L=[];for(const n of noms()){const s=serie(n),l=s[s.length-1];if(l)L.push(`${n} : ${nf(l.v)} ${l.u||''}${l.min!=null||l.max!=null?` (labo ${nf(l.min)} – ${nf(l.max)})`:''}, le ${fr(l.d)}${s.length>1?` ; avant : ${nf(s[s.length-2].v)} le ${fr(s[s.length-2].d)}`:''}`)}
  for(const e of evol())if(e.k==='att'||e.k==='top'||e.k==='mieux')L.push(`Évolution : ${e.n} ${e.txt}`);
  const g=S.gly.filter(x=>x.t>Date.now()-30*DAY);if(g.length)for(const [k,nm] of MOM){const L2=g.filter(x=>x.m===k);if(L2.length)L.push(`Glycémie ${nm.toLowerCase()} (30 jours) : moyenne ${nf(L2.reduce((a,x)=>a+mg(x),0)/L2.length)} mg/dL sur ${L2.length} mesure(s)`)}
  return L}

document.addEventListener('click',e=>{const b=e.target.closest('#santeBox [data-an],#santeBox [data-anrm],#santeBox [data-andel],#santeBox [data-anedit],#santeBox [data-ansu],#santeBox [data-angm],#santeBox [data-angd]');if(!b||ui.v!=='ana')return;const d=b.dataset;
  if(d.ansu){ui.suivi=d.ansu;render();window.scrollTo(0,0);return}
  if(d.angm){ui.gm=d.angm;render();return}
  if(d.angd){setP(()=>{H().gly=H().gly.filter(g=>g.t!==+d.angd)});render();return}
  if(d.anrm!=null){lireRevue();ui.rev.items.splice(+d.anrm,1);render();return}
  if(d.andel){if(window.confirm&&!window.confirm('Supprimer ce bilan ?'))return;setP(()=>{H().labo=H().labo.filter(x=>x.id!==d.andel)});render();return}
  if(d.anedit){const x=H().labo.find(y=>y.id===d.anedit);if(x){ui.rev=JSON.parse(JSON.stringify(x));ui.msg='';render();window.scrollTo(0,0)}return}
  const a=d.an;
  if(a==='retour'){ui.suivi=null;render();return}
  if(a==='manuel'){ui.rev={date:iso(Date.now()),src:'manuel',items:[{n:'',v:null,u:'',min:null,max:null}]};ui.msg='';render();return}
  if(a==='ligne'){lireRevue();ui.rev.items.push({n:'',v:null,u:'',min:null,max:null});render();return}
  if(a==='annule'){ui.rev=null;ui.msg='';render();return}
  if(a==='garde'){lireRevue();const R=ui.rev,it=R.items.filter(x=>x.n&&(x.v!=null||x.txt));if(!it.length){ui.msg='Ajoute au moins une valeur.';render();return}
    setP(()=>{const S=H(),i=S.labo.findIndex(x=>x.id===R.id),o={id:R.id||'b'+Date.now().toString(36),date:R.date,src:R.src,items:it};if(i>=0)S.labo[i]=o;else S.labo.push(o);S.labo=S.labo.slice(-200)});
    ui.rev=null;ui.msg=`Bilan du ${fr(R.date)} enregistré.`;render();return}
  if(a==='gly'){const v=num($('#anGv')&&$('#anGv').value),u=$('#anGu').value;if(v==null||v<=0||v>(u==='mmol/L'?60:1000)){ui.msg='';$('#anGv').focus();return}
    ui.gu=u;setP(()=>{H().gly.push({t:Date.now(),v,u,m:ui.gm});H().gly=H().gly.slice(-3000)});render();return}
  if(a==='cible'){const u=$('#anGu').value,k=u==='mmol/L'?18.016:1,mi=num($('#anCmin').value),ma=num($('#anCmax').value);setP(()=>{H().glyCible=mi==null&&ma==null?null:{min:mi!=null?mi*k:null,max:ma!=null?ma*k:null}});render();return}
  if(a==='copie'){const t=['Mes résultats (recopiés de mes bilans avec ELYRA)',...texte().map(x=>'- '+x)].join('\n');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{ui.msg='Résultats copiés.';render()},()=>{ui.msg="La copie n'est pas possible ici.";render()});return}
});
document.addEventListener('change',e=>{const t=e.target;if(ui.v!=='ana')return;
  if(t.id==='anPdf'&&t.files&&t.files[0]){importer(t.files[0],'pdf');t.value=''}
  if(t.id==='anPhoto'&&t.files&&t.files[0]){importer(t.files[0],'photo');t.value=''}
  if(t.id==='anGu'){ui.gu=t.value;render()}});

/* Court résumé pour ELYRA (seulement si la personne a accepté de partager sa santé dans les conversations). */
function ctx(){const S=A.st().prof.sante;if(!S||!S.ok||!S.ok.share)return '';const L=texte().slice(0,8);return L.length?'Analyses notées par la personne (valeurs recopiées, à ne pas interpréter) : '+L.join(' ; ')+'.':''}
window.ElyraAnalyses={render,ctx,texte,serie,nomDe,pos,homa,evol};
})();
