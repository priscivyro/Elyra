/* ELYRA — Mes questionnaires : GAD-7 (anxiété), PHQ-9 (moral) et PSS-10 (stress perçu).
   Questionnaires reconnus, libres d'utilisation (GAD-7 et PHQ-9 : Spitzer, Kroenke, Williams et coll. ; PSS-10 : Cohen).
   Les repères affichés sont ceux proposés par leurs auteurs. Ce ne sont jamais des diagnostics.
   Données : ST.prof.qst = [{q:'gad7'|'phq9'|'pss10', t, r:[réponses], s:score}] */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G,setP}=A;
const L=()=>{const p=A.st().prof;if(!Array.isArray(p.qst))p.qst=[];return p.qst};
const F4=['Jamais','Plusieurs jours','Plus de la moitié du temps','Presque tous les jours'];
const F5=['Jamais','Presque jamais','Parfois','Assez souvent','Souvent'];
const Q={
 gad7:{n:"Mon anxiété",s:'GAD-7',d:"7 questions sur les deux dernières semaines.",intro:"Au cours des deux dernières semaines, à quelle fréquence as-tu été gêné{e} par les problèmes suivants ?",rep:F4,
  it:["Un sentiment de nervosité, d'anxiété ou de tension","Une incapacité à arrêter de t'inquiéter ou à contrôler tes inquiétudes","Une inquiétude excessive à propos de tout et de rien","Des difficultés à te détendre","Une agitation telle qu'il est difficile de tenir en place","Une tendance à être facilement contrarié{e} ou irritable","Un sentiment de peur, comme si quelque chose de terrible risquait de se produire"],
  max:21,bands:[[4,'Anxiété minime'],[9,'Anxiété légère'],[14,'Anxiété modérée'],[21,'Anxiété sévère']]},
 phq9:{n:"Mon moral",s:'PHQ-9',d:"9 questions sur les deux dernières semaines.",intro:"Au cours des deux dernières semaines, à quelle fréquence as-tu été gêné{e} par les problèmes suivants ?",rep:F4,
  it:["Peu d'intérêt ou de plaisir à faire les choses","Être triste, déprimé{e} ou désespéré{e}","Difficultés à t'endormir ou à rester endormi{e}, ou trop dormir","Te sentir fatigué{e} ou manquer d'énergie","Peu d'appétit ou manger trop","Avoir une mauvaise opinion de toi-même, ou le sentiment d'être {nul|nulle}, ou d'avoir déçu ta famille ou toi-même","Difficultés à te concentrer, par exemple pour lire ou regarder la télévision","Bouger ou parler si lentement que les autres auraient pu le remarquer, ou au contraire être si agité{e} que tu bougeais beaucoup plus que d'habitude","Penser qu'il vaudrait mieux mourir, ou envisager de te faire du mal d'une manière ou d'une autre"],
  max:27,bands:[[4,'Symptômes minimes'],[9,'Symptômes légers'],[14,'Symptômes modérés'],[19,'Symptômes modérément sévères'],[27,'Symptômes sévères']]},
 pss10:{n:"Mon stress",s:'PSS-10',d:"10 questions sur le dernier mois.",intro:"Au cours du dernier mois, combien de fois…",rep:F5,inv:[3,4,6,7],
  it:["as-tu été dérangé{e} par un événement inattendu ?","t'est-il semblé difficile de contrôler les choses importantes de ta vie ?","t'es-tu senti{e} {nerveux|nerveuse} et stressé{e} ?","t'es-tu senti{e} confiant{e} dans ta capacité à prendre en main tes problèmes personnels ?","as-tu senti que les choses allaient comme tu le voulais ?","as-tu pensé que tu ne pouvais pas assumer toutes les choses que tu devais faire ?","as-tu été capable de maîtriser ton énervement ?","as-tu senti que tu dominais la situation ?","t'es-tu senti{e} irrité{e} parce que les événements échappaient à ton contrôle ?","as-tu trouvé que les difficultés s'accumulaient à un tel point que tu ne pouvais les contrôler ?"],
  max:40,bands:[[13,'Stress perçu faible'],[26,'Stress perçu modéré'],[40,'Stress perçu élevé']]}};
