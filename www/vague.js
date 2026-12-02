/* ELYRA — Nerf vague & équilibre nerveux : comprendre (schéma du nerf vague, sympathique/parasympathique, variabilité
   cardiaque), pratiquer (exercices guidés A à E, avec leur niveau de preuve), suivre des programmes, et un carnet de HRV
   facultatif (valeurs notées par la personne, jamais inventées ni interprétées comme un diagnostic).
   Données : ST.prof.vague = {hrv:[{t,v,ctx}]} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,esc,G,setP}=A;
const P=()=>{const p=A.st().prof;if(!p.vague||typeof p.vague!=='object')p.vague={};if(!Array.isArray(p.vague.hrv))p.vague.hrv=[];return p.vague};
const toast=m=>{try{A.toast(m)}catch(e){}};
const MED=k=>((window.ELYRA_CONTENT||{}).meds||[]).find(m=>m.k===k);
const SRC={zac:["Zaccaro et al. (2018) — La respiration lente : revue systématique de ses effets psychophysiologiques",'https://pubmed.ncbi.nlm.nih.gov/30245619/'],
 wei:["Weitzberg et Lundberg (2002) — Le fredonnement augmente fortement le monoxyde d'azote nasal",'https://pubmed.ncbi.nlm.nih.gov/12119224/'],
 goe:["Goessl et al. (2017) — Biofeedback de variabilité cardiaque, stress et anxiété : méta-analyse",'https://doi.org/10.1017/S0033291717001003']};
/* Niveaux : E = mécanisme établi, B = études encourageantes, X = hypothèse exploratoire. */
const NV={E:['Mécanisme établi','#6E9C82'],B:['Études encourageantes','#9C8FC9'],X:['Hypothèse exploratoire','#C7A56A']};
const EX=[
 ['A','Respiration',[
  ['br:douce','Respiration lente et douce','2 min','B',"Ralentir le souffle sans le forcer. Point de départ idéal si les respirations plus longues te mettent mal à l'aise."],
  ['br:apaise','Respiration 4-6','3 min','B',"Inspirer 4 temps, expirer 6 temps. Une expiration un peu plus longue que l'inspiration accompagne le ralentissement du cœur."],
  ['med:vn_diaph','Respiration diaphragmatique','5 min','B',"Respirer avec le ventre plutôt qu'avec le haut de la poitrine."],
  ['br:coh','Environ 6 respirations par minute','5 min','E',"Établi : respirer lentement, autour de 6 fois par minute, augmente la variabilité cardiaque, c'est-à-dire l'accélération et le ralentissement du cœur au rythme du souffle. L'effet sur le stress ressenti est encourageant.",'zac'],
  ['med:expiration','Expiration prolongée','4 min','B',"Allonger doucement l'expiration, jamais en forçant."]]],
 ['B','Voix et sensations',[
  ['med:vn_fredon','Fredonner','4 min','X',"Établi : le fredonnement augmente fortement le monoxyde d'azote dans le nez. Son effet sur le nerf vague, lui, reste une hypothèse. Il allonge aussi naturellement l'expiration.",'wei'],
  ['med:vn_chant','Chant doux','4 min','X',"Le chant allonge l'expiration et fait vibrer la gorge, où passent des branches du nerf vague. Un effet calmant spécifique n'est pas démontré."],
  ['med:vn_voo','Sons prolongés (« vou »)','4 min','X',"Exercice venu des approches corporelles. Il combine expiration longue et vibration. Peu étudié."],
  ['','Lire à voix haute, lentement','3 min','X',"Choisis un texte qui te plaît et lis-le à voix haute, lentement, en laissant chaque phrase se terminer sur une longue expiration."],
  ['med:vn_eau',"L'eau fraîche sur le visage",'2 min','E',"Établi : le froid sur le visage déclenche un réflexe qui ralentit le cœur. Son intérêt pour l'anxiété est moins étudié. À éviter en cas de problème cardiaque, de troubles du rythme, de syndrome de Raynaud ou de migraine déclenchée par le froid."]]],
 ['C','Relâcher le corps',[
  ['med:jacobson','Relaxation musculaire progressive','9 min','B',"Contracter puis relâcher les muscles, groupe par groupe. Une des techniques de relaxation les plus étudiées."],
  ['med:rc_machoire','Relâcher la mâchoire','3 min','B',"La mâchoire serrée entretient la tension. Dents séparées, langue posée."],
  ['med:rc_trapezes','Épaules et trapèzes','4 min','B',"Des gestes doux pour relâcher le haut du dos."],
  ['med:etire','Mobilité douce','5 min','B',"Bouger lentement, sans forcer, pour sortir de la raideur."],
  ['med:vn_balance','Le balancement','4 min','X',"Se bercer : un geste naturel d'apaisement. Peu étudié chez l'adulte."],
  ['med:pc_scan','Conscience corporelle (scan)','20 min','B',"Parcourir le corps avec une attention douce."]]],
 ['D','Réguler les émotions',[
  ['sos:ground','Ancrage 5-4-3-2-1','3 min','X',"Nommer ce que tu vois, touches, entends… pour revenir au présent. Très utilisé, peu étudié en tant que tel."],
  ['med:vn_orient',"S'orienter",'3 min','X',"Laisser le regard explorer la pièce pour signaler au corps l'absence de danger. Issu des approches corporelles."],
  ['med:vn_papillon',"L'étreinte du papillon",'3 min','X',"Tapotements alternés, bras croisés. Issu de la pratique clinique. Peu étudié en dehors de la thérapie."],
  ['med:pc_souffle','Pleine conscience','9 min','B',"L'attention au souffle. La pleine conscience a des effets modestes mais réels sur l'anxiété."],
  ['med:rc_dehors',"Sortir de l'hypervigilance",'4 min','B',"Ramener l'attention vers l'extérieur plutôt que de surveiller le corps."],
  ['med:vn_sensations','Tolérer les sensations','5 min','B',"Observer une sensation sans la fuir. S'apparente à l'exposition aux sensations des thérapies cognitives et comportementales, efficace dans le trouble panique. À faire au calme."]]],
 ['E','Récupérer',[
  ['med:vn_retour','Retour au calme après un stress','4 min','B',"Aider le corps à redescendre : appuis, expiration, mouvement, main posée."],
  ['med:dodo','Relaxation avant le sommeil','6 min','B',"Une séance pour glisser vers le sommeil."],
  ['med:vn_profond','Détente profonde','8 min','B',"Un long moment allongé{e}, sans rien à réussir."],
  ['guide','Mon rituel de récupération','au choix','B',"ELYRA t'aide à composer un enchaînement selon ton état du moment."]]]];
