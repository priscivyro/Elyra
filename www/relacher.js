/* ELYRA — Relâcher le corps anxieux : programme guidé de 30 jours.
   Chaque jour : intro personnalisée, explication, exercice guidé (voix ELYRA), ressenti, réponse adaptée, petite invitation.
   Données : ST.prof.relach = {ev:{réponses}, cur, done:{jour:true}, fb:{jour:{f,txt,rep,t}}, ex:{exId:'bien'|'pareil'|'mal'}} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,$$,esc,G,setP,doEx}=A;

/* ---------- l'évaluation de départ ---------- */
const ZONES=[['machoire','La mâchoire'],['nuque','La nuque et les trapèzes'],['epaules','Les épaules'],['omoplates','Entre les omoplates'],['basdos','Le bas du dos'],['souffle','La poitrine, le souffle'],['jambes','Les jambes']];
const QUEST=[
 ['repos','Tes muscles sont-ils tendus même lorsque tu es au repos ?'],
 ['jambes','Ressens-tu une faiblesse ou une sensation de jambes molles, cotonneuses ?'],
 ['flotte','As-tu une sensation de flottement ou de déséquilibre, comme sur un bateau ?'],
 ['surveille','As-tu tendance à surveiller constamment ton corps ?'],
 ['controle','As-tu peur de perdre le contrôle quand tu ressens une sensation inhabituelle ?'],
 ['detente','Est-ce difficile pour toi de te détendre ?']];
const REP=[['oui','Oui, souvent'],['parfois','Parfois'],['non','Rarement']];

