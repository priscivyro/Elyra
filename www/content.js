/* ELYRA — tous les contenus (textes, séances, parcours, fiches).
   Ce fichier est lu par l'appli ET par le générateur de voix (tools/voix).
   Séances : [texte affiché et lu, durée minimale en secondes]. */
window.ELYRA_CONTENT = {

moods: [[1,'À plat'],[2,'Sous tension'],[3,'Bof'],[4,'Calme'],[5,'Bien']],
emos: ['Anxiété','Tristesse','Colère','Peur','Fatigue','Frustration','Solitude','Culpabilité','Honte','Joie','Soulagement','Gratitude','Fierté','Sérénité'],
sits: ['Travail','Famille','Couple','Amis','Santé','Argent','Sommeil','Transports','Imprévu','Solitude','Autre'],

presets: {
  coh:{n:'Cohérence 5-5',d:5,ph:[['Inspire',5,1],['Expire',5,0]],i:"Cohérence cardiaque : 6 respirations par minute. L'idéal : 3 fois 5 minutes par jour. Une seule fois, c'est déjà bien."},
  apaise:{n:'Apaisante 4-6',d:3,ph:[['Inspire',4,1],['Expire',6,0]],i:"Expirer un peu plus longtemps qu'on inspire aide le corps à ralentir. Parfait quand ça bouillonne."},
  douce:{n:'Douce 3-5',d:2,ph:[['Inspire',3,1],['Expire',5,0]],i:"Une respiration légère, sans gonfler fort la poitrine. Si c'est inconfortable, arrête : respirer normalement, c'est très bien aussi."},
  carre:{n:'Carré 4-4-4-4',d:3,ph:[['Inspire',4,1],['Retiens',4,1],['Expire',4,0],['Retiens',4,0]],i:"Respiration carrée : pour retrouver de la clarté avant un appel ou une tâche difficile."},
  dodo:{n:'Sommeil 4-7-8',d:3,ph:[['Inspire',4,1],['Retiens',7,1],['Expire',8,0]],i:"Pour le soir, au lit. Si retenir ton souffle te gêne, choisis plutôt Apaisante 4-6."},
  vague:{n:'Vague 4-2-6',d:4,ph:[['Inspire',4,1],['Pause',2,1],['Expire',6,0]],i:"Une respiration en vague, avec une courte pause en haut. Pour se poser après une journée chargée."}
},

cats: [['tout','Tout'],['stress','Stress'],['sos','SOS'],['sommeil','Sommeil'],['corps','Corps'],['visu','Voyages'],['confiance','Confiance'],['quotidien','Au quotidien']],

meds: [
 {k:'minute',c:'quotidien',t:'Une minute pour souffler',d:"Quand tu n'as presque pas de temps.",s:[
  ["Arrête-toi juste une minute. Tout le reste peut attendre.",8],["Sens tes pieds sur le sol.",8],["Laisse l'air sortir, un peu plus lentement que d'habitude.",12],
  ["Encore une fois. Les épaules descendent.",12],["Remarque un son autour de toi.",10],["Merci de t'être offert cette minute. Tu peux reprendre, un peu plus posé{e}.",10]]},
 {k:'bureau',g:'travail',c:'quotidien',t:'Au bureau',d:"Une courte pause guidée, sans quitter ta chaise.",audio:'meditations/bureau.mp3',dur:140,s:[
  ["Reste assis{e} comme tu es, et laisse-toi guider par la voix.",140]]},
 {k:'pause',c:'quotidien',t:'Pause de 3 minutes',d:"Entre deux tâches, sans quitter ta chaise.",s:[
  ["Installe-toi comme tu es. Pose les deux pieds au sol.",14],["Ferme les yeux, ou baisse simplement le regard.",12],["Remarque ce qui est là : pensées, émotions, sensations. Sans rien changer.",30],
  ["Amène ton attention sur ta respiration. Le ventre qui se soulève… et qui redescend.",40],["Si une pensée t'embarque, c'est normal. Reviens au souffle, gentiment.",30],
  ["Élargis ton attention à tout le corps, là, qui respire.",30],["Prends une inspiration un peu plus ample… et rouvre doucement les yeux.",24]]},
 {k:'respi',c:'stress',t:'Respiration consciente',d:"Observer ton souffle, sans rien forcer.",s:[
  ["Installe-toi dans une position confortable, le dos plutôt droit, sans raideur.",15],["Laisse ta respiration se faire toute seule. Tu n'as rien à changer.",20],
  ["Remarque l'endroit où tu la sens le mieux : le nez, la poitrine, ou le ventre.",30],["Suis une inspiration du début à la fin. Puis une expiration, du début à la fin.",35],
  ["Peut-être que ton esprit part ailleurs. C'est ce que font les esprits. Remarque où il est allé, et reviens au souffle.",40],
  ["Chaque retour au souffle est un petit entraînement. Il n'y a pas d'échec possible.",35],["Remarque le petit temps de repos naturel, à la fin de l'expiration.",35],
  ["Reste encore un peu avec ce va-et-vient, comme une vague tranquille.",40],["Doucement, élargis ton attention à la pièce autour de toi. Et rouvre les yeux quand tu le sens.",20]]},
 {k:'emotion',c:'stress',t:'Accueillir une émotion',d:"Faire de la place à ce qui est là, au lieu de lutter.",s:[
  ["Installe-toi, et pense à ce qui est difficile en ce moment. Pas le plus lourd : quelque chose de moyen.",25],
  ["Reconnais l'émotion qui est là. Donne-lui un nom simple : inquiétude, tristesse, colère, fatigue.",30],
  ["Dis-toi intérieurement : c'est de l'inquiétude. Ou : c'est de la tristesse. Le simple fait de la nommer peut la rendre un peu moins envahissante.",30],
  ["Où la sens-tu dans ton corps ? Une gorge serrée, un ventre noué, une chaleur, un poids ?",35],
  ["Respire vers cet endroit, doucement. Comme si tu lui faisais un peu de place.",40],
  ["Tu n'as pas à aimer cette émotion. Juste à la laisser être là un instant, sans la combattre.",40],
  ["Demande-toi : de quoi aurais-je besoin, là, maintenant ? Un peu de repos, un appel, un verre d'eau, de la douceur ?",40],
  ["Une émotion est comme la météo : elle passe. Tu es le ciel, pas l'orage.",30],["Remercie-toi d'avoir pris ce temps. Rouvre les yeux quand tu le sens.",20]]},
 {k:'pression',c:'stress',t:'Lâcher la pression',d:"Quand tu te sens sous tension, de la tête aux épaules.",s:[
  ["Assieds-toi et laisse ton dos s'appuyer. Rien à prouver pendant ces quelques minutes.",20],
  ["Remarque la mâchoire. Laisse-la se desserrer, un tout petit peu.",25],["Les épaules. Monte-les doucement vers les oreilles… et laisse-les tomber.",25],
  ["Encore une fois. Monte… et lâche. Comme un manteau trop lourd qu'on dépose.",25],["Les mains. Ouvre-les, paumes vers le haut, sur tes cuisses.",20],
  ["À chaque expiration, imagine que la pression descend le long des bras et sort par le bout des doigts.",40],
  ["Si des pensées de tâches à faire arrivent, dis-leur : plus tard. Pour l'instant, je souffle.",35],
  ["Tu n'as pas besoin de tout maîtriser pour avancer. Juste le prochain petit pas.",30],["Garde cette sensation de mains ouvertes en reprenant ta journée.",20]]},
 {k:'colere',c:'stress',t:'Quand la colère monte',d:"Faire redescendre la chaleur avant d'agir.",s:[
  ["La colère est là. Elle a peut-être de bonnes raisons. On va juste lui laisser le temps de redescendre.",20],
  ["Si tu peux, éloigne-toi un instant de la situation. Tu n'as pas à répondre maintenant.",20],
  ["Remarque la chaleur dans le corps : le visage, la poitrine, les mains. C'est l'énergie de la colère.",30],
  ["Laisse sortir l'air lentement par la bouche, comme pour refroidir une soupe.",30],["Encore. Plus lentement. La chaleur commence à baisser.",30],
  ["Serre fort les poings… et ouvre-les grand. Encore une fois.",25],
  ["Derrière la colère, il y a souvent un besoin : être respecté, être entendu, être en sécurité. Lequel est le tien ?",40],
  ["Quand tu seras plus calme, tu pourras dire ce besoin, avec des mots clairs. Pas besoin de le faire maintenant.",30],
  ["Tu as pris le temps de souffler avant d'agir. C'est une vraie force.",20]]},
 {k:'avant',c:'stress',t:'Avant un moment important',d:"Un rendez-vous, une réunion, un appel qui t'inquiète.",s:[
  ["Ce moment approche, et c'est normal d'être tendu{e}. Ton corps se prépare.",20],
  ["Pose les pieds bien à plat. Sens le sol. Il est solide.",20],["Laisse l'air sortir lentement. Trois fois, à ton rythme.",35],
  ["Remarque les scénarios que ton esprit invente. Ce sont des hypothèses, pas des prévisions.",30],
  ["Rappelle-toi une fois où tu as traversé un moment difficile, et où tu t'en es sorti{e}.",35],
  ["Choisis une seule intention pour ce moment. Par exemple : je vais faire de mon mieux, à mon rythme.",30],
  ["Tu n'as pas besoin que tout soit parfait. Tu as juste besoin d'y aller.",25],["Encore une longue expiration. Tu es prêt{e} à faire le premier pas.",20]]},
 {k:'hypervigilance',g:'hyper',c:'stress',t:"Sortir de l'hypervigilance",d:"Quand ton corps reste en alerte : redescendre et revenir vers ta vie.",audio:'meditations/hypervigilance.mp3',dur:471,s:[
  ["Installe-toi comme tu es, et laisse-toi guider par la voix.",471]]},
 {k:'tcc',g:'tcc',c:'stress',t:'Méditation TCC 1',d:"Regarder tes pensées avec un peu de recul, en douceur.",audio:'meditations/tcc.mp3',dur:186,s:[
  ["Laisse-toi guider par la voix, à ton rythme.",186]]},
 {k:'soirrec',g:'soir',c:'sommeil',t:'Méditation du soir',d:"Déposer la journée et préparer la nuit, tout en douceur.",audio:'meditations/soir.mp3',dur:164,s:[
  ["Installe-toi pour la nuit, et laisse-toi guider par la voix.",164]]},
 {k:'tcc2',g:'tcc',c:'stress',t:'Méditation TCC 2',d:"Encore un moment pour observer tes pensées sans les croire.",audio:'meditations/tcc2.mp3',dur:152,s:[
  ["Laisse-toi guider par la voix, à ton rythme.",152]]},
 {k:'trainrec',g:'travail',c:'quotidien',t:'Dans le train',d:"En allant travailler : profiter du trajet pour arriver plus calme.",audio:'meditations/train.mp3',dur:296,s:[
  ["Installe-toi sur ton siège, et laisse-toi guider par la voix.",296]]},
 {k:'apresrec',g:'travail',c:'quotidien',t:'Relâcher après le travail',d:"Laisser la journée derrière toi et retrouver ton calme.",audio:'meditations/apres-travail.mp3',dur:269,s:[
  ["Pose ce que tu portes, et laisse-toi guider par la voix.",269]]},
 {k:'bureaulong',g:'travail',c:'quotidien',t:'Au bureau · version longue',d:"Dix minutes pour souffler au travail, sans quitter ta chaise.",audio:'meditations/bureau-long.mp3',dur:559,s:[
  ["Reste assis{e} comme tu es, et laisse-toi guider par la voix.",559]]},
 {k:'bureauexp',g:'travail',c:'quotidien',t:'Au bureau · express',d:"Deux minutes pour te poser entre deux tâches.",audio:'meditations/bureau-express.mp3',dur:120,s:[
  ["Reste assis{e} comme tu es, et laisse-toi guider par la voix.",120]]},
 {k:'tcclong',g:'tcc',c:'stress',t:'Méditation TCC · version longue',d:"Dix minutes pour regarder tes pensées avec du recul.",audio:'meditations/tcc-long.mp3',dur:581,s:[
  ["Laisse-toi guider par la voix, à ton rythme.",581]]},
 {k:'tcc3',g:'tcc',c:'stress',t:'Méditation TCC 3',d:"Un court moment pour remettre une pensée à sa juste place.",audio:'meditations/tcc3.mp3',dur:136,s:[
  ["Laisse-toi guider par la voix, à ton rythme.",136]]},
 {k:'soirlong',g:'soir',c:'sommeil',t:'Méditation du soir · version longue',d:"Dix minutes pour déposer la journée et glisser vers la nuit.",audio:'meditations/soir-long.mp3',dur:603,s:[
  ["Installe-toi pour la nuit, et laisse-toi guider par la voix.",603]]},
 {k:'soir2',g:'soir',c:'sommeil',t:'Méditation du soir 2',d:"Quelques minutes pour te préparer au sommeil.",audio:'meditations/soir2.mp3',dur:134,s:[
  ["Installe-toi pour la nuit, et laisse-toi guider par la voix.",134]]},
 {k:'hyperlong',g:'hyper',c:'stress',t:'Hypervigilance · version longue',d:"Dix minutes pour que ton corps sorte du mode alerte.",audio:'meditations/hyper-long.mp3',dur:611,s:[
  ["Installe-toi comme tu es, et laisse-toi guider par la voix.",611]]},
 {k:'hyperexp',g:'hyper',c:'stress',t:'Hypervigilance · express',d:"Trois minutes pour redescendre quand l'alerte monte.",audio:'meditations/hyper-express.mp3',dur:172,s:[
  ["Installe-toi comme tu es, et laisse-toi guider par la voix.",172]]},
 {k:'reconnexion',g:'reco',c:'stress',t:'Reconnexion',d:"Une méditation guidée pour revenir à toi, tout en douceur.",audio:'meditations/reconnexion.mp3',dur:630,s:[
  ["Installe-toi confortablement, et laisse-toi guider par la voix.",630]]},
 {k:'scan',c:'corps',t:'Scan corporel',d:"Relâcher les tensions, de la tête aux pieds.",s:[
  ["Installe-toi confortablement, assis{e} ou allongé{e}. Laisse le corps être lourd.",20],["Porte ton attention sur le sommet de ta tête, puis ton front. Laisse-le se lisser.",35],
  ["Les yeux, les joues, la mâchoire. Desserre les dents, laisse la langue se poser.",40],["La nuque et les épaules. À chaque expiration, elles descendent un peu.",45],
  ["Les bras, jusqu'au bout des doigts. Peut-être de la chaleur, des picotements. Ou rien. Tout va bien.",45],["La poitrine qui respire. Le ventre qui se relâche.",45],
  ["Le bas du dos, le bassin, posés et soutenus.",40],["Les cuisses, les genoux, les mollets.",40],["Les pieds, jusqu'aux orteils.",35],
  ["Maintenant, ressens tout le corps d'un seul coup, comme une seule respiration.",45],["Bouge doucement les doigts, étire-toi, et reviens quand tu le sens.",30]]},
 {k:'muscle',c:'corps',t:'Relaxation musculaire',d:"Contracter puis relâcher, pour sentir la détente.",s:[
  ["Installe-toi confortablement, sur une chaise ou au lit.",15],["On va contracter puis relâcher les muscles, doucement. Jamais jusqu'à avoir mal.",15],
  ["Serre les poings… tiens cinq secondes… et relâche. Sens la différence.",25],["Plie les bras et contracte-les… tiens… et relâche.",25],
  ["Monte les épaules vers les oreilles… tiens… et laisse-les retomber.",25],["Plisse le visage, serre les paupières… tiens… et relâche tout le visage.",25],
  ["Rentre le ventre… tiens… et relâche. Laisse le ventre libre.",25],["Serre les cuisses… tiens… et relâche.",25],["Ramène les orteils vers toi… tiens… et relâche les pieds.",25],
  ["Passe en revue tout le corps. Là où il reste une tension, laisse-la fondre à l'expiration.",45],["Reste quelques instants dans cette détente. Puis reviens doucement.",30]]},
 {k:'etire',c:'corps',t:'Étirements doux',d:"Dénouer les épaules, la nuque et le dos, assis{e} ou debout.",s:[
  ["Installe-toi assis{e} sur une chaise, ou debout, les pieds bien posés au sol. Chaque mouvement se fait lentement, sans jamais forcer.",20],
  ["Inspire, et monte doucement les épaules vers les oreilles… Expire, et laisse-les retomber. Encore une fois.",25],
  ["Fais maintenant de petits cercles avec les épaules, vers l'arrière, lentement. Cinq fois.",30],
  ["Penche doucement la tête vers l'épaule droite, sans la lever. Reste là, en respirant… puis reviens au centre.",30],
  ["Et maintenant vers l'épaule gauche. Laisse le poids de la tête faire le travail… puis reviens au centre.",30],
  ["Croise les doigts devant toi et pousse les paumes vers l'avant. Arrondis un peu le dos, comme pour enlacer un gros ballon.",30],
  ["Relâche. Pose les mains sur les cuisses et ouvre doucement la poitrine, en regardant légèrement vers le haut.",30],
  ["Assis{e}, pose une main sur le genou opposé et tourne doucement le buste. Respire… puis de l'autre côté.",40],
  ["Secoue doucement les mains, les bras, comme pour faire tomber des gouttes d'eau.",20],
  ["Reste un instant immobile. Remarque ce qui a changé dans ton corps, même un tout petit peu.",25]]},
 {k:'place',c:'stress',t:'Faire de la place à une sensation',d:"Quand une sensation désagréable est là, lutter un peu moins contre elle.",s:[
  ["Installe-toi. Si cette sensation est nouvelle, forte ou t'inquiète, fais-la d'abord vérifier par un médecin. Ici, on parle de sensations déjà connues.",22],
  ["Repère où se trouve la sensation. Dans la gorge, la poitrine, le ventre, ailleurs.",25],
  ["Observe-la comme si tu la découvrais. Sa taille. Sa forme. Est-ce qu'elle est chaude, froide, serrée, lourde ?",30],
  ["Remarque l'envie de la faire partir. C'est normal. Tu peux la remarquer, sans la suivre tout de suite.",30],
  ["Imagine que ton souffle vient l'entourer, doucement, comme pour lui faire un peu de place.",30],
  ["Tu peux te dire : je n'aime pas cette sensation, et je peux la laisser être là, quelques instants.",30],
  ["Laisse ton attention s'élargir : tes pieds, tes mains, les sons autour. La sensation n'est qu'une partie de ce qui est là.",30],
  ["Reviens doucement. Tu as fait de la place, même un peu. C'est déjà beaucoup.",20]]},
 {k:'marche',c:'corps',t:'Marche consciente',d:"À faire en marchant lentement, dedans ou dehors.",s:[
  ["Commence à marcher, plus lentement que d'habitude. Il n'y a nulle part où arriver.",20],
  ["Sens le talon qui se pose… puis la plante du pied… puis les orteils.",30],["Remarque le poids qui passe d'une jambe à l'autre.",30],
  ["Laisse tes bras bouger naturellement. Ta respiration suit son propre rythme.",30],
  ["Regarde autour de toi comme si c'était la première fois : une couleur, une forme, une lumière.",35],
  ["Écoute les sons : proches, lointains. Tu n'as pas à les juger.",35],["Si ton esprit s'échappe, reviens à la sensation des pieds sur le sol.",35],
  ["Ralentis encore un peu, puis arrête-toi. Sens ton corps debout, stable.",25],["Tu peux reprendre ta marche normale, en gardant un peu de cette présence.",15]]},
 {k:'jardin',c:'visu',t:'Le jardin calme',d:"Une visualisation pour te poser dans un lieu sûr.",s:[
  ["Ferme les yeux si tu veux. Imagine un chemin qui mène à un jardin.",20],["Avance doucement. Sous tes pieds, l'herbe est fraîche.",30],
  ["Ce jardin est à toi. Personne n'y entre sans ton accord.",30],["Regarde les couleurs : le vert des feuilles, peut-être des fleurs lavande.",35],
  ["Écoute : le vent dans les branches, un oiseau au loin, de l'eau qui coule.",35],["Trouve un endroit pour t'asseoir. La chaleur du soleil sur ton visage.",40],
  ["Ici, tu peux déposer ce qui est lourd. Le jardin le garde pour toi.",40],["Respire l'air du jardin. Tu peux revenir ici quand tu veux.",30],["Reprends doucement le chemin. Bouge les doigts, et rouvre les yeux.",20]]},
 {k:'plage',c:'visu',t:'La plage au coucher du soleil',d:"Le bruit des vagues et une lumière dorée.",s:[
  ["Ferme les yeux et imagine une plage, en fin de journée. Il n'y a presque personne.",25],
  ["Le sable est encore tiède sous tes pieds. Tu t'y enfonces un peu à chaque pas.",30],
  ["Devant toi, la mer. Les vagues arrivent… et se retirent. Arrivent… et se retirent.",35],
  ["Laisse ta respiration suivre les vagues. Elles montent quand tu inspires, elles s'en vont quand tu expires.",40],
  ["Le soleil descend lentement. Le ciel prend des couleurs de pêche, de rose, de lavande.",35],
  ["Assieds-toi dans le sable. Une brise légère passe sur ton visage.",35],
  ["À chaque vague qui se retire, imagine qu'elle emporte un peu de ta fatigue.",40],
  ["Reste encore un peu à regarder l'horizon. Il n'y a rien d'autre à faire.",40],["Garde cette lumière douce avec toi, et reviens tranquillement ici.",20]]},
 {k:'foret',c:'visu',t:'La forêt après la pluie',d:"L'odeur de la terre mouillée, le calme des arbres.",s:[
  ["Imagine que tu entres dans une forêt, juste après une averse.",20],["L'air est frais. Ça sent la terre mouillée et la mousse.",30],
  ["Les gouttes tombent encore des feuilles, une à une, sans se presser.",30],["Sous tes pieds, le sol est souple. Tu marches lentement entre les grands arbres.",35],
  ["Pose une main sur l'écorce d'un tronc. Elle est rugueuse, solide. Cet arbre est là depuis longtemps.",35],
  ["Comme lui, tu peux plier sous le vent sans te briser.",30],["Un rayon de soleil traverse les branches et éclaire le chemin devant toi.",35],
  ["Respire profondément l'air de la forêt, si ça te fait du bien. Ou simplement, respire.",35],["Quand tu es prêt{e}, reviens doucement ici, avec un peu de ce calme.",20]]},
 {k:'montagne',c:'confiance',t:'La montagne',d:"Rester stable, même quand le temps change.",s:[
  ["Assieds-toi bien droit, comme une montagne : une base large, un sommet qui s'élève.",25],
  ["Imagine une montagne que tu aimes. Ses pentes, son sommet, peut-être un peu de neige.",35],
  ["Imagine maintenant que tu es cette montagne. Stable, enracinée, tranquille.",35],
  ["Autour de toi, le temps change. Le soleil, puis les nuages, la pluie, le vent.",35],
  ["La montagne ne lutte pas contre la météo. Elle reste là.",30],
  ["Tes émotions sont comme cette météo. Elles passent sur toi, mais elles ne sont pas toi.",40],
  ["Sens ta stabilité, ton assise. Même dans les jours d'orage, quelque chose en toi tient bon.",40],["Garde cette force tranquille en rouvrant les yeux.",20]]},
 {k:'force',c:'confiance',t:'Ma force tranquille',d:"Se rappeler ce que tu as déjà traversé.",s:[
  ["Installe-toi, et laisse ta respiration se poser.",15],["Pense à une période difficile que tu as traversée. Tu es là aujourd'hui.",35],
  ["Qu'est-ce qui t'a aidé à tenir, à ce moment-là ? Une personne, une qualité, une habitude ?",40],
  ["Ces ressources sont toujours en toi. Elles ne disparaissent pas les jours où tu doutes.",35],
  ["Choisis un mot qui représente ta force : courage, patience, douceur, ténacité.",30],
  ["Répète ce mot intérieurement, au rythme de ta respiration.",40],["Pose une main sur ton cœur si tu veux, et dis-toi : je peux compter sur moi.",30],
  ["Reviens tranquillement, en emportant ce mot avec toi.",20]]},
 {k:'douceur',c:'confiance',t:'Douceur envers soi',d:"Pour les jours où on se met trop la pression.",s:[
  ["Installe-toi, et pose une main sur ton cœur si ça te va.",20],["Sens la chaleur de ta main. Elle est là pour toi.",30],
  ["Pense à ce qui est difficile en ce moment. Juste un peu, pas trop.",35],["Dis-toi intérieurement : c'est un moment difficile. Et c'est humain.",35],
  ["Puis : que je m'accorde de la douceur. Que je m'offre ce dont j'ai besoin.",45],["Imagine ce que tu dirais à une personne que tu aimes, dans la même situation… et dis-le-toi.",50],
  ["Reste avec ces mots quelques respirations.",45],["Remercie-toi d'avoir pris ce moment. Rouvre les yeux.",20]]},
 {k:'proches',c:'confiance',t:'Bienveillance pour mes proches',d:"Envoyer de bonnes pensées, à toi puis aux autres.",s:[
  ["Installe-toi confortablement. Laisse un léger sourire venir sur ton visage, si ça vient.",20],
  ["Commence par toi. Dis intérieurement : que je sois en paix. Que je sois en bonne santé. Que je vive avec douceur.",40],
  ["Pense maintenant à une personne que tu aimes. Vois son visage.",25],
  ["Pour elle : que tu sois en paix. Que tu sois en bonne santé. Que tu vives avec douceur.",40],
  ["Pense à une personne que tu connais peu. Un voisin, un collègue, une caissière croisée.",25],["Pour elle aussi : que tu sois en paix. Que tu vives avec douceur.",35],
  ["Et enfin, pour tous ceux qui, comme toi, traversent des moments difficiles aujourd'hui.",35],
  ["Que nous soyons tous en paix.",30],["Reviens doucement, avec ce petit sentiment de chaleur.",20]]},
 {k:'matin',c:'quotidien',t:'Bien commencer la journée',d:"Cinq minutes pour poser une intention.",s:[
  ["Bonjour. Avant de te lancer, prends ce petit moment rien que pour toi.",15],["Étire-toi si tu en as envie. Les bras, le dos, le cou.",25],
  ["Trois respirations tranquilles. Tu te réveilles à ton rythme.",30],["Remarque comment tu te sens ce matin, sans juger. Reposé{e}, fatigué{e}, tendu{e}, neutre.",30],
  ["Pense à une chose qui pourrait te faire plaisir aujourd'hui, même minuscule.",30],
  ["Choisis une intention pour la journée. Par exemple : aujourd'hui, je prendrai des pauses.",30],["Garde-la en tête. Tu pourras y revenir à tout moment.",20]]},
 {k:'soir',c:'quotidien',t:'Lâcher la journée',d:"Pour faire le sas entre le travail et la maison.",s:[
  ["Assieds-toi. La journée de travail est terminée.",15],["Repasse-la en accéléré, sans juger : ce qui a été fait, ce qui reste.",40],
  ["Ce qui reste peut attendre demain. Imagine que tu le poses dans un tiroir, et que tu le fermes.",40],["Trois respirations lentes. À chaque expiration, les épaules lâchent.",35],
  ["Trouve une chose de la journée, même minuscule, qui s'est bien passée.",45],["Garde-la un instant avec toi.",30],["Maintenant, tu passes à ta soirée. Rouvre les yeux.",20]]},
 {k:'gratitude',c:'quotidien',t:'Gratitude du soir',d:"Trois petites choses qui ont compté aujourd'hui.",s:[
  ["Installe-toi confortablement. La journée touche à sa fin.",15],["Pense à une première chose agréable aujourd'hui. Un goût, un sourire, un moment de calme.",40],
  ["Revis-la quelques secondes. Où étais-tu ? Qu'as-tu ressenti ?",30],["Une deuxième chose. Peut-être quelqu'un qui t'a aidé, ou une tâche terminée.",40],
  ["Et une troisième. Même toute petite. Un rayon de soleil, une chanson, un message.",40],
  ["Les jours difficiles aussi contiennent de petites lumières. Les remarquer ne nie pas ce qui est dur.",30],["Emporte ces trois petites choses avec toi vers la nuit.",20]]},
 {k:'nuages',c:'stress',t:'Pensées comme des nuages',d:"Pour prendre du recul quand ça tourne en boucle.",s:[
  ["Installe-toi et laisse ton regard se poser.",15],["Imagine un grand ciel. Tes pensées sont des nuages qui passent.",30],
  ["Quand une pensée arrive, remarque-la : tiens, une pensée sur le travail. Une pensée d'inquiétude.",40],["Pose-la sur un nuage, et regarde-la passer. Tu n'as pas à la suivre.",40],
  ["Si tu t'accroches à un nuage, ce n'est pas grave. Reviens au ciel, simplement.",40],["Tu n'es pas tes pensées. Tu es le ciel qui les regarde passer.",35],["Reste encore un peu à observer. Puis reviens ici, doucement.",30]]},
 {k:'scandodo',c:'sommeil',t:'Scan du soir pour dormir',d:"Au lit, pour relâcher le corps morceau par morceau.",s:[
  ["Allonge-toi, lumière éteinte. Tu n'as plus rien à faire aujourd'hui.",20],["Sens le poids de ta tête sur l'oreiller. Laisse-la s'enfoncer.",35],
  ["Ton visage se détend. Ton front, tes yeux, ta bouche.",40],["Tes épaules s'enfoncent dans le matelas. Tes bras deviennent lourds.",45],
  ["Ta poitrine se soulève et redescend, toute seule, lentement.",45],["Ton ventre est souple. Ton dos est soutenu.",45],
  ["Tes jambes sont lourdes, de plus en plus lourdes.",45],["Tes pieds sont chauds et détendus.",45],["Tout ton corps est lourd, chaud, au repos.",60],["Tu peux te laisser glisser vers le sommeil.",60]]},
 {k:'dodo',c:'sommeil',t:"S'endormir",d:"Au lit, lumière éteinte. Pas besoin d'aller au bout.",s:[
  ["Allonge-toi sur le dos ou sur le côté, comme tu dors d'habitude.",20],["Inspire par le nez sur quatre temps… et expire longuement par la bouche.",40],
  ["Encore une fois. Laisse l'expiration emporter la journée.",40],["Sens le poids de ton corps sur le matelas. Tu n'as plus rien à porter.",50],
  ["Ton visage se détend. Tes paupières sont lourdes.",50],["Si des pensées viennent, imagine-les comme des bulles qui montent… et éclatent sans bruit.",60],
  ["Ta respiration ralentit d'elle-même. Tu n'as rien à faire.",60],["Laisse-toi glisser… bonne nuit.",60]]},
 {k:'reveil',c:'sommeil',t:'Réveil nocturne',d:"Quand le sommeil s'interrompt au milieu de la nuit.",s:[
  ["Le sommeil s'est interrompu. C'est fréquent, et ce n'est pas grave.",20],["Pas besoin de regarder l'heure. Elle ne t'aiderait pas à te rendormir.",20],
  ["Laisse ton corps lourd sur le matelas. Tu n'as rien à faire de plus.",35],["Expire lentement par la bouche, comme pour souffler sur une bougie sans l'éteindre.",40],
  ["Si des pensées tournent, dis-leur : demain. Ce n'est pas l'heure.",40],["Même sans dormir, se reposer les yeux fermés repose déjà le corps.",45],["Laisse le sommeil revenir quand il veut. Tu n'as pas à le chercher.",60]]},
 {k:'urgence',g:'urgence',c:'sos',sos:1,t:"Méditation d'urgence",d:"Quand ça déborde : une voix pour t'accompagner, tout de suite.",audio:'meditations/urgence.mp3',dur:151,s:[
  ["Tu n'es pas seul{e}. Écoute simplement la voix, à ton rythme.",151]]},
 {k:'sosvoix',c:'sos',sos:1,t:'Une voix calme',d:"Quelques minutes pour traverser un moment difficile.",s:[
  ["Je suis là avec toi. Tu n'as rien à réussir, juste à écouter.",10],["Ce que tu ressens est très désagréable. C'est une vague : elle monte, puis elle redescend.",14],
  ["Si tu peux, sens tes pieds. Le sol est là, il te porte.",14],["Pas besoin de respirer profondément. Laisse simplement l'air sortir, un peu plus lentement.",16],
  ["Regarde autour de toi. Pose les yeux sur un objet, et observe sa couleur.",16],["Tu n'as pas à chasser les pensées. Elles peuvent passer.",14],
  ["Pose une main sur ta poitrine ou sur ton ventre, si ça t'aide. Sens sa chaleur.",16],["Tu as déjà traversé des moments difficiles. Tu es en train de traverser celui-ci.",16],
  ["Reste ici aussi longtemps que tu veux. Si tu as besoin de quelqu'un, appelle une personne de confiance, ou le cent sept.",16]]},
 {k:'vague',c:'sos',sos:1,t:'Traverser la vague',d:"Quand l'angoisse monte très fort.",s:[
  ["Je suis là. L'angoisse est forte en ce moment. On va la traverser ensemble, une seconde à la fois.",12],
  ["Ton corps sonne l'alarme. C'est très impressionnant, et c'est une réaction que ton corps connaît.",14],
  ["Tu n'as pas besoin de la faire partir. Juste de la laisser passer, comme une vague.",12],
  ["Si tu es assis{e}, sens la chaise sous toi. Si tu es debout, appuie-toi contre un mur.",14],
  ["Nomme à voix basse trois choses que tu vois. Prends ton temps.",18],["Laisse l'air sortir par la bouche, doucement. Pas besoin d'inspirer fort.",14],
  ["La vague est peut-être à son sommet. À partir de là, elle commence à redescendre.",14],
  ["Remarque un tout petit changement, même minuscule. Les mains, les épaules, le souffle.",16],
  ["Tu es en train de traverser. Je reste là encore un moment.",16],
  ["Si quelque chose te semble inhabituel ou très inquiétant dans ton corps, appelle le cent douze. Il vaut toujours mieux vérifier.",14]]},
 {k:'trop',c:'sos',sos:1,t:'Quand tout est trop',d:"Quand tout se mélange et que tu ne sais plus par où commencer.",s:[
  ["Tout semble trop, en même temps. C'est épuisant. On va poser les choses, une à une.",12],
  ["Pour les prochaines minutes, tu n'as qu'une seule chose à faire : écouter.",12],
  ["Mets de côté, en imagination, tout ce qui t'attend. Dans une boîte. Elle sera encore là plus tard.",16],
  ["Sens tes mains. Frotte-les doucement l'une contre l'autre. Sens la chaleur.",16],
  ["Bois une gorgée d'eau si tu peux.",14],["Quelle est la toute petite chose suivante ? Pas la liste entière. Juste la suivante.",18],
  ["C'est suffisant pour l'instant. Le reste viendra, une chose à la fois.",14],
  ["Si c'est trop lourd à porter seul{e}, appelle une personne de confiance. Demander de l'aide est une force.",14]]}
],

stories: [
 {k:'phare',t:'Le phare au bout de la jetée',d:"Une histoire pour s'endormir au bord de la mer. Environ 10 minutes.",s:[
  ["Installe-toi confortablement, lumière éteinte. Tu n'as rien à faire, sauf te laisser porter par l'histoire. Si tu t'endors avant la fin, c'est parfait.",25],
  ["Il était une fois, au bout d'une longue jetée de pierre, un petit phare blanc et bleu. Il veillait sur un port tranquille, où dormaient quelques bateaux de pêche.",35],
  ["Dans le phare vivait une gardienne, Lise. Chaque soir, quand le ciel devenait mauve, elle montait les marches en colimaçon, une à une, sans se presser.",40],
  ["Il y avait cent douze marches. Lise ne les comptait plus depuis longtemps. Ses pieds connaissaient le chemin, et sa main glissait sur la rampe en bois, lisse et tiède.",45],
  ["En haut, elle allumait la grande lanterne. La lumière se mettait à tourner, lentement, très lentement, balayant la mer d'un grand trait doré.",45],
  ["Puis Lise s'asseyait dans son vieux fauteuil, une couverture de laine sur les genoux, et une tasse de tisane au tilleul entre les mains.",45],
  ["Elle écoutait la mer. Les vagues arrivaient contre la jetée… et repartaient. Arrivaient… et repartaient. Comme une grande respiration.",50],
  ["Au loin, un bateau rentrait au port, ses petites lumières vertes et rouges dansant sur l'eau. Lise le regardait avancer, doucement, jusqu'à ce qu'il soit à l'abri.",50],
  ["Le vent apportait l'odeur du sel et des algues. Une mouette, déjà endormie, se balançait sur l'eau, la tête sous l'aile.",50],
  ["La lumière du phare continuait de tourner. Un tour, puis un autre. Chaque tour disait aux marins : tout va bien, vous pouvez rentrer, le port est là.",55],
  ["Lise sentait ses paupières devenir lourdes. Le fauteuil était si confortable. La couverture si douce. Le bruit des vagues si régulier.",55],
  ["Elle savait que le phare veillerait toute la nuit, sans elle. Elle pouvait se reposer. Tout était à sa place.",55],
  ["Alors elle ferma les yeux. Les vagues arrivaient… et repartaient. La lumière tournait… lentement… lentement.",60],
  ["Et dans le petit phare au bout de la jetée, tout le monde dormait. Le port, les bateaux, la mouette, et Lise. Bonne nuit.",60]]},
 {k:'cabane',t:'La cabane sous la neige',d:"Une soirée au chaud dans une cabane de montagne. Environ 10 minutes.",s:[
  ["Installe-toi bien au chaud. Laisse ton corps devenir lourd. Cette histoire n'a pas besoin que tu restes éveillé{e} jusqu'au bout.",25],
  ["Imagine une petite cabane en bois, perdue dans une forêt de sapins, en haut d'une montagne. Dehors, la neige tombe sans bruit depuis le matin.",40],
  ["Tu viens d'arriver. Tu poses tes bottes près de la porte, et tu secoues les flocons accrochés à ton bonnet.",40],
  ["Dans la cheminée, un feu crépite. Les bûches craquent doucement, et la lumière orange danse sur les murs de bois.",45],
  ["Tu t'approches du feu et tu tends les mains. La chaleur remonte le long de tes doigts, de tes bras, jusqu'à tes épaules.",45],
  ["Sur la table, quelqu'un a laissé une grande tasse de chocolat chaud et une couverture épaisse, pliée avec soin. Tout est prêt pour toi.",45],
  ["Tu t'enroules dans la couverture et tu t'installes dans le gros canapé, face à la fenêtre.",45],
  ["Dehors, les flocons tombent, lentement, si lentement. Ils se posent sur les branches des sapins, sur le rebord de la fenêtre, sur le chemin qui disparaît sous le blanc.",55],
  ["Tout est silencieux. La neige étouffe tous les bruits du monde. Il n'y a que le crépitement du feu, et ta respiration.",55],
  ["Tu n'as rien à faire ce soir. Personne ne t'attend. Le monde peut tourner sans toi pendant quelques heures.",55],
  ["Tes paupières deviennent lourdes. La chaleur du feu te berce. Le canapé t'enveloppe.",55],
  ["Les flocons continuent de tomber, un à un, comme des pensées qui se posent et ne bougent plus.",60],
  ["Le feu baisse doucement. Les braises rougeoient. Tout est calme, tout est chaud, tout est en sécurité.",60],
  ["Et dans la petite cabane sous la neige, tu t'endors. Bonne nuit.",60]]},
 {k:'jardinnuit',t:'Le jardin de nuit',d:"Une promenade lente dans un jardin éclairé par la lune. Environ 10 minutes.",s:[
  ["Allonge-toi, et laisse ta respiration ralentir d'elle-même. On part pour une petite promenade, sans effort.",25],
  ["C'est une nuit d'été, douce et tiède. Tu pousses une petite porte en fer forgé, qui grince à peine, et tu entres dans un jardin.",40],
  ["La lune est pleine. Elle éclaire tout d'une lumière argentée. Les allées de gravier blanc brillent doucement.",45],
  ["Tu marches pieds nus dans l'herbe fraîche. Chaque pas est lent, léger.",45],
  ["Le long de l'allée, des lavandes. Tu passes la main dessus, et leur parfum se répand dans l'air du soir.",45],
  ["Plus loin, une fontaine. L'eau coule en un mince filet, et fait un petit bruit régulier, comme une berceuse.",50],
  ["Les grillons chantent dans les buissons. Leur chant monte et descend, monte et descend.",50],
  ["Tu trouves un banc de pierre, encore tiède du soleil de la journée. Tu t'y assois, puis tu t'y allonges.",50],
  ["Au-dessus de toi, des milliers d'étoiles. Tu les regardes sans chercher à les compter.",55],
  ["Une étoile filante traverse le ciel. Tu n'as même pas besoin de faire un vœu. Tout va bien, là, maintenant.",55],
  ["Le parfum de la lavande, le bruit de la fontaine, le chant des grillons. Tout se mélange doucement.",55],
  ["Tes yeux se ferment. Le banc est confortable. La nuit te protège.",60],
  ["Et dans le jardin de nuit, sous la lune, tu t'endors paisiblement. Bonne nuit.",60]]},
 {k:'train',t:'Le train de nuit',d:"Un voyage en couchette, bercé par les rails. Environ 10 minutes.",s:[
  ["Installe-toi confortablement. Ce soir, tu pars en voyage, sans rien avoir à organiser.",25],
  ["Tu es dans un train de nuit. Ta couchette est faite de draps propres et frais, avec une petite lampe de lecture et un rideau bleu.",40],
  ["Le train vient de quitter la gare. Les lumières de la ville défilent derrière la fenêtre, de plus en plus espacées.",45],
  ["Bientôt, il n'y a plus que la campagne, plongée dans la nuit. De temps en temps, la lumière d'une ferme isolée.",45],
  ["Le train roule. Tadam, tadam. Tadam, tadam. Un rythme régulier, qui ne change pas.",50],
  ["Tu éteins la petite lampe. Tu tires la couverture jusqu'à ton menton.",45],
  ["Le wagon se balance doucement, de gauche à droite, comme un berceau.",50],
  ["Tu n'as pas besoin de savoir où tu es. Le conducteur s'occupe de tout. Toi, tu peux simplement te reposer.",55],
  ["Parfois, le train traverse un pont, et le bruit change un instant. Puis le rythme reprend. Tadam, tadam.",55],
  ["Tes pensées ralentissent, au rythme des rails. Elles s'espacent, comme les lumières dehors.",55],
  ["Demain matin, tu te réveilleras ailleurs, reposé{e}. Pour l'instant, il n'y a que la nuit, et le train qui roule.",60],
  ["Tadam, tadam… tadam, tadam… Bonne nuit.",60]]}
],

sosf: {
  ground:{n:'Ancrage 5-4-3-2-1',s:[['5','Regarde autour de toi et nomme 5 choses que tu vois.'],['4','Touche 4 choses : tes vêtements, la table, ta peau… Sens leur texture.'],
   ['3','Écoute : quels sont 3 sons que tu entends ?'],['2',"Repère 2 odeurs. Si rien ne vient, pense à 2 odeurs que tu aimes."],['1',"Une chose que tu peux goûter. Ou bois une gorgée d'eau."],
   ['✓','Laisse sortir une longue expiration. Tu es ici, maintenant.']]},
  souffle:{n:'Le soupir qui apaise',s:[['1','Inspire tranquillement par le nez.'],['2','Sans expirer, ajoute une deuxième petite inspiration par-dessus.'],['3',"Laisse sortir l'air très lentement par la bouche, jusqu'au bout."],
   ['✓',"Recommence 2 à 4 fois, à ton rythme. Si ça te gêne, arrête : respirer normalement, c'est très bien."]]},
  froid:{n:'Le froid qui ramène',s:[['1',"Fais couler de l'eau fraîche sur tes mains et tes poignets, ou pose un linge frais sur ton visage."],['2',"Concentre-toi sur la sensation de fraîcheur. Où la sens-tu le plus ?"],
   ['3',"Laisse l'air sortir lentement pendant que tu sens le frais."],['✓',"Le froid aide parfois le corps à se calmer un peu. Utilise de l'eau fraîche, pas glacée, et arrête si c'est désagréable."]]},
  eft:{n:'Tapotements',s:[['1',"Tranche de la main : tapote en disant « Même si je ressens ce stress, je m'accepte complètement. » (3 fois)"],
   ['2','Sommet de la tête : « Tout ce stress… »'],['3','Début du sourcil : « Cette pression dans le corps… »'],['4','Coin de l’œil : « Je le remarque… »'],
   ['5',"Sous l'œil : « Je n'ai pas à tout régler maintenant… »"],['6','Sous le nez : « Je respire… »'],['7','Creux du menton : « Je relâche un peu… »'],
   ['8','Sous la clavicule : « Je me sens plus en sécurité… »'],['9','Sous le bras : « Je choisis le calme. »'],['✓',"Note ton stress de 0 à 10 : a-t-il un peu baissé ? Refais un tour si tu veux."]]}
},

sounds: [
 ['pluie','Pluie douce','Gouttes et averse tranquille.'],['vagues','Vagues','La mer qui va et vient.'],['vent','Vent léger','Un souffle qui monte et redescend.'],
 ['foret','Forêt','Feuillage et oiseaux au loin.'],['ruisseau','Ruisseau','Une eau vive qui murmure.'],['feu','Feu de cheminée','Bûches qui crépitent.'],
 ['nuit','Nuit d’été','Grillons sous les étoiles.'],['bol','Bol chantant','Un son qui résonne longuement.'],['musique','Musique douce','Nappes lentes et notes légères.','m'],
 ['brun','Bruit brun','Grave et feutré, pour masquer les bruits.'],
 ['piano','Piano doux','Quelques notes lentes, comme dans une pièce calme.','m'],
 ['kalimba','Kalimba','De petites mélodies claires et légères.','m'],
 ['handpan','Handpan','Des notes rondes et chaudes, qui résonnent.','m'],
 ['flute','Flûte et bourdon','Une flûte lointaine sur une note grave tenue.','m'],
 ['berceuse','Berceuse','Une petite boîte à musique, pour le soir.','m'],
 ['guitare','Guitare','Des arpèges tranquilles, au coin du feu.','m'],
 ['alterne','Notes gauche-droite','Une note douce passe d’une oreille à l’autre.','g'],
 ['gouttes','Gouttes gauche-droite','Des gouttes d’eau qui tombent à gauche, puis à droite.','g'],
 ['orage','Orage lointain','Pluie fine et tonnerre au loin.'],['cascade','Cascade','Une chute d’eau puissante et régulière.'],['carillon','Carillon à vent','Des notes qui tintent au gré de la brise.'],
 ['matin','Oiseaux du matin','Un jardin qui s’éveille.'],['harpe','Harpe douce','Des arpèges lents et lumineux.','m'],['nappe','Nappe méditative','Un son grave et profond pour méditer.'],
 ['tibet','Bols tibétains','Plusieurs bols qui résonnent et se répondent.','z'],['frotte','Bol frotté','Le chant continu d’un bol qu’on fait tourner.','z'],['cristal','Bols de cristal','Des notes pures et lumineuses, très longues.','z'],
 ['gong','Gong doux','Une vague grave et enveloppante, de loin en loin.','z'],['bourdon','Bourdon « Om »','Un son grave et continu qui porte la méditation.','z'],['temple','Cloches de temple','Des cloches lointaines, dans l’air du matin.','z'],
 ['ronron','Chat qui ronronne','Un ronronnement chaud et apaisant.'],['cigales','Cigales','Un après-midi d’été dans le Sud.'],['rose','Bruit rose','Un souffle régulier pour dormir ou se concentrer.']
],
mixes: [['Nuit de pluie',['pluie','feu']],['Orage au chalet',['orage','feu']],['Matin au jardin',['matin','ruisseau']],['Temple',['nappe','bol','carillon']],['Méditation tibétaine',['tibet','bourdon']],['Cristal et pluie',['cristal','pluie']],['Temple au matin',['temple','matin']],['Sieste d’été',['cigales','vent']],['Câlin du soir',['ronron','pluie']],['Bord de mer',['vagues','vent']],['Forêt paisible',['foret','ruisseau']],['Méditation',['bol','musique']],['Soir d’été',['nuit','musique']]],

progs: [
 {id:'anx',n:'Anxiété quotidienne',d:"Apprivoiser l'inquiétude de tous les jours.",s:[
  ["Comprendre l'anxiété","L'anxiété est une alarme du corps qui se déclenche parfois trop fort. Elle est très désagréable, mais elle a une fonction : te protéger. Lis la fiche, puis remarque aujourd'hui une fois où elle se manifeste.",'fiche:anxiete'],
  ["Respirer sans forcer","Une expiration un peu plus longue que l'inspiration aide le corps à ralentir. Essaie 3 minutes, sans forcer.",'br:apaise'],
  ["Revenir au présent","Quand l'esprit s'emballe vers demain, les sens ramènent ici et maintenant. Entraîne-toi à l'ancrage 5-4-3-2-1.",'sos:ground'],
  ["Le moment d'inquiétude","Choisis 10 minutes par jour pour noter tes inquiétudes dans le journal. En dehors, quand une inquiétude arrive, dis-toi : je la noterai tout à l'heure.",'journal'],
  ["Démêler une pensée","Prends une inquiétude qui revient souvent, et passe-la au crible : qu'est-ce qui est un fait, qu'est-ce qui est une hypothèse ?",'pensee'],
  ["Accueillir plutôt que lutter","Une séance pour faire de la place à l'émotion au lieu de la combattre.",'med:emotion'],
  ["Prendre soin de soi","Repère une petite chose qui te fait du bien et offre-la-toi aujourd'hui. Ce n'est pas un luxe, c'est de l'entretien.",'med:douceur']]},
 {id:'panique',n:'Crises de panique',d:"Comprendre la vague et apprendre à la traverser.",s:[
  ["Ce qui se passe dans le corps","Une crise de panique est une montée très forte de l'alarme. Lis la fiche. Si un symptôme est nouveau ou inhabituel, fais-le vérifier par un médecin : c'est important.",'fiche:panique'],
  ["Le cercle de l'angoisse","Comprendre comment sensations et pensées s'alimentent l'une l'autre aide à casser le cercle.",'fiche:cercle'],
  ["Laisser passer la vague","Une crise monte, atteint un sommet, puis redescend. L'idée n'est pas de la combattre, mais de la traverser. Le soupir qui apaise peut aider.",'sos:souffle'],
  ["S'ancrer","Entraîne-toi au 5-4-3-2-1 quand tu vas bien, pour qu'il te soit familier le jour où tu en as besoin.",'sos:ground'],
  ["Écouter la voix calme","Écoute une fois « Traverser la vague » quand tout va bien, pour la connaître.",'med:vague'],
  ["Préparer ton kit","Écris dans ton kit de secours 2 ou 3 phrases qui t'aident dans ces moments-là.",'kit'],
  ["Après la crise","Après une crise, le corps est fatigué. Accorde-toi du repos et de la douceur, sans te juger.",'med:douceur']]},
 {id:'anticip',n:'Anxiété anticipatoire',d:"Quand l'esprit imagine le pire avant que ça arrive.",s:[
  ["Le film catastrophe","L'anxiété anticipatoire imagine le pire avant que ça arrive. Remarque quand ton esprit lance ce film, et donne-lui un nom : « tiens, le film catastrophe ».",null],
  ["Les pièges de pensée","Le catastrophisme est un piège de pensée très courant. Découvre les autres dans la fiche.",'fiche:pensees'],
  ["Les faits et les hypothèses","Prends une inquiétude et sépare ce que tu sais vraiment de ce que tu imagines.",'pensee'],
  ["Préparer plutôt que ruminer","Note une situation à venir dans « Ce qui arrive bientôt ». Elle s'affichera sur l'accueil pour t'y préparer en douceur.",'progres'],
  ["Juste avant","Juste avant le moment redouté, écoute « Avant un moment important ».",'med:avant'],
  ["Respirer pour la clarté","2 à 3 minutes de respiration carrée pour retrouver de la clarté.",'br:carre'],
  ["Après coup","Compare ce que tu avais imaginé avec ce qui s'est vraiment passé. Note-le comme une petite victoire si c'était plus supportable que prévu.",'progres']]},
 {id:'controle',n:'Peur de perdre le contrôle',d:"Apprivoiser une peur fréquente pendant les fortes angoisses.",s:[
  ["Une peur fréquente","La peur de « perdre le contrôle » accompagne très souvent les fortes angoisses. Elle fait partie des sensations de l'alarme. Tu n'as pas à la porter sans aide : en parler à un professionnel peut beaucoup soulager.",'fiche:cercle'],
  ["Observer sans lutter","Plus on lutte contre une sensation, plus elle s'accroche. Essaie de l'observer comme un nuage qui passe.",'med:nuages'],
  ["Les pieds sur terre","Sentir ses pieds au sol est un repère simple, toujours disponible.",'sos:ground'],
  ["Stable comme une montagne","Une séance pour sentir ta stabilité, même quand la météo intérieure change.",'med:montagne'],
  ["Ce qui reste entre tes mains","Liste 3 choses sur lesquelles tu as la main aujourd'hui, même minuscules. ELYRA peut t'accompagner.",'chat:accompagne'],
  ["Moins éviter","Repère une petite chose que tu évites par peur, et fais un tout petit pas vers elle. La fiche explique pourquoi ça aide.",'fiche:evitement'],
  ["Douceur","Termine par un moment de douceur envers toi.",'med:douceur']]},
 {id:'rumi',n:'Ruminations',d:"Sortir des pensées qui tournent en boucle.",s:[
  ["Reconnaître la rumination","Ruminer, c'est tourner en boucle sans avancer. La première étape : se dire « tiens, je rumine ». C'est déjà un pas de côté.",'fiche:ruminations'],
  ["Les pensées comme des nuages","Une séance pour regarder passer les pensées sans les suivre.",'med:nuages'],
  ["Le vide-tête","Écris tout ce qui tourne dans ta tête, sans trier. L'écrit le garde pour toi.",'videtete'],
  ["Problème ou rumination ?","Demande-toi : est-ce que je peux faire quelque chose maintenant ? Si oui, choisis un petit pas. Sinon, c'est une rumination : reviens au présent.",'pensee'],
  ["Bouger un peu","Une marche de 10 minutes peut casser la boucle mieux qu'un raisonnement. Essaie la marche consciente.",'med:marche'],
  ["Le moment d'inquiétude","Réserve un moment précis pour tes soucis, et note-les dans le journal. En dehors, reporte-les gentiment.",'journal'],
  ["Remplir sa tête autrement","Une visualisation pour donner à ton esprit un endroit agréable où aller.",'med:foret']]},
 {id:'pro',n:'Stress professionnel',d:"Poser des limites et récupérer.",s:[
  ["Faire le sas","Entre le travail et la maison, un petit rituel aide à poser la journée.",'med:soir'],
  ["Une pause qui compte","3 minutes, sans quitter ta chaise, au milieu de la journée.",'med:pause'],
  ["Cohérence cardiaque","3 fois 5 minutes par jour, c'est l'idéal. Une seule fois, c'est déjà bien.",'br:coh'],
  ["Une chose à la fois","Choisis la tâche la plus importante de demain et note-la. Le reste attendra son tour.",null],
  ["Lâcher la pression","Une séance pour relâcher les épaules et la mâchoire.",'med:pression'],
  ["Dire ses limites","Prépare avec ELYRA une phrase pour dire non ou demander de l'aide, si une situation le demande.",'chat:accompagne'],
  ["Récupérer vraiment","Le soir, une activité qui n'a rien à voir avec le travail : marcher, cuisiner, appeler un proche.",'fiche:soin']]},
 {id:'sommeil',n:'Difficultés de sommeil',d:"Préparer la nuit et apaiser les réveils.",s:[
  ["Comprendre le sommeil","Quelques repères simples sur le sommeil et l'anxiété.",'fiche:sommeil'],
  ["Une routine du soir","Choisis 2 ou 3 gestes simples dans ta routine du soir, et coche-les ce soir.",'sommeil'],
  ["Vider sa tête avant de dormir","Pose tes pensées sur le papier pour qu'elles ne t'accompagnent pas au lit.",'videtete'],
  ["Respiration du soir","La respiration 4-7-8, au lit, lumière éteinte.",'br:dodo'],
  ["S'endormir en douceur","Une séance pour relâcher le corps morceau par morceau.",'med:scandodo'],
  ["Une histoire pour la nuit","Laisse-toi bercer par une histoire. Pas besoin d'arriver au bout.",'story:phare'],
  ["Si tu te réveilles la nuit","Une séance pour accueillir le réveil sans t'énerver contre lui.",'med:reveil']]},
 {id:'confiance',n:'Confiance en soi',d:"Changer la façon dont tu te parles.",s:[
  ["Ta voix intérieure","Remarque comment tu te parles quand quelque chose rate. Parlerais-tu ainsi à quelqu'un que tu aimes ?",null],
  ["Douceur envers soi","Une séance pour remplacer la critique par de la bienveillance.",'med:douceur'],
  ["Ma force tranquille","Se rappeler ce que tu as déjà traversé.",'med:force'],
  ["Petites victoires","Note chaque jour une petite chose réussie. Même « j'ai pris une pause » compte.",'progres'],
  ["Tes forces","Demande à ELYRA de t'aider à repérer 3 de tes qualités à travers ce que tu as traversé.",'chat:encourage'],
  ["Répondre au critique intérieur","Prends une pensée dure envers toi, et passe-la au crible.",'pensee'],
  ["Un petit pas hors de ta zone de confort","Choisis un petit défi faisable cette semaine. Pas besoin que ce soit grand.",null]]},
 {id:'perfection',n:'Perfectionnisme et pression',d:"Quand « jamais assez bien » prend toute la place.",s:[
  ["Assez bien, c'est bien","Le perfectionnisme promet la sécurité, mais coûte beaucoup d'énergie. Aujourd'hui, fais une chose « assez bien », et remarque ce qui se passe.",null],
  ["Les « il faut »","Repère tes « il faut » et « je dois ». Essaie de les remplacer par « j'aimerais » ou « je choisis ».",'fiche:pensees'],
  ["Lâcher la pression","Une séance pour relâcher le corps quand la tension monte.",'med:pression'],
  ["Le droit à l'erreur","Note une erreur récente, et ce qu'elle t'a appris. Une erreur est une information, pas un verdict.",'journal'],
  ["Douceur envers soi","Remplacer l'exigence par un peu de bienveillance.",'med:douceur'],
  ["Déléguer ou alléger","Choisis une tâche que tu pourrais confier, simplifier ou reporter cette semaine.",null],
  ["Célébrer","Note une petite victoire, même imparfaite.",'progres']]},
 {id:'emotions',n:'Émotions fortes',d:"Mieux vivre la colère, la tristesse, la peur.",s:[
  ["Nommer pour apaiser","Mettre un mot sur une émotion aide souvent à en réduire l'intensité. Note dans le journal les émotions de ta journée.",'journal'],
  ["Accueillir une émotion","Une séance pour faire de la place à ce qui est là.",'med:emotion'],
  ["Quand la colère monte","Faire redescendre la chaleur avant d'agir.",'med:colere'],
  ["Le besoin derrière l'émotion","Chaque émotion signale un besoin : repos, respect, sécurité, lien. Demande-toi lequel est là aujourd'hui.",'chat:comprend'],
  ["Le soupir qui apaise","Un outil rapide pour les moments où ça déborde.",'sos:souffle'],
  ["Le froid qui ramène","Un autre outil rapide : l'eau fraîche sur les mains et les poignets.",'sos:froid'],
  ["Prendre soin après la tempête","Une émotion forte fatigue. Offre-toi un moment doux.",'med:douceur']]},
 {id:'soin',n:'Prendre soin de soi',d:"Les bases qui rendent tout le reste plus facile.",s:[
  ["Les besoins de base","Sommeil, mouvement, repas réguliers, lien avec les autres : la fiche te donne quelques repères.",'fiche:soin'],
  ["Bien commencer la journée","Cinq minutes le matin pour poser une intention.",'med:matin'],
  ["Bouger un peu","Une marche consciente de quelques minutes, dedans ou dehors.",'med:marche'],
  ["Le lien","Envoie un message ou appelle une personne qui te fait du bien.",null],
  ["La gratitude du soir","Trois petites choses qui ont compté aujourd'hui.",'med:gratitude'],
  ["Une routine du soir","Coche quelques gestes de ta routine du soir.",'sommeil'],
  ["Ton kit","Complète ton kit de secours avec ce qui t'aide vraiment.",'kit']]},
 {id:'elan',n:"Retrouver de l'élan",d:"Quand l'énergie et l'envie manquent.",s:[
  ["Un pas à la fois","Quand l'élan manque, on attend souvent d'avoir envie pour agir. Parfois, c'est l'inverse : un petit geste fait revenir un peu d'envie. Si cet état dure plus de deux semaines, parles-en à ton médecin.",'fiche:aide'],
  ["Une chose agréable","Choisis une petite activité qui te faisait plaisir avant, et fais-en cinq minutes aujourd'hui.",null],
  ["Une chose accomplie","Choisis une petite tâche facile et termine-la. Note-la comme une victoire.",'progres'],
  ["Bouger un peu","Une marche de quelques minutes, à ton rythme.",'med:marche'],
  ["La lumière du jour","Sors quelques minutes à la lumière du jour, même si le ciel est gris.",null],
  ["Ta force tranquille","Te rappeler ce que tu as déjà traversé.",'med:force'],
  ["En parler","Parle de ce que tu ressens à ELYRA, à un proche, ou à un professionnel.",'chat:ecoute']]}
],

fiches: [
 {k:'anxiete',t:"L'anxiété, c'est quoi ?",d:"Une alarme utile qui se déclenche parfois trop fort.",b:[
  "L'anxiété est une réaction normale. C'est le système d'alarme du corps : face à un danger, il prépare à réagir. Le cœur accélère, les muscles se tendent, l'attention se fixe sur ce qui pourrait mal tourner.",
  "Le problème, c'est quand l'alarme sonne trop souvent, trop fort, ou pour des dangers qui ne sont pas là. Elle devient alors épuisante, et peut prendre beaucoup de place dans la vie.",
  ["Ce que l'anxiété peut faire ressentir","Dans le corps : tensions, cœur qui bat vite, souffle court, ventre noué, fatigue. Dans la tête : inquiétudes, scénarios catastrophes, difficultés de concentration. Dans le comportement : éviter, vérifier, chercher à être rassuré."],
  ["Ce qui aide souvent","Comprendre ce qui se passe, respirer calmement, revenir au présent, réduire peu à peu l'évitement, prendre soin de son sommeil et de ses besoins, et en parler."],
  "ELYRA peut t'accompagner au quotidien, mais si l'anxiété te gêne beaucoup ou dure, un médecin ou un psychologue peut vraiment t'aider. Ce n'est pas un échec de demander de l'aide."]},
 {k:'panique',t:'La crise de panique',d:"Très impressionnante, et elle finit par redescendre.",b:[
  "Une crise de panique est une montée brutale et intense de peur, souvent accompagnée de sensations physiques fortes : cœur qui s'emballe, souffle court, vertiges, tremblements, impression d'irréalité, peur de mourir ou de perdre le contrôle.",
  "Elle atteint en général son sommet en quelques minutes, puis redescend. Elle est très éprouvante, mais elle passe.",
  ["Important","Certains symptômes peuvent aussi venir d'un problème physique. Si c'est la première fois, si les sensations sont nouvelles, ou en cas de douleur dans la poitrine, de difficulté à respirer ou de malaise : appelle le 112 ou le médecin de garde (1733). Il vaut toujours mieux vérifier."],
  ["Pendant une crise","Rappelle-toi que c'est une vague. Ne lutte pas contre elle. Ancre-toi dans le présent (pieds au sol, 5-4-3-2-1). Laisse l'air sortir lentement, sans forcer l'inspiration. Le mode SOS d'ELYRA est là pour ça."],
  ["Après","Le corps est fatigué : repose-toi. Si les crises se répètent, parles-en à ton médecin : il existe des accompagnements efficaces."]]},
 {k:'cercle',t:"Le cercle de l'angoisse",d:"Comment sensations et pensées s'alimentent.",b:[
  "L'angoisse fonctionne souvent comme un cercle. Une sensation apparaît (le cœur qui accélère). Une pensée l'interprète comme un danger (« il se passe quelque chose de grave »). Cette pensée fait monter la peur. La peur augmente les sensations. Et le cercle recommence, plus fort.",
  ["Où casser le cercle ?","Sur les sensations : respirer calmement, s'ancrer. Sur les pensées : se rappeler que c'est l'alarme, pas forcément un danger. Sur l'attention : la ramener vers l'extérieur, vers ce qui t'entoure."],
  "Plus tu t'entraînes quand tout va bien, plus ces outils deviennent faciles à utiliser dans les moments difficiles.",
  "Attention : en cas de symptôme physique inhabituel ou inquiétant, on ne se contente pas d'interpréter. On fait vérifier par un médecin ou on appelle le 112."]},
 {k:'ruminations',t:'Les ruminations',d:"Quand les pensées tournent en boucle.",b:[
  "Ruminer, c'est repenser encore et encore aux mêmes problèmes, aux mêmes erreurs, aux mêmes inquiétudes, sans arriver à une solution. Ça donne l'impression de réfléchir, mais en réalité ça épuise et ça entretient le mal-être.",
  ["Réfléchir ou ruminer ?","Réfléchir mène à une décision ou une action. Ruminer tourne en rond. Une bonne question : « Est-ce que je peux faire quelque chose maintenant ? » Si oui, choisis un petit pas. Si non, c'est une rumination."],
  ["Ce qui aide","Remarquer qu'on rumine et le nommer. Écrire ce qui tourne (le vide-tête). Réserver un moment précis pour ses soucis. Bouger, changer d'activité. Revenir au présent par les sens. Voir ses pensées comme des nuages qui passent."]]},
 {k:'pensees',t:'Les pièges de pensée',d:"Ces raccourcis qui rendent tout plus lourd.",b:[
  "Notre esprit prend des raccourcis, surtout quand on est stressé. Ces pensées automatiques semblent vraies, mais elles déforment souvent la réalité. Les repérer permet de prendre du recul.",
  ["Le catastrophisme","Imaginer le pire comme s'il était certain. « Je vais tout rater. »"],
  ["Le tout ou rien","Voir les choses en noir ou blanc. « Si ce n'est pas parfait, c'est nul. »"],
  ["La lecture de pensée","Croire savoir ce que les autres pensent. « Elle me trouve sûrement nulle. »"],
  ["La généralisation","Tirer une règle d'un seul événement. « Ça se passe toujours mal pour moi. »"],
  ["Les « il faut »","Des règles rigides envers soi. « Je dois tout gérer seul{e}. »"],
  ["L'étiquette","Se définir par une erreur. « Je suis {un incapable|une incapable}. »"],
  "Repérer un piège ne veut pas dire que tes émotions sont fausses. C'est juste une façon de regarder la situation sous un autre angle. L'outil « Démêler une pensée » du journal t'aide à le faire."]},
 {k:'evitement',t:"L'évitement",d:"Un soulagement immédiat qui coûte cher.",b:[
  "Quand quelque chose nous fait peur, l'éviter soulage tout de suite. Le problème : le cerveau en conclut que c'était vraiment dangereux. La peur grandit, et la liste des choses évitées s'allonge.",
  ["Ce qui aide","S'approcher de ce qu'on redoute, par petites étapes, à son rythme. Commencer par le plus facile. Rester un peu dans la situation, jusqu'à sentir que l'angoisse redescend d'elle-même."],
  "Il ne s'agit pas de se forcer brutalement. Un tout petit pas répété vaut mieux qu'un grand saut. Pour les peurs importantes, un psychologue peut t'accompagner pas à pas."]},
 {k:'sommeil',t:'Sommeil et anxiété',d:"Quelques repères pour des nuits plus douces.",b:[
  "L'anxiété et le sommeil s'influencent mutuellement : le stress rend l'endormissement difficile, et le manque de sommeil rend plus sensible au stress.",
  ["Quelques repères","Se lever à peu près à la même heure chaque jour. Limiter le café et les boissons énergisantes après le début d'après-midi. Ranger les écrans un peu avant de dormir. Garder le lit pour dormir. Une routine du soir calme et répétée."],
  ["Si tu ne dors pas","Ne regarde pas l'heure. Si tu tournes en rond longtemps, lève-toi pour une activité calme, lumière douce, puis recouche-toi quand la fatigue revient. Vider sa tête sur papier peut aider."],
  "Si les difficultés de sommeil durent ou fatiguent beaucoup, parles-en à ton médecin."]},
 {k:'respiration',t:'Pourquoi la respiration aide',d:"Ce que le souffle peut faire, et ce qu'il ne fait pas.",b:[
  "La respiration est l'une des rares fonctions automatiques du corps qu'on peut aussi guider volontairement. Ralentir le souffle, et surtout allonger un peu l'expiration, aide souvent le corps à passer en mode repos.",
  ["Quelques principes","Pas besoin de respirer fort ni profondément : un souffle lent et tranquille suffit. Expirer un peu plus longtemps qu'on inspire. S'arrêter si la tête tourne ou si c'est inconfortable."],
  ["La cohérence cardiaque","Environ 6 respirations par minute (5 secondes d'inspiration, 5 secondes d'expiration), pendant quelques minutes. Beaucoup de personnes la pratiquent 3 fois par jour."],
  "Pendant une forte angoisse, se concentrer sur sa respiration peut parfois augmenter l'inconfort. Dans ce cas, l'ancrage par les sens (5-4-3-2-1) est souvent plus utile."]},
 {k:'soin',t:'Les besoins de base',d:"Prendre soin de soi, ce n'est pas égoïste.",b:[
  "Quand on est stressé, on néglige souvent ses besoins de base. Pourtant, ce sont eux qui donnent de l'énergie pour faire face.",
  ["Le sommeil","Des horaires réguliers et une routine du soir."],["Le mouvement","Une marche, un peu d'étirement, ce qui te convient. Même 10 minutes comptent."],
  ["Les repas","Manger à heures assez régulières, boire de l'eau. Limiter l'excès de café et d'alcool, qui peuvent augmenter l'anxiété."],
  ["Le lien","Voir, appeler, écrire à des personnes qui te font du bien."],["Le plaisir","Garder une place pour des petites choses agréables, sans culpabilité."],
  "Pas besoin de tout changer d'un coup. Choisis un seul petit geste cette semaine."]},
 {k:'aide',t:'Demander de l’aide en Belgique',d:"Qui appeler, et quand.",b:[
  ["En cas d'urgence","112 : danger immédiat, malaise, douleur dans la poitrine, difficulté à respirer, idées de te faire du mal."],
  ["Envie d'en finir","Centre de Prévention du Suicide : 0800 32 123, gratuit, 24h/24. Aussi un chat sur preventionsuicide.be."],
  ["Besoin de parler","Télé-Accueil : 107, anonyme, 24h/24. Aussi un chat sur tele-accueil.be."],
  ["Le soir et le week-end","Médecin de garde : 1733."],
  ["Ton médecin traitant","Un très bon premier interlocuteur : il connaît ton histoire, peut faire le point et t'orienter."],
  ["Un psychologue à prix réduit","En Belgique, l'INAMI rembourse des séances chez un psychologue ou orthopédagogue conventionné de première ligne, via les réseaux de santé mentale. La première séance est gratuite. Ensuite, le prix par séance est réduit (11 €, ou 4 € avec l'intervention majorée). Ta mutualité peut te renseigner."],
  "Demander de l'aide n'est pas une faiblesse. C'est souvent le premier pas vers un vrai mieux."]},
 {k:'proche',t:'Aider un proche anxieux',d:"Pour la famille et les amis.",b:[
  "Quand quelqu'un qu'on aime est angoissé, on veut l'aider à tout prix. Voici quelques repères.",
  ["Ce qui aide","Écouter sans juger. Rester calme et présent. Reconnaître ce qu'il ressent (« je vois que c'est très dur pour toi »). Proposer, sans forcer, un outil qui l'aide (respirer avec lui, l'ancrage)."],
  ["Ce qui aide moins","Dire « calme-toi » ou « ce n'est rien ». Rassurer sans fin (ça entretient parfois l'inquiétude). Faire les choses à sa place tout le temps."],
  ["Prendre soin de soi aussi","Aider un proche fatigue. Tu as le droit de poser des limites et de demander du soutien pour toi."],
  "En cas de danger ou d'idées de se faire du mal : 112 ou 0800 32 123."]}
],

pieges: ['Catastrophisme','Tout ou rien','Lecture de pensée','Généralisation','Les « il faut »','Étiquette','Je ne sais pas'],

prompts: ["Qu'est-ce qui t'a pesé aujourd'hui ?","Qu'est-ce qui t'a fait du bien aujourd'hui, même un peu ?","Si ta journée était une météo, laquelle ?","Qu'aimerais-tu dire à quelqu'un, sans oser ?",
 "De quoi aurais-tu besoin cette semaine ?","Quelle petite chose as-tu réussie aujourd'hui ?","Qu'est-ce qui t'inquiète, et qu'est-ce qui est vraiment sous ton contrôle ?",
 "Qu'est-ce que ton corps essaie de te dire en ce moment ?","Pour quoi es-tu reconnaissant{e} aujourd'hui ?","Qu'est-ce que tu dirais à un ami qui vit la même chose que toi ?",
 "Qu'est-ce qui t'a surpris aujourd'hui ?","Quelle émotion était la plus présente aujourd'hui ? À quel moment ?","Qu'est-ce que tu pourrais laisser tomber cette semaine ?",
 "Quel moment de la journée as-tu préféré ?","Qui t'a fait du bien récemment ?","Qu'est-ce qui te donnerait un peu d'énergie demain ?"],

enc: ["Tu n'as pas besoin de tout maîtriser pour avancer.","Un petit pas reste un pas.","Prendre soin de toi, ce n'est pas du temps perdu.","Les jours difficiles comptent aussi. Tu es encore là, et c'est beaucoup.",
 "Ton rythme est le bon rythme.","Respirer, c'est déjà agir.","Tu peux poser ce qui est lourd, même un instant.","Être {doux|douce} avec soi s'apprend. Tu es en train d'apprendre.","Ce que tu ressens est valable.",
 "Les émotions passent, comme la météo.","Tu as déjà traversé des jours difficiles.","Demander de l'aide est une force.","Assez bien, c'est souvent parfait.","Tu as le droit de te reposer avant d'être épuisé{e}.",
 "Une chose à la fois.","Ce n'est pas une course.","Tu es plus solide que tu ne le crois.","Aujourd'hui, juste le prochain petit pas.","La douceur est une forme de courage.",
 "Tes besoins comptent.","Il n'y a pas de mauvaise façon de commencer.","Ce moment difficile n'est pas toute ta vie.","Tu fais de ton mieux, et c'est suffisant.","Le calme se construit, petit à petit.",
 "Ton souffle est toujours là pour toi.","Tu n'es pas seul{e} à vivre ça.","Chaque jour est une nouvelle page.","Merci de prendre soin de toi.","Ralentir, c'est aussi avancer.","Ce que tu fais aujourd'hui compte."],

kitsug: ["Ça va passer. Ça passe toujours.","Je suis en sécurité, ici et maintenant.","Je n'ai pas besoin de tout maîtriser pour avancer.","C'est une vague. Je la laisse passer.","J'ai déjà traversé des moments comme celui-ci.","Une chose à la fois."],
routine: ["Écrans rangés 30 minutes avant","Lumière douce","Boisson chaude sans caféine","Le vide-tête","Respiration 4-7-8","Quelques pages d'un livre calme"],
modes: [['ecoute','ELYRA Écoute','Parler, être écouté, sans jugement.'],['apaise','ELYRA Apaise',"Un moment difficile, maintenant."],['comprend','ELYRA Comprend',"Démêler une situation et les pensées qui vont avec."],['accompagne','ELYRA Accompagne','Exercices et petits pas adaptés.'],['encourage','ELYRA Encourage','Valoriser le chemin parcouru.'],['apprendre','ELYRA Explique',"Comprendre ce qui se passe dans le corps et la tête, simplement."],['nuit','ELYRA La nuit',"Pour les réveils nocturnes : très doux, très calme."]],
urg: [['112',"Urgence : ambulance, pompiers. Danger immédiat."],['1733','Médecin de garde, en dehors des heures du médecin traitant.'],['0800 32 123','Centre de Prévention du Suicide. Gratuit, 24h/24.'],['107','Télé-Accueil. Écoute anonyme, 24h/24.']]
};