const VZ={
 cerveau:['Le cerveau et le tronc cérébral',"Le nerf vague naît dans le tronc cérébral, à la base du cerveau. Ses noyaux, dans le bulbe, reçoivent les informations du corps et règlent en retour le cœur, la respiration et la digestion. C'est le 10e nerf crânien, et le plus long."],
 trajet:['Le trajet du nerf vague',"Il y a deux nerfs vagues, un à gauche et un à droite. Ils descendent dans le cou, le long de la carotide, puis traversent la poitrine et le diaphragme jusqu'au ventre. Environ 80 % de leurs fibres remontent du corps vers le cerveau : le nerf vague informe autant qu'il commande."],
 oreille:["La petite branche de l'oreille","Une petite branche sensitive innerve une partie de la conque de l'oreille. C'est elle que vise la stimulation électrique transcutanée du nerf vague : un dispositif médical, qui ne doit être utilisé que sous suivi médical."],
 gorge:['La gorge et la voix',"Des branches du nerf vague commandent le larynx et le pharynx : la voix et la déglutition. C'est une des raisons pour lesquelles on explore les exercices vocaux, même si leur effet calmant reste à démontrer."],
 coeur:['Le cœur',"Le nerf vague agit comme un frein sur le cœur : au repos, il le maintient plus lent qu'il ne le serait sans lui. À l'inspiration, ce frein se relâche un peu et le cœur accélère ; à l'expiration, il se resserre et le cœur ralentit. C'est l'une des sources de la variabilité cardiaque."],
 poumons:['Les poumons',"Il agit sur le calibre des bronches et les sécrétions, et des capteurs d'étirement informent le cerveau de chaque respiration."],
 digestion:['La digestion',"Il participe aux mouvements et aux sécrétions de l'estomac et de l'intestin (« repos et digestion »), et transmet au cerveau des informations sur le ventre, comme la satiété."]};