/* ---------- les 30 jours ---------- */
const W=['Comprendre et reconnaître les tensions','Apaiser le corps','Diminuer l\'hypervigilance corporelle','Retrouver confiance dans son corps'];
const J=[
 {w:0,n:'Prendre conscience de son corps',ex:'med:rc_etat',z:'',
  intro:"Bienvenue dans ce programme. Pendant trente jours, on va apprendre ensemble à relâcher ce que ton corps porte, sans forcer et à ton rythme.",
  why:"Quand on vit avec de l'anxiété, le corps reste souvent en alerte : les muscles se préparent à réagir, même quand il n'y a rien à fuir. La première étape n'est pas de changer quoi que ce soit, mais de remarquer comment ton corps se tient aujourd'hui.",
  q:"Qu'as-tu remarqué dans ton corps pendant cet état des lieux ?",inv:"Une ou deux fois aujourd'hui, arrête-toi trois secondes et demande-toi : où suis-je tendu{e}, là, maintenant ?"},
 {w:0,n:'Identifier les contractions',ex:'med:rc_contract',z:'',
  intro:"Hier, tu as observé ton corps. Aujourd'hui, on apprend à reconnaître la différence entre tendu et relâché.",
  why:"Beaucoup de tensions passent inaperçues parce qu'elles sont devenues habituelles. En contractant très légèrement puis en relâchant, ton cerveau réapprend à sentir ce qu'est un muscle détendu. Ce repère t'aidera tout au long du programme.",
  q:"As-tu senti une différence entre la tension et le relâchement ?",inv:"Aujourd'hui, essaie de repérer un moment où tu serres sans t'en rendre compte : les poings, les épaules, les dents."},
 {w:0,n:'Détendre doucement la mâchoire',ex:'med:rc_machoire',z:'machoire',
  intro:"Aujourd'hui, on s'occupe d'une zone que le stress adore : la mâchoire.",
  why:"Serrer les dents est un réflexe ancien de préparation à l'effort. Une mâchoire crispée peut entretenir des tensions dans le visage, la nuque et même les épaules. La relâcher envoie au corps un signal simple : tu peux baisser la garde.",
  q:"Comment se sent ta mâchoire maintenant ?",inv:"Dans la journée, rappelle-toi : dents séparées, langue posée. Tu peux le faire au feu rouge, devant un écran, en attendant."},
 {w:0,n:'Relâcher les épaules et les trapèzes',ex:'med:epaules',z:'nuque',
  intro:"Les épaules sont souvent les premières à monter quand on s'inquiète. Aujourd'hui, on les aide à redescendre.",
  why:"Quand on se sent en danger, les épaules remontent pour protéger le cou. Si l'inquiétude dure, elles restent hautes, et les trapèzes deviennent durs et douloureux. Des mouvements doux et réguliers leur rappellent qu'elles peuvent se reposer.",
  q:"Qu'est-ce que ces mouvements ont changé, ou pas, dans tes épaules ?",inv:"Toutes les heures si tu y penses : laisse tomber les épaules d'un centimètre, en expirant."},
 {w:0,n:'Retrouver une respiration naturelle',ex:'med:rc_souffle',z:'souffle',
  intro:"Aujourd'hui, on ne va pas « bien respirer ». On va laisser ton souffle faire ce qu'il sait faire.",
  why:"Avec l'anxiété, la respiration monte souvent dans la poitrine et devient plus courte. Vouloir la contrôler peut parfois augmenter l'inconfort. L'idée est plutôt de relâcher le ventre et de laisser le souffle redescendre de lui-même, sans jamais forcer une respiration profonde.",
  q:"Comment était ta respiration pendant l'exercice ?",inv:"Quand tu te sens tendu{e} aujourd'hui, essaie juste de relâcher le ventre, sans rien faire d'autre."},
 {w:0,n:'Le relâchement sans effort',ex:'med:rc_lacher',z:'',
  intro:"On a beaucoup observé cette semaine. Aujourd'hui, on découvre un secret : la détente ne se force pas.",
  why:"Plus on essaie de se détendre, plus on peut se crisper, parce que l'on se met une nouvelle tâche à réussir. Le relâchement vient quand on arrête de lutter : on laisse le poids du corps s'appuyer, et les muscles suivent.",
  q:"As-tu réussi à laisser faire, même un peu ? Ou était-ce difficile ?",inv:"Ce soir, en t'installant dans le canapé ou le lit, laisse ton poids s'enfoncer pendant dix secondes."},
 {w:0,n:'Premier bilan',ex:'',bilan:true,z:'',
  intro:"Une semaine déjà. Prenons un moment pour regarder le chemin, sans le juger.",
  why:"Faire le point permet de repérer ce qui t'aide vraiment. Il n'y a pas de bon ou de mauvais bilan : si rien n'a changé, ce n'est pas un échec, c'est une information.",
  q:"Qu'est-ce qui t'a le plus aidé{e} cette semaine, et qu'est-ce qui a été plus difficile ?",inv:"Garde l'exercice qui t'a fait le plus de bien, et refais-le une fois cette semaine, en plus du programme."},
 {w:1,n:'Détendre les trapèzes',ex:'med:rc_trapezes',z:'nuque',
  intro:"Deuxième semaine : on passe à l'apaisement. On commence par les trapèzes, ces muscles qui portent souvent le stress.",
  why:"Les trapèzes relient la nuque aux épaules. Sous tension prolongée, ils peuvent devenir douloureux et donner des maux de tête. Des gestes lents, un peu d'automassage et le poids des bras les aident à se relâcher.",
  q:"Où as-tu le plus senti l'effet, ou la résistance ?",inv:"Aujourd'hui, si tu restes longtemps assis{e}, fais trois cercles d'épaules vers l'arrière toutes les heures."},
 {w:1,n:'Entre les omoplates',ex:'med:rc_omoplates',z:'omoplates',
  intro:"Aujourd'hui, on s'occupe d'une zone qu'on ne voit pas mais qu'on sent beaucoup : entre les omoplates.",
  why:"Cette zone se tend quand on se tient en avant, recroquevillé{e}, souvent devant un écran ou quand on se protège. Ouvrir doucement le haut du dos et y amener de l'attention peut soulager. Si une douleur est forte, nouvelle ou persistante, parle-en à un médecin.",
  q:"Comment se sent le haut de ton dos maintenant ?",inv:"Aujourd'hui, croise les bras et serre-toi doucement dans tes bras pendant quelques respirations : c'est aussi un geste de réconfort."},
 {w:1,n:'Apaiser le bas du dos',ex:'med:rc_basdos',z:'basdos',
  intro:"Aujourd'hui, on descend vers le bas du dos, avec des mouvements très doux.",
  why:"Le bas du dos se crispe souvent quand on est tendu{e} ou fatigué{e}. Des mouvements de bassin lents et sans douleur l'aident à retrouver de la souplesse. Le mouvement doux est généralement plus utile que l'immobilité, mais une douleur inhabituelle mérite un avis médical.",
  q:"Ces mouvements étaient-ils confortables pour toi ?",inv:"Si tu restes assis{e} longtemps, lève-toi et marche une minute toutes les heures."},
 {w:1,n:'La relaxation musculaire progressive',ex:'med:jacobsonexpress',z:'',
  intro:"Aujourd'hui, une méthode reconnue : la relaxation musculaire progressive, inventée par le médecin Edmund Jacobson.",
  why:"Le principe : contracter légèrement un groupe de muscles, puis le relâcher, l'un après l'autre. Pratiquée régulièrement, cette méthode aide de nombreuses personnes à diminuer leur niveau de tension. On la fait ici dans une version courte et douce.",
  q:"Quelle partie du corps s'est le mieux relâchée ?",inv:"Ce soir au lit, contracte et relâche seulement les mains et les épaules avant de dormir."},
 {w:1,n:'Retrouver des mouvements doux',ex:'med:yogachaise',z:'',
  intro:"Aujourd'hui, on bouge. Doucement, sur une chaise, sans aucune performance.",
  why:"Quand on a peur des sensations, on a tendance à moins bouger, et le corps se raidit encore plus. Des mouvements lents et choisis redonnent de la souplesse et une sensation de sécurité dans son corps. Tu restes toujours dans ce qui est confortable.",
  q:"Comment ton corps a-t-il accueilli ces mouvements ?",inv:"Choisis un seul mouvement que tu as aimé et refais-le une fois dans la journée."},
 {w:1,n:'Apprendre à récupérer',ex:'med:rc_recup',z:'',
  intro:"Aujourd'hui, on apprend quelque chose d'important : récupérer.",
  why:"Le stress fatigue le corps, comme un effort physique. Beaucoup de personnes anxieuses enchaînent sans jamais laisser le corps redescendre. Offrir de vraies pauses de récupération aide les tensions à ne pas s'accumuler.",
  q:"As-tu pu te laisser aller au repos ?",inv:"Programme-toi une vraie pause de cinq minutes aujourd'hui, sans écran, juste pour récupérer."},
 {w:1,n:'Bilan de la deuxième semaine',ex:'',bilan:true,z:'',
  intro:"Deux semaines. Tu as appris à reconnaître et à apaiser tes tensions. Regardons ce qui bouge.",
  why:"Les changements dans le corps sont souvent lents et discrets. Un peu moins de tension certains jours, un geste qui devient automatique : ce sont de vrais progrès.",
  q:"Par rapport au début, qu'est-ce qui a changé, même un tout petit peu ?",inv:"Note un geste que tu veux garder pour la suite : il fera partie de ton rituel personnel."}
];
const PLUS=[[2,'Comprendre pourquoi on surveille son corps'],[2,'Sortir de l\'observation permanente'],[2,'Déplacer son attention vers l\'extérieur'],[2,'Accueillir les sensations'],[2,'Comprendre la peur de perdre le contrôle'],[2,'Réduire les vérifications corporelles'],[2,'Bilan'],
 [3,'Retrouver confiance dans ses mouvements'],[3,'Accepter les sensations ordinaires'],[3,'Diminuer l\'anticipation anxieuse'],[3,'Se reposer sans surveiller son corps'],[3,'Retrouver du plaisir au quotidien'],[3,'Construire son rituel personnel'],[3,'Bilan final'],[3,'Ma boîte à outils du corps'],[3,'Continuer seul{e}']];
