/* ELYRA — Grandir, étape 3 : Objectifs et habitudes, Relations et attachement, Épanouissement,
   mises en situation, roue de vie, parcours. S\'ajoute à grandir-data.js (mêmes formats). Accords : {masculin|féminin}. */
(function(D){if(!D)return;
for(const u of D.U)if(['objectifs','relations','epanouir'].includes(u[0]))u[6]=true;
D.INTRO.objectifs="Avancer vers ce qui compte, sans te brusquer. Ici, un objectif n\'est pas une épreuve à réussir : c\'est une direction, découpée en pas assez petits pour être faits même les jours fatigués. Et quand ça ne marche pas, on ajuste, sans se juger.";
D.INTRO.relations="Nos liens nous portent et nous bousculent. Cet univers t\'aide à comprendre ta façon de t\'attacher, à poser des limites, à dire les choses sans blesser ni te taire. On n\'y colle d\'étiquette à personne : on regarde des situations, des besoins, et ce que tu peux choisir.";
D.INTRO.epanouir="S\'épanouir, ce n\'est pas être heureu{x|se} tout le temps. C\'est faire de la place à ce qui a du sens, aux plaisirs simples, au repos, à la créativité, et à toi. Petit à petit, sans tout changer.";

D.FICHES.push(
 ['obj-smart','objectifs','Des objectifs à ta mesure',"La méthode SMART, et ce qu\'on sait des objectifs.",[
  ['Ce que dit la recherche',"Les psychologues Edwin Locke et Gary Latham ont montré, sur des centaines d\'études, que des objectifs précis et un peu exigeants mènent plus loin que « faire de son mieux ». La méthode SMART traduit cela en pratique : un objectif Spécifique, Mesurable, Atteignable, Réaliste (et qui a du sens pour toi), et Temporel (avec une échéance)."],
  ['Ce que ça change',"« Prendre soin de moi » est une valeur. « Marcher 15 minutes après le dîner, trois soirs par semaine, pendant un mois » est un objectif. Le second se commence ce soir."],
  ['Prudence',"Un objectif trop ambitieux décourage. En période difficile, vise petit : un objectif atteint donne plus d\'élan qu\'un grand objectif abandonné."]],
  ['Locke EA, Latham GP (2002). Building a practically useful theory of goal setting and task motivation. American Psychologist, 57(9), 705-717.']],
 ['obj-habitudes','objectifs','Construire une habitude',"Petit, accroché à un repère, répété.",[
  ['Ce que dit la recherche',"Une étude de Phillippa Lally a suivi des personnes qui installaient une nouvelle habitude : il a fallu en moyenne 66 jours pour qu\'elle devienne automatique, avec de grandes différences selon les personnes. Et surtout, rater un jour ne changeait presque rien à la suite. Par ailleurs, formuler une intention précise du type « quand…, alors je… » augmente nettement les chances de passer à l\'action."],
  ['Ce que ça change',"Accroche ta nouvelle habitude à une habitude existante (« après mon café, je… »), et rends-la ridiculement petite au début. Si tu rates un jour, reprends le lendemain : ce n\'est pas un échec, c\'est le chemin normal."],
  ['Exercice',"Complète : « Après…, je… » avec une action de moins de deux minutes."]],
  ['Lally P et al. (2010). How are habits formed: modelling habit formation in the real world. European Journal of Social Psychology, 40(6), 998-1009.','Gollwitzer PM, Sheeran P (2006). Implementation intentions and goal achievement: a meta-analysis. Advances in Experimental Social Psychology, 38, 69-119.']],
 ['obj-procrast','objectifs','La procrastination',"Ce n\'est pas de la paresse.",[
  ['Ce que dit la recherche',"Les chercheurs Fuschia Sirois et Timothy Pychyl décrivent la procrastination comme une façon de réparer son humeur à court terme : on repousse une tâche parce qu\'elle fait naître une émotion désagréable (ennui, doute, peur de mal faire), et on se sent mieux… pour un moment. Ce n\'est donc pas un problème de gestion du temps, mais de gestion des émotions."],
  ['Ce que ça change',"Se traiter de paresseu{x|se} aggrave le problème. Ce qui aide : nommer l\'émotion liée à la tâche, découper la tâche en un tout premier pas, et s\'accorder de commencer seulement cinq minutes. Une étude a même montré que se pardonner d\'avoir procrastiné réduisait la procrastination suivante."],
  ['Piste d\'introspection',"Quelle tâche repousses-tu ? Qu\'est-ce qu\'elle te fait ressentir quand tu y penses ?"]],
  ['Sirois F, Pychyl T (2013). Procrastination and the priority of short-term mood regulation. Social and Personality Psychology Compass, 7(2), 115-127.','Wohl MJA, Pychyl TA, Bennett SH (2010). I forgive myself, now I can study. Personality and Individual Differences, 48(7), 803-808.']],
 ['obj-woop','objectifs','Rêver, et prévoir l\'obstacle',"La méthode WOOP de Gabriele Oettingen.",[
  ['Ce que dit la recherche',"La psychologue Gabriele Oettingen a montré que se contenter de rêver à un avenir positif peut réduire l\'énergie pour l\'atteindre. Ce qui marche mieux : imaginer le résultat souhaité, puis l\'obstacle intérieur qui risque de nous freiner, et prévoir ce qu\'on fera à ce moment-là. Elle l\'a appelé WOOP : Wish (souhait), Outcome (résultat), Obstacle, Plan."],
  ['Ce que ça change',"L\'obstacle n\'est pas une mauvaise surprise : c\'est une partie prévue du chemin, avec sa réponse toute prête."],
  ['Exercice',"Fais un WOOP en quatre minutes pour un souhait de cette semaine."]],
  ['Oettingen G (2012). Future thought and behaviour change. European Review of Social Psychology, 23(1), 1-63.']],
 ['obj-confort','objectifs','Sortir de sa zone de confort',"Par marches, pas par saut.",[
  ['L\'approche',"Les thérapies comportementales utilisent depuis longtemps l\'exposition progressive : on fait face à ce qui fait peur par petites marches, de la plus facile à la plus difficile, en restant sur chaque marche jusqu\'à ce qu\'elle devienne plus supportable. C\'est l\'une des approches les mieux étudiées pour l\'anxiété."],
  ['Ce que ça change',"Sortir de sa zone de confort ne veut pas dire se jeter dans le vide. La bonne marche est un peu inconfortable, mais faisable. Si c\'est trop, on redescend d\'une marche : ce n\'est pas reculer."],
  ['Dans ELYRA',"L\'espace Anxiété propose aussi une échelle d\'exposition pour les peurs plus fortes."]],[]],
 ['rel-attachement','relations','Les styles d\'attachement',"Comment on s\'attache, et comment ça peut évoluer.",[
  ['Ce que dit la recherche',"John Bowlby et Mary Ainsworth ont décrit la façon dont l\'enfant s\'attache à ceux qui prennent soin de lui. Chez l\'adulte, les chercheurs décrivent l\'attachement selon deux dimensions : l\'anxiété d\'attachement (peur d\'être abandonné{|e}, besoin d\'être rassuré{|e}) et l\'évitement (malaise avec la proximité, besoin de distance). Chacun se situe quelque part sur ces deux axes, plutôt que dans une case."],
  ['Ce que ça change',"Ton style n\'est pas une condamnation : il s\'est formé pour s\'adapter à ce que tu as vécu, et il peut évoluer grâce à des relations sécurisantes et au travail sur soi. Les chercheurs parlent de sécurité « acquise »."],
  ['Prudence',"Les quiz qui te rangent dans un style en trois questions sont à prendre avec légèreté. Ce qui compte, ce sont tes réactions concrètes, que tu peux observer et ajuster."]],
  ['Bowlby J (1969). Attachment and Loss, vol. 1. Basic Books.','Fraley RC, Waller NG, Brennan KA (2000). An item response theory analysis of self-report measures of adult attachment. Journal of Personality and Social Psychology, 78(2), 350-365.']],
 ['rel-limites','relations','Poser ses limites',"Dire où tu t\'arrêtes, pour rester en lien.",[
  ['L\'approche',"Une limite dit ce que tu acceptes et ce que tu n\'acceptes pas : ton temps, ton énergie, ton corps, tes affaires, tes émotions. Ce n\'est pas un mur contre l\'autre : c\'est une information sur toi, qui permet à la relation de durer."],
  ['Ce que ça change',"Une limite claire se formule en « je » et porte sur ce que tu feras, pas sur ce que l\'autre doit faire : « Si tu cries, je quitterai la pièce et on en reparlera plus tard. » L\'autre peut être déçu ou fâché : cela ne veut pas dire que ta limite est mauvaise."],
  ['Piste d\'introspection',"Où as-tu l\'impression de donner plus que tu ne peux ? Qu\'est-ce qui t\'empêche de le dire ?"]],[]],
 ['rel-conflit','relations','Le conflit, sans casse',"Ce que les couples qui durent font différemment.",[
  ['Ce que dit la recherche',"John Gottman a observé des milliers de couples. Il a décrit quatre façons de se disputer qui abîment particulièrement la relation : la critique de la personne (au lieu de la plainte sur un fait), le mépris, la défensive et le repli (le « mur »). À l\'inverse, les relations qui durent ne sont pas sans conflit : elles savent faire des tentatives de réparation (un mot, un sourire, « attends, je reprends ») et répondre aux petits appels de l\'autre au quotidien."],
  ['Ce que ça change',"Ces observations valent aussi en famille, entre amis, au travail. Parler d\'un fait plutôt que d\'un défaut (« tu as oublié » plutôt que « tu es égoïste ») change tout."],
  ['Exercice',"Repère, cette semaine, les petits appels de tes proches (une remarque, une question, un regard) et réponds-y en te tournant vers eux."]],
  ['Gottman JM, Levenson RW (2000). The timing of divorce. Journal of Marriage and Family, 62(3), 737-745.','Gottman JM (1994). What Predicts Divorce? Lawrence Erlbaum.']],
 ['rel-dependance','relations','Quand on dépend trop de l\'autre',"Le besoin de l\'autre, et sa juste place.",[
  ['L\'approche',"Avoir besoin des autres est humain et sain. On parle de dépendance affective quand la peur de perdre l\'autre prend tant de place qu\'on s\'oublie : on accepte ce qui fait mal, on ne supporte pas la distance, son humeur dépend entièrement de l\'autre. Ce n\'est pas un diagnostic, mais un fonctionnement qui peut faire souffrir et qui peut changer."],
  ['Ce que ça change',"Travailler sa sécurité intérieure (prendre soin de soi, nourrir d\'autres liens, avoir ses propres activités) permet de rester en lien sans s\'y perdre."],
  ['Piste d\'introspection',"Qu\'est-ce qui, dans ta vie, ne dépend que de toi et te fait du bien ?"]],[]],
 ['rel-desequilibre','relations','Les relations qui pèsent',"Observer sans étiqueter.",[
  ['L\'approche',"Plutôt que de chercher si une personne est « toxique », il est plus utile d\'observer la relation : comment te sens-tu avant, pendant, après l\'avoir vue ? Peux-tu dire non ? Tes besoins comptent-ils ? Y a-t-il du respect, même dans le désaccord ? Une relation peut traverser des moments difficiles ; ce qui pose question, c\'est quand ils deviennent la règle."],
  ['Quand se faire aider',"Si tu as peur, si on te rabaisse régulièrement, si on contrôle tes sorties, ton argent ou ton téléphone, ou s\'il y a des menaces ou des coups, ce n\'est pas un simple conflit. Tu peux en parler, gratuitement et anonymement, à la ligne Écoute Violences Conjugales : 0800 30 030 (24 h/24). En cas de danger immédiat : 112 ou 101."],
  ['Piste d\'introspection',"Après avoir vu cette personne, te sens-tu plus léger{|ère} ou plus lourd{|e} ? Qu\'est-ce que ça te dit de tes besoins ?"]],[]],
 ['epa-sens','epanouir','Le sens',"Ce qui rend une vie importante à nos yeux.",[
  ['Ce que dit la recherche',"Le psychologue Michael Steger distingue le fait d\'avoir du sens (sentir que sa vie compte) et celui d\'en chercher. Avoir le sentiment que sa vie a du sens est associé à plus de bien-être. Ce sens se trouve rarement dans de grandes réponses : plutôt dans les liens, dans le fait de contribuer, dans la cohérence avec ses valeurs."],
  ['Ce que ça change',"Tu n\'as pas besoin de trouver « le » sens de ta vie. Tu peux remarquer les moments qui en ont, et leur faire plus de place."],
  ['Piste d\'introspection',"Quel moment de cette semaine t\'a semblé juste, utile, ou relié à quelque chose de plus grand ?"]],
  ['Steger MF, Frazier P, Oishi S, Kaler M (2006). The Meaning in Life Questionnaire. Journal of Counseling Psychology, 53(1), 80-93.']],
 ['epa-plaisirs','epanouir','Les plaisirs simples',"Agir d\'abord, l\'envie suit souvent.",[
  ['Ce que dit la recherche',"L\'activation comportementale, une approche issue des thérapies comportementales, consiste à remettre dans son quotidien des activités agréables ou qui ont du sens, même sans en avoir envie au départ. Des synthèses d\'études montrent son efficacité contre la dépression, comparable à d\'autres thérapies. L\'idée clé : on n\'attend pas d\'avoir envie pour agir ; c\'est souvent en agissant que l\'envie revient."],
  ['Ce que ça change',"Un petit plaisir planifié vaut mieux qu\'un grand plaisir rêvé. Une tasse de thé au soleil, une chanson, un appel : ça compte."],
  ['Exercice',"Choisis dans ta liste de ressources une petite activité, et mets-la dans ta journée de demain."]],
  ['Cuijpers P, van Straten A, Warmerdam L (2007). Behavioral activation treatments of depression: a meta-analysis. Clinical Psychology Review, 27(3), 318-326.']],
 ['epa-lacher','epanouir','Lâcher prise',"Distinguer ce qui dépend de soi.",[
  ['L\'approche',"Lâcher prise, ce n\'est pas tout laisser tomber. C\'est distinguer ce qui dépend de toi (tes actions, tes choix, ta façon de répondre) de ce qui n\'en dépend pas (les autres, le passé, une grande partie de l\'avenir), et mettre ton énergie dans le premier cercle. Cette idée vient des philosophes stoïciens ; on la retrouve aujourd\'hui dans les thérapies d\'acceptation."],
  ['Ce que ça change',"Lutter contre ce qu\'on ne contrôle pas épuise. Accepter n\'est pas approuver : c\'est reconnaître ce qui est, pour pouvoir agir là où c\'est possible."],
  ['Exercice',"Dessine trois cercles : ce que je contrôle, ce que j\'influence, ce qui ne dépend pas de moi. Range-y ce qui te préoccupe."]],[]],
 ['epa-repos','epanouir','Se reposer vraiment',"Récupérer, ce n\'est pas seulement s\'arrêter.",[
  ['Ce que dit la recherche',"La psychologue Sabine Sonnentag a décrit quatre façons de récupérer après le travail ou les efforts : se détacher mentalement (ne plus y penser), se détendre, vivre une expérience qui fait grandir (apprendre, créer, bouger) et avoir du contrôle sur son temps libre. Le détachement mental, en particulier, est associé à moins de fatigue et à un meilleur bien-être."],
  ['Ce que ça change',"Faire défiler son téléphone en repensant au travail ne repose pas vraiment. Un vrai repos peut être actif : une marche, un loisir absorbant, une activité qui n\'a rien à voir."],
  ['Piste d\'introspection',"Qu\'est-ce qui te repose vraiment, et qu\'est-ce qui fait seulement passer le temps ?"]],
  ['Sonnentag S, Fritz C (2007). The Recovery Experience Questionnaire. Journal of Occupational Health Psychology, 12(3), 204-221.']],
 ['epa-nature','epanouir','La nature et la lenteur',"Ralentir, dehors.",[
  ['Ce que dit la recherche',"Dans une étude de Gregory Bratman, une marche de 90 minutes dans la nature, comparée à la même marche en ville, diminuait les ruminations et l\'activité d\'une zone du cerveau qui y est liée. D\'autres travaux associent le temps passé dans des espaces verts à un meilleur bien-être. Les effets sont modestes, mais la pratique est simple et gratuite."],
  ['Ce que ça change',"Ralentir n\'est pas perdre son temps : c\'est laisser à l\'esprit l\'occasion de se poser. Même un parc, un arbre, un ciel regardé quelques minutes comptent."],
  ['Exercice',"Cette semaine, fais une petite marche dehors en remarquant cinq choses que tu n\'avais jamais vues."]],
  ['Bratman GN et al. (2015). Nature experience reduces rumination and subgenual prefrontal cortex activation. PNAS, 112(28), 8567-8572.']],
 ['epa-flow','epanouir','La créativité et le « flow »',"Ces moments où l\'on oublie le temps.",[
  ['Ce que dit la recherche',"Mihaly Csikszentmihalyi a décrit le « flow » : un état d\'absorption dans une activité assez difficile pour engager, assez maîtrisée pour ne pas angoisser. Les gens décrivent ces moments parmi les plus satisfaisants de leur vie. On le trouve dans le dessin, le jardinage, la cuisine, la musique, le sport, ou même le travail."],
  ['Ce que ça change',"La créativité n\'est pas réservée aux artistes. Créer, c\'est faire quelque chose de tes mains ou de ton esprit pour le plaisir de le faire, sans chercher la perfection."],
  ['Piste d\'introspection',"Quand as-tu oublié le temps pour la dernière fois ? Que faisais-tu ?"]],
  ['Csikszentmihalyi M (1990). Flow: The Psychology of Optimal Experience. Harper & Row.']]);

D.EX.push(
 ['smart','objectifs','Un objectif SMART','Transformer une envie en un objectif clair.',6,'Fixation d\'objectifs (Locke et Latham)',[
  {t:'court',q:'Ton envie, en quelques mots',aide:'« Bouger plus », « avoir plus de temps pour moi », « oser parler en réunion ».',k:'envie'},
  {t:'court',q:'S — Spécifique : que feras-tu, précisément ?',aide:'« Marcher après le dîner. »',k:'s'},
  {t:'court',q:'M — Mesurable : comment sauras-tu que c\'est fait ?',aide:'« 15 minutes, trois soirs par semaine. »',k:'m'},
  {t:'echelle',q:'A — Atteignable : à quel point te sens-tu capable de le faire ?',aide:'En dessous de 7, rends-le plus petit.',k:'a'},
  {t:'court',q:'R — Pourquoi cela compte pour toi ?',aide:'Relie-le à l\'une de tes valeurs.',k:'r'},
  {t:'court',q:'T — Jusqu\'à quand ?',aide:'« Pendant un mois », « avant les vacances ».',k:'t'},
  {t:'court',q:'Ton objectif, en une phrase',aide:'Il sera ajouté à tes objectifs.',k:'obj'},
  {t:'court',q:'Le tout premier pas, à faire dans les 48 heures',k:'pas'}],
  "Ton objectif est dans ton profil. Si en chemin il se révèle trop grand, ce n\'est pas un échec : découpe-le encore.",'objectif'],
 ['woop','objectifs','WOOP','Souhait, résultat, obstacle, plan.',4,'Contraste mental (Oettingen)',[
  {t:'court',q:'W — Ton souhait pour les jours à venir',aide:'Important pour toi, et possible.',k:'w'},
  {t:'texte',q:'O — Le meilleur résultat',aide:'Imagine-le vraiment : qu\'est-ce que tu ressentirais ?',k:'o'},
  {t:'texte',q:'O — L\'obstacle, en toi',aide:'Pas les autres ni les circonstances : ce qui, en toi, pourrait te freiner. Une émotion, une habitude, une pensée.',k:'obs'},
  {t:'court',q:'P — Ton plan : « Quand [obstacle], alors je… »',k:'plan'}],
  "Ton plan est prêt. Quand l\'obstacle arrivera, tu sauras déjà quoi faire.",'objectif'],
 ['cinqmin','objectifs','Commencer cinq minutes','Pour la tâche qu\'on repousse.',5,'Procrastination (Sirois et Pychyl)',[
  {t:'court',q:'La tâche que tu repousses',k:'tache'},
  {t:'emotions',q:'Ce qu\'elle te fait ressentir',k:'emo'},
  {t:'court',q:'Le tout premier geste',aide:'Si petit qu\'il en devient presque ridicule : ouvrir le fichier, sortir le classeur, écrire une phrase.',k:'geste'},
  {t:'info',q:'Cinq minutes seulement',aide:'Fais ce premier geste pendant cinq minutes. Ensuite, tu as le droit d\'arrêter. Souvent, le plus dur est fait : commencer.'},
  {t:'choix',q:'Comment ça s\'est passé ?',o:['J\'ai continué','J\'ai fait mes cinq minutes et j\'ai arrêté','Je n\'ai pas réussi à commencer'],k:'res'}],
  "Quelle que soit ta réponse, tu as regardé la tâche en face. Si tu n\'as pas pu commencer, ce n\'est pas de la paresse : le premier geste était peut-être encore trop grand. Rends-le plus petit.",'objectif'],
 ['echelle','objectifs','Mon échelle pour oser','Sortir de ma zone de confort, marche par marche.',8,'Exposition progressive (TCC)',[
  {t:'court',q:'Ce que tu aimerais oser',k:'but'},
  {t:'court',q:'La marche la plus facile',aide:'Un peu inconfortable, mais faisable dès maintenant.',k:'m1'},
  {t:'court',q:'Une marche un peu plus haute',k:'m2'},
  {t:'court',q:'Encore une',k:'m3'},
  {t:'court',q:'Le sommet',k:'m4'},
  {t:'court',q:'Quand vas-tu faire la première marche ?',k:'quand'}],
  "Monte à ton rythme. Reste sur une marche jusqu\'à ce qu\'elle devienne plus facile, puis passe à la suivante. Redescendre parfois fait partie du chemin.",'objectif'],
 ['pourquoi','objectifs','Retrouver ma motivation','Quand l\'élan s\'essouffle.',5,'Théorie de l\'autodétermination',[
  {t:'court',q:'Ce sur quoi tu as perdu l\'élan',k:'sujet'},
  {t:'choix',q:'Pourquoi le fais-tu, surtout ?',o:['Parce que ça me plaît','Parce que ça compte vraiment pour moi','Pour éviter de me sentir coupable','Parce qu\'on l\'attend de moi'],k:'raison'},
  {t:'texte',q:'Comment pourrais-tu le rendre un peu plus à toi ?',aide:'Choisir comment ou quand le faire, le relier à une valeur, le rendre plus agréable, le faire avec quelqu\'un.',k:'ajust'},
  {t:'court',q:'Une petite chose qui le rendrait plus agréable',k:'plaisir'}],
  "Les études montrent que la motivation tient mieux quand on agit par choix ou par conviction que par culpabilité. Tu peux transformer un « il faut » en « je choisis ».",'objectif'],
 ['limite','relations','Poser une limite','Dire où tu t\'arrêtes, calmement.',6,'Affirmation de soi',[
  {t:'texte',q:'Ce qui dépasse ta limite',aide:'Les faits : « Ma sœur m\'appelle tous les soirs à 22 h pour parler de ses problèmes. »',k:'sit'},
  {t:'emotions',q:'Ce que tu ressens',k:'emo'},
  {t:'besoins',q:'Le besoin à protéger',k:'besoin'},
  {t:'texte',q:'Ta limite, en « je »',aide:'Elle dit ce que tu feras : « Je ne réponds plus après 21 h. Si tu veux, on peut s\'appeler le mercredi. »',k:'phrase'},
  {t:'texte',q:'Si l\'autre réagit mal, qu\'est-ce que tu te diras ?',aide:'« Sa déception ne veut pas dire que j\'ai tort. »',k:'tenir'}],
  "Une limite posée avec calme protège la relation autant que toi. Il faut souvent la répéter : c\'est normal.",'relation'],
 ['relsit','relations','Analyser une situation relationnelle','Comprendre ce qui s\'est joué entre vous.',8,'TCC et CNV',[
  {t:'texte',q:'Ce qui s\'est passé, les faits',k:'faits'},
  {t:'emotions',q:'Ce que tu as ressenti',k:'emo'},
  {t:'besoins',q:'Ce dont tu avais besoin',k:'besoin'},
  {t:'texte',q:'Ce que l\'autre vivait peut-être',aide:'Une hypothèse, pas une certitude.',k:'autre'},
  {t:'texte',q:'Ta part, et la sienne',aide:'Sans te charger de tout, ni rien.',k:'parts'},
  {t:'multi',q:'Ce que tu pourrais faire maintenant',o:['En reparler calmement','Poser une limite','Réparer, m\'excuser pour ma part','Prendre de la distance un moment','Laisser passer, ce n\'est pas si important','Demander conseil à quelqu\'un'],k:'options'},
  {t:'court',q:'Ce que tu choisis',k:'choix'}],
  "Comprendre une situation ne veut pas dire tout excuser. Ça te permet de choisir ta réponse plutôt que de réagir.",'relation'],
 ['conversation','relations','Préparer une conversation difficile','Pour qu\'elle se passe au mieux.',8,'Communication',[
  {t:'court',q:'Avec qui, et à quel sujet ?',k:'qui'},
  {t:'texte',q:'Ce que tu veux obtenir',aide:'Être entendu{|e} ? Une décision ? Une excuse ? Comprendre ?',k:'but'},
  {t:'texte',q:'Ta première phrase',aide:'Douce et claire : « J\'aimerais te parler de quelque chose qui me tient à cœur. »',k:'debut'},
  {t:'texte',q:'Ce que tu diras, avec des faits et en « je »',k:'message'},
  {t:'texte',q:'Ce que l\'autre risque de répondre, et ta réponse',k:'reponse'},
  {t:'court',q:'Le bon moment et le bon lieu',aide:'Au calme, sans fatigue ni témoin, sans urgence.',k:'moment'},
  {t:'info',q:'Pendant la conversation',aide:'Écoute aussi. Si la tension monte trop, propose une pause : « J\'ai besoin de quelques minutes, on reprend après. » Une conversation réussie n\'est pas forcément un accord : c\'est un échange où chacun a pu parler.'}],
  "Tu es prêt{|e}. Quoi qu\'il arrive, tu auras été honnête et respectueu{x|se}, et c\'est ce qui dépend de toi.",'relation'],
 ['reparer','relations','Réparer après une dispute','Revenir vers l\'autre.',5,'Tentatives de réparation (Gottman)',[
  {t:'texte',q:'La dispute',k:'sit'},
  {t:'texte',q:'Ta part, honnêtement',aide:'Un mot de trop, un ton, un silence.',k:'part'},
  {t:'texte',q:'Ce que tu aimerais lui dire',aide:'« Je suis désolé{|e} d\'avoir crié. Ce que je voulais dire, c\'est que j\'avais besoin d\'aide. »',k:'mots'},
  {t:'court',q:'Un petit geste de réparation',aide:'Un message, un café, un sourire, une main tendue.',k:'geste'}],
  "Réparer ne veut pas dire porter toute la faute. C\'est montrer que la relation compte plus que d\'avoir raison.",'relation'],
 ['appels','relations','Les petits appels','Remarquer quand l\'autre se tourne vers toi.',4,'Observations de Gottman',[
  {t:'info',q:'Les petits appels',aide:'Au quotidien, les proches font de petits appels : « Regarde ce bel oiseau », un soupir, une question banale. On peut se tourner vers eux (répondre, s\'intéresser), s\'en détourner (ignorer) ou réagir contre (agacement). Dans les observations de Gottman, les couples qui durent se tournent beaucoup plus souvent vers l\'autre.'},
  {t:'texte',q:'Un appel que tu as reçu récemment',k:'recu'},
  {t:'choix',q:'Comment y as-tu répondu ?',o:['Je me suis tourné{|e} vers lui ou elle','Je ne l\'ai pas vraiment remarqué','J\'ai répondu avec agacement'],k:'rep'},
  {t:'texte',q:'Un appel que toi, tu fais souvent, et comment tu aimerais qu\'on y réponde',k:'moi'}],
  "Cette semaine, essaie de remarquer trois petits appels et de t\'y tourner, même brièvement.",'relation'],
 ['bilanrel','relations','Le bilan d\'une relation','Observer comment tu te sens, sans étiqueter.',6,'Piste d\'introspection',[
  {t:'court',q:'La relation que tu veux observer',aide:'Un prénom ou un lien : ma collègue, mon frère…',k:'qui'},
  {t:'choix',q:'Après l\'avoir vu{|e}, tu te sens plutôt…',o:['Plus léger{|ère}, ressourcé{|e}','Comme avant','Plus lourd{|e}, fatigué{|e}','Ça dépend beaucoup'],k:'apres'},
  {t:'choix',q:'Peux-tu dire non ou exprimer un désaccord ?',o:['Oui, facilement','Oui, avec un effort','Rarement','Jamais, j\'ai peur de la réaction'],k:'non'},
  {t:'choix',q:'Tes besoins comptent-ils dans cette relation ?',o:['Oui','Parfois','Rarement'],k:'besoins'},
  {t:'texte',q:'Ce que tu aimerais garder, et ce que tu aimerais changer',k:'garder'}],
  "@bilanrel",'relation'],
 ['ressources','epanouir','Mes ressources','Ce qui te fait du bien, à portée de main.',5,'Activation comportementale',[
  {t:'multi',q:'Ce qui te ressource',o:['Marcher dehors','Lire','Écouter de la musique','Cuisiner','Voir des amis','Prendre un bain','Créer, dessiner, écrire','Jardiner','Bouger, danser','Ne rien faire, vraiment','Regarder un bon film','Être avec un animal','Ranger, trier','Apprendre quelque chose','Prier ou méditer','Rire'],k:'liste'},
  {t:'court',q:'D\'autres choses, à toi',k:'autres'},
  {t:'court',q:'Laquelle vas-tu t\'offrir demain, et quand ?',k:'demain'}],
  "Ta liste est dans ton journal. Les jours lourds, quand on ne sait plus ce qui fait du bien, elle est là pour te le rappeler.",'decouverte'],
 ['cercle','epanouir','Ce qui dépend de moi','Les trois cercles du lâcher-prise.',6,'Stoïcisme, ACT',[
  {t:'texte',q:'Ce qui te préoccupe en ce moment',k:'souci'},
  {t:'texte',q:'Ce qui dépend entièrement de toi',aide:'Tes actions, tes choix, ta façon de répondre, ce que tu dis.',k:'controle'},
  {t:'texte',q:'Ce que tu peux influencer, sans le contrôler',aide:'Les décisions des autres, en leur parlant ; une situation, en agissant.',k:'influence'},
  {t:'texte',q:'Ce qui ne dépend pas de toi',aide:'Le passé, les choix des autres, la météo, beaucoup de choses de l\'avenir.',k:'non'},
  {t:'court',q:'Une action, dans le premier cercle',k:'action'},
  {t:'info',q:'Pour le dernier cercle',aide:'Dis-toi doucement : « Je ne peux pas le contrôler. Je le dépose. » Tu peux y repenser plus tard, mais tu n\'as pas à le porter maintenant.'}],
  "Mettre ton énergie là où elle peut agir, c\'est cela, lâcher prise.",'pensee'],
 ['ralentir','epanouir','Ralentir','Faire une chose, une seule, lentement.',5,'Pleine conscience',[
  {t:'choix',q:'Qu\'est-ce que tu vas faire lentement ?',o:['Boire une boisson chaude','Manger une bouchée','Marcher quelques pas','Me laver les mains','Regarder par la fenêtre'],k:'quoi'},
  {t:'info',q:'Fais-le, deux fois plus lentement que d\'habitude',aide:'Remarque les sensations : la température, les textures, les sons, le mouvement. Quand ton esprit part ailleurs, ramène-le doucement, sans te reprocher.'},
  {t:'court',q:'Qu\'as-tu remarqué que tu ne remarques pas d\'habitude ?',k:'remarque'}],
  "Ralentir quelques minutes, c\'est rappeler à ton corps qu\'il n\'y a pas toujours urgence.",'decouverte'],
 ['momentsens','epanouir','Les moments qui ont du sens','Remarquer ce qui compte.',5,'Psychologie du sens (Steger)',[
  {t:'texte',q:'Un moment récent qui t\'a semblé juste, utile ou important',k:'moment'},
  {t:'texte',q:'Qu\'est-ce qui lui donnait du sens ?',aide:'Un lien, une aide apportée, une valeur respectée, de la beauté.',k:'pourquoi'},
  {t:'court',q:'Comment pourrais-tu faire un peu plus de place à cela ?',k:'place'}],
  "Le sens se trouve rarement dans de grandes réponses. Il se cueille dans des moments comme celui-ci.",'decouverte'],
 ['creer','epanouir','Un petit moment créatif','Créer pour le plaisir, pas pour réussir.',10,'Flow (Csikszentmihalyi)',[
  {t:'choix',q:'Qu\'as-tu envie d\'essayer ?',o:['Dessiner ou gribouiller','Écrire quelques lignes','Cuisiner sans recette','Arranger des fleurs ou des objets','Prendre des photos','Chanter ou fredonner','Bricoler, coudre, tricoter'],k:'quoi'},
  {t:'info',q:'Dix minutes, sans juger',aide:'Le but n\'est pas que ce soit beau. Le but est de faire, de te laisser absorber. Si la petite voix critique arrive, remercie-la et continue.'},
  {t:'court',q:'Comment t\'es-tu senti{|e} ?',k:'ressenti'}],
  "Créer, même dix minutes, c\'est un moment où tu n\'es là que pour toi.",'decouverte'],
 ['deconnecter','epanouir','Déconnecter après le travail','Un rituel de passage.',4,'Récupération (Sonnentag)',[
  {t:'texte',q:'Ce qui reste à faire, noté pour demain',aide:'L\'écrire permet souvent de ne plus le porter dans la tête.',k:'demain'},
  {t:'court',q:'Ton geste de fin de journée',aide:'Fermer l\'ordinateur, changer de vêtements, marcher cinq minutes, une musique.',k:'geste'},
  {t:'court',q:'Une chose qui te fera du bien ce soir',k:'soir'}],
  "Chaque jour, ce petit rituel dit à ton esprit : le travail est terminé, place à toi.",'decouverte']);

/* Mises en situation : [id, univers, titre, situation, [[réponse, style, retour]], ce qui peut aussi aider]
   style : passif, agressif, affirme, evite, ecoute */
D.SCENES=[
 ['collegue','relations','La collègue qui te confie son travail',"En fin de journée, ta collègue te dit : « Tu peux finir mon dossier ? Tu es tellement plus rapide que moi. » Tu as déjà beaucoup de travail et tu voulais partir à l\'heure.",[
  ["« Bon… d\'accord, donne. »",'passif',"Tu évites le malaise sur le moment, mais tu sacrifies ton besoin de repos. Si cela se répète, la fatigue et la rancœur s\'installent."],
  ["« Encore ? Tu exagères, débrouille-toi ! »",'agressif',"Ton besoin est légitime, mais le reproche risque de blesser et de créer un conflit inutile."],
  ["« Je ne peux pas ce soir, j\'ai déjà beaucoup à faire. Si c\'est urgent, on peut voir ensemble demain matin ce qui est prioritaire. »",'affirme',"Tu dis non clairement, sans te justifier longuement, et tu proposes une alternative si tu le souhaites. Tu respectes tes limites et la relation."]],
  "Si elle insiste, répète calmement ta phrase, sans ajouter de nouvelles justifications."],
 ['repas','relations','La remarque au repas de famille',"Pendant un repas, un proche lance devant tout le monde : « Toi, de toute façon, tu as toujours été trop sensible. » Tu te sens piqué{|e} au vif.",[
  ["Tu souris et tu changes de sujet, en ruminant toute la soirée.",'evite',"Éviter le conflit protège sur le moment, mais l\'émotion reste. Tu peux en reparler plus tard, en tête à tête."],
  ["« Et toi, tu as toujours été insensible ! »",'agressif',"La riposte est compréhensible, mais elle risque d\'escalader devant tout le monde, et ton message se perd."],
  ["« Ça me blesse quand tu dis ça devant tout le monde. J\'aimerais qu\'on en parle autrement. »",'affirme',"Tu parles de ton ressenti, en « je », sans attaquer. Tu peux aussi choisir de le dire plus tard, en privé, si l\'ambiance ne s\'y prête pas."]],
  "Être sensible n\'est pas un défaut : c\'est une façon de percevoir le monde. Tu n\'as pas à t\'en excuser."],
 ['ami-retard','relations','L\'amie toujours en retard',"Ton amie arrive encore avec 40 minutes de retard, sans avoir prévenu. C\'est la troisième fois ce mois-ci.",[
  ["« C\'est rien, je viens d\'arriver aussi. »",'passif',"Tu préserves l\'ambiance, mais ton besoin de respect et de fiabilité n\'est pas exprimé. Il risque de ressortir plus tard, plus fort."],
  ["« T\'es vraiment incapable d\'être à l\'heure, c\'est insupportable. »",'agressif',"Tu critiques la personne plutôt que le fait. Elle risque de se défendre au lieu de t\'entendre."],
  ["« Quand tu arrives 40 minutes en retard sans prévenir, je me sens peu considéré{|e}. J\'aimerais que tu m\'envoies un message quand tu as du retard. »",'affirme',"Observation, sentiment, besoin, demande : c\'est la structure de la communication non violente. Ta demande est précise et faisable."]],
  "Tu peux aussi ajuster de ton côté : prévoir un lieu où attendre ne te dérange pas, ou donner rendez-vous un peu plus tard."],
 ['couple-ecran','relations','Il ou elle est toujours sur son téléphone',"Le soir, tu racontes ta journée, et ton ou ta partenaire répond « mmh » sans lever les yeux de son téléphone.",[
  ["Tu arrêtes de parler et tu boudes.",'evite',"Ton silence exprime une émotion réelle, mais l\'autre ne sait pas forcément ce qui se passe. Le malentendu risque de grandir."],
  ["« De toute façon, tu ne m\'écoutes jamais. »",'agressif',"« Jamais » est un piège de pensée, et la critique invite à la défensive plutôt qu\'à l\'écoute."],
  ["« J\'aimerais te raconter quelque chose qui compte pour moi. Tu peux poser ton téléphone quelques minutes ? »",'affirme',"Tu fais un appel clair, sans reproche. Tu donnes à l\'autre une chance de se tourner vers toi."]],
  "Selon les observations de Gottman, ce sont ces petits moments de « se tourner vers l\'autre » qui nourrissent une relation au quotidien."],
 ['chef','relations','La critique de ton responsable',"Ton responsable te dit, un peu sèchement : « Ce rapport n\'est pas au niveau. » Tu as travaillé dessus tard le soir.",[
  ["Tu t\'excuses longuement et tu te dis que tu es nul{|le}.",'passif',"Tu transformes une remarque sur un travail en jugement sur toi. Le perfectionnisme et l\'autocritique s\'en nourrissent."],
  ["« Si tu crois que c\'est facile avec tout ce que j\'ai à faire ! »",'agressif',"Ta fatigue est réelle, mais la riposte risque de fermer la discussion."],
  ["« D\'accord. Peux-tu me dire précisément ce qui manque, pour que je l\'améliore ? »",'affirme',"Tu restes sur le fait (le rapport), tu demandes des précisions concrètes. Tu peux ensuite parler de ta charge de travail, à un autre moment."]],
  "Une critique sur ton travail n\'est pas une critique de ta valeur. Tu peux aussi, plus tard, dire comment tu préférerais recevoir les retours."],
 ['demande-aide','relations','Demander de l\'aide',"Tu es épuisé{|e}, et tu aurais besoin qu\'un proche garde les enfants samedi, mais tu n\'oses pas demander.",[
  ["Tu ne demandes rien et tu te débrouilles, une fois de plus.",'passif',"Tu protèges l\'autre d\'un éventuel dérangement, mais tu t\'épuises. Les autres ne peuvent pas deviner ce dont tu as besoin."],
  ["Tu lances : « Évidemment, personne ne pense à m\'aider. »",'agressif',"Le reproche indirect cache une vraie demande, mais l\'autre risque de se sentir accusé plutôt qu\'invité à aider."],
  ["« J\'ai besoin de souffler. Est-ce que tu pourrais garder les enfants samedi après-midi ? Tu peux dire non si ça ne t\'arrange pas. »",'affirme',"Une demande claire, qui laisse l\'autre libre. Beaucoup de gens sont contents d\'aider quand on le leur demande simplement."]],
  "Demander de l\'aide n\'est pas une faiblesse. C\'est faire confiance, et c\'est souvent un cadeau pour la relation."]];
D.STYLES={passif:'S\'effacer',agressif:'Attaquer',affirme:'S\'affirmer',evite:'Éviter',ecoute:'Écouter'};

/* Roue de vie : domaines et pistes */
D.VIE=[['sante','Santé et corps','u:soi'],['travail','Travail ou activité','u:objectifs'],['famille','Famille','u:relations'],['amour','Amour','u:relations'],['amis','Amitiés','u:relations'],['loisirs','Loisirs et plaisirs','ex:ressources'],['repos','Repos','fiche:epa-repos'],['sens','Sens','ex:momentsens']];

D.PARCOURS.push(
 ['soi7','Mieux se connaître','7 jours pour explorer ce qui compte pour toi.','soi','riviere',[
  ['Se connaître sans s\'enfermer',"On commence par une précaution : se connaître, ce n\'est pas se coller une étiquette. C\'est observer, avec curiosité.","L\'effet Barnum : on se reconnaît facilement dans des descriptions vagues. Méfie-toi des tests trop sûrs d\'eux.",['fiche:soi-etiquette','Lire : se connaître sans s\'enfermer'],"Quels mots utiliserais-tu aujourd\'hui pour te décrire ?","Remarque aujourd\'hui un moment où tu as été fidèle à toi-même."],
  ['Ce qui compte vraiment',"Tes valeurs sont ta boussole : elles indiquent une direction, même quand tu ne sais pas où tu vas.","En ACT, une valeur ne s\'atteint jamais : elle se vit, un geste à la fois.",['valeurs','Trier mes valeurs'],"Quelle valeur as-tu été surpris{|e} de garder dans tes cinq premières ?","Fais aujourd\'hui un petit geste pour l\'une de tes valeurs."],
  ['Ce qui te nourrit',"Comme le corps, l\'esprit a des besoins. Quand l\'un d\'eux manque, on se sent vide ou tendu, sans toujours savoir pourquoi.","Les besoins d\'autonomie, de compétence et de lien sont au cœur de la théorie de l\'autodétermination.",['bilan','Mon bilan des besoins'],"Quel besoin est le moins nourri en ce moment ?","Nourris ce besoin d\'une toute petite façon aujourd\'hui."],
  ['Tes forces',"On connaît souvent mieux ses défauts que ses forces. Aujourd\'hui, on rééquilibre.","Utiliser ses forces d\'une façon nouvelle est associé à plus de bien-être.",['forces','Choisir mes forces'],"Laquelle de tes forces sous-estimes-tu ?","Utilise une force d\'une façon nouvelle aujourd\'hui."],
  ['Tes scénarios',"Certaines situations se répètent dans nos vies, comme un chemin qu\'on reprend sans le voir.","La thérapie des schémas décrit ces scénarios qui se forment tôt et se rejouent plus tard.",['ex:schema','Mes scénarios qui se répètent'],"Quel scénario as-tu repéré ? Depuis quand dure-t-il ?","La prochaine fois qu\'il commence, nomme-le simplement : « tiens, le voilà »."],
  ['Tes protections',"Pour ne pas souffrir, on a tous appris à se protéger. Ces protections ont été utiles, et coûtent parfois.","Reconnaître une protection permet de choisir quand on en a encore besoin.",['ex:protections','Mes protections'],"Quelle protection pourrais-tu un peu relâcher, avec les personnes sûres ?","Remercie intérieurement l\'une de tes protections pour ce qu\'elle a fait pour toi."],
  ['Ta carte',"Sept jours d\'exploration. Voici ce que tu as découvert, réuni au même endroit.","Se connaître est un chemin qui ne se termine pas : la carte change avec toi.",['carte','Voir ma carte'],"Qu\'est-ce qui t\'a le plus surpris{|e} sur toi cette semaine ?","Choisis une découverte de la semaine et partage-la avec quelqu\'un de confiance."]]],
 ['relations7','Améliorer ses relations','7 jours pour des liens plus justes.','relations','proches',[
  ['Ma façon de m\'attacher',"Avant de regarder les autres, on regarde comment on se lie, avec douceur.","L\'attachement adulte se décrit sur deux axes : la peur d\'être abandonné{|e} et le besoin de distance.",['fiche:rel-attachement','Lire : les styles d\'attachement'],"Quand quelqu\'un s\'éloigne, qu\'est-ce que tu ressens et que fais-tu ?","Observe aujourd\'hui une réaction que tu as dans une relation, sans la juger."],
  ['Les petits appels',"Les relations se nourrissent moins de grands gestes que de petits moments.","Se tourner vers l\'autre quand il fait un petit appel est au cœur des relations qui durent.",['ex:appels','Les petits appels'],"Qui, autour de toi, fait des appels que tu manques parfois ?","Réponds aujourd\'hui à trois petits appels, même brièvement."],
  ['Mes limites',"Poser une limite, c\'est permettre à la relation de durer sans t\'épuiser.","Une limite parle de ce que tu feras, pas de ce que l\'autre doit faire.",['ex:limite','Poser une limite'],"Où donnes-tu plus que tu ne peux ?","Pose une petite limite aujourd\'hui, avec calme."],
  ['S\'entraîner',"Aujourd\'hui, on s\'entraîne sur des situations du quotidien, sans enjeu.","S\'effacer, attaquer ou s\'affirmer : trois façons de répondre, avec des conséquences différentes.",['scenes','Les mises en situation'],"Quelle situation ressemble le plus à ce que tu vis ?","Repère aujourd\'hui une situation où tu aurais pu t\'affirmer."],
  ['Une situation qui coince',"On prend une situation relationnelle récente et on la démêle.","Comprendre ce que l\'autre vivait ne veut pas dire tout excuser : ça ouvre des options.",['ex:relsit','Analyser une situation relationnelle'],"Qu\'as-tu compris de nouveau sur cette situation ?","Choisis une des options trouvées et fais un premier pas."],
  ['Réparer',"Les relations qui durent ne sont pas sans conflit : elles savent réparer.","Les tentatives de réparation désamorcent les disputes, selon les observations de Gottman.",['ex:reparer','Réparer après une dispute'],"Avec qui aimerais-tu réparer quelque chose ?","Fais un petit geste de réparation, si c\'est possible et sûr pour toi."],
  ['Mes liens',"Une semaine pour regarder tes liens autrement. Lesquels te nourrissent ?","Le soutien social est l\'un des meilleurs appuis de la santé mentale.",['ex:bilanrel','Le bilan d\'une relation'],"Quelle relation aimerais-tu nourrir davantage ?","Envoie un message à quelqu\'un qui te fait du bien."]]],
 ['lacher7','Apprendre à lâcher prise','7 jours pour poser ce qui ne dépend pas de toi.','epanouir','lac',[
  ['Ce qui dépend de moi',"Lâcher prise commence par une question simple : est-ce que cela dépend de moi ?","Distinguer ce qu\'on contrôle, ce qu\'on influence et ce qui ne dépend pas de soi : une idée stoïcienne, reprise par les thérapies d\'acceptation.",['ex:cercle','Ce qui dépend de moi'],"Qu\'est-ce que tu portes qui ne dépend pas de toi ?","Chaque fois que ce souci revient aujourd\'hui, demande-toi : dans quel cercle est-il ?"],
  ['Accueillir',"Lutter contre une émotion la renforce souvent. On essaie de lui faire de la place.","Accueillir n\'est pas se résigner : c\'est arrêter une lutte épuisante.",['ex:accueillir','Accueillir plutôt que lutter'],"Contre quoi luttes-tu le plus en ce moment ?","Quand l\'émotion arrive aujourd\'hui, dis-lui : « tu peux rester »."],
  ['Le « je ne sais pas »',"Vouloir tout prévoir épuise. Accepter un peu d\'incertitude libère.","L\'intolérance à l\'incertitude nourrit l\'inquiétude ; l\'apprivoiser l\'apaise.",['ex:incertitude','Apprivoiser l\'incertitude'],"Quelle incertitude te pèse le plus ?","Laisse une petite chose incertaine aujourd\'hui, sans vérifier."],
  ['Les pensées ne sont pas des ordres',"Une pensée qui tourne n\'a pas besoin d\'être résolue. Elle peut être regardée.","La défusion : avoir une pensée, sans être cette pensée.",['ex:defusion','Prendre de la distance'],"Quelle pensée colle le plus en ce moment ?","Ajoute « j\'ai la pensée que… » devant une pensée difficile aujourd\'hui."],
  ['Assez bien',"Le perfectionnisme empêche souvent de lâcher prise. Aujourd\'hui, on vise « assez bien ».","Ce sont la peur de l\'erreur et l\'autocritique qui pèsent, pas le goût du travail bien fait.",['ex:assezbien','Assez bien'],"Où pourrais-tu accepter que ce ne soit pas parfait ?","Laisse une chose à « assez bien » aujourd\'hui."],
  ['Ralentir',"Lâcher prise, c\'est aussi lâcher l\'urgence. Aujourd\'hui, une chose lentement.","Ralentir permet à l\'esprit de se poser ; la nature y aide.",['ex:ralentir','Ralentir'],"Qu\'est-ce qui te pousse à toujours aller vite ?","Fais une petite marche dehors, lentement."],
  ['Ce que je dépose',"Sept jours pour apprendre à poser certaines choses. Qu\'as-tu pu déposer ?","Lâcher prise est une pratique : on y revient, encore et encore.",['med:act_ciel','Écouter : le ciel et la météo'],"Qu\'as-tu pu déposer cette semaine ?","Écris ce que tu choisis de déposer, et range le papier."]]],
 ['resil14','Développer sa résilience','14 jours pour renforcer tes appuis.','mental','montagne',[
  ['La résilience, c\'est quoi ?',"On commence par une bonne nouvelle : la résilience est plus courante qu\'on ne le croit.","Beaucoup de personnes retrouvent un équilibre après une épreuve, grâce à des appuis ordinaires.",['fiche:men-resil','Lire : la résilience'],"Comment définirais-tu la résilience, avec tes mots ?","Note une chose difficile que tu as déjà surmontée."],
  ['Ce qui t\'a aidé{|e}',"Tu as déjà traversé des choses. Ce qui t\'a aidé{|e} est encore là.","Se rappeler ses ressources passées renforce le sentiment de pouvoir faire face.",['ex:traverse','Ce qui m\'a aidé{|e} à traverser'],"Quel appui oublies-tu souvent ?","Utilise aujourd\'hui l\'un de ces appuis."],
  ['Tes forces',"La résilience s\'appuie sur ce que tu as déjà en toi.","Les forces de caractère sont des ressources pour faire face.",['forces','Mes forces'],"Laquelle de tes forces t\'aide le plus dans les moments durs ?","Mets cette force en action aujourd\'hui."],
  ['Tes liens',"On n\'est pas résilient seul : les autres sont l\'un de nos plus grands appuis.","Le soutien social est l\'un des facteurs de résilience les plus constants dans les études.",['ex:bilanrel','Le bilan d\'une relation'],"Sur qui peux-tu compter ?","Prends des nouvelles d\'une personne qui compte pour toi."],
  ['Changer de regard',"Les événements nous touchent aussi par la façon dont on les lit.","La réévaluation cognitive est associée à un meilleur bien-être que la suppression des émotions.",['ex:regard','Changer de regard'],"Quelle situation pourrais-tu regarder autrement ?","Cherche, aujourd\'hui, une autre lecture d\'un petit tracas."],
  ['Les pensées qui piègent',"Dans les moments durs, l\'esprit généralise et dramatise. On apprend à le repérer.","Les pièges de pensée sont plus fréquents quand on est fatigué{|e} ou stressé{|e}.",['ex:pieges','Repérer le piège'],"Quel piège revient le plus chez toi ?","Repère un piège aujourd\'hui et nomme-le."],
  ['Prendre soin de son corps',"La résilience passe aussi par le corps : sommeil, mouvement, repos.","Le repos véritable demande du détachement mental, pas seulement un arrêt.",['fiche:epa-repos','Lire : se reposer vraiment'],"Qu\'est-ce qui te repose vraiment ?","Offre-toi un vrai temps de repos aujourd\'hui."],
  ['Ce qui va bien',"Remarquer ce qui va n\'est pas nier ce qui ne va pas : c\'est rééquilibrer.","La gratitude a des effets modestes mais réels sur le bien-être.",['ex:troisbonnes','Trois bonnes choses'],"Qu\'est-ce qui t\'a surpris{|e} en cherchant les bonnes choses ?","Ce soir, note trois choses qui se sont bien passées."],
  ['Le sens',"Le sens aide à traverser : savoir pourquoi on tient.","Avoir le sentiment que sa vie compte est associé à plus de bien-être.",['ex:momentsens','Les moments qui ont du sens'],"Qu\'est-ce qui donne du sens à tes journées ?","Fais une chose qui a du sens pour toi aujourd\'hui."],
  ['L\'incertitude',"La vie comporte une part d\'imprévu. La résilience, c\'est aussi faire avec.","Apprivoiser l\'incertitude réduit l\'inquiétude.",['ex:incertitude','Apprivoiser l\'incertitude'],"Quelle incertitude pourrais-tu accepter un peu plus ?","Fais une petite expérience avec l\'incertitude."],
  ['La bienveillance envers soi',"Dans les moments durs, la façon dont on se parle compte énormément.","L\'auto-compassion est associée à plus de persévérance après un échec.",['ex:pausecomp','La pause de bienveillance'],"Comment te parles-tu quand ça va mal ?","Fais la pause de bienveillance une fois aujourd\'hui."],
  ['Tes ressources',"Faire la liste de ce qui te ressource, pour les jours où on l\'oublie.","L\'activation comportementale : agir d\'abord, l\'envie suit souvent.",['ex:ressources','Mes ressources'],"Quelle ressource as-tu un peu oubliée ?","Offre-toi l\'une de tes ressources aujourd\'hui."],
  ['Ton équilibre',"On prend du recul sur l\'ensemble de ta vie, domaine par domaine.","L\'équilibre n\'est pas la perfection partout : c\'est savoir où mettre un peu d\'attention.",['rouevie','Ma roue de vie'],"Quel domaine aimerais-tu nourrir un peu ?","Fais un petit pas dans ce domaine."],
  ['Ton avenir',"Quatorze jours pour renforcer tes appuis. On regarde maintenant vers l\'avant.","L\'optimisme réaliste espère, et prévoit les obstacles.",['ex:meilleurmoi','Mon meilleur moi possible'],"Qu\'est-ce qui t\'aide le plus à tenir, aujourd\'hui ?","Mets ton appui préféré dans ton kit de secours."]]]);
})(window.ELYRA_GRANDIR);