let ui={tab:'comprendre',vz:null};

function atlasSVG(){const L='#8C7B6E',N='#E0B23E',NB='#D9A21E';const b=(k,x)=>`data-vz="${k}" role="button" tabindex="0" ${x||''}`;
 return `<svg class="vg-svg" viewBox="0 0 320 560" role="img" aria-label="Schéma simplifié du nerf vague">
  <path d="M160,14 C206,14 226,44 226,78 C226,104 212,120 196,128 L192,150 C230,160 262,176 270,214 L274,420 C274,470 250,520 160,530 C70,520 46,470 46,420 L50,214 C58,176 90,160 128,150 L124,128 C108,120 94,104 94,78 C94,44 114,14 160,14Z" fill="#F7EEE4" stroke="${L}" stroke-width="1.4" opacity=".7"/>
  <g ${b('cerveau')}><ellipse cx="160" cy="70" rx="52" ry="40" fill="#E9DDF1" stroke="${L}"/><path d="M152,98 Q160,116 168,98 L166,124 L154,124Z" fill="#D4C2E4" stroke="${L}"/><text x="160" y="66" class="vg-t" text-anchor="middle">cerveau</text><text x="160" y="140" class="vg-t" text-anchor="middle">tronc cérébral</text></g>
  <g ${b('oreille')}><path d="M214,74 C226,70 232,84 228,96 C224,104 216,104 214,96Z" fill="#F1E2D3" stroke="${L}"/><path d="M168,112 C190,110 206,100 216,90" fill="none" stroke="${NB}" stroke-width="2" stroke-dasharray="3 2"/><text x="236" y="86" class="vg-t">oreille</text></g>
  <g ${b('trajet')}><path d="M156,122 C150,170 144,200 142,240 C140,280 150,320 156,350" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/><path d="M164,122 C170,170 176,200 178,240 C180,280 170,320 164,350" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/>
   <path d="M136,150 L136,240" stroke="#D08A7E" stroke-width="2" opacity=".7"/><path d="M184,150 L184,240" stroke="#D08A7E" stroke-width="2" opacity=".7"/><text x="8" y="196" class="vg-t">nerfs vagues</text><text x="8" y="207" class="vg-t">(gauche et droit)</text><path d="M72,200 L140,196" stroke="${L}" stroke-width=".7"/><text x="196" y="236" class="vg-t">le long de la carotide</text></g>
  <g ${b('gorge')}><path d="M146,168 C134,172 128,178 126,186 M174,168 C186,172 192,178 194,186" fill="none" stroke="${NB}" stroke-width="2"/><ellipse cx="160" cy="178" rx="9" ry="12" fill="#EEDCCB" stroke="${L}"/><text x="200" y="178" class="vg-t">gorge, voix</text></g>
  <g ${b('poumons')}><path d="M100,236 C80,262 80,330 98,350 C118,352 132,340 136,320 L136,248 C130,236 112,230 100,236Z" fill="#F2D9D6" stroke="${L}"/><path d="M220,236 C240,262 240,330 222,350 C202,352 188,340 184,320 L184,248 C190,236 208,230 220,236Z" fill="#F2D9D6" stroke="${L}"/>
   <path d="M142,262 L122,272 M178,262 L198,272" stroke="${NB}" stroke-width="2"/><text x="20" y="296" class="vg-t">poumons</text></g>
  <g ${b('coeur')}><path d="M168,276 C178,262 202,266 200,286 C198,304 180,316 170,324 C160,314 146,302 146,288 C146,270 162,266 168,276Z" fill="#E7A9A0" stroke="${L}"/><path d="M174,262 L178,274 M146,262 L156,278" stroke="${NB}" stroke-width="2"/><text x="208" y="300" class="vg-t">cœur</text></g>
  <path d="M60,362 C110,346 210,346 260,362" fill="none" stroke="${L}" stroke-width="1.2" stroke-dasharray="4 3"/><text x="262" y="376" class="vg-t" text-anchor="end">diaphragme</text>
  <g ${b('digestion')}><path d="M90,380 C110,370 150,372 158,386 C150,400 116,404 96,398Z" fill="#E9C9A8" stroke="${L}"/><path d="M170,378 C200,370 222,384 220,404 C218,424 196,430 180,418 C172,408 168,392 170,378Z" fill="#F0D6B5" stroke="${L}"/>
   <path d="M106,436 C126,428 196,428 214,438 C232,452 226,488 200,490 C176,492 150,486 122,490 C98,490 92,454 106,436Z" fill="#F3DEC9" stroke="${L}"/>
   <path d="M156,350 C150,370 140,380 128,386 M164,350 C172,366 184,376 192,392 M160,404 L160,446" fill="none" stroke="${NB}" stroke-width="2"/><text x="20" y="390" class="vg-t">foie</text><text x="228" y="400" class="vg-t">estomac</text><text x="160" y="508" class="vg-t" text-anchor="middle">intestins</text></g>
  <text x="160" y="550" class="vg-t" text-anchor="middle" font-style="italic">Schéma simplifié · touche une zone</text></svg>`}