const EXN=k=>{const m=(window.ELYRA_CONTENT.meds||[]).find(m=>'med:'+m.k===k);return m?G(m.t):''};

const R=()=>{const P=A.st().prof;if(!P.relach)P.relach={ev:null,cur:1,done:{},fb:{},ex:{}};return P.relach};
let st={step:'home',d:0,zsel:[],ans:{}};

/* ---------- personnalisation ---------- */
function perso(d){const ev=R().ev;if(!ev)return '';const j=J[d-1];const L=[];
  const zn=k=>(ZONES.find(z=>z[0]===k)||['',''])[1].toLowerCase();
  if(j.z&&ev.zones.includes(j.z)){const n=zn(j.z),pl=/^les |\bet\b/.test(n);L.push(`Tu m'as dit que ${n} ${j.z==='souffle'?(pl?'te gênent':'te gêne'):(pl?'se tendent':'se tend')} souvent : cette journée est vraiment pour toi.`)}
  else if(ev.zones.length&&d===1)L.push(`Tu m'as dit que tes tensions se logent surtout ici : ${ev.zones.map(zn).join(', ')}. On en tiendra compte.`);
  const m=j.ex&&R().ex[j.ex];if(m==='mal')L.push("La dernière fois, cet exercice t'a semblé désagréable : fais-le plus court, ou choisis plutôt la proposition en dessous.");
  return L.join(' ')}
