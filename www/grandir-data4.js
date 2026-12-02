/* ELYRA — Grandir, étape 4 : Blessures du passé (univers prudent) et parcours de 30 jours.
   Principes : rien n\'est imposé, chaque exercice peut s\'arrêter, un retour au calme est toujours proposé,
   et l\'on oriente vers un professionnel quand c\'est utile. Accords : {masculin|féminin}. */
(function(D){if(!D)return;
for(const u of D.U)if(u[0]==='blessures')u[6]=true;
D.INTRO.blessures="Notre histoire laisse des traces : des peurs, des réflexes, des besoins restés sans réponse. Cet univers t\'aide à les comprendre avec douceur, à ton rythme. Il ne te demandera jamais de revivre ce qui fait mal, et il ne remplace pas l\'accompagnement d\'un professionnel quand la douleur est profonde.";

/* Message d\'accueil de l\'univers (affiché tant que la personne n\'a pas choisi d\'entrer) */
D.BL_SEUIL=["Avant d\'entrer",
 "Ici, on parle de choses qui peuvent toucher en profondeur. Quelques repères :",
 ["Tu vas à ton rythme. Tu peux t\'arrêter à tout moment, sans rien finir.",
  "Aucun exercice ne te demande de raconter ou de revivre un événement douloureux.",
  "Si une émotion devient trop forte, le bouton « Revenir ici » t\'aide à retrouver le présent.",
  "Si tu as vécu des événements traumatisants, ou si des souvenirs envahissants, des cauchemars ou une détresse forte reviennent, un professionnel peut vraiment t\'aider. Ce n\'est pas un échec : c\'est prendre soin de toi."]];

D.FICHES.push(
 ['bl-avant','blessures','À ton rythme',"Explorer son histoire sans se mettre en danger.",[
  ['L\'approche',"Le psychiatre Daniel Siegel parle de « fenêtre de tolérance » : la zone dans laquelle on peut ressentir des émotions, même fortes, tout en restant capable de penser et de se sentir en sécurité. Au-dessus, on est submergé (panique, colère, agitation) ; en dessous, on se coupe (vide, engourdissement, sentiment d\'être loin). Explorer son passé n\'est utile que si l\'on reste dans cette fenêtre."],
  ['Ce que ça change',"Si tu sens que tu sors de ta fenêtre, ce n\'est pas le moment de continuer. Reviens d\'abord au présent : tes pieds sur le sol, cinq choses que tu vois, ta respiration. Le reste peut attendre."],
  ['Quand se faire aider',"Les recommandations internationales (OMS, NICE) indiquent, pour les traumatismes, des thérapies spécifiques comme la TCC centrée sur le trauma ou l\'EMDR, menées par des professionnels formés. Elles sont efficaces : beaucoup de personnes en sortent soulagées."]],
  ['Siegel DJ (1999). The Developing Mind. Guilford Press.','World Health Organization (2013). Guidelines for the management of conditions specifically related to stress.','NICE (2018). Post-traumatic stress disorder (NG116).']],
 ['bl-attachement','blessures','Les blessures d\'attachement',"Quand les premiers liens laissent des traces.",[
  ['Ce que dit la recherche',"La théorie de l\'attachement montre que l\'enfant a besoin de figures fiables pour se sentir en sécurité et explorer le monde. Quand ces liens ont été instables, imprévisibles ou froids, on peut garder à l\'âge adulte une peur de l\'abandon, une difficulté à faire confiance, ou un réflexe de tout gérer seul{|e}. De grandes études montrent aussi que les expériences difficiles de l\'enfance sont associées à plus de difficultés plus tard."],
  ['Ce qui est important',"Associé ne veut pas dire condamné. Beaucoup de personnes ayant vécu une enfance difficile vont bien, grâce à des relations réparatrices, à leur propre travail, à une thérapie. Les liens sécurisants vécus à l\'âge adulte (amitiés, couple, thérapeute) peuvent modifier en profondeur la façon dont on s\'attache."],
  ['Piste d\'introspection',"Quand tu te sens abandonné{|e} ou rejeté{|e} aujourd\'hui, est-ce que l\'intensité de ce que tu ressens te semble appartenir à maintenant, ou à plus tôt ?"]],
  ['Bowlby J (1988). A Secure Base. Basic Books.','Felitti VJ et al. (1998). Relationship of childhood abuse and household dysfunction to many of the leading causes of death in adults. American Journal of Preventive Medicine, 14(4), 245-258.']],
 ['bl-schemas','blessures','Abandon, rejet, peur de décevoir',"Ce que la thérapie des schémas en dit.",[
  ['L\'approche',"Le psychologue Jeffrey Young a décrit des « schémas » : des thèmes qui se forment quand des besoins de l\'enfance ne sont pas comblés, et qui se réactivent plus tard. Par exemple : la peur d\'être abandonné{|e}, le sentiment d\'être de trop ou rejeté{|e}, le besoin d\'approbation, le sacrifice de soi (s\'occuper des autres en s\'oubliant), les exigences très élevées envers soi."],
  ['Ce que ça change',"Reconnaître un schéma, c\'est comprendre pourquoi certaines situations te touchent si fort. Une réponse tardive à un message peut réveiller une vieille peur d\'abandon, bien plus grande que la situation. Le schéma n\'est pas toi : c\'est une blessure qui cherche encore à te protéger."],
  ['Prudence',"Ces schémas ne sont pas des diagnostics. Les identifier avec précision demande un travail avec un professionnel formé à cette approche."]],
  ['Young JE, Klosko JS, Weishaar ME (2003). Schema Therapy: A Practitioner\'s Guide. Guilford Press.']],
 ['bl-protection','blessures','Nos réactions de protection',"Quand le corps se souvient.",[
  ['Ce que dit la recherche',"Face à une menace, le corps a des réponses automatiques : se défendre, fuir, ou se figer. Ces réponses peuvent se déclencher, des années plus tard, devant des situations qui rappellent le passé, même vaguement : un ton de voix, une odeur, un regard. On réagit alors avec la force d\'autrefois, sans toujours comprendre pourquoi."],
  ['Ce que ça change',"Ces réactions ne sont pas des faiblesses : elles t\'ont protégé{|e}. Les reconnaître permet de te dire « mon corps croit que c\'est comme avant ; mais aujourd\'hui, je suis adulte, et j\'ai des ressources ». Le retour au présent (ancrage) les apaise souvent."],
  ['Exercice',"Quand une réaction te semble disproportionnée, demande-toi doucement : « Quel âge je me sens, là, maintenant ? »"]],[]],
 ['bl-histoire','blessures','La relation à son histoire',"Ce qui compte, c\'est le sens qu\'on en fait.",[
  ['Ce que dit la recherche',"Les chercheurs sur l\'attachement ont remarqué un point frappant : ce qui prédit le mieux la sécurité qu\'un adulte transmet à ses propres enfants n\'est pas d\'avoir eu une enfance parfaite, mais d\'avoir pu donner un sens cohérent à son histoire, y compris aux moments difficiles. On peut donc changer sa relation à son passé, même si le passé, lui, ne change pas."],
  ['Ce que ça change',"Il ne s\'agit pas d\'excuser ce qui t\'a fait du mal, ni de tout pardonner. Il s\'agit de comprendre, de reconnaître ce que tu as vécu, et de voir aussi ce que tu as construit malgré tout."],
  ['Piste d\'introspection',"Si ta vie était un livre, quel titre aurait le chapitre que tu vis en ce moment ?"]],
  ['Main M, Kaplan N, Cassidy J (1985). Security in infancy, childhood, and adulthood: a move to the level of representation. Monographs of the Society for Research in Child Development, 50(1-2), 66-104.']],
 ['bl-aide','blessures','Vers qui se tourner',"Se faire aider, en Belgique.",[
  ['Quand',"Parler à un professionnel est une bonne idée si des souvenirs reviennent sans que tu le veuilles, si tu fais des cauchemars, si tu évites beaucoup de choses, si tu te sens souvent coupé{|e} de toi ou des autres, ou si la douleur prend trop de place dans ta vie."],
  ['Vers qui',"Ton médecin traitant peut t\'écouter et t\'orienter. Chez un psychologue conventionné de première ligne, la première séance ne te coûte rien et les suivantes environ 11 € (4 € avec l\'intervention majorée). Ta mutualité peut t\'aider à en trouver un."],
  ['Écoute, gratuite et anonyme',"Télé-Accueil : 107, 24 h/24. Centre de Prévention du Suicide : 0800 32 123, 24 h/24. Écoute Violences Conjugales : 0800 30 030. Violences sexuelles : SOS Viol, 0800 98 100. Médecin de garde : 1733. En cas de danger immédiat : 112."]],[]]);

D.EX.push(
 ['ancrage','blessures','Revenir ici','Retrouver le présent quand une émotion submerge.',3,'Ancrage (stabilisation)',[
  {t:'info',q:'Tes pieds',aide:'Pose tes pieds bien à plat. Sens le sol sous toi. Appuie un peu, comme pour t\'enraciner. Tu es ici.'},
  {t:'info',q:'Cinq choses que tu vois',aide:'Nomme-les, lentement, à voix basse si tu peux. Une couleur, un objet, une lumière.'},
  {t:'info',q:'Quatre choses que tu entends, trois que tu touches',aide:'Le bruit de la pièce, ta respiration. Le tissu de tes vêtements, la chaise, tes mains.'},
  {t:'info',q:'Où et quand',aide:'Dis-toi : « Je m\'appelle…, nous sommes le…, je suis à… Je suis adulte. C\'était avant ; maintenant, je suis ici. »'},
  {t:'echelle',q:'Comment te sens-tu maintenant ?',aide:'0 : très mal, 10 : calme.',k:'apres'}],
  "Tu peux refaire cet exercice autant de fois que nécessaire. Si la détresse reste très forte, parle à quelqu\'un : Télé-Accueil 107, ou le 112 en cas de danger.",'emotion'],
 ['lieusur','blessures','Mon lieu sûr','Un refuge intérieur, à toi.',8,'Stabilisation (imagerie)',[
  {t:'info',q:'Avant de commencer',aide:'Tu vas imaginer un lieu où tu te sens en sécurité. Il peut être réel ou inventé. Si aucun lieu ne vient, ou si un souvenir difficile arrive, ouvre les yeux et reviens à la pièce : ce n\'est pas grave, on peut essayer un autre jour.'},
  {t:'court',q:'Ton lieu',aide:'Une plage, une cabane, un jardin, une pièce chaleureuse…',k:'lieu'},
  {t:'texte',q:'Ce que tu y vois, entends, sens',aide:'Les couleurs, les sons, la température, les odeurs.',k:'sens'},
  {t:'court',q:'Ce qui le rend sûr',aide:'Une porte que toi seul{|e} peux ouvrir, une présence bienveillante, une lumière.',k:'sur'},
  {t:'court',q:'Un geste ou un mot pour y revenir',aide:'Poser une main sur ton cœur, un mot comme « refuge ».',k:'geste'}],
  "Ton lieu sûr est noté dans ton journal. Plus tu y retournes dans les moments calmes, plus il sera facile d\'y aller dans les moments difficiles.",'decouverte'],
 ['reveil','blessures','Quand une vieille blessure se réveille','Distinguer maintenant et avant.',6,'Thérapie des schémas, TCC',[
  {t:'info',q:'Tu peux t\'arrêter à tout moment',aide:'Si l\'émotion est très forte, commence par « Revenir ici ». Cet exercice se fait quand tu es un peu redescendu{|e}.'},
  {t:'texte',q:'Ce qui s\'est passé aujourd\'hui',aide:'Les faits, simplement.',k:'faits'},
  {t:'emotions',q:'Ce que tu as ressenti',k:'emo'},
  {t:'echelle',q:'À quel point la force de ta réaction correspond à la situation d\'aujourd\'hui ?',aide:'0 : elle vient presque entièrement d\'avant. 10 : elle correspond tout à fait à maintenant.',k:'part'},
  {t:'texte',q:'Si elle vient en partie d\'avant, de quelle peur s\'agit-il ?',aide:'Être abandonné{|e}, rejeté{|e}, pas à la hauteur, ne pas compter… Tu n\'as pas à raconter de souvenir.',k:'peur'},
  {t:'texte',q:'De quoi aurais-tu besoin, là, maintenant ?',k:'besoin'},
  {t:'texte',q:'Ce que tu peux te dire, comme un{|e} adulte bienveillant{|e} le dirait',aide:'« Je comprends que ça te fasse peur. Aujourd\'hui, je suis là. »',k:'phrase'}],
  "Reconnaître qu\'une émotion vient en partie d\'avant ne la rend pas fausse. Ça te permet de prendre soin de la blessure, plutôt que de tout attribuer à la situation présente.",'emotion'],
 ['besoinsavant','blessures','Ce dont j\'avais besoin','Et ce que je peux m\'offrir aujourd\'hui.',6,'Thérapie des schémas (douceur envers soi)',[
  {t:'info',q:'Doucement',aide:'Cet exercice ne demande aucun souvenir précis. Si quelque chose devient lourd, arrête-toi et fais « Revenir ici ».'},
  {t:'besoins',q:'Quand tu étais plus jeune, de quoi aurais-tu eu besoin davantage ?',k:'besoins'},
  {t:'texte',q:'Comment ce manque se fait-il encore sentir aujourd\'hui ?',k:'aujourdhui'},
  {t:'texte',q:'Comment peux-tu t\'offrir un peu de ce besoin, maintenant ?',aide:'Te rassurer, te reposer, te féliciter, demander du soutien, t\'autoriser du plaisir.',k:'offrir'},
  {t:'texte',q:'Qui, autour de toi, peut aussi t\'en offrir ?',k:'qui'}],
  "Tu ne peux pas changer ce qui a manqué. Mais tu peux, aujourd\'hui, devenir pour toi une présence plus attentive.",'decouverte'],
 ['lettre','blessures','Une lettre à l\'enfant que j\'étais','Des mots de douceur.',10,'Auto-compassion',[
  {t:'info',q:'Seulement si tu en as envie',aide:'Tu vas écrire à l\'enfant que tu as été, comme un adulte bienveillant le ferait. Si cela réveille trop de choses, tu peux t\'arrêter, et revenir plus tard, ou jamais : c\'est ton choix.'},
  {t:'court',q:'À quel âge veux-tu écrire ?',k:'age'},
  {t:'texte',q:'Ta lettre',aide:'Ce que tu aimerais qu\'il ou elle sache. Ce qu\'il ou elle n\'a peut-être pas entendu. Ce que tu admires chez lui ou chez elle.',k:'lettre'},
  {t:'echelle',q:'Comment te sens-tu maintenant ?',aide:'0 : très mal, 10 : apaisé{|e}.',k:'apres'}],
  "Prends un moment pour toi après cet exercice : une boisson chaude, une marche, une personne de confiance. Si tu te sens remué{|e}, c\'est normal ; si c\'est trop lourd, parles-en.",'souvenir'],
 ['chapitres','blessures','Mon histoire en chapitres','Prendre du recul sur son chemin.',10,'Approche narrative',[
  {t:'info',q:'Sans entrer dans les détails',aide:'Tu vas découper ta vie en grands chapitres, avec seulement un titre pour chacun. Pas besoin de raconter ce qui s\'y est passé.'},
  {t:'texte',q:'Les titres de tes chapitres',aide:'Par exemple : « La maison aux volets bleus », « Les années où j\'ai tenu », « Le départ ».',k:'titres'},
  {t:'texte',q:'Ce que tu as appris ou construit, au fil de ces chapitres',aide:'Des forces, des personnes, des valeurs.',k:'appris'},
  {t:'court',q:'Le titre du chapitre que tu vis maintenant',k:'maintenant'},
  {t:'court',q:'Le titre que tu aimerais donner au prochain',k:'prochain'}],
  "Ton histoire ne se résume pas à ce qui t\'a blessé{|e}. Elle contient aussi tout ce que tu as traversé, appris et construit.",'souvenir'],
 ['decevoir','blessures','La peur de décevoir','Les attentes de qui ?',6,'TCC, thérapie des schémas',[
  {t:'texte',q:'Une situation où tu as peur de décevoir',k:'sit'},
  {t:'court',q:'Qui crains-tu de décevoir ?',k:'qui'},
  {t:'texte',q:'Ce qu\'il ou elle attend vraiment, si tu le lui demandais',aide:'Est-ce une attente réelle, ou celle que tu imagines ?',k:'attente'},
  {t:'texte',q:'Et si tu le ou la décevais un peu, que se passerait-il vraiment ?',k:'si'},
  {t:'texte',q:'D\'où vient, à ton avis, cette peur de décevoir ?',aide:'Tu n\'as pas à entrer dans les détails.',k:'origine'},
  {t:'court',q:'Ce que tu choisis de faire',k:'choix'}],
  "Décevoir quelqu\'un n\'est pas la même chose que perdre son affection. Les relations solides supportent les petites déceptions.",'pensee'],
 ['abandon','blessures','Quand j\'ai peur d\'être abandonné{|e}','Apaiser la peur, sans tout attendre de l\'autre.',6,'Attachement, auto-apaisement',[
  {t:'texte',q:'Ce qui a déclenché la peur',aide:'Un message sans réponse, un ton plus froid, une absence.',k:'declencheur'},
  {t:'texte',q:'Ce que ta peur te raconte',aide:'« Il ne m\'aime plus », « elle va partir ».',k:'histoire'},
  {t:'texte',q:'Les faits, et les autres explications possibles',aide:'Il est peut-être occupé, fatigué, préoccupé par autre chose.',k:'faits'},
  {t:'texte',q:'Ce qui te rassure, en toi et autour de toi',aide:'Les preuves de lien, les personnes sur qui tu peux compter, ce que tu sais faire pour toi.',k:'rassure'},
  {t:'court',q:'Une chose pour prendre soin de toi en attendant',k:'soin'}],
  "La peur de l\'abandon cherche une réponse immédiate. Te rassurer toi-même d\'abord te permet ensuite de parler à l\'autre plus calmement.",'emotion']);

/* Le parcours de 30 jours */
D.PARCOURS.push(
 ['soin30','30 jours pour prendre soin de soi','Un mois pour se comprendre, s\'apaiser, s\'affirmer et s\'épanouir.','epanouir','montgolfiere',[
  ['Un mois pour toi',"Pendant trente jours, tu vas explorer un peu de chaque univers de Grandir. Pas de pression : une journée peut se faire en dix minutes, et tu peux en sauter.","Les petits changements réguliers transforment plus durablement que les grandes résolutions.",['profil','Choisir mes thèmes'],"Qu\'aimerais-tu qu\'il ait changé, même un peu, dans un mois ?","Note ton intention pour ce mois dans ton journal."],
  ['Le point de départ',"On commence par une photo de ta vie aujourd\'hui, domaine par domaine. Juste pour voir.","Une photo n\'est pas un jugement : elle sert de repère pour remarquer le chemin.",['rouevie','Ma roue de vie'],"Quel domaine t\'a surpris{|e} ?","Choisis un domaine que tu aimerais nourrir ce mois-ci."],
  ['Tes besoins du moment',"Avant de vouloir changer quoi que ce soit, on regarde ce qui te nourrit et ce qui manque.","Autonomie, compétence et lien : trois besoins dont la satisfaction est associée au bien-être.",['bilan','Mon bilan des besoins'],"Quel besoin aimerais-tu mieux nourrir ?","Fais une petite chose pour ce besoin aujourd\'hui."],
  ['Ta boussole',"Tes valeurs guideront les choix de ce mois.","Vivre selon ses valeurs nourrit le sentiment que sa vie a du sens.",['valeurs','Mes valeurs'],"Quelle valeur veux-tu honorer davantage ?","Un geste pour cette valeur, aujourd\'hui."],
  ['Ce qui est fort en toi',"On s\'appuiera sur tes forces tout au long du mois.","S\'appuyer sur ses forces est souvent plus efficace que de lutter contre ses faiblesses.",['forces','Mes forces'],"Quelle force pourrais-tu utiliser davantage ?","Utilise cette force d\'une façon nouvelle."],
  ['Une petite habitude',"Ce mois-ci, une seule petite habitude, accrochée à un moment que tu vis déjà.","Une habitude met en moyenne deux mois à s\'installer ; rater un jour n\'y change presque rien.",['habitudes','Mes habitudes'],"Quel moment de ta journée pourrait servir de repère ?","Fais ta petite habitude pour la première fois."],
  ['Ta première semaine',"Une semaine déjà. On s\'arrête un instant pour regarder.","Remarquer ses progrès, même petits, entretient la motivation.",['journal','Relire mon journal'],"Qu\'as-tu remarqué sur toi cette semaine ?","Félicite-toi pour une chose précise."],
  ['Ce que je ressens',"Deuxième semaine : les émotions. On commence par les nommer.","Plus on distingue finement ses émotions, mieux on les régule, en moyenne.",['roue','La roue des émotions'],"Quelle émotion a été la plus présente cette semaine ?","Nomme une émotion avec deux mots précis aujourd\'hui."],
  ['Le message de l\'émotion',"Chaque émotion apporte une information. Aujourd\'hui, on l\'écoute.","Derrière une émotion désagréable, il y a souvent un besoin peu nourri.",['ex:besoinsemo','Mes besoins émotionnels'],"Que te disait ton émotion la plus forte de la semaine ?","Réponds au besoin qu\'elle signalait, même un peu."],
  ['Quand ça monte',"On prépare une réponse pour les moments où l\'émotion monte trop vite.","Quelques secondes de pause changent souvent tout ce qui suit.",['ex:stop','STOP'],"Dans quelles situations ton émotion monte-t-elle très vite ?","Utilise STOP une fois aujourd\'hui."],
  ['Une situation démêlée',"On prend une situation récente et on sépare calmement les fils.","Faits, pensées, émotions, besoins : les séparer aide à choisir sa réponse.",['ex:analyse','Analyser une situation'],"Qu\'est-ce qui était un fait, et qu\'est-ce qui était une interprétation ?","Avant de réagir aujourd\'hui, cherche d\'abord les faits."],
  ['Le corps qui parle',"Les émotions vivent aussi dans le corps. Aujourd\'hui, on les écoute là.","L\'étiquetage et l\'attention aux sensations aident à traverser l\'émotion.",['ex:vague','Surfer la vague'],"Où ressens-tu le plus souvent tes émotions ?","Fais une pause de deux minutes pour écouter ton corps."],
  ['Plus de douceur',"La façon dont tu te parles influence ce que tu ressens. On essaie un ton plus doux.","L\'auto-compassion est associée à moins d\'anxiété et plus de persévérance.",['ex:pausecomp','La pause de bienveillance'],"Comment t\'es-tu parlé cette semaine ?","Remplace une critique par une phrase bienveillante."],
  ['Deux semaines',"La moitié du chemin. Qu\'est-ce qui a bougé ?","Les changements sont souvent plus visibles pour les autres que pour soi.",['ex:troisbonnes','Trois bonnes choses'],"Qu\'est-ce qui va un peu mieux qu\'il y a deux semaines ?","Partage une bonne nouvelle avec quelqu\'un."],
  ['Ta voix intérieure',"Troisième semaine : la confiance et les liens. On commence par ta voix intérieure.","La voix critique cherche à protéger, mais elle paralyse plus qu\'elle n\'aide.",['ex:critique','Répondre à ma voix critique'],"Que voudrais-tu que ta voix intérieure te dise plus souvent ?","Écris cette phrase et garde-la sur toi."],
  ['Oser un peu',"La confiance grandit en agissant, par petits défis.","L\'effet projecteur : les autres nous remarquent bien moins qu\'on le croit.",['defis','Mes défis'],"Quel défi te tente, tout en te faisant un peu peur ?","Relève un défi aujourd\'hui."],
  ['Dire non',"S\'affirmer commence souvent par un petit non.","Un refus clair et court est souvent mieux reçu qu\'une longue justification.",['ex:direnon','Dire non'],"À quoi dis-tu oui alors que tu penses non ?","Dis un petit non aujourd\'hui."],
  ['Tes limites',"Poser une limite protège la relation autant que toi.","Une limite parle de ce que tu feras, pas de ce que l\'autre doit faire.",['ex:limite','Poser une limite'],"Dans quelle relation aimerais-tu poser une limite ?","Pose une petite limite, avec calme."],
  ['Dire ce dont j\'ai besoin',"Les autres ne peuvent pas deviner. Aujourd\'hui, une demande claire.","Observation, sentiment, besoin, demande : la structure de la communication non violente.",['ex:cnv','Dire les choses sans blesser'],"Quel besoin n\'as-tu jamais exprimé à un proche ?","Fais une demande claire à quelqu\'un."],
  ['Les petits appels',"Les liens se nourrissent de petits moments. On les remarque aujourd\'hui.","Se tourner vers l\'autre quand il fait un petit appel nourrit la relation au quotidien.",['ex:appels','Les petits appels'],"Qui t\'adresse des petits appels que tu manques parfois ?","Réponds à trois petits appels aujourd\'hui."],
  ['Trois semaines',"Trois semaines de travail sur toi. C\'est beaucoup.","La confiance se construit par la répétition de petites preuves.",['ex:reussites','Mes réussites du jour'],"De quoi es-tu le plus fi{er|ère} cette semaine ?","Raconte une réussite sans la minimiser."],
  ['Ce qui dépend de toi',"Dernière semaine : l\'épanouissement. On commence par lâcher ce qui ne dépend pas de toi.","Mettre son énergie là où elle peut agir libère de la place.",['ex:cercle','Ce qui dépend de moi'],"Qu\'as-tu pu déposer ?","Choisis une action dans ton premier cercle."],
  ['Tes ressources',"On fait la liste de ce qui te fait du bien, pour les jours où on l\'oublie.","Agir d\'abord, l\'envie suit souvent : c\'est le principe de l\'activation comportementale.",['ex:ressources','Mes ressources'],"Quelle ressource as-tu oubliée depuis longtemps ?","Offre-toi l\'une de tes ressources."],
  ['Ralentir',"Aujourd\'hui, une chose lentement. Juste une.","Ralentir et passer du temps dehors sont associés à moins de ruminations.",['ex:ralentir','Ralentir'],"Qu\'est-ce qui t\'empêche de ralentir ?","Fais une petite marche, lentement."],
  ['Créer',"Dix minutes pour créer, sans chercher à réussir.","Le flow : ces moments d\'absorption sont parmi les plus satisfaisants.",['ex:creer','Un petit moment créatif'],"Qu\'as-tu ressenti en créant ?","Garde ce que tu as créé, ou offre-le."],
  ['Le sens',"Le sens se cueille dans des moments ordinaires. On les cherche aujourd\'hui.","Avoir le sentiment que sa vie compte est associé au bien-être.",['ex:momentsens','Les moments qui ont du sens'],"Quel moment récent t\'a semblé juste ?","Fais une chose qui a du sens pour toi."],
  ['Savourer',"On apprend à faire durer les bons moments.","Savourer et partager prolonge les émotions agréables.",['ex:savourer','Savourer'],"Quel bon moment aimerais-tu revivre ?","Partage un bon moment avec quelqu\'un."],
  ['L\'avenir',"On regarde vers l\'avant, avec espoir et réalisme.","Imaginer son meilleur moi possible améliore l\'humeur, dans plusieurs études.",['ex:meilleurmoi','Mon meilleur moi possible'],"Quel premier pas mène vers cet avenir ?","Fais ce premier pas."],
  ['Le chemin parcouru',"Avant-dernier jour. On refait la photo du début.","Comparer deux photos montre le chemin, même quand on ne le sent pas.",['rouevie','Refaire ma roue de vie'],"Qu\'est-ce qui a changé depuis le jour 2 ?","Remercie-toi pour le temps que tu t\'es accordé."],
  ['Et maintenant',"Trente jours. Ce n\'est pas une fin : c\'est une façon de prendre soin de toi que tu peux garder.","Le changement durable tient aux petites habitudes qu\'on garde après le programme.",['carte','Ma carte'],"Qu\'emportes-tu de ce mois ?","Choisis ce que tu gardes : une habitude, un exercice, un parcours pour la suite."]]]);
})(window.ELYRA_GRANDIR);