const score=(k,r)=>r.reduce((a,v,i)=>a+((Q[k].inv||[]).includes(i)?4-v:v),0);
const band=(k,s)=>Q[k].bands.find(b=>s<=b[0])[1];
const fr=t=>new Date(t).toLocaleDateString('fr-BE',{day:'numeric',month:'short',year:'numeric'});
let ui={k:null,i:0,r:[],res:null};

function chart(k){const P=L().filter(x=>x.q===k).slice(-12);if(P.length<2)return '';const w=300,h=90,mx=Q[k].max,X=i=>10+i*(w-20)/(P.length-1),Y=v=>h-8-v/mx*(h-16);
  return `<svg class="an-ch" viewBox="0 0 ${w} ${h}" role="img" aria-label="Évolution de ${esc(Q[k].n.toLowerCase())}"><polyline fill="none" stroke="var(--lav,#9B8FD1)" stroke-width="2.5" stroke-linejoin="round" points="${P.map((p,i)=>X(i)+','+Y(p.s)).join(' ')}"/>${P.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.s)}" r="3.5" fill="var(--lav,#9B8FD1)"><title>${esc(fr(p.t))} : ${p.s}</title></circle>`).join('')}</svg>`}
function render(){const box=$('#qstBox');if(!box)return;if(ui.k)return ui.res?resultat(box):passer(box);
  const all=L(),last=k=>all.filter(x=>x.q===k).slice(-1)[0];
  box.innerHTML=`${Object.entries(Q).map(([k,q])=>{const l=last(k),prev=all.filter(x=>x.q===k).slice(-2,-1)[0],due=!l||Date.now()-l.t>28*864e5;
    return `<div class="card"><div class="row between"><h2 style="margin:0">${esc(q.n)}</h2><span class="tag">${esc(q.s)}</span></div><p class="sub">${esc(q.d)}</p>
     ${l?`<p class="mt"><b>${l.s}</b> / ${q.max} · ${esc(band(k,l.s))} <small class="sub">(${esc(fr(l.t))})</small>${prev?` <small class="sub">· avant : ${prev.s}</small>`:''}</p>${chart(k)}`:''}
     <button class="${due?'main':'ghost'} mt" data-qst="${k}">${l?(due?'Le refaire ce mois-ci':'Le refaire'):'Le remplir (2 minutes)'}</button></div>`}).join('')}
   <p class="note">Ces questionnaires reconnus servent à suivre ton évolution, une fois par mois par exemple. Les repères (« léger », « modéré »…) sont ceux proposés par leurs auteurs : ce ne sont pas des diagnostics. Tes résultats peuvent s'ajouter au résumé pour ton médecin. Urgence : 112.</p>`}
function passer(box){const q=Q[ui.k],i=ui.i;
  box.innerHTML=`<button class="ghost" data-qx="annule">← Mes questionnaires</button><div class="card mt"><span class="tag">${esc(q.s)} · ${i+1} / ${q.it.length}</span>
   <p class="sub mt">${esc(G(q.intro))}</p><h2 class="mt">${esc(G(q.it[i]))}</h2>
   <div class="qst-r mt">${q.rep.map((r,v)=>`<button data-qv="${v}" aria-pressed="${ui.r[i]===v}">${esc(r)}</button>`).join('')}</div>
   ${i?'<button class="ghost mt" data-qx="prec">← Question précédente</button>':''}</div>`}