function bonus(d){const ev=R().ev;if(!ev)return [];const B=[];const z=ev.zones;
  if((z.includes('nuque')||z.includes('epaules'))&&d>=4)B.push(['med:rc_trapezes','Pour tes trapèzes']);
  if(ev.surveille==='oui'&&d>=3)B.push(['med:ancrage54321','Pour sortir un moment de la surveillance du corps']);
  if(ev.jambes!=='non'||ev.flotte!=='non')B.push(['med:ancragepieds','Pour te sentir plus stable, par les pieds']);
  if(ev.detente==='oui')B.push(['med:rc_lacher','Pour te détendre sans effort']);
  if(ev.controle==='oui'&&d>=5)B.push(['med:longsecu','Pour retrouver une sécurité intérieure']);
  const j=J[d-1];return B.filter(b=>b[0]!==j.ex).slice(0,2)}
const PREC="Ce programme est un accompagnement de bien-être, pas un traitement. Une sensation nouvelle, qui dure, qui s'aggrave ou qui t'inquiète (faiblesse, vertiges, douleur, déséquilibre) mérite toujours l'avis d'un médecin : ne la mets pas sur le compte de l'anxiété sans en avoir parlé.";

/* ---------- affichage ---------- */
function render(){const box=$('#relBox');if(!box)return;const S=R();
  if(!S.ev)return renderEval(box);
  if(st.step==='jour')return renderJour(box,st.d);
  const nd=Object.keys(S.done).length,next=J.findIndex((j,i)=>!S.done[i+1])+1||J.length;
  box.innerHTML=`<div class="card rel-top"><div class="row" style="gap:14px;flex-wrap:nowrap;align-items:center"><div class="rel-m" id="relM"></div><div><span class="tag lav">${nd} jour${nd>1?'s':''} sur 30</span>
    <h2 class="mt">${nd?'On continue à ton rythme':'Prêt'+(A.st().prof.genre==='f'?'e':'')+' quand tu veux'}</h2></div></div>
   <button class="main mt2" data-rel="jour" data-d="${next}">${nd?'Jour '+next+' : '+esc(G(J[next-1].n)):'Commencer le jour 1'}</button>
   <p class="sub mt">Tu peux t'arrêter, reprendre plus tard ou refaire un jour : rien n'est perdu.</p></div>
  ${W.map((w,wi)=>`<div class="card"><h3>Semaine ${wi+1} · ${esc(w)}</h3><div class="rel-days">${J.map((j,i)=>j.w!==wi?'':`<button class="rel-day${S.done[i+1]?' done':''}" data-rel="jour" data-d="${i+1}"><span class="rel-n">${S.done[i+1]?'✓':i+1}</span><span>${esc(G(j.n))}${j.ex?`<small>${esc(EXN(j.ex))}</small>`:'<small>Bilan</small>'}</span></button>`).join('')}
   ${PLUS.filter(p=>p[0]===wi).map((p,k)=>`<div class="rel-day soon"><span class="rel-n">${J.length+PLUS.findIndex(x=>x===p)+1}</span><span>${esc(G(p[1]))}<small>Bientôt disponible</small></span></div>`).join('')}</div></div>`).join('')}
  <div class="card"><h3>Mes réponses de départ</h3><p class="sub">Elles servent à adapter le programme. Tu peux les refaire si les choses ont changé.</p><button class="ghost mt" data-rel="reeval">Refaire l'évaluation</button></div>
  <p class="note">${esc(PREC)}</p>`;
  mascot('#relM','ecoute')}
function mascot(sel,state){try{const el=$(sel);if(el&&window.ElyraMascotte)window.ElyraMascotte.create(el,state||'repos')}catch(e){}}

function renderEval(box){const ans=st.ans;
  box.innerHTML=`<div class="card rel-top"><div class="row" style="gap:14px;flex-wrap:nowrap;align-items:center"><div class="rel-m" id="relM"></div><div><h2>Faisons connaissance avec ton corps</h2><p class="sub">Quelques questions pour adapter le programme. Il n'y a pas de bonne réponse.</p></div></div></div>
  <div class="card"><h3>Où ressens-tu principalement tes tensions ?</h3><div class="row chips mt" id="relZ">${ZONES.map(([k,n])=>`<button data-relz="${k}" aria-pressed="${st.zsel.includes(k)}">${esc(n)}</button>`).join('')}</div></div>
  ${QUEST.map(([k,q])=>`<div class="card"><h3>${esc(q)}</h3><div class="row chips mt">${REP.map(([v,n])=>`<button data-relq="${k}" data-v="${v}" aria-pressed="${ans[k]===v}">${esc(n)}</button>`).join('')}</div></div>`).join('')}
  <p class="note">${esc(PREC)}</p>
  <button class="main" data-rel="evalok">Commencer le programme</button><p class="sub mt" id="relEvMsg" role="status"></p>`;
  mascot('#relM','ecoute')}