function vzHTML(){const z=VZ[ui.vz||'trajet'];return `<div class="card vg-info" aria-live="polite"><h3>${esc(z[0])}</h3><p>${esc(z[1])}</p></div>`}
function hrvSVG(){let beats='',x=20;const ib=[34,30,27,25,27,31,36,40,42,40];for(let k=0;k<3;k++)for(const d of ib){beats+=`<line x1="${x}" y1="70" x2="${x}" y2="96" stroke="#D08A7E" stroke-width="2"/>`;x+=d*.75}
 return `<svg class="vg-svg" viewBox="0 0 320 120" role="img" aria-label="Le cœur accélère à l'inspiration et ralentit à l'expiration"><path d="M20,44 ${[0,1,2].map(i=>`C${40+i*96},14 ${70+i*96},14 ${88+i*96},34 C${100+i*96},50 ${110+i*96},56 ${116+i*96},44`).join(' ')}" fill="none" stroke="#7FA8B8" stroke-width="2.4"/>
  <text x="20" y="14" class="vg-t">souffle</text><text x="20" y="112" class="vg-t">battements : plus serrés à l'inspiration, plus espacés à l'expiration</text>${beats}</svg>`}
function render(){const box=$('#vgBox');if(!box)return;const T=[['comprendre','Comprendre'],['exercices','Exercices'],['programmes','Programmes'],['hrv','HRV']];
 box.innerHTML=`<a class="card vg-guide" href="#guide"><b>Comment te sens-tu maintenant ?</b><small>ELYRA te propose un enchaînement adapté, et l'ajuste avec toi.</small></a>
  <div class="mtc-tabs" role="tablist">${T.map(([k,l])=>`<button role="tab" aria-selected="${ui.tab===k}" data-vtab="${k}">${l}</button>`).join('')}</div>
  <div class="mt">${ui.tab==='comprendre'?comprendre():ui.tab==='exercices'?exercices():ui.tab==='programmes'?programmes():hrv()}</div>
  <p class="note">${esc(G("Ces exercices aident à se réguler, mais ne remplacent ni un traitement, ni un médecin, ni un psychologue. Danger immédiat : 112."))}</p>`}
