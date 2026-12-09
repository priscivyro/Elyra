/* ELYRA — « Retrouver ma liberté intérieure » : contenus.
   Signature : « Réapprendre à vivre sans surveiller constamment son corps. »
   Principes : ne jamais provoquer de sensation, ne jamais encourager à ignorer un symptôme réel, ne jamais attribuer
   un vertige à l\'anxiété, pas de questions répétées sur les symptômes, pas de séries de jours ni de compteur « sans anxiété ».
   Les fiches et exercices s\'ajoutent au moteur de Grandir (univers caché « liberte »). Accords : {masculin|féminin}. */
window.ELYRA_LIBERTE=(function(){
const D=window.ELYRA_GRANDIR;

/* Les cinq piliers : [id, titre, résumé, couleur, intro, liens] */
const PILIERS=[
 ['surveillance',"Sortir du mode surveillance","Repérer les vérifications automatiques",'#9C8FC9',
  "Vérifier son équilibre, scanner ses sensations au réveil, se demander sans cesse « est-ce que ça va ? » : ces automatismes ont voulu te protéger. Ils entretiennent pourtant l\'inquiétude. On apprend d\'abord à les voir, puis à tourner doucement l\'attention vers la vie.",
  ['fiche:li-surv','ex:li_surv','med:li_reveil','ex:li_matin','ex:li_spirale','med:rc_sortir','med:rc_alarme']],
 ['sensations',"Apprivoiser les sensations","Une sensation n\'est pas une menace",'#D08A7E',
  "La peur des sensations entretient un cercle : on remarque, on s\'inquiète, on surveille, et on remarque encore plus. On apprend à distinguer la sensation, ce qu\'on en pense, ce qu\'on ressent et ce qu\'on fait ensuite. Sans jamais provoquer de malaise.",
  ['fiche:li-cercle','ex:li_cercle','ex:li_incert','ex:li_rechute','fiche:li-rechute','med:rc_anticip','med:flotte','fiche:li-medecin']],
 ['securite',"Retrouver la sécurité intérieure","Choisir ce qui t\'apaise",'#8DB48E',
  "Ici, rien n\'est imposé : ni respiration, ni méditation. Tu choisis l\'expérience qui te convient aujourd\'hui, le corps qui se détend, l\'ancrage dans ce qui t\'entoure, une sensation agréable, ou l\'apprentissage du « je ne sais pas ».",
  ['fiche:li-securite','ex:li_reassur','ex:li_agreable','med:vn_orient','med:relax','ex:incertitude']],
 ['attention',"Retrouver ma disponibilité","Donner à nouveau mon attention",'#7FA8B8',
  "Quand l\'anxiété occupe l\'esprit, écouter quelqu\'un, suivre un film ou rester sur une tâche devient difficile. Ce n\'est pas un défaut : l\'attention est prise ailleurs. On la réentraîne, avec douceur, vers les personnes et les choses.",
  ['fiche:li-attention','med:li_monde','med:li_chanson','ex:li_scene','ex:li_conversation','ex:li_mains','med:rc_dehors','med:att_court']],
 ['plaisir',"Retrouver le plaisir de vivre","Vivre sans attendre d\'aller parfaitement bien",'#C7A56A',
  "Tu n\'as pas besoin de te sentir parfaitement bien pour recommencer à vivre. On reprend, petit à petit, ce qui donne de la saveur aux jours : les sorties, les rires, les projets, la curiosité, la spontanéité.",
  ['fiche:li-plaisir','li:defis','ex:li_retrouver','ex:li_decouvrir','ex:savourer']]];

/* Univers caché dans Grandir, pour les fiches et les exercices de ce programme */
if(D){D.U.push(['liberte','Retrouver ma liberté intérieure','Vivre sans surveiller constamment son corps','montgolfiere','#C7A56A','soleil',true,true]);
D.INTRO.liberte="Réapprendre à vivre sans surveiller constamment son corps.";

D.FICHES.push(
 ['li-surv','liberte','Le mode surveillance',"Quand l\'attention ne lâche plus le corps.",[
  ['Ce que dit la recherche',"Les études montrent que les personnes anxieuses remarquent plus vite ce qui ressemble à une menace : c\'est ce qu\'on appelle un biais d\'attention. Quand la menace redoutée vient du corps, l\'attention se tourne vers l\'intérieur et guette la moindre sensation. Les chercheurs ont aussi montré que l\'attention tournée vers soi, quand elle devient très fréquente, est associée à plus d\'anxiété et d\'humeur basse."],
  ['Ce que ça change',"Plus on surveille une sensation, plus on la remarque, et plus elle paraît importante. Ce n\'est pas que tu imagines tes sensations : c\'est que ton attention les agrandit. La bonne nouvelle, c\'est que l\'attention s\'entraîne, dans l\'autre sens aussi."],
  ['Exercice',"Aujourd\'hui, compte simplement le nombre de fois où tu te surprends à vérifier ton état. Sans rien changer. Juste pour voir."]],
  ['Bar-Haim Y et al. (2007). Threat-related attentional bias in anxious and nonanxious individuals: a meta-analytic study. Psychological Bulletin, 133(1), 1-24.','Ingram RE (1990). Self-focused attention in clinical disorders. Psychological Bulletin, 107(2), 156-176.']],
 ['li-cercle','liberte','Le cercle de la peur des sensations',"Sensation, interprétation, émotion, surveillance.",[
  ['Ce que dit la recherche',"Le psychologue David Clark a décrit comment la peur des sensations s\'entretient : une sensation (un léger vertige, un cœur qui bat) est interprétée comme dangereuse ; cette interprétation fait monter l\'anxiété ; l\'anxiété produit d\'autres sensations, et l\'on surveille encore plus. Ce modèle est à la base de traitements TCC dont l\'efficacité est bien établie."],
  ['Ce que ça change',"On ne cherche pas à supprimer la sensation : on travaille sur ce qui la rend si puissante, l\'interprétation et la surveillance. Quand ces deux maillons se desserrent, la sensation perd peu à peu son pouvoir sur la journée."],
  ['Important',"Comprendre ce cercle ne veut pas dire que toute sensation vient de l\'anxiété. Un symptôme nouveau, qui change ou qui persiste, mérite l\'avis d\'un médecin."]],
  ['Clark DM (1986). A cognitive approach to panic. Behaviour Research and Therapy, 24(4), 461-470.']],
 ['li-securite','liberte','Ce qui rassure… et ce qui entretient',"Les comportements de sécurité.",[
  ['Ce que dit la recherche',"Le psychologue Paul Salkovskis a montré que certains gestes destinés à se protéger, comme vérifier, éviter, demander d\'être rassuré{|e} ou toujours s\'appuyer quelque part, soulagent sur le moment mais empêchent le cerveau d\'apprendre que la situation est supportable. Ils entretiennent ainsi la peur."],
  ['Ce que ça change',"La vraie sécurité intérieure ne vient pas de la certitude que rien n\'arrivera, mais de l\'expérience répétée que l\'on peut faire face. On réduit donc ces gestes petit à petit, à son rythme, sans jamais se mettre en danger."],
  ['Prudence',"Certains gestes sont de simples précautions de bon sens, surtout si ton médecin te les a conseillés (par exemple se lever en deux temps). On ne parle ici que des vérifications répétées qui envahissent la vie."]],
  ['Salkovskis PM (1991). The importance of behaviour in the maintenance of anxiety and panic: a cognitive account. Behavioural Psychotherapy, 19(1), 6-19.']],
 ['li-attention','liberte','Retrouver sa disponibilité',"Quand l\'esprit est saturé.",[
  ['Ce que dit la recherche',"Le psychologue Adrian Wells a montré que l\'anxiété entretient un « syndrome attentionnel » : l\'attention reste collée aux inquiétudes et à la surveillance. Il a créé un entraînement de l\'attention qui consiste à l\'exercer, plusieurs minutes, à aller d\'un son à l\'autre, pour lui rendre sa souplesse. Les études trouvent qu\'il aide à diminuer l\'anxiété et les ruminations."],
  ['Ce que ça change',"Si tu as du mal à écouter quelqu\'un, à suivre une série ou à rester sur une tâche, ce n\'est pas un manque de volonté ni d\'amour : ton attention est occupée ailleurs. Elle se réentraîne, comme un muscle, par de petits exercices réguliers."],
  ['Exercice',"Choisis une seule chose à faire pendant cinq minutes, sans téléphone. Quand ton attention part, ramène-la. Ce retour, c\'est l\'exercice."]],
  ['Wells A (2009). Metacognitive Therapy for Anxiety and Depression. Guilford Press.']],
 ['li-plaisir','liberte','Ne pas attendre d\'aller parfaitement bien',"Agir d\'abord : l\'envie suit souvent.",[
  ['Ce que dit la recherche',"L\'activation comportementale et la thérapie d\'acceptation et d\'engagement (ACT) partagent une idée : attendre d\'aller bien pour vivre, c\'est souvent attendre longtemps. Reprendre des activités qui comptent, même avec un peu d\'inconfort, fait souvent revenir l\'envie et le plaisir, plutôt que l\'inverse."],
  ['Ce que ça change',"Tu peux sortir, rire, voir des amis, faire des projets, même si tout n\'est pas calme à l\'intérieur. L\'inconfort peut venir avec toi. Il prend souvent moins de place quand la vie en prend plus."],
  ['Piste d\'introspection',"Qu\'est-ce que tu as mis entre parenthèses en attendant d\'aller mieux ? Laquelle de ces choses pourrais-tu reprendre, en tout petit, cette semaine ?"]],
  ['Hayes SC, Strosahl KD, Wilson KG (2012). Acceptance and Commitment Therapy. Guilford Press.']],
 ['li-medecin','liberte','Quand demander un avis médical',"Prendre soin de son corps, sans le surveiller.",[
  ['Le principe',"Ce programme ne te demande jamais d\'ignorer ton corps. Il t\'aide à ne plus le surveiller sans arrêt. Ce sont deux choses différentes : on peut faire confiance à son médecin pour les symptômes, et à sa vie pour le reste."],
  ['Consulte ton médecin',"Si un symptôme est nouveau, s\'il change, s\'il persiste ou s\'aggrave, s\'il te gêne dans ta vie, ou si tu as un doute. Ne modifie jamais un traitement sans en parler à ton médecin. En dehors des heures, le médecin de garde : 1733."],
  ['Appelle le 112',"En cas de douleur ou d\'oppression dans la poitrine, de difficulté à respirer, de faiblesse ou d\'engourdissement soudain d\'un côté du corps, de difficulté soudaine à parler ou à voir, d\'un mal de tête brutal et très intense, d\'une perte de connaissance, ou d\'un vertige soudain accompagné de l\'un de ces signes."]],[]],
 ['li-rechute','liberte','Et si ça revenait ?',"Les hauts et les bas font partie du chemin.",[
  ['Ce que dit la recherche',"Dans les études sur le changement, les chercheurs distinguent un écart (un jour ou une période plus difficile) d\'un retour complet en arrière. Les écarts sont fréquents et normaux. C\'est surtout la façon de les interpréter qui compte : « tout est perdu » enfonce, « c\'est un moment, je sais quoi faire » aide à rebondir."],
  ['Ce que ça change',"Si l\'hypervigilance revient un jour, ce n\'est pas un échec du programme ni de toi. Tu as maintenant des outils : le bouton des moments difficiles, l\'attention vers le monde, ton plan si ça revient."],
  ['Dans ELYRA',"« Mon plan si ça revient », dans l\'espace Anxiété, t\'aide à préparer à l\'avance tes signaux et tes réponses."]],
  ['Marlatt GA, Gordon JR (1985). Relapse Prevention. Guilford Press.']]);

D.EX.push(
 ['li_surv','liberte','Mes automatismes de surveillance','Les voir, sans les juger.',5,'TCC (comportements de sécurité)',[
  {t:'multi',q:'Lesquels reconnais-tu chez toi ?',o:['Faire le bilan de mes sensations au réveil','Vérifier mon équilibre en marchant','Me demander souvent si je me sens bien','Anticiper un vertige avant de sortir','Analyser chaque sensation inhabituelle','Chercher sur Internet ce que j\'ai','Demander aux autres si j\'ai l\'air bien','Rester près d\'un appui, d\'un mur, d\'une chaise','Éviter certains lieux ou certaines activités'],k:'auto'},
  {t:'texte',q:'Quand reviennent-ils le plus ?',aide:'Le matin, en sortant, quand tu es seul{|e}, quand tu es fatigué{|e}…',k:'quand'},
  {t:'texte',q:'Ce qu\'ils t\'apportent sur le moment',aide:'Un peu de soulagement, l\'impression de garder le contrôle.',k:'apporte'},
  {t:'texte',q:'Ce qu\'ils te coûtent',aide:'Du temps, de l\'énergie, de la spontanéité, des moments avec les autres.',k:'coute'},
  {t:'court',q:'Celui que tu aimerais desserrer en premier',k:'premier'}],
  "Les voir, c\'est déjà commencer à en sortir. Ces automatismes ont voulu te protéger ; tu peux maintenant leur laisser moins de place, petit à petit.",'decouverte'],
 ['li_matin','liberte','Mon matin sans inspection','Préparer les premières minutes de la journée.',5,'Réorientation de l\'attention',[
  {t:'texte',q:'Comment se passent tes premières minutes, aujourd\'hui ?',aide:'Ce que tu fais, ce que tu vérifies, ce que tu penses.',k:'avant'},
  {t:'court',q:'Une première chose à regarder ou écouter en ouvrant les yeux',aide:'La lumière, un bruit, une photo près du lit.',k:'regard'},
  {t:'court',q:'Un premier geste tourné vers le monde',aide:'Ouvrir les volets, mettre une musique, préparer un café en le sentant.',k:'geste'},
  {t:'court',q:'Une phrase pour le bilan qui voudrait démarrer',aide:'« Merci, je verrai plus tard. »',k:'phrase'},
  {t:'info',q:'Demain matin',aide:'Tu peux écouter la séance « Le réveil sans inspection » au réveil, ou simplement suivre ton plan. Si tu fais quand même le bilan, ce n\'est pas grave : tu reprendras le lendemain.'}],
  "Ton plan du matin est prêt, dans ton journal. Il n\'a pas besoin d\'être parfait : il a besoin d\'être répété.",'objectif'],
 ['li_spirale','liberte','Interrompre une spirale','Quand la surveillance s\'emballe.',3,'TCC et thérapie métacognitive',[
  {t:'info',q:'Remarque',aide:'Dis-toi simplement : « Je suis en train de surveiller. » Le simple fait de le voir crée un peu de distance.'},
  {t:'info',q:'Nomme ce qui se passe',aide:'« C\'est mon système d\'alarme qui fait son travail. Il en fait un peu trop, mais il veut me protéger. »'},
  {t:'choix',q:'Où vas-tu poser ton attention ?',o:['Un son autour de moi','Un objet que je regarde','Ce que je touche avec mes mains','Une personne à qui parler'],k:'ancre'},
  {t:'court',q:'L\'activité que tu reprends maintenant',k:'reprise'}],
  "Tu n\'as pas eu besoin que la sensation ou la pensée disparaisse pour reprendre ta vie. C\'est exactement ça, l\'entraînement.",'pensee'],
 ['li_cercle','liberte','Démêler le cercle','Sensation, interprétation, émotion, surveillance.',6,'TCC (modèle de Clark)',[
  {t:'court',q:'La sensation',aide:'Décris-la simplement, sans la juger : un léger flottement, une tension, un cœur qui accélère.',k:'sensation'},
  {t:'texte',q:'Ce que tu t\'es dit',aide:'L\'interprétation : « et si je tombais », « ça recommence ».',k:'interp'},
  {t:'emotions',q:'Ce que tu as ressenti',k:'emo'},
  {t:'texte',q:'Ce que tu as fait ensuite',aide:'Vérifier, t\'asseoir, chercher à être rassuré{|e}, arrêter ton activité…',k:'surv'},
  {t:'texte',q:'Une autre façon de voir cette sensation',aide:'« C\'est une sensation que je connais. Mon médecin m\'a examiné{|e}. Elle va passer, même si je ne la surveille pas. » Et si c\'est nouveau ou différent, demande l\'avis de ton médecin.',k:'autre'},
  {t:'court',q:'Ce que tu pourrais faire la prochaine fois, au lieu de surveiller',k:'prochaine'}],
  "Une sensation reste une sensation. C\'est la surveillance qui la fait grandir. Chaque fois que tu choisis une autre réponse, le cercle se desserre un peu.",'pensee'],
 ['li_incert','liberte','Vivre avec un « peut-être »','Tolérer de ne pas tout savoir de son corps.',5,'TCC de l\'incertitude, ACT',[
  {t:'texte',q:'La question qui revient',aide:'« Et si ça revenait ? », « Est-ce que je vais avoir un vertige ? », « Est-ce que c\'est normal ? »',k:'question'},
  {t:'texte',q:'Ce que tu fais pour obtenir une certitude',aide:'Vérifier, chercher, demander, éviter.',k:'certitude'},
  {t:'info',q:'Une vérité difficile, et libératrice',aide:'Personne ne peut savoir avec certitude ce que son corps fera demain. Ceux qui vivent sereinement n\'ont pas plus de certitudes : ils ont accepté de ne pas les avoir.'},
  {t:'court',q:'Une phrase pour vivre avec ce « peut-être »',aide:'« Peut-être. Et je verrai bien. En attendant, je vis. »',k:'phrase'},
  {t:'court',q:'Une chose que tu feras aujourd\'hui sans avoir la réponse',k:'action'}],
  "Chaque « peut-être » accepté apprend à ton cerveau que tu peux vivre sans certitude. C\'est inconfortable au début, et ça devient plus léger.",'pensee'],
 ['li_rechute','liberte','La peur que ça revienne','Faire de la place à cette peur, sans la laisser décider.',6,'ACT, prévention de la rechute',[
  {t:'texte',q:'Ce que tu crains',aide:'Revivre une période d\'hypervigilance, de vertiges, d\'épuisement.',k:'peur'},
  {t:'texte',q:'Ce que cette peur te pousse à faire',aide:'Surveiller davantage, éviter, ne plus faire de projets.',k:'pousse'},
  {t:'texte',q:'Ce que tu sais aujourd\'hui, que tu ne savais pas avant',aide:'Les outils, les personnes, ce qui t\'aide, ce que tu as déjà traversé.',k:'sais'},
  {t:'info',q:'Les hauts et les bas',aide:'Un jour difficile n\'est pas un retour en arrière. Les écarts font partie de tout chemin. Ce qui compte, c\'est ce que tu fais ensuite.'},
  {t:'court',q:'Si une période difficile revenait, la première chose que tu ferais',k:'plan'}],
  "Tu peux aussi compléter « Mon plan si ça revient », dans l\'espace Anxiété. Préparer, ce n\'est pas attendre le pire : c\'est te donner de la sécurité.",'pensee'],
 ['li_reassur','liberte','Quand je cherche à être rassuré{|e}','Laisser passer le besoin de vérifier.',4,'TCC (réassurance)',[
  {t:'texte',q:'Ce que tu cherches à savoir',aide:'« Est-ce que c\'est grave ? », « Tu crois que ça va aller ? »',k:'question'},
  {t:'choix',q:'As-tu déjà posé cette question, ou une question semblable ?',o:['Oui, plusieurs fois','Une fois','C\'est nouveau pour moi'],k:'deja'},
  {t:'info',q:'Le piège de la réassurance',aide:'Être rassuré{|e} apaise quelques minutes, puis le doute revient, souvent plus fort. Si c\'est une question déjà posée, essaie de la laisser en suspens. Si c\'est un symptôme nouveau ou qui change, la bonne personne à qui la poser, c\'est ton médecin.'},
  {t:'court',q:'Ce que tu fais à la place, pendant dix minutes',aide:'Une activité qui occupe tes mains ou ton attention.',k:'place'},
  {t:'echelle',q:'Après dix minutes, à quel point le besoin d\'être rassuré{|e} est-il encore là ?',k:'apres'}],
  "Souvent, le besoin baisse tout seul quand on ne le nourrit pas. Si tu as pu attendre, même un peu, c\'est une vraie victoire.",'pensee'],
 ['li_agreable','liberte','Une sensation agréable','Le corps peut aussi être une source de bien-être.',3,'Pleine conscience',[
  {t:'choix',q:'Choisis une expérience agréable',o:['La chaleur d\'une tasse entre mes mains','Une couverture douce','L\'eau tiède sur mes mains','Le soleil sur ma peau','Une odeur que j\'aime','Un étirement agréable'],k:'quoi'},
  {t:'info',q:'Savoure',aide:'Pendant une minute, laisse ton attention se poser sur ce qui est agréable. Pas pour vérifier si tu vas bien : pour en profiter.'},
  {t:'court',q:'Ce que tu as remarqué',k:'remarque'}],
  "Ton corps n\'est pas seulement un endroit à surveiller. Il peut aussi te faire du bien.",'decouverte'],
 ['li_scene','liberte','Une scène, vraiment','Regarder un film sans chercher à se distraire.',10,'Entraînement de l\'attention',[
  {t:'court',q:'Ce que tu vas regarder',aide:'Une scène de film ou un épisode, une dizaine de minutes. Téléphone dans une autre pièce.',k:'quoi'},
  {t:'info',q:'Pendant la scène',aide:'Pose ton attention sur un personnage : son visage, sa voix, ce qu\'il ressent. Quand ton attention revient vers toi, ramène-la doucement vers lui. Revenir, c\'est l\'exercice : ce n\'est pas rater.'},
  {t:'texte',q:'Après : qu\'as-tu remarqué dans la scène ?',aide:'Un détail, une expression, une couleur, une réplique.',k:'remarque'},
  {t:'choix',q:'Ton attention a-t-elle pu rester avec la scène ?',o:['Un peu','Par moments','Assez souvent'],k:'att'}],
  "Quelle que soit ta réponse, tu as entraîné ton attention à revenir vers l\'extérieur. C\'est comme ça qu\'elle redevient disponible.",'decouverte'],
 ['li_conversation','liberte','Une conversation sans m\'observer','Être avec l\'autre, plutôt qu\'en soi.',5,'Attention tournée vers l\'extérieur',[
  {t:'court',q:'Avec qui vas-tu parler ?',k:'qui'},
  {t:'info',q:'Trois points d\'attention',aide:'Ses mots : ce qu\'il ou elle raconte vraiment. Son visage : ses expressions. Une question sincère que tu as envie de lui poser.'},
  {t:'info',q:'Si tu te surprends à t\'observer',aide:'C\'est normal. Reviens simplement à ses mots ou à son visage. Pas besoin de réussir à chaque instant.'},
  {t:'texte',q:'Après : qu\'as-tu appris de nouveau sur cette personne ?',k:'appris'},
  {t:'choix',q:'Comment as-tu vécu ce moment ?',o:['Plus présent{|e} que d\'habitude','Comme d\'habitude','C\'était difficile aujourd\'hui'],k:'vecu'}],
  "Chaque moment donné vraiment à quelqu\'un compte, même court. La disponibilité revient par petites touches.",'relation'],
 ['li_mains','liberte','Une activité des mains','Dix minutes absorbé{|e} par ce que tu fais.',10,'Flow, activation comportementale',[
  {t:'choix',q:'Qu\'as-tu envie de faire ?',o:['Cuisiner','Jardiner, rempoter','Dessiner, colorier','Bricoler, réparer','Tricoter, coudre','Ranger un tiroir','Faire un puzzle','Pâte à modeler, argile'],k:'quoi'},
  {t:'info',q:'Dix minutes',aide:'Concentre-toi sur les gestes, les textures, les couleurs. Si ton attention part vers ton corps, ramène-la vers tes mains.'},
  {t:'court',q:'Ce que tu as aimé',k:'aime'}],
  "Les mains occupées offrent à l\'attention un endroit où se poser. C\'est un refuge simple, toujours disponible.",'reussite'],
 ['li_decouvrir','liberte','Découvrir quelque chose','Réveiller la curiosité.',10,'Psychologie positive',[
  {t:'choix',q:'Qu\'as-tu envie de découvrir ?',o:['Un lieu près de chez moi','Une musique d\'un style nouveau','Une recette jamais faite','Un sujet qui m\'intrigue','Un livre ou un podcast','Un chemin différent pour un trajet habituel'],k:'quoi'},
  {t:'court',q:'Quand vas-tu le faire ?',k:'quand'},
  {t:'texte',q:'Après : qu\'est-ce qui t\'a surpris{|e} ou plu ?',k:'surpris'}],
  "La curiosité tourne naturellement l\'attention vers le monde. Elle revient d\'autant plus qu\'on la nourrit.",'reussite'],
 ['li_retrouver','liberte','Ce que j\'aimerais retrouver','Mes objectifs pour ce programme.',6,'ACT (valeurs et engagement)',[
  {t:'multi',q:'Ce que tu aimerais retrouver',o:['De la spontanéité','L\'envie de sortir','Rire, de l\'humour','Du temps avec mes proches','Des projets','De la curiosité','Le plaisir des petites choses','Profiter d\'un moment sans vérifier comment je vais','Me concentrer sur une série, un livre','Être disponible pour les autres'],k:'retrouver'},
  {t:'texte',q:'À quoi ressemblerait une journée où tu as retrouvé un peu de tout ça ?',k:'journee'},
  {t:'court',q:'Un tout premier pas, cette semaine',k:'pas'}],
  "Tes objectifs sont notés. Ils guideront tes défis et ce qu\'ELYRA te propose, si tu l\'y autorises.",'objectif']);
}

/* Défis doux : [famille, défi] */
const DEFIS=[
 ['Attention',"Écouter une chanson entière sans rien faire d\'autre."],['Attention',"Regarder un épisode sans téléphone à portée de main."],['Attention',"Lire dix pages d\'un livre."],['Attention',"Faire une promenade en remarquant cinq choses nouvelles."],
 ['Relations',"Appeler quelqu\'un juste pour prendre de ses nouvelles."],['Relations',"Poser trois questions sincères à un proche, et écouter les réponses."],['Relations',"Proposer un café ou une promenade à quelqu\'un."],['Relations',"Partager un souvenir drôle avec quelqu\'un."],
 ['Plaisir',"Faire une chose uniquement parce qu\'elle te plaît."],['Plaisir',"Cuisiner un plat que tu aimes, en prenant ton temps."],['Plaisir',"Mettre une musique et bouger, même un peu."],['Plaisir',"Regarder ou lire quelque chose qui te fait rire."],
 ['Spontanéité',"Accepter une proposition sans trop réfléchir."],['Spontanéité',"Changer ton trajet habituel."],['Spontanéité',"Entrer dans une boutique que tu ne connais pas."],['Spontanéité',"Décider d\'une sortie le jour même."],
 ['Liberté',"Sortir faire une course sans vérifier comment tu te sens avant de partir."],['Liberté',"Commencer une activité sans attendre de te sentir parfaitement bien."],['Liberté',"Faire un petit projet pour la semaine prochaine."],['Liberté',"Retourner dans un lieu que tu évitais un peu, si c\'est sûr pour toi."]];

/* Mon regard sur la semaine (facultatif, au plus une fois par semaine) : [id, question] ; réponses : pas encore, un peu, plus souvent */
const REGARD=[['attention',"J\'ai pu donner mon attention à une activité, une série, une lecture…"],['relations',"J\'ai été disponible pour quelqu\'un, présent{|e} dans une conversation"],
 ['laisser',"J\'ai laissé passer une pensée anxieuse sans la suivre"],['confiance',"J\'ai fait des choses du quotidien avec confiance"],['plaisir',"J\'ai pris du plaisir à quelque chose"],['spontane',"J\'ai fait une chose spontanément, sans tout vérifier"]];
const REGARD_REP=['Pas encore','Un peu','Plus souvent'];
const ACTIVITES=['Sortir seul{|e}','Voir des amis','Faire les courses','Conduire','Un loisir','Le sport, la marche','Un repas dehors','Un projet','Lire, une série','Un voyage, une excursion'];

/* Le parcours de 21 jours : [titre, intro, notion, [lien, libellé], question, action] */
const JOURS=[
 ['Faire connaissance avec la surveillance',"Bienvenue. Pendant trois semaines, on va réapprendre à vivre sans surveiller constamment ton corps. Pas de promesse de guérison : un chemin, à ton rythme.","L\'hypervigilance n\'est pas un défaut : c\'est un système d\'alarme qui a appris à guetter. Il peut réapprendre à se calmer.",['fiche:li-surv','Lire : le mode surveillance'],"À quel moment de la journée la surveillance est-elle la plus présente ?","Aujourd\'hui, remarque simplement quand tu vérifies ton état. Sans rien changer."],
 ['Mes automatismes',"On met des mots sur les gestes et les pensées de surveillance, pour mieux les reconnaître.","Les vérifications soulagent un instant, mais elles entretiennent l\'idée qu\'il y a quelque chose à surveiller.",['ex:li_surv','Mes automatismes de surveillance'],"Lequel de tes automatismes t\'étonne le plus, maintenant que tu le vois ?","Choisis un automatisme et observe-le aujourd\'hui, avec curiosité."],
 ['Le réveil sans inspection',"Le matin est souvent le moment du grand bilan. Aujourd\'hui, on prépare un autre début de journée.","Les premières minutes donnent souvent le ton : une attention tournée vers le monde au réveil aide la suite de la journée.",['ex:li_matin','Mon matin sans inspection'],"Que fais-tu d\'habitude dans les cinq premières minutes après ton réveil ?","Demain matin, écoute la séance « Le réveil sans inspection » ou suis ton plan."],
 ['L\'attention, un muscle',"L\'attention peut s\'entraîner. Aujourd\'hui, une séance pour l\'assouplir et la tourner vers l\'extérieur.","L\'entraînement de l\'attention d\'Adrian Wells aide à décoller l\'attention des inquiétudes.",['med:li_monde','Écouter : l\'attention vers le monde'],"Qu\'as-tu remarqué autour de toi que tu n\'avais jamais vu ?","Deux fois aujourd\'hui, nomme trois choses que tu vois et deux que tu entends."],
 ['Les pensées qui anticipent',"« Et si ça revenait ? Et si j\'avais un vertige ? » Ces pensées arrivent avant même que quoi que ce soit se passe.","Une pensée n\'est pas une prédiction. Ajouter « j\'ai la pensée que… » crée une petite distance.",['ex:defusion','Prendre de la distance'],"Quelle pensée anticipatoire revient le plus souvent ?","Quand elle arrive aujourd\'hui, ajoute devant : « J\'ai la pensée que… »"],
 ['Interrompre la spirale',"Quand la surveillance s\'emballe, on peut l\'interrompre en quatre petits pas.","Remarquer, nommer, réorienter l\'attention, reprendre son activité : sans attendre que tout soit calme.",['ex:li_spirale','Interrompre une spirale'],"Qu\'est-ce qui t\'aide le plus à revenir vers l\'extérieur ?","Essaie au moins une fois aujourd\'hui d\'interrompre une spirale."],
 ['Une semaine pour voir',"Une semaine à observer. Tu as peut-être remarqué combien la surveillance prenait de place. C\'est un vrai premier pas.","Prendre conscience d\'un automatisme, c\'est déjà commencer à en sortir.",['li:regard','Mon regard sur la semaine (facultatif)'],"Qu\'est-ce qui a un peu changé, même légèrement, cette semaine ?","Garde le bouton « Je repars dans l\'hypervigilance » en tête pour les moments difficiles."],
 ['Le cercle de la peur des sensations',"Deuxième semaine : retrouver confiance. On commence par comprendre comment la peur des sensations s\'entretient.","Sensation, interprétation, émotion, surveillance : un cercle qu\'on peut desserrer, maillon par maillon.",['fiche:li-cercle','Lire : le cercle de la peur'],"Dans ton cercle, quel maillon te semble le plus facile à desserrer ?","Quand une sensation passe aujourd\'hui, nomme-la simplement : « une sensation »."],
 ['Démêler une sensation',"On prend une sensation récente et on sépare calmement les fils.","Ce n\'est pas la sensation qui fait le plus mal, c\'est souvent ce qu\'on en pense et ce qu\'on fait ensuite.",['ex:li_cercle','Démêler le cercle'],"Quelle autre lecture as-tu trouvée pour cette sensation ?","Garde cette autre lecture en tête, pour la prochaine fois."],
 ['Ce qui rassure et ce qui entretient',"Certains gestes rassurent sur le moment, mais entretiennent la peur. On les regarde de près.","Les comportements de sécurité empêchent le cerveau d\'apprendre qu\'on peut faire face.",['fiche:li-securite','Lire : ce qui rassure… et ce qui entretient'],"Quel geste de sécurité pourrais-tu réduire un peu, sans te mettre en danger ?","Réduis un tout petit peu ce geste aujourd\'hui, si c\'est sûr pour toi."],
 ['La réassurance',"Demander « tu crois que ça va aller ? » soulage un instant, puis le doute revient.","Laisser une question en suspens, c\'est apprendre à son cerveau qu\'il peut tolérer de ne pas savoir.",['ex:li_reassur','Quand je cherche à être rassuré{|e}'],"Vers qui, ou vers quoi, te tournes-tu le plus pour être rassuré{|e} ?","Une fois aujourd\'hui, laisse une question de réassurance attendre dix minutes."],
 ['Vivre avec un « peut-être »',"Personne ne sait avec certitude ce que son corps fera demain. On apprend à vivre avec ce « peut-être ».","Tolérer l\'incertitude diminue l\'inquiétude, d\'après les travaux sur l\'anxiété généralisée.",['ex:li_incert','Vivre avec un « peut-être »'],"Quelle certitude cherches-tu le plus souvent ?","Fais une chose aujourd\'hui sans avoir la réponse à ta question."],
 ['Ton corps peut aussi faire du bien',"Le corps n\'est pas qu\'un endroit à surveiller. Il peut être une source de plaisir et de détente.","Porter attention aux sensations agréables rééquilibre une attention habituée à guetter le négatif.",['ex:li_agreable','Une sensation agréable'],"Quelle sensation agréable as-tu remarquée aujourd\'hui ?","Offre-toi un petit moment agréable pour ton corps."],
 ['Et si ça revenait ?',"La peur de rechuter peut maintenir la surveillance. On lui fait de la place, sans la laisser décider.","Un jour difficile n\'est pas un retour en arrière : les écarts font partie du chemin.",['ex:li_rechute','La peur que ça revienne'],"Qu\'est-ce que tu sais aujourd\'hui qui t\'aiderait si une période difficile revenait ?","Note ton premier réflexe en cas de période difficile, ou complète ton plan si ça revient."],
 ['Ce que j\'aimerais retrouver',"Troisième semaine : retrouver ta liberté. On commence par ce qui compte pour toi.","En ACT, on avance vers ce qui compte même avec un peu d\'inconfort.",['ex:li_retrouver','Ce que j\'aimerais retrouver'],"Qu\'as-tu mis entre parenthèses en attendant d\'aller mieux ?","Fais le tout premier petit pas que tu as noté."],
 ['Écouter vraiment',"Aujourd\'hui, une chanson que tu aimes, écoutée de tout ton être.","Donner toute son attention à une chose extérieure, c\'est l\'opposé de la surveillance.",['med:li_chanson','Écouter vraiment une chanson'],"Qu\'as-tu entendu de nouveau dans cette chanson ?","Écoute une autre musique aujourd\'hui, sans rien faire d\'autre."],
 ['Être là avec l\'autre',"La disponibilité envers les autres revient par petites touches. Aujourd\'hui, une conversation.","Quand l\'attention se tourne vers l\'autre, elle quitte un peu le corps.",['ex:li_conversation','Une conversation sans m\'observer'],"Qu\'as-tu appris de nouveau sur la personne avec qui tu as parlé ?","Pose une question sincère à quelqu\'un aujourd\'hui, et écoute vraiment la réponse."],
 ['Les mains occupées',"Une activité manuelle offre à l\'attention un endroit où se poser.","Les activités absorbantes, ces moments où l\'on oublie le temps, sont parmi les plus ressourçantes.",['ex:li_mains','Une activité des mains'],"Qu\'as-tu ressenti pendant que tes mains étaient occupées ?","Prévois un moment pour une activité des mains cette semaine."],
 ['Un défi doux',"La confiance se construit en faisant. Aujourd\'hui, un petit défi, choisi par toi.","Tu n\'as pas besoin d\'attendre d\'aller parfaitement bien pour recommencer à vivre.",['li:defis','Mes défis doux'],"Quel défi as-tu choisi, et comment s\'est-il passé ?","Relève un défi aujourd\'hui, même le plus petit."],
 ['Retrouver la curiosité',"La curiosité tourne naturellement l\'attention vers le monde. On la réveille.","Découvrir quelque chose de nouveau nourrit le plaisir et la disponibilité.",['ex:li_decouvrir','Découvrir quelque chose'],"Qu\'est-ce qui t\'a surpris{|e} ou plu ?","Choisis une découverte pour la semaine prochaine."],
 ['Le chemin parcouru',"Vingt et un jours. Ce n\'est pas une fin, c\'est une initiation : tu sais maintenant comment ramener ton attention vers la vie.","Les progrès se voient surtout dans la qualité des journées : plus de présence, plus de plaisir, plus de liberté.",['li:regard','Mon regard sur la semaine'],"Qu\'emportes-tu de ces trois semaines ?","Choisis ce que tu gardes : une séance, un exercice, un défi par semaine. Et reprends le parcours quand tu veux."]];

return {PILIERS,DEFIS,REGARD,REGARD_REP,ACTIVITES,JOURS};
})();