function renderJour(box,d){const j=J[d-1],S=R(),fb=S.fb[d];const p=perso(d),B=bonus(d);
  box.innerHTML=`<button class="ghost" data-rel="home">← Le programme</button>
  <div class="card rel-top mt"><div class="row" style="gap:14px;flex-wrap:nowrap;align-items:center"><div class="rel-m" id="relM"></div><div><span class="tag lav">Jour ${d} · Semaine ${j.w+1}</span><h2 class="mt">${esc(G(j.n))}</h2></div></div>
   <p class="mt2 rel-say">${esc(G(j.intro))}${p?' '+esc(G(p)):''}</p></div>
  <div class="card"><h3>Pourquoi ?</h3><p>${esc(G(j.why))}</p></div>
  ${j.ex?`<div class="card"><h3>L'exercice du jour</h3><p class="sub">${esc(EXN(j.ex))}. Tu peux le mettre en pause, l'arrêter ou le recommencer quand tu veux. Ne force jamais : si un geste est inconfortable, fais-le plus petit ou passe-le.</p>
    <button class="main mt" data-rel="ex" data-ex="${j.ex}">Faire l'exercice</button>
    ${B.length?`<p class="sub mt2">En plus, si tu veux :</p><div class="row chips mt">${B.map(([e,n])=>`<button data-rel="ex" data-ex="${e}">${esc(G(n))}</button>`).join('')}</div>`:''}</div>`:''}
  <div class="card" id="relFb"><h3>${esc(G(j.q))}</h3>
   ${j.ex?`<div class="row chips mt" id="relF">${[['bien',"Ça m'a fait du bien"],['pareil','Pas de changement'],['mal',"C'était désagréable"],['pas',"Je n'ai pas pu le faire"]].map(([k,n])=>`<button data-relf="${k}" aria-pressed="${fb&&fb.f===k}">${esc(n)}</button>`).join('')}</div>`:''}
   <textarea id="relTxt" class="mt" maxlength="1200" placeholder="${esc(G('Raconte avec tes mots, si tu veux…'))}">${esc(fb&&fb.txt||'')}</textarea>
   <button class="main mt" data-rel="envoi">Partager avec ELYRA</button>
   <div id="relRep" class="rel-rep mt" ${fb&&fb.rep?'':'hidden'}>${fb&&fb.rep?esc(fb.rep):''}</div></div>
  <div class="card rel-inv" id="relInv" ${fb?'':'hidden'}><h3>Ta petite invitation pour aujourd'hui</h3><p>${esc(G(j.inv))}</p>
   ${d<J.length?`<button class="ghost mt" data-rel="jour" data-d="${d+1}">Voir le jour ${d+1}</button>`:''}</div>
  <p class="note">${esc(PREC)}</p>`;
  mascot('#relM',fb?'joie':'ecoute');window.scrollTo(0,0)}

/* ---------- réponse d'ELYRA au ressenti ---------- */
function local(f,d){const j=J[d-1];
  return G({bien:"Je suis contente que ça t'ait fait du bien. Garde en mémoire cette sensation : ton corps sait relâcher, et tu sais maintenant comment l'y aider.",
   pareil:"C'est tout à fait normal que rien ne change tout de suite. Le corps apprend lentement, par la répétition. Le simple fait de prendre ce moment compte déjà.",
   mal:"Merci de me le dire, c'est important. On ne force jamais : la prochaine fois, fais une version plus courte ou plus douce, ou choisis un autre exercice. Si une sensation t'a inquiété"+(A.st().prof.genre==='f'?'e':'')+" ou dure, parles-en à un médecin.",
   pas:"Ce n'est pas grave du tout. Certains jours ne s'y prêtent pas. Tu pourras le refaire quand tu veux, sans aucune pression."}[f]||"Merci d'avoir pris ce temps pour toi. Chaque pas compte, même petit.")}