function comprendre(){return `<div class="card">${atlasSVG()}</div>${vzHTML()}
 <div class="card"><h3>Deux systèmes qui s'équilibrent</h3><table class="mtc-tb"><tr><th>Sympathique</th><th>Parasympathique</th></tr><tr><td>accélère le cœur</td><td>le ralentit (en grande partie par le nerf vague)</td></tr><tr><td>mobilise l'énergie, prépare à agir</td><td>favorise le repos, la digestion, la récupération</td></tr><tr><td>utile face à un défi ou un danger</td><td>utile pour récupérer après</td></tr></table>
  <p class="sub mt">${esc("Les deux fonctionnent en permanence et ensemble. Le but n'est pas de supprimer le système sympathique, mais de retrouver de la souplesse pour passer de l'un à l'autre.")}</p></div>
 <div class="card"><h3>Pas un bouton anti-stress</h3><p>${esc("On lit souvent qu'il suffirait de « stimuler le nerf vague » pour éteindre le stress. C'est trop simple : le nerf vague fait partie d'un ensemble de régulations, et aucun exercice ne l'active systématiquement. Ce qu'on sait, c'est que certaines pratiques, surtout la respiration lente, s'accompagnent de changements mesurables du rythme cardiaque, et que beaucoup de gens se sentent plus calmes après.")}</p></div>
 <div class="card vg-warn"><h3>La stimulation électrique du nerf vague</h3><p>${esc("Des appareils stimulent le nerf vague par l'oreille ou le cou. Ce sont des dispositifs médicaux, pas des gadgets de bien-être : leur utilisation doit être encadrée par un médecin.")}</p></div>`}
function exercices(){return EX.map(([l,t,L])=>`<div class="card"><h2><span class="vg-l">${l}</span> ${esc(t)}</h2>${L.map(([id,n,d,nv,txt,src])=>`<div class="vg-ex"><div class="row between" style="gap:8px;align-items:flex-start"><div><b>${esc(G(n))}</b> <small class="sub">· ${esc(d)}</small><br><span class="vg-nv" style="background:${NV[nv][1]}">${NV[nv][0]}</span></div>${id?`<button class="ghost sm" style="margin:0" data-vex="${esc(id)}">Faire</button>`:''}</div>
   <p class="sub" style="margin:6px 0 0">${esc(G(txt))}</p>${src?`<p class="note" style="margin:4px 0 0"><a href="${SRC[src][1]}" target="_blank" rel="noopener">${esc(SRC[src][0])}</a></p>`:''}</div>`).join('')}</div>`).join('')+
 `<div class="card flat"><p style="margin:0">${esc(G("Les exercices de respiration restent toujours confortables : pas d'apnée forcée, pas de respiration rapide. Si tu te sens {étourdi|étourdie}, reviens à ta respiration normale."))}</p></div>
  <div class="card"><h3>Passerelles</h3><div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn ghost" href="#mtc">Médecine chinoise</a><a class="btn ghost" href="#relacher">Relâcher le corps</a><a class="btn ghost" href="#sommeil">Sommeil</a><a class="btn ghost" href="#tcc">Apprivoiser l'anxiété</a><a class="btn ghost" href="#elyra">Parler à ELYRA</a></div></div>`}
function programmes(){const PR=window.ElyraProgrammes?ElyraProgrammes.P.filter(p=>/^vn/.test(p[0])):[];const st=(A.st().prof.sante||{}).prog||{};
 return `<div class="card"><h2>Programmes guidés</h2><p class="sub">Un exercice par jour, une case « fait », et un bilan à la fin.</p>${PR.map(p=>{const d=Object.keys((st[p[0]]||{}).done||{}).length;return `<button class="pga" data-vpg="${p[0]}"><span class="pga-h"><b>${esc(p[1])}</b><i>${d?d+'/'+p[4].length:''}</i></span><small>${esc(G(p[2]))}</small></button>`}).join('')}</div>`}
