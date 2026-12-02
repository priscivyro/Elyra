/* ELYRA — Planches d'acupression construites à partir de la norme de l'OMS (2008) et, pour l'oreille, de la norme chinoise GB/T 13734-2008.
   Principe : aucune position « à l'œil ». Chaque planche est tracée à l'échelle des proportions officielles (le « B-cun »,
   unité proportionnelle du corps de chaque personne), avec ses repères anatomiques et sa règle graduée ; la position du
   point est ensuite CALCULÉE à partir de la définition officielle. Les coordonnées obtenues sont exportées dans PTS.
   Tout est dessiné en SVG : aucune image externe. */
(function(){
const SK='#F4E7DA',SK2='#EAD6C4',LN='#8C7B6E',LN2='#BBA898',OS='#ECE6DF',TD='#CDB9D9',TX='#6E6259',RG='#B08D4F',VC='#7FA88F',VT='#5F7F6C';
function cr(p,closed){if(p.length<2)return '';const P=closed?[p[p.length-1],...p,p[0],p[1]]:[p[0],...p,p[p.length-1]];let d=`M${p[0][0]},${p[0][1]}`;
  for(let i=1;i<P.length-2;i++){const [a,b,c,e]=[P[i-1],P[i],P[i+1],P[i+2]];
    d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0]},${c[1]}`}
  return d+(closed?'Z':'')}
const sym=(h,cx)=>[...h,...h.slice(1,-1).reverse().map(([x,y])=>[2*cx-x,y])];
const path=(d,f=SK,s=LN,w=1.6,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const line=(p,s=LN2,w=1.2,x='')=>`<path d="${cr(p)}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const seg=(x1,y1,x2,y2,c,w,x='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const lab=(x,y,t,a='start',fs=10,c=TX,fw=400)=>`<text x="${x}" y="${y}" font-size="${fs}" fill="${c}" text-anchor="${a}" font-weight="${fw}" font-family="inherit">${t}</text>`;
const D3='stroke-dasharray="4 3"';
const lerp=(a,b,t)=>[+(a[0]+(b[0]-a[0])*t).toFixed(1),+(a[1]+(b[1]-a[1])*t).toFixed(1)];
/* Règle graduée en B-cun, verticale, de y0 (zéro) vers y1 (n). */
function regle(x,y0,y1,n,hi){const u=(y1-y0)/n;let g=`<g class="mtc-regle">${seg(x,y0,x,y1,RG,1.6)}`;
  for(let i=0;i<=n;i++){const y=y0+u*i,h=(hi||[]).includes(i),big=i%2===0||i===n||h;g+=seg(x,y,x+(big?9:5),y,RG,h?2.4:1.2);if(big)g+=lab(x+12,y+3.5,i,'start',8.5,RG,h?700:400)}
  return g+lab(x,y1-10,'B-cun','middle',8.5,RG,600)+'</g>'}
const PTS={};

/* 1. Avant-bras gauche, face palmaire (doigts vers le bas) : côté pouce à gauche de l'image, côté petit doigt à droite.
   OMS : pli du coude → pli du poignet = 12 B-cun.
   PC6 : entre les tendons du long palmaire et du fléchisseur radial du carpe, 2 B-cun au-dessus du pli du poignet.
   HT7 : sur le pli du poignet, côté radial du tendon du fléchisseur ulnaire du carpe. */
const AB={coude:60,poignet:420};AB.u=(AB.poignet-AB.coude)/12;
const tFCR=104,tPL=121,tFCU=152;
PTS.pc6=[(tFCR+tPL)/2,AB.poignet-2*AB.u];
PTS.ht7=[tFCU-8,AB.poignet];
function avantbras(){
  return `${path(cr([[64,30],[176,30],[178,AB.coude],[172,170],[164,300],[160,AB.poignet],[166,452],[170,500],[166,548],[150,576],[138,560],[130,586],[116,590],[108,562],[96,586],[84,580],[86,540],[76,520],[56,500],[44,470],[52,456],[74,470],[80,440],[80,AB.poignet],[76,300],[68,170],[62,AB.coude]]),SK)}
   ${seg(62,AB.coude,178,AB.coude,LN,1.4)}${lab(120,AB.coude-8,'pli du coude','middle')}
   ${seg(80,AB.poignet,160,AB.poignet,LN,1.6)}${lab(4,AB.poignet-6,'pli du')}${lab(4,AB.poignet+5,'poignet')}${line([[82,AB.poignet+12],[120,AB.poignet+15],[158,AB.poignet+11]],LN2,1)}
   <rect x="${tFCR-3}" y="290" width="6" height="${AB.poignet-290+6}" rx="3" fill="${TD}"/><rect x="${tPL-2.5}" y="270" width="5" height="${AB.poignet-270+6}" rx="2.5" fill="${TD}"/>
   <rect x="${tFCU-2.5}" y="250" width="5.5" height="${AB.poignet-250+4}" rx="2.7" fill="${TD}" opacity=".85"/><ellipse cx="${tFCU+1}" cy="${AB.poignet+12}" rx="6.5" ry="6" fill="${OS}" stroke="${LN2}"/>
   ${lab(4,292,'fléchisseur')}${lab(4,303,'radial')}${line([[44,300],[tFCR-4,310]],LN2,.8)}${lab(4,246,'long')}${lab(4,257,'palmaire')}${line([[48,252],[tPL-3,282]],LN2,.8)}
   ${lab(184,206,'fléchisseur','start',9)}${lab(184,217,'ulnaire','start',9)}${line([[190,220],[tFCU+3,262]],LN2,.8)}${lab(176,AB.poignet+32,'pisiforme')}${line([[176,AB.poignet+28],[tFCU+7,AB.poignet+14]],LN2,.8)}
   ${lab(40,488,'pouce','middle',9)}${lab(158,602,'petit doigt','middle',9)}
   ${regle(214,AB.poignet,AB.coude,12,[2])}
   <g class="mtc-c" data-c="pc6">${seg(PTS.pc6[0],AB.poignet,PTS.pc6[0],PTS.pc6[1],VC,1.6,D3)}${seg(PTS.pc6[0]+8,PTS.pc6[1],214,PTS.pc6[1],VC,1.2,D3)}${lab(178,PTS.pc6[1]-5,'2 B-cun','start',9,VT,700)}</g>
   <g class="mtc-c" data-c="ht7">${seg(PTS.ht7[0],AB.poignet-34,PTS.ht7[0],AB.poignet,VC,1.4,D3)}</g>`}

/* 2. Main droite, dos (doigts vers le bas) : le pouce est à droite de l'image.
   OMS LI4 : sur le dos de la main, côté radial (côté pouce) du milieu du 2e métacarpien. */
const M2={b:[146,150],t:[156,268]};const M2m=lerp(M2.b,M2.t,.5);
PTS.li4=[+(M2m[0]+14).toFixed(1),M2m[1]];
function maindos(){return `${path(cr([[96,20],[178,20],[182,120],[196,140],[226,178],[246,214],[246,232],[228,236],[206,222],[190,214],[182,262],[176,300],[170,344],[156,352],[150,318],[140,354],[124,354],[122,318],[110,348],[96,346],[98,306],[88,284],[82,240],[88,170],[94,120]]),SK)}
   ${seg(94,120,182,120,LN2,1)}${lab(4,123,'poignet')}
   <path d="M${M2.b[0]-6},${M2.b[1]} L${M2.b[0]+6},${M2.b[1]} L${M2.t[0]+6},${M2.t[1]} L${M2.t[0]-6},${M2.t[1]}Z" fill="${OS}" stroke="${LN2}" stroke-width="1.2"/>
   <path d="M166,150 L178,148 L228,214 L218,222Z" fill="${OS}" stroke="${LN2}" stroke-width="1.2" opacity=".9"/>
   ${seg(M2.b[0]-12,M2.b[1],M2.b[0]+12,M2.b[1],LN,1.2)}${seg(M2.t[0]-12,M2.t[1],M2.t[0]+12,M2.t[1],LN,1.2)}
   ${lab(4,150,'base du 2e')}${lab(4,161,'métacarpien')}${line([[64,154],[M2.b[0]-8,M2.b[1]]],LN2,.8)}${lab(4,270,'tête du 2e')}${lab(4,281,'métacarpien')}${line([[64,274],[M2.t[0]-8,M2.t[1]]],LN2,.8)}
   ${lab(236,254,'pouce','middle',9)}${lab(164,372,'index','middle',9)}${lab(214,290,'1er','middle',8.5)}${lab(214,300,'métacarpien','middle',8.5)}
   <g class="mtc-c" data-c="li4">${seg(M2m[0]-16,M2m[1],M2m[0]+4,M2m[1],VC,1.8)}${lab(4,M2m[1]-2,'milieu','start',9,VT,700)}${lab(4,M2m[1]+9,"de l'os",'start',9,VT,700)}${line([[44,M2m[1]],[M2m[0]-18,M2m[1]]],VC,.8)}</g>`}

/* 3. Visage de face. OMS Yintang (EX-HN3, aussi noté GV29) : au milieu entre les extrémités internes des sourcils. */
const SCi=[[138,121],[162,121]];PTS.yintang=lerp(SCi[0],SCi[1],.5);
const TETE=sym([[150,40],[186,48],[208,76],[214,118],[212,160],[204,196],[190,226],[172,246],[150,254]],150);
function visage(){return `${path(cr([[118,250],[116,300],[184,300],[182,250]]),SK)}${path(cr(TETE,true))}
 ${path('M88,110 C80,104 72,112 74,128 C76,146 82,160 92,162 Z',SK,LN,1.4)}${path('M212,110 C220,104 228,112 226,128 C224,146 218,160 208,162 Z',SK,LN,1.4)}
 ${path('M88,104 C84,62 112,38 150,38 C188,38 216,62 212,104 C206,80 186,64 150,64 C114,64 94,80 88,104Z',SK2,LN2,1)}
 ${line([[110,123],[124,117],SCi[0]],LN,2.4)}${line([SCi[1],[176,117],[190,123]],LN,2.4)}
 ${line([[114,138],[126,142],[138,138]],LN,1.4)}${line([[162,138],[174,142],[186,138]],LN,1.4)}
 ${line([[146,132],[143,168],[138,178],[150,184],[162,178],[157,168],[154,132]],LN2,1.3)}
 ${line([[132,206],[150,202],[168,206]],LN,1.4)}${line([[136,207],[150,214],[164,207]],LN2,1.2)}
 <g class="mtc-c" data-c="yintang">${seg(150,70,150,240,VC,1.2,D3)}${seg(SCi[0][0],SCi[0][1],SCi[1][0],SCi[1][1],VC,1.4,D3)}
  ${seg(SCi[0][0],SCi[0][1]-5,SCi[0][0],SCi[0][1]+5,VC,1.4)}${seg(SCi[1][0],SCi[1][1]-5,SCi[1][0],SCi[1][1]+5,VC,1.4)}
  ${lab(244,90,'bouts intérieurs','middle',9,VT,700)}${lab(244,101,'des sourcils','middle',9,VT,700)}${line([[232,104],[SCi[1][0]+2,SCi[1][1]-4]],VC,.8)}${lab(156,244,'milieu du visage','start',9,VT,700)}</g>`}

/* 4. Pied droit vu de dessus (orteils vers le bas) : gros orteil à droite de l'image.
   OMS LR3 : entre le 1er et le 2e métatarsien, dans le creux juste en avant (côté orteils) de la jonction de leurs bases. */
const MT1={b:[160,172],t:[190,326]},MT2={b:[146,168],t:[164,334]};const JB=[(MT1.b[0]+MT2.b[0])/2,(MT1.b[1]+MT2.b[1])/2];
PTS.lr3=[JB[0]+3,JB[1]+22];
function pied(){return `${path(cr([[100,20],[176,20],[180,90],[196,150],[212,230],[222,300],[226,360],[214,392],[186,404],[150,402],[118,396],[96,380],[84,340],[80,280],[84,200],[92,120],[96,70]],true))}
 ${[[196,372,15],[166,384,9],[146,386,8],[126,380,7],[106,368,6.5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r+4}" fill="${SK2}" stroke="${LN2}"/>`).join('')}
 <path d="M${MT1.b[0]-7},${MT1.b[1]} L${MT1.b[0]+8},${MT1.b[1]} L${MT1.t[0]+10},${MT1.t[1]} L${MT1.t[0]-9},${MT1.t[1]}Z" fill="${OS}" stroke="${LN2}" stroke-width="1.2"/>
 <path d="M${MT2.b[0]-6},${MT2.b[1]} L${MT2.b[0]+6},${MT2.b[1]} L${MT2.t[0]+6},${MT2.t[1]} L${MT2.t[0]-6},${MT2.t[1]}Z" fill="${OS}" stroke="${LN2}" stroke-width="1.2"/>
 ${seg(110,60,170,60,LN2,1)}${lab(186,63,'cheville')}
 ${lab(4,214,'1er')}${lab(4,225,'métatarsien')}${line([[58,218],[MT1.b[0]+14,226]],LN2,.8)}${lab(4,262,'2e')}${lab(4,273,'métatarsien')}${line([[58,266],[158,270]],LN2,.8)}
 ${lab(202,424,'gros orteil','middle',9)}
 <g class="mtc-c" data-c="lr3">${seg(JB[0]-16,JB[1],JB[0]+16,JB[1],VC,1.8)}${lab(4,JB[1]-10,'jonction','start',9,VT,700)}${lab(4,JB[1]+1,'des bases','start',9,VT,700)}${line([[58,JB[1]-3],[JB[0]-18,JB[1]]],VC,.8)}
  ${seg(180,366,PTS.lr3[0],PTS.lr3[1]+8,VC,1.4,D3)}${lab(4,326,'glisse le doigt','start',9,VT,700)}${lab(4,337,"depuis l'espace",'start',9,VT,700)}${lab(4,348,'entre les orteils','start',9,VT,700)}</g>`}

/* 5. Jambe gauche, face interne (orteils vers la droite de l'image : l'avant est à droite, le mollet à gauche).
   OMS : de la saillie de la malléole interne au bord inférieur du condyle interne du tibia = 13 B-cun.
   SP6 : en arrière du bord interne du tibia, 3 B-cun au-dessus de la saillie de la malléole interne. */
const JI={mal:540,cond:90};JI.u=(JI.mal-JI.cond)/13;const bordTib=y=>+(152-(JI.mal-y)*.03).toFixed(1);
PTS.sp6=[+(bordTib(JI.mal-3*JI.u)-10).toFixed(1),+(JI.mal-3*JI.u).toFixed(1)];
function jambeInt(){return `${path(cr([[86,30],[182,30],[188,JI.cond],[178,200],[170,360],[166,470],[170,JI.mal],[196,580],[232,598],[234,624],[90,624],[96,590],[104,JI.mal],[100,470],[92,360],[82,200],[80,JI.cond]]),SK)}
 ${seg(80,JI.cond,188,JI.cond,LN,1.4)}${lab(192,JI.cond-24,'bord du','start',9)}${lab(192,JI.cond-13,'condyle','start',9)}${lab(192,JI.cond-2,'du tibia','start',9)}
 <ellipse cx="146" cy="${JI.mal}" rx="16" ry="13" fill="${OS}" stroke="${LN2}"/><circle cx="146" cy="${JI.mal}" r="2" fill="${LN2}"/>
 ${line([[bordTib(JI.cond+20),JI.cond+20],[bordTib(JI.mal-24),JI.mal-24]],LN,1.6)}${lab(196,300,'bord interne')}${lab(196,311,'du tibia')}${line([[194,304],[bordTib(304)+2,304]],LN2,.8)}
 ${lab(176,JI.mal-34,'saillie de la','start',9)}${lab(176,JI.mal-23,'malléole','start',9)}${lab(176,JI.mal-12,'interne','start',9)}${line([[174,JI.mal-20],[158,JI.mal-4]],LN2,.8)}${lab(214,642,'orteils →','middle',9)}${lab(30,642,'← talon','middle',9)}
 ${regle(46,JI.mal,JI.cond,13,[3])}
 <g class="mtc-c" data-c="sp6">${seg(46,JI.mal,146,JI.mal,VC,1,D3)}${seg(46,PTS.sp6[1],bordTib(PTS.sp6[1])+6,PTS.sp6[1],VC,1.2,D3)}${lab(PTS.sp6[0]+16,PTS.sp6[1]-16,'3 B-cun au-dessus,','start',8.5,VT,700)}${lab(PTS.sp6[0]+16,PTS.sp6[1]-5,'en arrière du bord','start',8.5,VT,700)}</g>`}

/* 6. Jambe gauche, de face (l'extérieur est à droite de l'image).
   OMS : de ST35 (creux externe sous la rotule) à ST41 (au milieu du pli de la cheville) = 16 B-cun.
   ST36 : sur la ligne ST35–ST41, 3 B-cun sous ST35. */
const S35=[146,104],S41=[124,584];PTS.st36=lerp(S35,S41,3/16);
function jambeFace(){return `${path(cr([[60,20],[170,20],[176,90],[168,200],[160,360],[152,500],[150,584],[166,604],[176,640],[70,640],[86,604],[98,584],[96,500],[84,360],[70,200],[56,90]]),SK)}
 <ellipse cx="116" cy="64" rx="24" ry="28" fill="${OS}" stroke="${LN2}"/>${line([[118,94],[120,112]],LN2,4)}
 ${line([[114,124],[116,300],[120,560]],LN,1.4)}${lab(4,300,'crête')}${lab(4,311,'du tibia')}${line([[46,304],[115,300]],LN2,.8)}
 <circle cx="${S35[0]}" cy="${S35[1]}" r="5" fill="none" stroke="${LN}" stroke-width="1.4"/><circle cx="${S41[0]}" cy="${S41[1]}" r="4" fill="none" stroke="${LN}" stroke-width="1.4"/>
 ${seg(96,584,152,584,LN2,1)}${lab(150,40,'rotule')}${line([[148,42],[132,54]],LN2,.8)}${lab(180,128,'ST35','start',9)}${lab(180,139,'creux externe','start',9)}${lab(180,150,'sous la rotule','start',9)}${line([[178,132],[S35[0]+5,S35[1]+3]],LN2,.8)}
 ${lab(170,598,'ST41','start',9)}${lab(170,609,'pli de la','start',9)}${lab(170,620,'cheville','start',9)}${line([[168,596],[S41[0]+5,S41[1]]],LN2,.8)}${lab(4,50,'intérieur','start',9)}${lab(246,640,'extérieur','end',9)}
 <g class="mtc-c" data-c="st36">${seg(S35[0],S35[1],S41[0],S41[1],VC,1.2,D3)}
  ${[...Array(17)].map((_,i)=>{const [x,y]=lerp(S35,S41,i/16);return seg(x-4,y,x+4,y,VC,i===3?2.6:1)}).join('')}
  ${lab(PTS.st36[0]+12,PTS.st36[1]+4,'3 B-cun sous ST35','start',9,VT,700)}${lab(PTS.st36[0]+12,PTS.st36[1]+15,'(ST35 → ST41 = 16)','start',8.5,VT,400)}</g>`}

/* 7. Oreille gauche. Norme chinoise GB/T 13734-2008 : la fosse triangulaire est divisée en trois parties (avant,
   milieu, arrière) ; Shenmen (TF4) est dans la partie haute du tiers arrière, près de la séparation des deux branches
   de l'anthélix. La localisation exacte des points de l'oreille varie selon les écoles : on montre la zone et le point. */
const FA=[96,74],FS=[110,56],FB=[150,92];
PTS.shenmenA=lerp(lerp(FS,FB,.80),lerp(FA,FB,.80),.32);
/* AH6a « Sympathique » : à l'extrémité de la branche inférieure de l'anthélix, sous le bord de l'hélix.
   CO15 « Cœur » : au centre de la conque inférieure (cavum conchae). */
const CRUSI=[FB,[124,84],[FA[0]-6,FA[1]+2]];PTS.sympa=[FA[0]-4,FA[1]+2];
const CAV=[[100,140],[128,136],[154,152],[158,186],[144,212],[118,218],[100,200],[94,170]];
PTS.coeurA=(()=>{let a=0,x=0,y=0;for(let i=0;i<CAV.length;i++){const [x1,y1]=CAV[i],[x2,y2]=CAV[(i+1)%CAV.length],c=x1*y2-x2*y1;a+=c;x+=(x1+x2)*c;y+=(y1+y2)*c}a/=2;return [+(x/(6*a)).toFixed(1),+(y/(6*a)).toFixed(1)]})();
function oreille(){const f1a=lerp(FS,FB,1/3),f1b=lerp(FA,FB,1/3),f2a=lerp(FS,FB,2/3),f2b=lerp(FA,FB,2/3);
 return `${path(cr([[118,20],[160,24],[192,52],[204,100],[198,150],[184,196],[170,236],[166,272],[150,300],[124,306],[104,290],[98,262],[104,236],[92,206],[76,170],[66,120],[72,70],[90,36]],true))}
 ${path(cr([[120,36],[156,40],[182,64],[190,104],[184,150],[172,190],[160,224],[150,232]]),'none',LN,1.6)}
 ${path(`M${FS[0]},${FS[1]} L${FB[0]},${FB[1]} L${FA[0]},${FA[1]}Z`,'#EFE0D2','none',0)}
 <path d="M${f2a[0]},${f2a[1]} L${FB[0]},${FB[1]} L${f2b[0]},${f2b[1]}Z" fill="rgba(156,143,201,.28)" class="mtc-c" data-c="shenmenA"/>
 ${path(cr([[150,232],[160,196],[164,160],[160,124],FB]),'none',LN,2.6)}
 ${line([FB,[130,62],[FS[0]-2,FS[1]-4]],LN,2.2)}${line([FB,[124,84],[FA[0]-6,FA[1]+2]],LN,2.2)}
 ${path(cr([[100,104],[130,100],[150,114],[156,134],[132,128],[106,120]],true),'#E6D2C0',LN2,1)}
 ${path(cr(CAV,true),'#E3CDBA',LN2,1)}<path d="${cr(CAV,true)}" fill="rgba(156,143,201,.22)" class="mtc-c" data-c="coeurA"/>
 ${path(cr([[90,122],[112,126],[136,134],[150,142]]),'none',LN,1.6)}<ellipse cx="104" cy="178" rx="9" ry="12" fill="#D6BEA9" stroke="${LN2}"/>
 ${path('M84,166 C78,180 80,198 90,206 C96,198 96,178 92,166Z',SK2,LN,1.4)}${path('M124,226 C136,222 150,228 152,240 C142,240 130,238 124,226Z',SK2,LN,1.4)}
 <g class="mtc-c" data-c="shenmenA">${seg(f1a[0],f1a[1],f1b[0],f1b[1],VC,1.2,D3)}${seg(f2a[0],f2a[1],f2b[0],f2b[1],VC,1.2,D3)}
  ${lab(210,40,'tiers arrière','start',9,VT,700)}${lab(210,51,'de la fosse','start',9,VT,700)}${line([[208,46],[(f2a[0]+FB[0])/2+8,(f2a[1]+FB[1])/2]],VC,.8)}</g>
 <g class="mtc-c" data-c="sympa">${line(CRUSI,'#9C8FC9',3.4,'opacity=".55"')}${lab(4,96,'bout de la','start',9,VT,700)}${lab(4,107,'branche inférieure','start',9,VT,700)}${line([[50,100],[PTS.sympa[0]-3,PTS.sympa[1]+3]],VC,.8)}</g>
 <g class="mtc-c" data-c="coeurA">${seg(CAV[1][0],CAV[1][1],CAV[5][0],CAV[5][1],VC,1,D3)}${seg(CAV[0][0],(CAV[0][1]+CAV[7][1])/2+14,CAV[3][0],CAV[3][1]-6,VC,1,D3)}${lab(206,186,'centre de la','start',9,VT,700)}${lab(206,197,'conque','start',9,VT,700)}${line([[204,190],[PTS.coeurA[0]+6,PTS.coeurA[1]]],VC,.8)}</g>
 ${lab(4,36,'fosse')}${lab(4,47,'triangulaire')}${line([[62,44],[FS[0]-4,(FS[1]+FA[1])/2]],LN2,.8)}${lab(210,122,'anthélix')}${line([[208,120],[164,140]],LN2,.8)}
 ${lab(210,84,'hélix')}${line([[208,82],[192,92]],LN2,.8)}${lab(4,212,'tragus')}${line([[38,210],[84,188]],LN2,.8)}${lab(4,152,'conque')}${line([[42,150],[112,164]],LN2,.8)}${lab(160,300,'lobe')}`}

/* Vue d'ensemble : uniquement des zones à toucher (pas de points : à cette taille, ils seraient imprécis). */
const CORPS=sym([[120,14],[136,17],[146,30],[148,50],[145,66],[138,80],[131,88],[130,104],[150,112],[168,118],[177,130],[181,152],[185,190],[189,228],[194,260],[197,272],[202,290],[200,308],[192,318],[185,308],[181,288],[176,270],[170,232],[164,194],[160,162],[157,170],[153,200],[150,226],[152,256],[157,284],[155,322],[150,362],[148,374],[146,402],[143,442],[141,476],[146,494],[151,508],[139,513],[127,509],[125,494],[126,474],[128,440],[130,402],[130,374],[128,340],[124,312],[120,300]],120);
const ZONES=[['visage',120,46,24,'Visage'],['oreille',150,52,11,'Oreille'],['avantbras',184,250,22,'Poignet'],['maindos',58,294,19,'Main'],['jambeFace',96,404,22,'Jambe'],['jambeInt',130,454,16,'Mollet'],['pied',138,500,14,'Pied']];
function corps(){return path(cr(CORPS,true))+`${line([[107,48],[113,47]],LN,1.3)}${line([[127,47],[133,48]],LN,1.3)}${line([[114,70],[120,72],[126,70]])}`+
 ZONES.map(([k,x,y,r,t])=>`<g class="mtc-z" data-mz="${k}" role="button" tabindex="0" aria-label="${t}"><circle cx="${x}" cy="${y}" r="${r}" class="mtc-zc"/><text x="${x+(x>150?r+4:x<90?-r-4:0)}" y="${y+(x>150||x<90?4:r+12)}" text-anchor="${x>150?'start':x<90?'end':'middle'}" font-size="10" class="mtc-zt">${t}</text></g>`).join('')}


/* 8. Tête de profil (regard vers la gauche). OMS GV20 Baihui : sur la ligne médiane, 5 B-cun au-dessus de la
   ligne antérieure des cheveux ; de la ligne antérieure à la ligne postérieure des cheveux = 12 B-cun (mesurés
   le long du crâne). Le point est donc à 5/12 de cet arc, ce qui correspond aussi au sommet de la tête au-dessus des oreilles. */
const CR={cx:172,cy:128,rx:80,ry:94,ta:158,tp:-38};
const crane=t=>[+(CR.cx+CR.rx*Math.cos(t*Math.PI/180)).toFixed(1),+(CR.cy-CR.ry*Math.sin(t*Math.PI/180)).toFixed(1)];
const ARC=(()=>{const N=400,P=[];for(let i=0;i<=N;i++)P.push(crane(CR.ta+(CR.tp-CR.ta)*i/N));const L=[0];for(let i=1;i<=N;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  return f=>{const g=f*L[N];let i=L.findIndex(l=>l>=g);if(i<=0)return P[0];const r=(g-L[i-1])/(L[i]-L[i-1]);return lerp(P[i-1],P[i],r)}})();
PTS.baihui=ARC(5/12);
function tete(){const AHp=ARC(0),PHp=ARC(1),bx=PTS.baihui[0];const cr0=[];for(let i=0;i<=40;i++)cr0.push(crane(CR.ta+(CR.tp-CR.ta)*i/40));
 return `${path(cr([...cr0,[226,232],[230,318],[150,318],[150,262],[128,248],[108,232],[102,214],[98,198],[94,188],[96,178],[84,166],[94,150],[92,134],AHp],true))}
  ${path(cr([[AHp[0]+2,AHp[1]+6],...cr0.slice(1,-1).map(([x,y])=>[x,y+7]),[PHp[0]-4,PHp[1]+2],[PHp[0]-16,PHp[1]-30],[bx+10,96],[AHp[0]+10,AHp[1]+10]],true),SK2,LN2,1)}
  ${path(cr([[bx-8,128],[bx+8,124],[bx+16,138],[bx+16,160],[bx+10,184],[bx+2,196],[bx-6,190],[bx-4,172],[bx-10,152]],true),SK,LN,1.4)}${line([[bx+2,134],[bx+8,150],[bx+4,170]])}
  ${line([[102,132],[110,130]],LN,1.6)}${line([[104,140],[112,141]],LN,1.3)}
  <g class="mtc-c" data-c="baihui">${[...Array(13)].map((_,i)=>{const p=ARC(i/12),q=lerp([CR.cx,CR.cy],p,1.07);return seg(p[0],p[1],q[0],q[1],i===5?'#C7A56A':RG,i===5?2.6:1.2)+(i%2===0||i===5?lab(lerp([CR.cx,CR.cy],p,1.15)[0],lerp([CR.cx,CR.cy],p,1.15)[1]+3,i,'middle',8.5,RG,i===5?700:400):'')}).join('')}
   ${seg(bx,PTS.baihui[1]+4,bx,128,VC,1.2,D3)}${lab(8,40,'ligne avant','start',9,VT,700)}${lab(8,51,'des cheveux (0)','start',9,VT,700)}${line([[60,56],[AHp[0]-2,AHp[1]]],VC,.8)}
   ${lab(292,250,'ligne arrière','end',9,VT,700)}${lab(292,261,'des cheveux (12)','end',9,VT,700)}${line([[262,244],[PHp[0]+2,PHp[1]+2]],VC,.8)}
   ${lab(bx+22,118,'au-dessus','start',8.5,VT,700)}${lab(bx+22,129,"de l'oreille",'start',8.5,VT,700)}</g>`}

/* 9. Nuque et épaules, de dos.
   OMS GB21 Jianjing : au milieu de la ligne qui relie l'apophyse épineuse de C7 au bout de l'acromion.
   OMS GB20 Fengchi : sous l'os occipital, dans le creux entre l'origine du sterno-cléido-mastoïdien et celle du trapèze. */
const C7=[150,168],ACR=[[270,190],[30,190]];PTS.jianjing=lerp(C7,ACR[0],.5);
const OCC=118,TRAP=[[138,OCC],[162,OCC]],SCM=[[110,OCC-4],[190,OCC-4]];PTS.fengchi=[(TRAP[1][0]+SCM[1][0])/2,OCC+9];
function nuque(){return `${path(cr([[150,20],[180,26],[198,48],[202,80],[196,108],[188,124],[182,146],[214,162],[262,176],[286,196],[290,240],[10,240],[14,196],[38,176],[86,162],[118,146],[112,124],[104,108],[98,80],[102,48],[120,26]],true))}
 ${path('M104,52 C110,24 190,24 196,52 C200,80 198,100 190,112 C170,106 130,106 110,112 C102,100 100,80 104,52Z',SK2,LN2,1)}
 ${line([[108,OCC-2],[130,OCC+2],[150,OCC+3],[170,OCC+2],[192,OCC-2]],LN,1.4)}${lab(150,OCC-10,'os occipital (base du crâne)','middle',8.5)}
 ${path(`M${TRAP[0][0]},${OCC+2} L${TRAP[1][0]},${OCC+2} L176,168 L124,168Z`,'rgba(205,185,217,.35)','none',0)}${line([[TRAP[0][0],OCC+2],[124,168]],LN2,1.2)}${line([[TRAP[1][0],OCC+2],[176,168]],LN2,1.2)}
 ${path(`M${SCM[0][0]-4},${OCC-4} L${SCM[0][0]+6},${OCC-4} L122,200 L112,200Z`,'rgba(205,185,217,.5)','none',0)}${path(`M${SCM[1][0]-6},${OCC-4} L${SCM[1][0]+4},${OCC-4} L188,200 L178,200Z`,'rgba(205,185,217,.5)','none',0)}
 ${seg(150,OCC+4,150,232,LN2,1,D3)}<circle cx="${C7[0]}" cy="${C7[1]}" r="3.6" fill="${OS}" stroke="${LN}"/>
 <ellipse cx="${ACR[0][0]}" cy="${ACR[0][1]}" rx="9" ry="6" fill="${OS}" stroke="${LN2}"/><ellipse cx="${ACR[1][0]}" cy="${ACR[1][1]}" rx="9" ry="6" fill="${OS}" stroke="${LN2}"/>
 ${lab(150,250,'C7 (la vertèbre qui dépasse)','middle',8.5)}${line([[150,240],[C7[0],C7[1]+5]],LN2,.8)}${lab(270,212,'acromion','middle',8.5)}${lab(30,212,'acromion','middle',8.5)}
 ${lab(232,96,'trapèze','start',8.5)}${line([[230,94],[166,140]],LN2,.8)}${lab(232,128,'sterno-cléido-')}${lab(232,139,'mastoïdien')}${line([[230,132],[186,150]],LN2,.8)}
 <g class="mtc-c" data-c="jianjing">${seg(C7[0],C7[1],ACR[0][0],ACR[0][1],VC,1.4,D3)}${seg(C7[0],C7[1],ACR[1][0],ACR[1][1],VC,1.4,D3)}
  ${[0,1].map(i=>{const m=lerp(C7,ACR[i],.5);return seg(m[0]-1,m[1]-6,m[0]+1,m[1]+6,'#C7A56A',2.4)}).join('')}${lab(210,226,'milieu','middle',9,VT,700)}</g>
 <g class="mtc-c" data-c="fengchi">${seg(TRAP[1][0]+2,OCC+9,SCM[1][0]-2,OCC+9,VC,1.6)}${seg(TRAP[0][0]-2,OCC+9,SCM[0][0]+2,OCC+9,VC,1.6)}${lab(8,150,'creux entre','start',9,VT,700)}${lab(8,161,'les 2 muscles','start',9,VT,700)}${line([[70,154],[122,OCC+10]],VC,.8)}</g>`}

/* Vue d'ensemble de dos : zones uniquement. */
const ZONESD=[['tete',120,22,16,'Sommet du crâne'],['nuque',120,108,26,'Nuque et épaules']];
function corpsDos(){return path(cr(CORPS,true))+`${path('M98,30 C104,14 136,14 142,30 C146,44 144,60 138,74 C128,70 112,70 102,74 C96,60 94,44 98,30Z',SK2,'none',0,'opacity=".7"')}${seg(120,96,120,250,LN2,1.2,D3)}${line([[104,128],[96,150],[104,176]])}${line([[136,128],[144,150],[136,176]])}`+
 ZONESD.map(([k,x,y,r,t])=>`<g class="mtc-z" data-mz="${k}" role="button" tabindex="0" aria-label="${t}"><circle cx="${x}" cy="${y}" r="${r}" class="mtc-zc"/><text x="${x+r+4}" y="${y+4}" font-size="10" class="mtc-zt">${t}</text></g>`).join('')}

const V={
 corps:{vb:[240,530],nom:'Choisir une zone',svg:corps},
 corpsDos:{vb:[240,530],nom:'Corps de dos : choisir une zone',svg:corpsDos},
 tete:{vb:[300,330],nom:'Tête, de profil',svg:tete,ref:'Proportions OMS : de la ligne avant à la ligne arrière des cheveux = 12 B-cun, mesurés le long du crâne.'},
 nuque:{vb:[300,262],nom:'Nuque et épaules, de dos',svg:nuque,ref:"Repères OMS : la vertèbre C7, le bout de l'épaule (acromion), la base du crâne et deux muscles du cou."},
 avantbras:{vb:[250,610],nom:'Poignet et avant-bras',svg:avantbras,ref:"Proportions OMS : du pli du coude au pli du poignet = 12 B-cun."},
 maindos:{vb:[260,380],nom:'Dos de la main',svg:maindos,ref:"Repère OMS : le milieu du 2e métacarpien (l'os de la main qui prolonge l'index)."},
 visage:{vb:[300,310],nom:'Visage',svg:visage,ref:'Repère OMS : les extrémités intérieures des deux sourcils.'},
 jambeFace:{vb:[250,650],nom:'Jambe, de face',svg:jambeFace,ref:'Proportions OMS : de ST35 (sous la rotule) à ST41 (pli de la cheville) = 16 B-cun.'},
 jambeInt:{vb:[250,650],nom:'Jambe, côté intérieur',svg:jambeInt,ref:'Proportions OMS : de la malléole interne au bord du condyle du tibia = 13 B-cun.'},
 pied:{vb:[250,430],nom:'Dessus du pied',svg:pied,ref:'Repère OMS : la jonction des bases des 1er et 2e métatarsiens.'},
 oreille:{vb:[270,320],nom:'Oreille',svg:oreille,ref:'Norme chinoise GB/T 13734-2008 (points de l\'oreille). La localisation exacte varie un peu selon les écoles.'}};
function pouce(x,y,ang,s){return `<g class="mtc-pouce" transform="translate(${x} ${y}) rotate(${ang}) scale(${s||1})">
  <path d="M-10,4 C-11,-8 11,-8 10,4 L12,58 C12,68 -12,68 -12,58Z" fill="#EFD6C2" stroke="${LN}" stroke-width="1.4" opacity=".9"/>
  <path d="M-6.5,2 C-6.5,-3 6.5,-3 6.5,2 L7,15 C4,18 -4,18 -7,15Z" fill="#F8ECE3" stroke="${LN2}" stroke-width="1"/></g>`}
window.ElyraMTCArt={V,PTS,pouce,cr,LN,LN2,TX};
})();