function resultat(box){const k=ui.k,q=Q[k],s=ui.res.s,danger=k==='phq9'&&ui.res.r[8]>0,prev=L().filter(x=>x.q===k).slice(-2,-1)[0];
  box.innerHTML=`<div class="card"><span class="tag">${esc(q.s)}</span><h2 class="mt">${esc(q.n)} : ${s} / ${q.max}</h2><p>${esc(band(k,s))}${prev?` · la fois précédente : ${prev.s} / ${q.max}`:''}.</p>
   ${prev&&s<prev.s?`<p class="sub">${esc(G("C'est mieux que la dernière fois. Bravo pour le chemin parcouru."))}</p>`:''}
   <p class="sub">${esc(G(s>=(k==='pss10'?27:10)?"Ce score indique que ça pèse beaucoup en ce moment. Ce n'est pas un diagnostic, mais c'est une bonne raison d'en parler avec ton médecin ou un psychologue : tu n'as pas à porter ça seul{e}.":"Ce n'est pas un diagnostic, juste un repère pour suivre ton évolution dans le temps."))}</p></div>
  ${danger?`<div class="card" style="border:2px solid #B8574A"><h3>Tu as indiqué avoir eu des pensées de mort ou de te faire du mal</h3><p>${esc(G("Merci de l'avoir dit, même ici. Ces pensées méritent d'être partagées avec quelqu'un. Tu peux en parler à ton médecin, à un proche, ou appeler une ligne d'écoute."))}</p>
   <div class="row mt"><a class="btn main" href="tel:080032123">Centre de Prévention du Suicide : 0800 32 123</a><a class="btn ghost" href="tel:107">Télé-Accueil : 107</a><a class="btn ghost" href="tel:112">Danger immédiat : 112</a></div></div>`:''}
  ${recoHTML()}
  <div class="row"><button class="main" data-qx="fin">Terminer</button><a class="btn ghost" href="#consult">Préparer ma consultation</a></div>`}
/* Ce qui pourrait aider, d'après les derniers questionnaires : des suggestions transparentes, jamais imposées.
   Renvoie {out:[[lien,titre,pourquoi]], obj:[objectifs du programme sur mesure], min, t} */
function reco(){const all=L(),last=k=>all.filter(x=>x.q===k).slice(-1)[0],prev=k=>all.filter(x=>x.q===k).slice(-2,-1)[0],dif=k=>{const a=last(k),b=prev(k);return a&&b?a.s-b.s:0};
  const g=last('gad7'),p=last('phq9'),s=last('pss10'),out=[],obj=[];let min=10;
  if(!g&&!p&&!s)return {out,obj,min,t:0};
  if(dif('gad7')>=5||dif('phq9')>=5)out.push(['#rechute','Mon plan si ça revient',"Ton score a nettement augmenté depuis la dernière fois. C'est le bon moment pour ressortir ton plan, tôt."]);
  if(g&&g.s>=10){out.push(['#appliquee','La relaxation appliquée',"L'une des méthodes les mieux étudiées pour l'anxiété généralisée."],['#metacog',"Mes pensées sur l'inquiétude","Pour desserrer l'emprise des inquiétudes, en revoyant ce que tu crois d'elles."],['#programme','Programme TAG',"Le parcours complet pour apprivoiser l'anxiété généralisée."]);obj.push('anxiete','rumine')}
  else if(g&&g.s>=5){out.push(['#inquietude',"Mon moment d'inquiétude","Ranger les inquiétudes et leur donner rendez-vous."],['#appliquee','La relaxation appliquée',"Une détente qui s'apprend pas à pas, pour l'utiliser au quotidien."]);obj.push('anxiete')}
  if(p&&p.s>=10){out.push(['med:moral_activ','Un petit pas vers le plaisir',"Quand le moral est bas, de petites activités agréables aident souvent plus que d'attendre l'envie."]);obj.push('moral');min=5}
  else if(p&&p.s>=5)obj.push('moral');
  if(s&&s.s>=27){out.push(['#relacher','Relâcher le corps anxieux',"Pour apaiser les tensions accumulées par le stress."]);obj.push('tensions')}
  else if(s&&s.s>=14&&obj.length<2)obj.push('tensions');
  if(g&&g.s>=5&&p&&p.s>=10)out.push(['#pleine','Pleine conscience en 8 semaines',"Recommandée pour prévenir les rechutes quand le moral est bas, et utile contre l'anxiété."]);
  if(dif('gad7')<=-5)out.push(['#rechute','Garder ce qui marche',"Ton anxiété a bien baissé. Note ce qui t'a aidé{e} dans ton plan, pour plus tard."]);
  const t=Math.max(...[g,p,s].filter(Boolean).map(x=>x.t));
  return {out:out.filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i).slice(0,4),obj:[...new Set(obj)].slice(0,3),min,t}}