async function envoi(){const d=st.d,j=J[d-1],S=R();const f=($('#relF [aria-pressed="true"]')||{}).dataset;const fk=f&&f.relf||'';const txt=$('#relTxt').value.trim();
  if(!fk&&!txt&&!j.bilan){$('#relRep').hidden=false;$('#relRep').textContent='Choisis une réponse ou écris quelques mots.';return}
  let rep='';const url=A.voixUrl();
  if(url&&(txt||j.bilan)){$('#relRep').hidden=false;$('#relRep').textContent='ELYRA réfléchit…';
    try{const ev=S.ev;const r=await fetch(url+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({corps:{jour:d,theme:G(j.n),exercice:EXN(j.ex),ressenti:fk,texte:txt,zones:ev.zones,hist:Object.entries(S.fb).slice(-4).map(([k,v])=>`jour ${k} : ${v.f||''} ${v.txt||''}`.slice(0,160))},genre:A.st().prof.genre,name:A.st().prof.name})});
      const k=await r.json();rep=String(k.text||'').trim()}catch(e){}}
  if(!rep)rep=local(fk,d);
  setP(p=>{const S=R();S.fb[d]={f:fk,txt,rep,t:Date.now()};S.done[d]=true;S.cur=Math.min(J.length,d+1);if(fk&&j.ex)S.ex[j.ex]=fk==='pas'?S.ex[j.ex]:fk});
  if(j.ex)A.addItem({kind:'pratique',ex:'relacher:'+d,label:'Relâcher le corps, jour '+d,min:5});
  $('#relRep').hidden=false;$('#relRep').textContent=rep;$('#relInv').hidden=false;mascot('#relM','joie');$('#relInv').scrollIntoView({behavior:'smooth',block:'center'})}

/* ---------- interactions ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('#relBox [data-rel],#relBox [data-relz],#relBox [data-relq],#relBox [data-relf]');if(!b)return;
  if(b.dataset.relz){const k=b.dataset.relz;st.zsel=st.zsel.includes(k)?st.zsel.filter(x=>x!==k):[...st.zsel,k];b.setAttribute('aria-pressed',st.zsel.includes(k));return}
  if(b.dataset.relq){st.ans[b.dataset.relq]=b.dataset.v;$$(`#relBox [data-relq="${b.dataset.relq}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(b.dataset.relf){$$('#relF [data-relf]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  const a=b.dataset.rel;
  if(a==='evalok'){const miss=QUEST.filter(([k])=>!st.ans[k]).length;if(miss){$('#relEvMsg').textContent=`Il reste ${miss} question${miss>1?'s':''}. Tu peux répondre « Rarement » si tu n'es pas sûr${A.st().prof.genre==='f'?'e':''}.`;return}
    setP(p=>{R().ev=Object.assign({zones:st.zsel.slice(),t:Date.now()},st.ans)});st.step='home';render();window.scrollTo(0,0)}
  else if(a==='reeval'){const ev=R().ev;st.zsel=ev.zones.slice();st.ans=Object.assign({},ev);setP(p=>{R().ev=null});render();window.scrollTo(0,0)}
  else if(a==='jour'){st.step='jour';st.d=+b.dataset.d;render()}
  else if(a==='home'){st.step='home';render()}
  else if(a==='ex')doEx(b.dataset.ex);
  else if(a==='envoi')envoi()});
window.addEventListener('hashchange',()=>{if(location.hash==='#relacher')render()});

/* Pour la conversation avec ELYRA (seulement si le partage du résumé est activé). */
function ctx(){const S=A.st().prof.relach;if(!S||!S.ev)return '';const n=Object.keys(S.done).length;
  const zn=S.ev.zones.map(k=>(ZONES.find(z=>z[0]===k)||['',k])[1].toLowerCase());
  const bien=Object.entries(S.ex).filter(([k,v])=>v==='bien').map(([k])=>EXN(k)),mal=Object.entries(S.ex).filter(([k,v])=>v==='mal').map(([k])=>EXN(k));
  return `Programme « Relâcher le corps anxieux » : ${n} jour${n>1?'s':''} sur 30${zn.length?', tensions surtout : '+zn.join(', '):''}${bien.length?' ; exercices appréciés : '+bien.join(', '):''}${mal.length?' ; mal vécus : '+mal.join(', '):''}.`}
render();
window.ElyraRelacher={render,ctx,J};
})();
