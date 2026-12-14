/* ELYRA — Corps & fascias : contenus.
   Exercice : {id, z (zone), cat, t, d (explication), rep, prec (précautions), deb (version débutant), lim (limitations qui l\'excluent),
   pos (assis, debout, sol, quatre, genou), int (1 doux, 2 un peu plus), v (consignes voix [[texte, secondes]]), fig (silhouette)}.
   La durée de l\'exercice est la somme des secondes des consignes. Accords : {masculin|féminin} et {e}.
   Zones : nuque, epaules, dos, ventre, hanches, jambes. Limitations : genoux, sol, equilibre, dos, epaules, nuque. */
window.ELYRA_CORPS=(function(){
const ZONES=[['nuque','Nuque et épaules'],['dos','Dos et lombaires'],['ventre','Ventre'],['hanches','Hanches'],['jambes','Jambes et mollets'],['global','Corps entier']];
const LIMITES=[['sol',"J\'ai du mal à descendre au sol"],['genoux',"Mes genoux n\'aiment pas être au sol"],['equilibre',"J\'ai parfois des vertiges ou peu d\'équilibre"],['dos',"Mon dos est sensible"],['epaules',"Mes épaules n\'aiment pas lever les bras"],['nuque',"Ma nuque est sensible"]];
const EX=[
/* ---------- Nuque ---------- */
{id:'nuque_incl',z:'nuque',cat:'mobilite',pos:'assis',int:1,t:"Inclinaison douce de la nuque",d:"Pencher la tête d\'un côté puis de l\'autre, oreille vers l\'épaule, sans forcer. Les épaules restent basses.",rep:"3 à 5 fois de chaque côté",prec:"Garde une amplitude confortable. Si tu as des vertiges, fais le mouvement encore plus lentement et plus petit.",deb:"Fais seulement la moitié du mouvement.",lim:[],
 v:[["Assieds-toi confortablement, les épaules relâchées.",8],["Penche doucement la tête vers la droite, comme si ton oreille s\'approchait de ton épaule.",12],["Reviens au centre, puis penche-la vers la gauche.",12],["Continue, lentement, de chaque côté. Les épaules restent basses.",22],["Reviens au centre, et relâche.",6]],
 fig:{v:'front',b:'assis_f',k:[{},{hd:22,t:3,h:1.5},{t:2.5},{hd:-22,t:3,h:1.5}]}},
{id:'nuque_rot',z:'nuque',cat:'mobilite',pos:'assis',int:1,t:"Regarder d\'un côté et de l\'autre",d:"Tourner lentement la tête comme pour regarder par-dessus l\'épaule, puis de l\'autre côté.",rep:"3 à 5 fois de chaque côté",prec:"Mouvement lent et petit si tu as la tête qui tourne ; garde les yeux sur l\'horizon.",deb:"Tourne seulement jusqu\'à voir ton épaule du coin de l'œil.",lim:['nuque'],
 v:[["Les épaules basses, regarde droit devant toi.",6],["Tourne doucement la tête vers la droite, comme pour regarder par-dessus ton épaule.",12],["Reviens lentement au centre, puis tourne vers la gauche.",12],["Continue à ton rythme. Rien ne presse.",22],["Reviens au centre.",4]],
 fig:{v:'front',b:'assis_f',k:[{},{ht:-0.9,t:3,h:1.5},{t:2.5},{ht:0.9,t:3,h:1.5}]}},
{id:'nuque_oui',z:'nuque',cat:'mobilite',pos:'assis',int:1,t:"Le petit « oui »",d:"Incliner doucement le menton vers la poitrine, puis revenir, comme pour dire oui, très lentement.",rep:"5 à 8 fois",prec:"Ne pars pas loin en arrière : la tête revient seulement à l\'horizontale.",deb:"Un tout petit hochement suffit.",lim:[],
 v:[["Assis{e}, le dos tranquille, regarde devant toi.",6],["Laisse ton menton descendre doucement vers ta poitrine.",10],["Remonte lentement jusqu\'à regarder l\'horizon.",10],["Continue ce petit « oui », lent et doux.",24],["Reviens au centre.",4]],
 fig:{b:'assis',k:[{},{hd:30,t:3,h:1},{hd:-6,t:3,h:1}]}},
/* ---------- Épaules et omoplates ---------- */
{id:'epaules_cercles',z:'epaules',cat:'mobilite',pos:'debout',int:1,t:"Cercles d\'épaules",d:"Dessiner de grands cercles lents avec les épaules : elles montent, partent en arrière, descendent, reviennent.",rep:"5 cercles vers l\'arrière, 5 vers l\'avant",prec:"Mouvement fluide, sans à-coups.",deb:"Fais-le assis{e}, avec de petits cercles.",lim:[],
 v:[["Debout ou assis{e}, laisse les bras pendre.",6],["Monte les épaules vers les oreilles, emmène-les en arrière, puis laisse-les descendre.",14],["Dessine ainsi de grands cercles, lentement, vers l\'arrière.",20],["Maintenant, dans l\'autre sens, vers l\'avant.",20],["Laisse tes épaules se poser.",6]],
 fig:{b:'debout',k:[{t:1.3,h:0},{sh:7,t:1.3,h:0},{sh:7,sf:-6,t:1.3,h:0},{sf:-5,t:1.3,h:0},{sf:4,t:1.3,h:0}]}},
{id:'epaules_hausser',z:'epaules',cat:'apaiser',pos:'assis',int:1,t:"Hausser puis relâcher",d:"Monter les épaules vers les oreilles, garder quelques secondes, puis tout relâcher d\'un coup sur une expiration.",rep:"5 fois",prec:"Contracte doucement, pas au maximum.",deb:"Monte les épaules à moitié.",lim:[],
 v:[["Assis{e}, les bras le long du corps.",6],["Monte les épaules vers les oreilles, et garde-les là un instant.",10],["Relâche tout d\'un coup, en soufflant.",8],["Encore : monte, garde, et lâche.",18],["Remarque la différence, sans rien chercher de plus.",10]],
 fig:{v:'front',b:'assis_f',k:[{},{sh:9,t:2,h:2},{t:0.8,h:2.5}]}},
{id:'omoplates',z:'epaules',cat:'mobilite',pos:'assis',int:1,t:"Ouvrir la poitrine",d:"Les coudes pliés, tirer doucement les coudes vers l\'arrière en rapprochant les omoplates, puis revenir.",rep:"8 fois",prec:"La nuque reste longue, le menton ne monte pas.",deb:"Garde les mains posées sur les cuisses et rapproche juste les omoplates.",lim:[],
 v:[["Assis{e}, plie les coudes, les avant-bras devant toi.",8],["Emmène les coudes en arrière, comme pour rapprocher tes omoplates.",10],["Reviens doucement.",6],["Continue, lentement. Ta poitrine s\'ouvre, ton dos s\'éveille.",26],["Pose les mains sur tes cuisses.",4]],
 fig:{b:'assis',k:[{la:[18,95],ra:[18,95]},{la:[-30,80],ra:[-30,80],sf:-4,hd:-4,t:2.5,h:1.2}]}},
{id:'bras_croise',z:'epaules',cat:'etirement',pos:'assis',int:1,t:"Étirement du bras croisé",d:"Amener un bras devant la poitrine et le tenir doucement avec l\'autre main, au-dessus du coude.",rep:"20 secondes de chaque côté",prec:"Tu dois sentir un étirement doux, jamais une douleur.",deb:"Tiens le bras plus bas, au niveau de l\'avant-bras.",lim:['epaules'],
 v:[["Amène ton bras gauche devant ta poitrine.",6],["Avec ta main droite, tiens-le doucement au-dessus du coude. Respire tranquillement.",20],["Relâche, et change de côté : le bras droit devant la poitrine.",8],["Tiens-le doucement. Laisse l\'épaule se détendre.",20],["Relâche les deux bras.",4]],
 fig:{v:'front',b:'assis_f',k:[{},{la:[-62,-90],ra:[-28,-112],t:2.5,h:5},{t:2},{ra:[-62,-90],la:[-28,-112],t:2.5,h:5}]}},
/* ---------- Colonne ---------- */
{id:'chat_vache',z:'dos',cat:'mobilite',pos:'quatre',int:1,t:"Le chat et la vache",d:"À quatre pattes, arrondir le dos en rentrant le menton, puis le creuser doucement en regardant devant.",rep:"6 à 8 fois",prec:"Mains sous les épaules, genoux sous les hanches. Un coussin sous les genoux si besoin.",deb:"Fais-le assis{e} sur une chaise, les mains sur les genoux.",lim:['genoux','sol'],
 v:[["À quatre pattes, les mains sous les épaules, les genoux sous les hanches.",8],["Arrondis le dos vers le plafond, et laisse la tête descendre.",10],["Puis creuse doucement le dos, et regarde devant toi.",10],["Continue, au rythme de ta respiration. Fluide, sans forcer.",28],["Reviens au dos plat, et repose-toi un instant.",6]],
 fig:{b:'quatre',k:[{bd:0,hd:30},{bd:1.1,hd:72,t:3,h:1},{bd:0,hd:30,t:2.4,h:0},{bd:-0.7,hd:2,t:3,h:1}]}},
{id:'chat_assis',z:'dos',cat:'mobilite',pos:'assis',int:1,t:"Le chat assis",d:"Assis{e}, les mains sur les genoux : arrondir le dos en rentrant le menton, puis ouvrir la poitrine.",rep:"6 à 8 fois",prec:"Mouvement doux, la tête suit le dos.",deb:"Fais de petits mouvements.",lim:[],
 v:[["Assis{e} au bord de la chaise, les mains sur les genoux.",8],["Arrondis le dos et laisse ta tête descendre doucement.",10],["Puis ouvre la poitrine, le regard à l\'horizon.",10],["Continue, lentement, au rythme de ta respiration.",26],["Reviens au centre.",4]],
 fig:{b:'assis',k:[{tr:2},{tr:14,bd:1,hd:50,la:[45,60],ra:[42,58],t:3,h:1},{tr:-4,bd:-0.6,hd:-4,t:3,h:1}]}},
{id:'rotation_assise',z:'dos',cat:'mobilite',pos:'assis',int:1,t:"Rotation assise",d:"Tourner doucement le buste d\'un côté, une main sur le genou opposé, puis de l\'autre côté.",rep:"4 fois de chaque côté",prec:"Grandis-toi avant de tourner ; la rotation vient du milieu du dos, sans forcer.",deb:"Tourne seulement les épaules, un peu.",lim:['dos'],
 v:[["Assis{e}, grandis-toi doucement.",6],["Tourne le buste vers la droite, la main gauche sur le genou droit.",12],["Reviens au centre, puis tourne vers la gauche.",12],["Continue, tranquillement. Tu peux souffler pendant que tu tournes.",22],["Reviens au centre.",4]],
 fig:{v:'front',b:'assis_f',k:[{},{tw:1,ht:0.8,la:[-30,-60],ra:[30,-30],t:3,h:1.5},{t:2.5},{tw:-1,ht:-0.8,ra:[-30,-60],la:[30,-30],t:3,h:1.5}]}},
{id:'incl_laterale',z:'dos',cat:'etirement',pos:'debout',int:1,t:"Inclinaison sur le côté",d:"Lever un bras au-dessus de la tête et pencher doucement le buste de l\'autre côté, comme un arbre sous le vent.",rep:"3 fois de chaque côté",prec:"Garde les deux pieds bien posés, ne bascule pas vers l\'avant.",deb:"Fais-le assis{e}, sans lever le bras.",lim:['epaules','equilibre'],
 v:[["Debout, les pieds écartés de la largeur du bassin.",6],["Lève le bras droit au-dessus de la tête, et penche-toi doucement vers la gauche.",12],["Reviens au centre, et change de côté.",12],["Continue, lentement. Sens tes côtes s\'ouvrir.",22],["Laisse les bras redescendre.",4]],
 fig:{v:'front',b:'debout_f',k:[{},{tr:-13,ra:[165,175],la:[10,5],t:3,h:2},{t:2.5},{tr:13,la:[165,175],ra:[10,5],t:3,h:2}]}},
{id:'enroule_assis',z:'dos',cat:'etirement',pos:'assis',int:1,t:"Enroulement assis",d:"Assis{e}, laisser le buste s\'enrouler doucement vers l\'avant, les bras pendants, puis remonter vertèbre par vertèbre.",rep:"3 fois",prec:"Si tu as des vertiges, descends peu et remonte très lentement.",deb:"Pose les avant-bras sur les cuisses et arrondis juste le haut du dos.",lim:['dos'],
 v:[["Assis{e}, les pieds bien posés.",6],["Laisse ta tête puis ton dos s\'enrouler doucement vers l\'avant, les bras pendants.",14],["Reste un instant, et respire.",10],["Remonte très lentement, la tête en dernier.",14],["Encore une fois, à ton rythme.",14]],
 fig:{b:'assis',k:[{},{tr:38,bd:0.9,hd:35,la:[12,4],ra:[10,2],t:4,h:2}]}},
/* ---------- Lombaires et bassin ---------- */
{id:'bascule',ps:1,z:'dos',cat:'mobilite',pos:'sol',int:1,t:"Bascule du bassin",d:"Allongé{e}, les genoux pliés : plaquer doucement le bas du dos au sol, puis le creuser légèrement.",rep:"8 à 10 fois",prec:"Petit mouvement, sans soulever les fesses.",deb:"Fais-le adossé{e} à un mur, debout.",lim:['sol'],
 v:[["Allongé{e} sur le dos, les genoux pliés, les pieds au sol.",8],["Plaque doucement le bas de ton dos contre le sol.",8],["Puis creuse-le légèrement.",8],["Continue ce petit balancement, lent et doux.",28],["Repose-toi.",6]],
 fig:{b:'sol',k:[{},{bd:-0.5,t:2.5,h:0.8},{bd:0.35,t:2.5,h:0.8}]}},
{id:'genoux_poitrine',ps:1,z:'dos',cat:'etirement',pos:'sol',int:1,t:"Genou vers la poitrine",d:"Allongé{e}, ramener un genou vers la poitrine en le tenant avec les mains, puis changer.",rep:"20 secondes de chaque côté",prec:"Tiens derrière la cuisse si tu as mal au genou.",deb:"Garde le pied posé et rapproche-le juste un peu.",lim:['sol'],
 v:[["Allongé{e} sur le dos, les genoux pliés.",6],["Ramène le genou droit vers ta poitrine, tiens-le avec tes mains.",20],["Repose le pied, et ramène le genou gauche.",20],["Repose le pied et laisse ton dos se détendre.",8]],
 fig:{b:'sol',k:[{},{rl:[196,95,100],ra:[135,125],t:3,h:4},{t:2.5}]}},
{id:'pont',ps:1,z:'dos',cat:'mobilite',pos:'sol',int:2,t:"Le petit pont",d:"Allongé{e}, les genoux pliés : soulever doucement le bassin, puis le reposer en déroulant le dos.",rep:"6 à 8 fois",prec:"Soulève peu ; arrête si tu sens une douleur dans le dos.",deb:"Décolle seulement le bas du dos.",lim:['sol','dos'],
 v:[["Allongé{e}, les genoux pliés, les bras le long du corps.",6],["Soulève doucement le bassin, juste un peu.",10],["Repose-le lentement, en déroulant le dos.",10],["Continue, à ton rythme.",24],["Repose-toi.",6]],
 fig:{b:'sol',k:[{},{hip:[104,161],tr:-108,ll:[105,3,95],rl:[106,2,95],t:3,h:1.2}]}},
/* ---------- Hanches ---------- */
{id:'cercles_bassin',ps:1,z:'hanches',cat:'mobilite',pos:'debout',int:1,t:"Cercles du bassin",d:"Debout, les mains sur les hanches, dessiner de petits cercles avec le bassin.",rep:"5 cercles dans chaque sens",prec:"Les genoux restent souples.",deb:"Fais de petits mouvements d\'avant en arrière.",lim:[],
 v:[["Debout, les pieds écartés, les mains sur les hanches.",6],["Dessine de petits cercles avec ton bassin, dans un sens.",20],["Puis dans l\'autre sens.",20],["Reviens au centre.",4]],
 fig:{v:'front',b:'debout_f',k:[{hip:[100,118],la:[40,-60],ra:[40,-60],t:1.4,h:0},{hip:[106,118],tr:-4,ll:[7,7],rl:[-3,-3],la:[40,-60],ra:[40,-60],t:1.4,h:0},{hip:[100,120],la:[40,-60],ra:[40,-60],t:1.4,h:0},{hip:[94,118],tr:4,ll:[-3,-3],rl:[7,7],la:[40,-60],ra:[40,-60],t:1.4,h:0}]}},
{id:'fente_douce',ps:1,z:'hanches',cat:'etirement',pos:'genou',int:2,t:"Ouvrir l\'avant de la hanche",d:"Un genou au sol, l\'autre pied devant : avancer doucement le bassin pour étirer l\'avant de la hanche.",rep:"20 secondes de chaque côté",prec:"Un coussin sous le genou. Le genou avant reste au-dessus de la cheville.",deb:"Fais-le debout, un pied en arrière, en t\'appuyant au dossier d\'une chaise.",lim:['genoux','sol'],
 v:[["Un genou au sol sur un coussin, l\'autre pied devant toi.",8],["Avance doucement le bassin, le buste droit.",20],["Reviens, et change de jambe.",8],["Avance doucement le bassin de ce côté.",20],["Reviens.",4]],
 fig:{b:'genou',k:[{},{hip:[104,154],tr:-4,rl:[90,-14,90],ll:[-36,-90,-90],t:3,h:2.5}]}},
{id:'genou_lever',ps:1,z:'hanches',cat:'mobilite',pos:'debout',int:1,t:"Lever le genou",d:"Debout, en tenant un appui, lever un genou devant soi puis le reposer.",rep:"6 fois par jambe",prec:"Tiens toujours un appui stable, comme le dossier d\'une chaise.",deb:"Lève le genou à peine.",lim:['equilibre'],
 v:[["Debout, une main sur un appui stable.",6],["Lève doucement le genou droit, puis repose le pied.",10],["Continue avec la même jambe.",14],["Puis l\'autre jambe.",24]],
 fig:{b:'debout',p:'appui',k:[{ra:[55,62]},{ra:[55,62],rl:[70,0,90],t:2,h:1}]}},
/* ---------- Jambes et chevilles ---------- */
{id:'chevilles_cercles',z:'jambes',cat:'jambes',pos:'assis',int:1,t:"Cercles de chevilles",d:"Assis{e}, une jambe tendue devant, dessiner des cercles lents avec le pied.",rep:"8 cercles dans chaque sens, pour chaque pied",prec:"Mouvement ample mais confortable.",deb:"Garde le talon au sol et fais tourner le pied.",lim:[],
 v:[["Assis{e}, tends doucement la jambe droite devant toi.",6],["Dessine de grands cercles avec ton pied, dans un sens.",14],["Puis dans l\'autre sens.",14],["Change de jambe, et recommence.",26]],
 fig:{b:'assis',k:[{rl:[88,60,100],t:1.2,h:0},{rl:[88,60,150],t:1.2,h:0},{rl:[88,60,100],t:1.2,h:0},{rl:[88,60,45],t:1.2,h:0}]}},
{id:'pompe_chevilles',z:'jambes',cat:'jambes',pos:'sol',int:1,t:"La pompe des chevilles",d:"Allongé{e} ou assis{e}, pointer puis fléchir les pieds, lentement. Les mollets se contractent et se relâchent.",rep:"15 à 20 fois",prec:"Possible aussi assis{e} au bureau.",deb:"Fais-le assis{e}, un pied après l\'autre.",lim:[],
 v:[["Allongé{e}, les jambes tendues, ou assis{e} si tu préfères.",6],["Pointe les pieds vers l\'avant.",6],["Puis ramène les orteils vers toi.",6],["Continue ce va-et-vient, régulier. Tes mollets travaillent doucement.",32],["Relâche.",4]],
 fig:{b:'sol',k:[{ll:[90,90,200],rl:[92,90,200],la:[88,92],ra:[92,90]},{ll:[90,90,125],rl:[92,90,125],la:[88,92],ra:[92,90],t:1.6,h:0.3}]}},
{id:'mollets',z:'jambes',cat:'jambes',pos:'debout',int:2,t:"Montées sur la pointe des pieds",d:"Debout, en tenant un appui, monter doucement sur la pointe des pieds puis redescendre.",rep:"10 à 15 fois",prec:"Toujours avec un appui. Arrête en cas de douleur au mollet.",deb:"Fais-le assis{e} : soulève les talons, les pointes au sol.",lim:['equilibre'],
 v:[["Debout, les mains sur un appui stable.",6],["Monte doucement sur la pointe des pieds.",6],["Redescends lentement.",6],["Continue, à ton rythme. Tes mollets aident le sang à remonter.",30],["Repose les talons.",4]],
 fig:{b:'debout',p:'appui',k:[{ra:[55,62],la:[50,60]},{hip:[96,110],ll:[2,0,40],rl:[-2,0,40],ra:[57,66],la:[52,64],t:1.8,h:0.6}]}},
{id:'marche_place',z:'jambes',cat:'jambes',pos:'debout',int:1,t:"Marche sur place",d:"Marcher sur place tranquillement, en balançant les bras, les genoux qui montent un peu.",rep:"1 minute",prec:"À côté d\'un appui si tu manques d\'équilibre.",deb:"Lève seulement les talons, l\'un après l\'autre.",lim:[],
 v:[["Debout, commence à marcher sur place, tranquillement.",8],["Laisse tes bras se balancer.",14],["Les genoux montent un peu, à ton rythme.",20],["Ralentis, et arrête-toi.",8]],
 fig:{b:'debout',k:[{rl:[38,-10,90],ll:[0,0,90],la:[-18,6],ra:[18,34],t:0.9,h:0},{ll:[38,-10,90],rl:[0,0,90],la:[18,34],ra:[-18,6],t:0.9,h:0}]}},
{id:'marche_consciente',z:'jambes',cat:'jambes',pos:'debout',int:1,t:"Marche consciente",d:"Marcher lentement, chez toi ou dehors, en remarquant le déroulé du pied et ce qui t\'entoure.",rep:"2 à 5 minutes",prec:"Sur un sol stable.",deb:"Quelques pas suffisent.",lim:[],
 v:[["Commence à marcher, plus lentement que d\'habitude.",8],["Remarque ton talon qui se pose, puis le pied qui se déroule.",16],["Laisse aussi ton regard se poser sur ce qui t\'entoure.",20],["Continue tranquillement.",30],["Arrête-toi doucement.",6]],
 fig:{b:'debout',k:[{hip:[94,120],ll:[-16,-8,90],rl:[20,4,90],la:[14,26],ra:[-14,-2],t:1.4,h:0},{hip:[98,120],ll:[20,4,90],rl:[-16,-8,90],la:[-14,-2],ra:[14,26],t:1.4,h:0}]}},
{id:'jambes_surelevees',z:'jambes',cat:'jambes',pos:'sol',int:1,t:"Jambes posées en hauteur",d:"Allongé{e}, poser les mollets sur une chaise ou des coussins, et se reposer quelques minutes en bougeant doucement les pieds.",rep:"3 à 5 minutes",prec:"Position de repos, pas un traitement. Si une jambe est gonflée, douloureuse ou rouge, consulte un médecin.",deb:"Pose simplement les pieds sur un coussin.",lim:['sol'],
 v:[["Allonge-toi et pose tes mollets sur une chaise ou des coussins.",10],["Laisse tes jambes être lourdes et portées.",20],["De temps en temps, bouge doucement les pieds.",20],["Reste ainsi, tranquillement.",20],["Pour te relever, prends ton temps : d\'abord sur le côté, puis assis{e}.",10]],
 fig:{b:'sol',p:'chaise_sol',k:[{ll:[132,90,170],rl:[135,90,170]},{ll:[132,90,140],rl:[135,90,140],t:2,h:2}]}},
/* ---------- Étirements doux ---------- */
{id:'ischio_assis',z:'jambes',cat:'etirement',pos:'assis',int:1,t:"Arrière de la cuisse",d:"Assis{e} au bord de la chaise, une jambe tendue devant, le talon au sol : pencher légèrement le buste en avant, le dos droit.",rep:"20 secondes de chaque côté",prec:"Le dos reste long ; tu sens l\'étirement à l\'arrière de la cuisse, sans douleur.",deb:"Garde le buste droit, sans te pencher.",lim:[],
 v:[["Assis{e} au bord de la chaise, tends la jambe droite, le talon au sol.",8],["Penche un peu le buste vers l\'avant, le dos long.",18],["Reviens, et change de jambe.",8],["Penche-toi doucement de ce côté.",18],["Reviens.",4]],
 fig:{b:'assis',k:[{rl:[86,40,175]},{rl:[86,40,175],tr:22,bd:-0.15,hd:-8,la:[40,60],ra:[50,70],t:3,h:2.5}]}},
{id:'bras_ciel',z:'global',cat:'etirement',pos:'debout',int:1,t:"S\'étirer vers le ciel",d:"Debout, lever les bras au-dessus de la tête et s\'étirer comme au réveil, puis relâcher.",rep:"3 fois",prec:"Si lever les bras est inconfortable, monte-les à hauteur d\'épaules.",deb:"Lève les bras devant toi, à hauteur d\'épaules.",lim:['epaules'],
 v:[["Debout, les pieds bien posés.",6],["Lève doucement les bras au-dessus de ta tête, et étire-toi, comme au réveil.",12],["Relâche les bras.",8],["Encore une fois, à ton rythme.",22],["Relâche.",4]],
 fig:{v:'front',b:'debout_f',k:[{},{la:[172,178],ra:[172,178],hip:[100,116],t:3,h:2},{t:2.5,h:1}]}},
{id:'poitrine',z:'epaules',cat:'etirement',pos:'debout',int:1,t:"Ouvrir le devant des épaules",d:"Debout, les mains jointes derrière le dos ou posées sur les fesses, ouvrir doucement la poitrine.",rep:"20 secondes, 2 fois",prec:"Le menton reste parallèle au sol.",deb:"Pose simplement les mains sur les fesses.",lim:['epaules'],
 v:[["Debout, amène tes mains derrière ton dos.",8],["Ouvre doucement la poitrine, les épaules vers l\'arrière.",18],["Relâche.",6],["Encore une fois.",18],["Relâche les bras.",4]],
 fig:{b:'debout',k:[{la:[-12,-4],ra:[-10,-2]},{la:[-30,-16],ra:[-28,-14],sf:-5,t:2.5,h:2.5}]}},
/* ---------- Automassages ---------- */
{id:'massage_nuque',z:'nuque',cat:'massage',pos:'assis',int:1,t:"Automassage de la nuque",d:"Du bout des doigts, masser doucement la nuque par petits cercles, de la base du crâne vers les épaules.",rep:"1 minute",prec:"Toujours doux, jamais douloureux. Pas de pression sur l\'avant du cou.",deb:"Pose simplement les mains chaudes sur la nuque.",lim:['epaules'],
 v:[["Pose le bout de tes doigts sur ta nuque.",6],["Masse par petits cercles, doucement, à la base du crâne.",16],["Descends peu à peu vers le haut des épaules.",16],["Termine en posant tes mains chaudes sur la nuque.",12]],
 fig:{v:'front',b:'assis_f',k:[{la:[150,-125],ra:[150,-125],hd:8},{la:[146,-115],ra:[146,-115],hd:8,t:0.9,h:0}]}},
{id:'massage_pieds',z:'jambes',cat:'massage',pos:'assis',int:1,t:"Réveiller la plante des pieds",d:"Assis{e}, faire rouler la plante du pied sur une balle ou une bouteille, ou la masser avec les pouces.",rep:"1 minute par pied",prec:"Pression douce. Pas de massage sur une zone gonflée ou douloureuse sans avis médical.",deb:"Masse simplement avec les mains.",lim:[],
 v:[["Assis{e}, pose ton pied sur une balle, une bouteille, ou garde-le dans tes mains.",8],["Fais rouler doucement la plante du pied d\'avant en arrière.",20],["Change de pied.",24],["Repose tes pieds au sol et remarque leur contact.",8]],
 fig:{b:'assis',k:[{rl:[88,-8,90]},{rl:[88,22,90],t:1.4,h:0}]}},
/* ---------- Apaiser le système nerveux ---------- */
{id:'ventre_respire',z:'ventre',cat:'apaiser',pos:'assis',int:1,t:"Le ventre qui respire",d:"Une main sur le ventre, laisser la respiration se faire toute seule, sans la contrôler. Le ventre se soulève et redescend.",rep:"1 à 2 minutes",prec:"Ne force pas ta respiration ; si te concentrer sur ton souffle te met mal à l\'aise, garde l\'attention sur la chaleur de ta main.",deb:"Garde simplement la main posée, sans rien changer.",lim:[],
 v:[["Assis{e} ou allongé{e}, pose une main sur ton ventre.",8],["Tu n\'as rien à faire. La respiration se fait toute seule.",14],["Remarque juste la chaleur de ta main, et le ventre qui bouge un peu.",20],["Si ton attention part ailleurs, c\'est très bien aussi.",16],["Reste encore un moment.",12]],
 fig:{b:'assis',k:[{ra:[25,128],bel:0},{ra:[24,126],bel:1,t:3.5,h:0.5},{ra:[25,128],bel:0,t:4,h:0.5}]}},
{id:'secouer',z:'global',cat:'apaiser',pos:'debout',int:1,t:"Secouer doucement",d:"Debout, laisser les bras et les mains se secouer doucement, puis les épaules, comme pour faire tomber la tension.",rep:"30 secondes à 1 minute",prec:"Mouvement léger, détendu.",deb:"Secoue seulement les mains, assis{e}.",lim:[],
 v:[["Debout, laisse tes bras pendre.",6],["Secoue doucement les mains, puis les bras.",16],["Laisse les épaules suivre, tout est souple.",16],["Ralentis, et arrête-toi. Remarque ce que ça fait.",12]],
 fig:{v:'front',b:'debout_f',k:[{la:[6,2],ra:[14,10],t:0.25,h:0},{la:[14,10],ra:[6,2],sh:1.5,t:0.25,h:0}]}},
{id:'balancement',z:'global',cat:'apaiser',pos:'debout',int:1,t:"Le balancement",d:"Debout, se balancer lentement d\'un pied sur l\'autre, comme un arbre dans une brise douce.",rep:"1 minute",prec:"Garde les pieds au sol. Près d\'un appui si tu as des vertiges.",deb:"Fais-le assis{e}, en balançant doucement le buste.",lim:[],
 v:[["Debout, les pieds bien posés.",6],["Laisse ton poids passer doucement sur le pied droit, puis sur le gauche.",14],["Un balancement lent, régulier, apaisant.",22],["Ralentis, et reviens au centre.",8]],
 fig:{v:'front',b:'debout_f',k:[{hip:[96,118],tr:2,ll:[-1,-1],rl:[6,6],t:2.6,h:0},{hip:[104,118],tr:-2,ll:[6,6],rl:[-1,-1],t:2.6,h:0}]}},
{id:'pandiculation',z:'global',cat:'apaiser',pos:'debout',int:1,t:"S\'étirer comme au réveil",d:"Comme un chat qui s\'étire : contracter doucement et étirer tout le corps, en bâillant si ça vient, puis relâcher très lentement.",rep:"3 fois",prec:"Lentement, sans forcer.",deb:"Fais-le assis{e} ou allongé{e}.",lim:[],
 v:[["Comme au réveil, commence à t\'étirer doucement, les bras, le dos.",10],["Laisse venir un bâillement si tu en as envie.",10],["Puis relâche, très lentement, comme si tu fondais.",12],["Encore une fois, à ta façon.",22],["Relâche tout.",6]],
 fig:{v:'front',b:'debout_f',k:[{},{la:[160,170],ra:[150,165],sh:4,hd:6,hip:[100,116],t:4,h:1.5},{t:4.5,h:1}]}},
{id:'machoire',z:'nuque',cat:'apaiser',pos:'assis',int:1,t:"Relâcher la mâchoire",d:"Desserrer les dents, laisser la langue se poser, masser doucement les joues près des oreilles.",rep:"1 minute",prec:"Doux, sans pression forte.",deb:"Desserre simplement les dents.",lim:[],
 v:[["Desserre doucement les dents, les lèvres peuvent rester fermées.",10],["Laisse ta langue se poser au fond de ta bouche.",10],["Du bout des doigts, masse tes joues, près des oreilles, par petits cercles.",20],["Relâche ton visage tout entier.",10]],
 fig:{b:'assis',k:[{ra:[60,-150],la:[62,-146]},{ra:[56,-140],la:[58,-138],t:0.9,h:0}]}},
/* ---------- Psoas ---------- */
{id:'psoas_debout',z:'hanches',cat:'etirement',ps:1,pos:'debout',int:1,t:"Étirement du psoas debout",d:"Debout, une main sur un appui, un pied en arrière : rentrer doucement le bassin, comme pour ramener le pubis vers le nombril. L'étirement se sent à l'avant de la hanche de la jambe arrière.",rep:"20 à 30 secondes de chaque côté",prec:"Garde le dos long, sans le creuser. Toujours près d'un appui stable. Doux, jamais douloureux.",deb:"Fais un tout petit pas en arrière, et rentre juste un peu le bassin.",lim:['equilibre'],
 v:[["Debout, une main sur un appui stable.",6],["Recule le pied droit d'un petit pas, le talon peut se décoller.",10],["Rentre doucement le bassin, comme pour ramener le pubis vers le nombril.",14],["Reste ainsi, et respire tranquillement. Tu sens l'avant de la hanche s'ouvrir.",16],["Reviens, et change de jambe.",8],["Recule l'autre pied, rentre doucement le bassin, et respire.",22],["Reviens les pieds côte à côte.",4]],
 fig:{b:'debout',k:[{},{ll:[-20,-10,90],rl:[10,10,90],t:3,h:3}]}},
{id:'repos_constructif',z:'ventre',cat:'apaiser',ps:1,pos:'sol',int:1,t:"Le repos constructif",d:"Allongé{e} sur le dos, les genoux pliés et les pieds posés au sol, écartés de la largeur du bassin. On ne fait rien : on laisse le sol porter le dos et le bassin.",rep:"2 à 5 minutes",prec:"Un coussin sous la tête si besoin. Pour te relever, passe d'abord sur le côté.",deb:"Un coussin sous les genoux si c'est plus confortable.",lim:['sol'],
 v:[["Allonge-toi sur le dos, les genoux pliés, les pieds posés au sol.",10],["Laisse tes genoux se reposer l'un contre l'autre si c'est plus confortable.",14],["Le sol porte ton dos et ton bassin. Tu n'as rien à faire.",20],["Laisse ton attention se poser sur un bruit autour de toi, ou sur une pensée agréable.",22],["Reste encore un moment.",20],["Pour te relever, roule doucement sur le côté.",8]],
 fig:{b:'sol',k:[{}]}},
{id:'marche_allongee',z:'hanches',cat:'mobilite',ps:1,pos:'sol',int:1,t:"La marche allongée",d:"Allongé{e}, les genoux pliés : décoller un pied de quelques centimètres en remontant le genou, le reposer, puis l'autre. Le bas du dos reste tranquille.",rep:"6 à 8 fois de chaque côté",prec:"Mouvement petit et lent ; le dos ne se creuse pas.",deb:"Fais seulement glisser le pied sur le sol, sans le soulever.",lim:['sol'],
 v:[["Allongé{e} sur le dos, les genoux pliés, les pieds au sol.",8],["Décolle doucement le pied droit, le genou remonte un peu.",8],["Repose-le, puis décolle le pied gauche.",8],["Continue ainsi, lentement, comme une marche très douce.",30],["Repose les deux pieds, et relâche.",6]],
 fig:{b:'sol',k:[{}]}},
{id:'genou_assis',z:'hanches',cat:'mobilite',ps:1,pos:'assis',int:1,t:"Lever le genou, assis{e}",d:"Assis{e} au bord de la chaise, le dos long : soulever doucement un genou de quelques centimètres, puis le reposer. Le psoas travaille sans forcer.",rep:"6 à 8 fois de chaque côté",prec:"Garde le dos droit, sans te pencher en arrière.",deb:"Soulève juste le talon, la pointe du pied reste au sol.",lim:[],
 v:[["Assis{e} au bord de la chaise, le dos long, les pieds bien posés.",8],["Soulève doucement le genou droit, juste un peu.",8],["Repose le pied.",6],["Continue, à ton rythme, puis change de jambe.",30],["Repose les deux pieds, et relâche.",6]],
 fig:{b:'assis',k:[{}]}}];

/* Séances toutes prêtes (comme une bibliothèque audio) : [id, titre, rangée, zone principale, exercices] */
const SEANCES=[
 ['s_matin','Routine du matin','quotidien','global',['pandiculation','epaules_cercles','chat_assis','rotation_assise','chevilles_cercles','bras_ciel']],
 ['s_midi','Pause du midi','quotidien','global',['epaules_hausser','nuque_incl','omoplates','pompe_chevilles']],
 ['s_soir','Routine du soir','quotidien','global',['ventre_respire','nuque_oui','enroule_assis','massage_pieds','balancement']],
 ['s_bureau','Au bureau','quotidien','global',['omoplates','rotation_assise','pompe_chevilles','ischio_assis']],
 ['s_nuque','Libérer la nuque','tensions','nuque',['nuque_oui','nuque_incl','nuque_rot','massage_nuque']],
 ['s_epaules','Alléger les épaules','tensions','epaules',['epaules_hausser','epaules_cercles','omoplates','bras_croise','poitrine']],
 ['s_dos','Libérer le dos','tensions','dos',['chat_assis','rotation_assise','enroule_assis','incl_laterale']],
 ['s_lombaires','Soulager les lombaires','tensions','dos',['bascule','genoux_poitrine','pont','chat_vache']],
 ['s_machoire','Desserrer la mâchoire','tensions','nuque',['machoire','epaules_hausser','nuque_incl']],
 ['s_colonne','Réveiller la colonne','mobilite','dos',['chat_vache','chat_assis','rotation_assise','incl_laterale']],
 ['s_hanches','Hanches libres','mobilite','hanches',['cercles_bassin','genou_lever','fente_douce','bascule']],
 ['s_tete','De la tête aux pieds','mobilite','global',['nuque_incl','epaules_cercles','rotation_assise','cercles_bassin','chevilles_cercles','marche_place']],
 ['s_apaise','Apaiser le corps','detente','ventre',['ventre_respire','secouer','balancement','pandiculation']],
 ['s_lent','Tout en lenteur','detente','global',['balancement','chat_assis','enroule_assis','ventre_respire']],
 ['s_secouer','Secouer la tension','detente','global',['secouer','epaules_hausser','balancement']],
 ['s_jambes','Jambes légères','jambes','jambes',['pompe_chevilles','chevilles_cercles','mollets','marche_place']],
 ['s_jambes_soir','Jambes lourdes, le soir','jambes','jambes',['massage_pieds','chevilles_cercles','jambes_surelevees']],
 ['s_marche','Marcher en conscience','jambes','jambes',['marche_place','marche_consciente']],
 ['s_psoas_doux','Psoas en douceur','psoas','hanches',['repos_constructif','bascule','marche_allongee','genoux_poitrine']],
 ['s_psoas_assise','Après une journée assis{e}','psoas','hanches',['genou_assis','psoas_debout','cercles_bassin','marche_consciente']],
 ['s_psoas_hanches',"Ouvrir l'avant des hanches",'psoas','hanches',['psoas_debout','fente_douce','pont','repos_constructif']]];
const RANGEES=[['quotidien','Routines du quotidien'],['psoas','Le psoas'],['tensions','Libérer les tensions'],['mobilite','Mobilité et fluidité'],['detente','Détente et apaisement'],['jambes','Jambes légères']];
/* Routines de base : [minutes, blocs [[secondes, zones, catégories préférées]]] */
const ROUTINES={
 5:[[60,['apaiser'],['apaiser']],[90,['nuque','epaules'],['mobilite']],[90,['dos'],['mobilite']],[60,['jambes'],['jambes']]],
 10:[[90,['apaiser'],['apaiser']],[120,['nuque','epaules'],['mobilite','etirement']],[150,['dos'],['mobilite','etirement']],[90,['hanches'],['mobilite','etirement']],[150,['jambes'],['jambes']]],
 12:[[120,['apaiser'],['apaiser']],[120,['nuque','epaules'],['mobilite','etirement']],[180,['dos'],['mobilite','etirement']],[120,['ventre'],['apaiser']],[180,['jambes'],['jambes']]],
 15:[[120,['apaiser'],['apaiser']],[180,['nuque','epaules'],['mobilite','etirement','massage']],[180,['dos'],['mobilite','etirement']],[120,['hanches'],['mobilite','etirement']],[120,['ventre'],['apaiser']],[180,['jambes'],['jambes','massage']]]};
const BLOCS={apaiser:'Respiration et détente',nuque:'Nuque et épaules',epaules:'Nuque et épaules',dos:'Dos et lombaires',ventre:'Détente du ventre',hanches:'Hanches',jambes:'Jambes'};

/* Fiches « Comprendre » (réutilisent le format des fiches de Grandir) */
const FICHES=[
 ['co-fascias','Les fascias, ce qu\'on sait vraiment',"Un tissu fascinant, et beaucoup d\'idées reçues.",[
  ['Ce que dit la recherche',"Les fascias sont des tissus conjonctifs qui enveloppent et relient les muscles, les organes et les os. Ils transmettent des forces, glissent les uns sur les autres et contiennent de nombreux récepteurs sensoriels. La recherche sur les fascias s\'est beaucoup développée depuis les années 2000, mais beaucoup d\'affirmations populaires vont plus loin que les preuves."],
  ['Ce qu\'on ne peut pas dire',"On ne peut pas « débloquer » ou « libérer » durablement un fascia avec les mains ou un rouleau : ce tissu est très résistant. Les fascias ne sont pas responsables de toutes les douleurs. Et les sensations de détente après un massage ou un étirement viennent surtout du système nerveux, qui relâche la tension musculaire et module la douleur."],
  ['Ce qui aide vraiment',"Bouger régulièrement, varier les positions, s\'étirer doucement, marcher, et se détendre. Les études sur le rouleau de massage montrent de petits effets à court terme sur la souplesse et les courbatures, utiles comme complément, pas comme traitement."]],
  ['Schleip R, Findley TW, Chaitow L, Huijing PA (2012). Fascia: The Tensional Network of the Human Body. Churchill Livingstone.','Wiewelhove T et al. (2019). A meta-analysis of the effects of foam rolling on performance and recovery. Frontiers in Physiology, 10, 376.']],
 ['co-bouger','Le mouvement, le meilleur des remèdes doux',"Pourquoi bouger un peu chaque jour compte.",[
  ['Ce que dit la recherche',"L\'activité physique régulière est associée à moins de douleurs de dos chroniques, à une meilleure humeur, à un meilleur sommeil et à moins d\'anxiété. Pour le mal de dos commun, les recommandations internationales conseillent de rester actif plutôt que de se reposer. Les mouvements doux et réguliers comptent davantage que l\'intensité."],
  ['Ce que ça change',"Dix minutes chaque jour valent mieux qu\'une heure une fois de temps en temps. Le corps aime la variété : changer de position, se lever, marcher, s\'étirer."],
  ['Prudence',"Une douleur qui persiste, qui s\'aggrave, qui réveille la nuit, ou accompagnée de fièvre, de perte de force ou de troubles urinaires, demande l\'avis d\'un médecin."]],
  ['Organisation mondiale de la santé (2020). Lignes directrices sur l\'activité physique et la sédentarité.','NICE (2016, mis à jour 2020). Low back pain and sciatica in over 16s (NG59).']],
 ['co-jambes','Jambes légères',"La pompe du mollet, et les signes à ne pas ignorer.",[
  ['Comment ça marche',"Quand le mollet se contracte, il presse les veines profondes et aide le sang à remonter vers le cœur : on parle de pompe musculaire du mollet. Rester longtemps assis{e} ou debout sans bouger la met au repos, ce qui peut donner une sensation de jambes lourdes. Bouger les chevilles, marcher, se lever régulièrement et surélever les jambes au repos peuvent améliorer le confort."],
  ['Ce que ce n\'est pas',"Ces exercices ne traitent pas une maladie des veines ou du système lymphatique. Ils ne « drainent » pas de toxines : le drainage n\'est pas une détoxification."],
  ['Consulte rapidement un médecin',"Si une seule jambe devient gonflée, douloureuse, chaude ou rouge, surtout après une immobilisation, une opération, un long voyage ou sous contraception hormonale : cela peut évoquer une phlébite (thrombose), qui doit être vue le jour même. Appelle le 112 en cas d\'essoufflement brutal, de douleur dans la poitrine ou de crachats de sang. Pas de massage ni de rouleau sur une jambe gonflée ou douloureuse sans avis médical."]],
  ['Haute Autorité de Santé. Prise en charge de la maladie veineuse thromboembolique (recommandations).']],
 ['co-systeme','Le corps et le système nerveux',"Pourquoi la détente passe aussi par le corps.",[
  ['Ce que dit la recherche',"Le stress prolongé augmente la tension musculaire, surtout dans la nuque, les épaules et la mâchoire. À l\'inverse, des techniques comme la relaxation musculaire progressive de Jacobson ou les mouvements lents ont montré leur intérêt pour diminuer l\'anxiété et la tension ressentie."],
  ['Sans hypervigilance',"Ici, on ne te demande pas de scanner ton corps à la recherche de tensions ou de symptômes. L\'attention se pose sur le mouvement que tu fais, puis elle repart vers ta journée. Si un exercice te pousse à t\'observer, choisis-en un autre, plus actif."],
  ['Dans ELYRA',"Le programme « Retrouver ma liberté intérieure » t\'aide si la surveillance du corps prend trop de place."]],
  ['Manzoni GM et al. (2008). Relaxation training for anxiety: a ten-years systematic review with meta-analysis. BMC Psychiatry, 8, 41.']],
 ['co-psoas','Le psoas, ce qu\'on sait vraiment',"Le muscle qui relie le dos et les jambes, sans les légendes.",[
  ['Ce que c\'est',"Le psoas est un muscle profond qui part des vertèbres lombaires et descend jusqu'au haut de la cuisse. Avec le muscle iliaque, il forme l'ilio-psoas : il plie la hanche (lever le genou, monter une marche) et participe à la stabilité du bas du dos et du bassin."],
  ['Pourquoi il se raidit',"Quand on reste longtemps assis{e}, la hanche reste pliée et le psoas reste en position courte. Se lever souvent, marcher et étirer doucement l'avant de la hanche aident à garder de la souplesse."],
  ['Ce que dit la recherche',"Les études sur les étirements des fléchisseurs de la hanche sont encore peu nombreuses. Une revue de 2023 trouve un petit bénéfice à court terme, avec un niveau de preuve très faible, quand on combine étirements de la hanche et exercices pour le dos chez les personnes qui ont mal au bas du dos. Étirer en douceur 30 à 60 secondes ne semble pas nuire."],
  ['Les légendes',"On lit souvent que le psoas serait le « muscle de l'âme » qui stockerait les émotions, les traumatismes ou les toxines. Ce n'est pas démontré. Le stress peut augmenter les tensions musculaires en général, et bouger en douceur peut apaiser, mais aucun exercice ne « libère » un traumatisme enfermé dans un muscle."],
  ['Quand demander conseil',"Une douleur au pli de l'aine qui persiste, qui s'aggrave, avec de la fièvre, une boiterie ou après une chute, mérite l'avis d'un médecin ou d'un kinésithérapeute."]],
  ['Ceballos-Laita L. et al. (2023). The effectiveness of hip interventions in patients with low-back pain: a systematic review and meta-analysis. Brazilian Journal of Physical Therapy, 27, 100502.','Konrad A. et al. (2021). The influence of stretching the hip flexor muscles on performance parameters. A systematic review with meta-analysis. Int J Environ Res Public Health, 18(4), 1936.']],
 ['co-hydratation','L\'hydratation et les habitudes',"Ce qui compte vraiment, sans promesse miracle.",[
  ['Ce que dit la recherche',"Boire suffisamment, surtout de l\'eau, est utile à la santé générale. Les besoins varient selon la personne, la chaleur et l\'activité ; la soif et des urines claires sont de bons repères. Aucun aliment, aucune boisson, aucun complément n\'a montré qu\'il « répare » ou « hydrate » les fascias."],
  ['Ce qui aide',"Une alimentation variée, du sommeil, du mouvement régulier, et des pauses pour bouger quand on reste longtemps assis{e}."],
  ['Dans ELYRA',"L\'espace Nutrition et les recettes t\'accompagnent pour l\'alimentation."]],[]]];

/* Programmes : [id, titre, résumé, jours [[titre, conseil, minutes, zones préférées, catégories ou liste d\'exercices]]] */
const J=(t,c,m,z,x)=>[t,c,m,z||[],x||null];
const PROGS=[
 ['derouiller','Dérouiller son corps','7 jours de mobilité douce, de respiration et de détente.',[
  J('Réveiller le corps',"Aujourd\'hui, juste découvrir. Va à ton rythme, aucun mouvement n\'a besoin d\'être parfait.",5),J('La nuque et les épaules',"Les épaules portent souvent nos journées. On les laisse respirer.",5,['nuque']),
  J('Le dos qui bouge',"Une colonne aime bouger dans toutes les directions : en avant, en arrière, sur les côtés, en rotation.",10,['dos']),J('Les hanches',"Des hanches mobiles soulagent souvent le bas du dos.",10,['hanches']),
  J('Les jambes',"Les mollets sont une pompe : chaque mouvement de cheville aide la circulation.",10,['jambes']),J('Tout le corps',"On relie tout : une séance complète, douce.",12,['global']),
  J('Ta routine',"Une semaine ! Choisis maintenant la durée qui te convient pour continuer.",12,[])]],
 ['tensions','Libérer les tensions','14 jours progressifs : épaules, dos, hanches, puis tout le corps.',[
  J('Remarquer sans scanner',"On commence doucement. Si une tension se présente, pas besoin de la chercher : on bouge, simplement.",10,['nuque']),J('Épaules',"Cercles, haussements, ouverture : les épaules retrouvent de l\'espace.",10,['epaules']),
  J('Haut du dos',"Le haut du dos se fige souvent devant les écrans.",10,['dos']),J('Mâchoire et nuque',"La mâchoire serre souvent sans qu\'on le sache.",10,['nuque'],['machoire','nuque_incl','massage_nuque','epaules_hausser']),
  J('Repos actif',"Une séance courte et très douce.",5,[]),J('Lombaires',"Le bas du dos aime les petits mouvements réguliers.",12,['dos']),J('Hanches',"Ouvrir les hanches, en douceur.",12,['hanches']),
  J('Une semaine',"Bravo pour cette semaine. Une séance globale.",12,['global']),J('Épaules, plus loin',"On reprend les épaules avec un peu plus d\'amplitude, toujours sans douleur.",12,['epaules']),
  J('Colonne en rotation',"Les rotations douces entretiennent la mobilité du dos.",12,['dos']),J('Jambes et bassin',"Le bas du corps soutient tout le reste.",12,['jambes','hanches']),
  J('Repos actif',"Très doux aujourd\'hui.",5,[]),J('Le corps entier',"Une longue séance pour relier tout ce que tu as fait.",15,['global']),J('Ta routine',"Deux semaines ! Garde la séance qui te fait le plus de bien.",12,[])]],
 ['fluidite','Retrouver sa fluidité','30 jours pour installer une routine de mobilité, de marche et de détente.',[]],
 ['jambes','Jambes légères','10 jours de mobilité douce pour le confort des jambes.',[
  J('La pompe du mollet',"On commence par comprendre et activer la pompe du mollet. Lis la fiche « Jambes légères », notamment les signes qui doivent faire consulter.",5,['jambes'],['pompe_chevilles','chevilles_cercles','marche_place']),
  J('Les chevilles',"Des chevilles mobiles, c\'est une pompe plus efficace.",5,['jambes'],['chevilles_cercles','pompe_chevilles','massage_pieds']),
  J('Marcher',"La marche est le meilleur ami des jambes.",10,['jambes'],['marche_consciente','marche_place','pompe_chevilles']),J('Au bureau',"Toutes les heures, bouge tes pieds, lève-toi, fais quelques pas.",5,['jambes'],['pompe_chevilles','chevilles_cercles','marche_place']),
  J('Le repos jambes en hauteur',"Le soir, un moment les jambes surélevées, pour le confort.",10,['jambes'],['jambes_surelevees','pompe_chevilles']),J('Mollets',"On active un peu plus les mollets, avec un appui.",10,['jambes'],['mollets','chevilles_cercles','marche_place']),
  J('Les pieds',"Les pieds aussi ont besoin de bouger.",5,['jambes'],['massage_pieds','chevilles_cercles','pompe_chevilles']),J('Tout le bas du corps',"Hanches et jambes ensemble.",10,['jambes','hanches']),
  J('Marche consciente',"Une marche lente, attentive, dehors si possible.",10,['jambes'],['marche_consciente','pompe_chevilles']),J('Ta routine jambes',"Garde les gestes qui te conviennent pour tes journées.",10,['jambes'])]],
 ['psoas','Psoas en douceur','7 jours pour l\'avant des hanches et le bas du dos.',[
  J('Le repos constructif',"Aujourd'hui, juste te poser : le sol porte ton dos. Lis aussi la fiche « Le psoas, ce qu'on sait vraiment ».",5,['hanches'],['repos_constructif','bascule']),
  J('Le bassin qui bouge',"De petits mouvements du bassin, lents et doux.",5,['hanches'],['bascule','marche_allongee','repos_constructif']),
  J('Après la chaise',"Si tu es resté{e} longtemps assis{e}, ces mouvements ouvrent l'avant des hanches.",10,['hanches'],['genou_assis','psoas_debout','cercles_bassin','marche_consciente']),
  J('Repos actif',"Une séance très courte : le repos fait partie du progrès.",5,['hanches'],['repos_constructif','genoux_poitrine']),
  J("L'avant de la hanche","On étire un peu plus longtemps, toujours sans douleur.",10,['hanches'],['psoas_debout','fente_douce','bascule','repos_constructif']),
  J('Le petit pont',"Le pont renforce doucement l'arrière des hanches, qui travaille en équipe avec le psoas.",10,['hanches'],['marche_allongee','pont','genoux_poitrine','repos_constructif']),
  J('Ta routine psoas',"Garde les mouvements qui te font du bien, surtout après une journée assis{e}.",10,['hanches'],['genou_assis','psoas_debout','pont','repos_constructif'])]],
 ['apaise','Corps apaisé','7 jours de détente somatique, de respiration confortable et de mouvements doux.',[
  J('Le ventre qui respire',"Pas de technique : juste une main posée, et la respiration qui se fait toute seule.",5,['ventre'],['ventre_respire','epaules_hausser','balancement']),
  J('Relâcher la mâchoire',"Une mâchoire détendue, c\'est souvent tout le visage qui se pose.",5,['nuque'],['machoire','nuque_incl','ventre_respire']),
  J('Secouer la tension',"Le corps aime parfois se secouer, comme les animaux après une émotion.",5,['global'],['secouer','balancement','pandiculation']),
  J('Le balancement',"Le mouvement lent et régulier apaise.",10,['global'],['balancement','chat_assis','ventre_respire','pandiculation']),
  J('S\'étirer comme au réveil',"Les étirements bâillés détendent en profondeur.",10,['global'],['pandiculation','bras_ciel','incl_laterale','ventre_respire']),
  J('Doux et lent',"Une séance au sol ou sur une chaise, très lente.",10,['dos'],['chat_assis','enroule_assis','ventre_respire','jambes_surelevees']),
  J('Ton corps, ton refuge',"Garde les mouvements qui t\'apaisent : ils sont là quand tu en as besoin.",12,['global'])]]];
/* Le programme de 30 jours : 4 semaines, chaque semaine un peu plus de durée et de variété */
(function(){const P=PROGS.find(p=>p[0]==='fluidite');const sem=[["Semaine 1 : s\'installer","Cinq minutes par jour, même les jours chargés.",5],["Semaine 2 : varier","Dix minutes, en variant les zones.",10],["Semaine 3 : marcher","On ajoute la marche, dehors si possible.",10],["Semaine 4 : ta routine","Douze à quinze minutes, ta routine personnelle.",12]];
  const zones=[['nuque'],['dos'],['hanches'],['jambes'],['global'],['epaules'],[]];const tit=['Nuque et épaules','Le dos','Les hanches','Les jambes','Tout le corps','Les épaules','Repos actif'];
  for(let d=0;d<30;d++){const w=Math.min(3,Math.floor(d/7)),i=d%7,repos=i===6;const marche=w>=2&&i===3;
    P[3].push(J(`${tit[i]} · jour ${d+1}`,d%7===0?sem[w][0]+'. '+sem[w][1]:repos?"Aujourd\'hui, une séance très courte et douce. Le repos fait partie du progrès.":marche?"Ajoute aujourd\'hui une petite marche, en plus de ta séance.":"Bouge à ton rythme ; un jour sauté n\'efface rien.",repos?5:(d>=28?15:sem[w][2]),zones[i],marche?['marche_consciente','chevilles_cercles','cercles_bassin','epaules_cercles']:null))}})();

/* Pourquoi arrêter : affiché avant chaque séance et dans les fiches */
const SECURITE="Arrête l\'exercice en cas de douleur inhabituelle, de malaise ou si quelque chose s\'aggrave. Ce module est un outil de bien-être, pas un traitement : il ne remplace ni ton médecin ni un kinésithérapeute.";
return {SEANCES,RANGEES,ZONES,LIMITES,EX,ROUTINES,BLOCS,FICHES,PROGS,SECURITE};
})();