function hrv(){const L=P().hrv.slice(-14).reverse();
 return `<div class="card"><h2>La variabilité cardiaque (HRV)</h2>${hrvSVG()}
  <p>${esc("Ton cœur ne bat pas comme un métronome : l'intervalle entre deux battements change sans arrêt, par exemple en accélérant un peu à l'inspiration et en ralentissant à l'expiration. Cette variation s'appelle la variabilité de la fréquence cardiaque (VFC, ou HRV en anglais).")}</p>
  <h3 class="mt2">Ce qu'elle peut indiquer</h3><p>${esc("En moyenne, une variabilité plus élevée au repos accompagne une bonne capacité d'adaptation du système nerveux. Elle a tendance à baisser avec le stress, le manque de sommeil, la maladie ou la fatigue.")}</p>
  <h3 class="mt2">Ses limites</h3><p>${esc("Elle varie énormément d'une personne à l'autre et d'un jour à l'autre. Une valeur isolée ne veut presque rien dire, et la HRV n'est pas un diagnostic de stress ni d'anxiété. On ne la compare qu'à soi-même, dans les mêmes conditions.")}</p>
  <h3 class="mt2">Ce qui l'influence</h3><p>${esc("L'âge, le sommeil, l'alcool, une infection, certains médicaments, l'effort physique de la veille, la position (couché, assis), le moment de la journée et l'appareil qui la mesure.")}</p>
  <h3 class="mt2">Respiration lente et HRV</h3><p>${esc("Respirer lentement, autour de 6 fois par minute, augmente l'amplitude de ces variations : c'est l'un des effets les mieux établis. L'entraînement avec un retour de la HRV en direct (biofeedback) est associé à une baisse du stress et de l'anxiété ressentis, même si d'autres études bien contrôlées sont encore nécessaires.")}</p>
  <p class="note"><a href="${SRC.zac[1]}" target="_blank" rel="noopener">${esc(SRC.zac[0])}</a><br><a href="${SRC.goe[1]}" target="_blank" rel="noopener">${esc(SRC.goe[0])}</a></p></div>
 <div class="card"><h3>Mon carnet de HRV (facultatif)</h3><p class="sub">${esc("ELYRA ne mesure pas ta HRV : le téléphone seul ne le permet pas de façon fiable. Si une montre ou une appli te l'affiche, tu peux noter ici ta valeur, de préférence le matin au réveil, pour suivre ta tendance.")}</p>
  <form id="vgHrv" class="row mt" style="gap:8px;align-items:flex-end"><label class="f" style="flex:1 1 110px">Valeur (ms)<input id="vgHrvV" type="number" min="5" max="300" inputmode="numeric" required></label><label class="f" style="flex:2 1 150px">Moment<select id="vgHrvC"><option value="réveil">Au réveil</option><option value="journée">Dans la journée</option><option value="nuit">Moyenne de la nuit</option></select></label><button class="main">Noter</button></form>
  ${L.length?`<ul class="an-list mt">${L.map(x=>`<li><span>${esc(new Date(x.t).toLocaleDateString('fr-BE',{day:'numeric',month:'short'}))} · ${esc(x.ctx)}</span><b>${x.v} ms</b></li>`).join('')}</ul><p class="note">${esc("Pour comparer, garde toujours le même appareil et le même moment. Une baisse ponctuelle est normale ; si tu as des symptômes qui t'inquiètent, parle à ton médecin plutôt qu'à un chiffre.")}</p>`:''}</div>`}
document.addEventListener('click',e=>{if(!e.target.closest('#vgBox'))return;
 const t=e.target.closest('[data-vtab]');if(t){ui.tab=t.dataset.vtab;return render()}
 const z=e.target.closest('[data-vz]');if(z){ui.vz=z.dataset.vz;const i=$('#vgBox .vg-info');if(i)i.outerHTML=vzHTML();return}
 const x=e.target.closest('[data-vex]');if(x){const id=x.dataset.vex;if(id==='guide')location.hash='#guide';else A.doEx(id);return}
 const p=e.target.closest('[data-vpg]');if(p&&window.ElyraTousProgrammes){ElyraTousProgrammes.ouvrir('sp:'+p.dataset.vpg)}});
document.addEventListener('keydown',e=>{const g=(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('#vgBox [data-vz]');if(g){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('submit',e=>{if(e.target.id!=='vgHrv')return;e.preventDefault();const v=Math.round(+$('#vgHrvV').value);if(!(v>=5&&v<=300)){toast('Entre une valeur entre 5 et 300 ms.');return}
 setP(()=>{const h=P().hrv;h.push({t:Date.now(),v,ctx:$('#vgHrvC').value});P().hrv=h.slice(-200)});toast('Noté.');render()});
addEventListener('hashchange',()=>{if(location.hash==='#vague')render()});
setTimeout(()=>{if(location.hash==='#vague')render()},300);
window.ElyraVague={render,EX,VZ};
})();