function recoHTML(titre){const r=reco();if(!r.out.length)return '';
  return `<div class="card"><h3>${esc(titre||'Ce qui pourrait t’aider maintenant')}</h3>${r.out.map(([go,t,d])=>`<button class="pga" data-qgo="${esc(go)}"><span class="pga-h"><b>${esc(t)}</b></span><small>${esc(G(d))}</small></button>`).join('')}
   <p class="note">Des suggestions d'après tes réponses, rien d'obligatoire.</p></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-qgo]');if(!b)return;const g=b.dataset.qgo;
  if(g.startsWith('med:'))A.doEx(g);else if(/^(sp|pc):/.test(g)&&window.ElyraTousProgrammes)window.ElyraTousProgrammes.ouvrir(g);else location.hash=g});
document.addEventListener('click',e=>{const b=e.target.closest('#qstBox [data-qst],#qstBox [data-qv],#qstBox [data-qx]');if(!b)return;const d=b.dataset;
  if(d.qst){ui={k:d.qst,i:0,r:[],res:null};render();window.scrollTo(0,0);return}
  if(d.qv!=null){const q=Q[ui.k];ui.r[ui.i]=+d.qv;if(ui.i<q.it.length-1){ui.i++;render();return}
    const s=score(ui.k,ui.r);ui.res={q:ui.k,t:Date.now(),r:ui.r.slice(),s};setP(()=>{L().push(ui.res);A.st().prof.qst=L().slice(-120)});render();window.scrollTo(0,0);return}
  if(d.qx==='prec'){ui.i--;render();return}
  if(d.qx==='annule'||d.qx==='fin'){ui={k:null,i:0,r:[],res:null};render()}});
function texte(){const out=[];for(const k in Q){const P=L().filter(x=>x.q===k);if(!P.length)continue;const l=P[P.length-1],p=P[P.length-2];
  out.push(`${Q[k].s} (${Q[k].n.toLowerCase()}) : ${l.s}/${Q[k].max}, ${band(k,l.s).toLowerCase()}, le ${fr(l.t)}${p?` ; avant : ${p.s}/${Q[k].max} le ${fr(p.t)}`:''}`)}return out}
/* Rappel doux sur l'accueil : une fois par mois, sans insister. */
function homeHTML(){const l=L().filter(x=>x.q==='gad7').slice(-1)[0];if(l&&Date.now()-l.t<30*864e5)return '';
  return `<div class="card"><span class="tag">Une fois par mois</span><h3 class="mt">${l?'Ton point anxiété du mois':'Suivre ton anxiété dans le temps'}</h3><p class="sub">7 questions, 2 minutes, pour voir ton évolution mois après mois.</p><a class="btn ghost mt" href="#questionnaires">Faire le point</a></div>`}
addEventListener('hashchange',()=>{if(location.hash==='#questionnaires')render();if(/^#(accueil)?$/.test(location.hash))home()});
function home(){const b=$('#homeQst');if(b)b.innerHTML=homeHTML()}
setTimeout(()=>{if(location.hash==='#questionnaires')render();home()},300);
window.ElyraQuestionnaires={render,texte,score,band,Q,home,reco,recoHTML};
})();
