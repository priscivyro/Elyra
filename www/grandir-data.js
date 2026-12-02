/* ELYRA — Grandir (développement personnel) : contenus.
   Trois sortes de contenus, toujours étiquetées :
   - « Ce que dit la recherche » (sci) : des connaissances publiées, avec leurs sources ;
   - « Exercice » : une pratique issue d\'une approche reconnue (TCC, ACT, TCD, pleine conscience, CNV, psychologie positive) ;
   - « Piste d\'introspection » : des questions pour réfléchir, sans valeur de mesure.
   Aucun questionnaire ici n\'est un test psychologique validé ni un diagnostic.
   Accords : {masculin|féminin} et {e}. */
window.ELYRA_GRANDIR=(function(){

/* Les 8 univers : [id, titre, sous-titre, photo, couleur, icône, prêt ?] */
const U=[
 ['soi','Mieux se connaître','Valeurs, forces, besoins, schémas','riviere','#7FA8B8','boussole',true],
 ['confiance','Confiance et estime de soi','S\'affirmer, s\'accepter, dire non','force','#C7A56A','etoile',false],
 ['blessures','Blessures du passé','Comprendre son histoire, en douceur','refuge','#B89BA6','feuille',false],
 ['emotions','Intelligence émotionnelle','Reconnaître, comprendre, apaiser','emotion','#9C8FC9','coeur',true],
 ['objectifs','Objectifs et habitudes','Avancer pas à pas','montagne','#8DB48E','cible',false],
 ['relations','Relations et attachement','Liens, limites, communication','proches','#D08A7E','liens',false],
 ['mental','Mental et psychologie positive','Pensées, résilience, gratitude','bibliotheque','#7F86B8','pensee',false],
 ['epanouir','Épanouissement','Sens, plaisirs simples, équilibre','jardin','#B5A36A','soleil',false]];

/* Intro de chaque univers ; pour ceux qui arrivent, ce qu\'ils contiendront et ce qui existe déjà dans ELYRA */
const INTRO={
 soi:"Se connaître, ce n\'est pas trouver une étiquette qui nous résume. C\'est repérer ce qui compte pour toi, ce qui te nourrit, et les chemins que tu reprends souvent sans y penser. Pour pouvoir choisir un peu plus librement.",
 emotions:"Les émotions ne sont ni bonnes ni mauvaises : ce sont des messages. Apprendre à les nommer, à comprendre ce qu\'elles disent de tes besoins et à les traverser sans te laisser emporter, ça s\'apprend, à tout âge.",
 confiance:"L\'estime de soi, c\'est la façon dont tu te regardes. La confiance, c\'est oser agir. Les deux se construisent par petites expériences, et par une voix intérieure plus douce.",
 blessures:"Notre histoire laisse des traces. Cet univers t\'aidera à les comprendre avec prudence, à ton rythme, sans jamais te pousser à revivre ce qui fait mal.",
 objectifs:"Avancer vers ce qui compte, sans te brusquer : des objectifs clairs, de petites habitudes, et de la bienveillance les jours où ça ne marche pas.",
 relations:"Nos liens nous portent et nous bousculent. Cet univers t\'aidera à comprendre ta façon de t\'attacher, à poser des limites et à dire les choses sans blesser ni te taire.",
 mental:"Tes pensées ne sont pas des faits. Cet univers t\'aidera à prendre du recul sur les pensées qui tournent, à assouplir les croyances trop dures et à cultiver ce qui va bien.",
 epanouir:"S\'épanouir, ce n\'est pas être heureu{x|se} tout le temps. C\'est faire de la place à ce qui a du sens, aux plaisirs simples, au repos, et à toi."};
const BIENTOT={
 confiance:['Des exercices progressifs et des défis du quotidien','Le journal des réussites','Sortir de l\'autocritique, du perfectionnisme et de la culpabilité','Apprendre à dire non'],
 blessures:['Comprendre la peur de l\'abandon, du rejet, de décevoir','Les protections qu\'on s\'est construites','Des exercices doux, toujours facultatifs, et des repères pour savoir quand se faire aider'],
 objectifs:['Des objectifs à ta mesure (méthode SMART)','La procrastination, la motivation, les habitudes','Le suivi de tes habitudes et de tes défis'],
 relations:['Les styles d\'attachement','Poser ses limites, la peur du conflit','La communication non violente, des mises en situation'],
 mental:['Les pensées automatiques et les ruminations','La flexibilité psychologique et la résilience','La gratitude et l\'optimisme réaliste'],
 epanouir:['Le sens, les aspirations','Le lâcher-prise, le ralentissement','L\'équilibre entre vie personnelle et travail, le repos']};
/* Ce qui existe déjà ailleurs dans ELYRA, par univers : [lien, titre, détail] ; cat:x = séances de cette catégorie */
const DEJA={
 soi:[['#metacog','Mes pensées sur l\'inquiétude','Croyances et attention'],['#questionnaires','Mes questionnaires','Suivre mon état']],
 emotions:[['cat:emotions','Séances : les émotions','Colère, tristesse, culpabilité'],['#tcc','Apprivoiser l\'anxiété','Comprendre et outils TCC']],
 confiance:[['cat:confiance','Séances : confiance en soi','Se soutenir'],['med:pc_bienveillance','Bienveillance envers soi','Méditation guidée']],
 blessures:[['med:douceur','Un moment de douceur','Séance guidée'],['#consult','Préparer une consultation','Pour en parler à un professionnel']],
 objectifs:[['#progres','Mes progrès','Objectifs et petites victoires'],['#programmes','Mes programmes','7, 14, 30 jours']],
 relations:[['cat:liens','Séances : les autres','Relations, solitude'],['med:apresconflit','Après un conflit','Séance guidée']],
 mental:[['cat:pensees','Séances : pensées qui tournent','Ruminations, inquiétudes'],['#metacog','Mes pensées sur l\'inquiétude','Croyances, attention'],['#tcc','Outils TCC','Restructuration, défusion']],
 epanouir:[['med:gratitude','La gratitude','Séance guidée'],['#pleine','Pleine conscience en 8 semaines','Un parcours guidé'],['#instant','L\'Instant Présent','Le silence intérieur']]};

/* ---------- La roue des émotions ----------
   Huit familles, chacune avec six nuances rangées de la plus légère à la plus intense.
   [id, nom, couleur, à quoi elle sert, ce qui peut aider, [[nuance, ce que c\'est, besoin souvent en jeu]]] */
const ROUE=[
 ['joie','Joie','#E8C55B',"Elle signale que quelque chose est bon pour toi et donne envie d\'y revenir. Elle ouvre, relie, recharge.",
  "La savourer : t\'arrêter quelques secondes, la sentir dans le corps, la partager.",
  [['Satisfaction',"Le contentement tranquille quand une chose est faite ou suffit.",'accomplissement'],['Amusement',"La légèreté qui fait sourire.",'jeu, légèreté'],['Soulagement',"La détente quand une menace ou un poids s\'en va.",'sécurité'],['Fierté',"Le plaisir de reconnaître ce que tu as fait ou ce que tu es.",'reconnaissance, compétence'],['Enthousiasme',"L\'élan vers quelque chose qui t\'attire.",'sens, nouveauté'],['Émerveillement',"Le saisissement devant quelque chose de beau ou de grand.",'beauté, sens']]],
 ['tendresse','Tendresse','#E3A3B5',"Elle rapproche des autres, donne envie de prendre soin et de recevoir du soin.",
  "La laisser s\'exprimer : un mot, un geste, un message.",
  [['Gratitude',"La reconnaissance pour ce qu\'on a reçu.",'lien, reconnaissance'],['Affection',"La chaleur envers quelqu\'un.",'lien, proximité'],['Compassion',"Être touch{é|ée} par la peine d\'un autre, avec l\'envie de l\'aider.",'contribution'],['Confiance',"Le sentiment de pouvoir compter sur quelqu\'un.",'sécurité, lien'],['Attachement',"Le lien fort qui fait qu\'une personne compte.",'appartenance'],['Amour',"Le lien profond, l\'envie du bien de l\'autre.",'intimité, lien']]],
 ['surprise','Surprise','#8FC7C2',"Elle arrête tout un instant pour que tu puisses comprendre ce qui arrive d\'inattendu.",
  "Prendre le temps de comprendre avant de réagir.",
  [['Curiosité',"L\'envie de savoir, d\'explorer.",'apprendre, comprendre'],['Étonnement',"Le petit choc de l\'inattendu.",'comprendre'],['Perplexité',"Ne pas savoir quoi penser.",'clarté'],['Confusion',"Les idées qui se brouillent.",'clarté, repères'],['Stupeur',"Rester sans réaction, saisi{|e}.",'comprendre, sécurité'],['Choc',"La surprise brutale qui coupe le souffle.",'sécurité, soutien']]],
 ['peur','Peur','#9C8FC9',"Elle prépare le corps à faire face à un danger, réel ou imaginé. Elle protège, parfois trop.",
  "Vérifier le danger réel, ralentir le souffle, chercher du soutien. Pour l\'anxiété, ELYRA a tout un espace.",
  [['Inquiétude',"Les pensées qui anticipent ce qui pourrait mal tourner.",'sécurité, prévisibilité'],['Nervosité',"La tension avant quelque chose d\'important.",'confiance, préparation'],['Appréhension',"La crainte de ce qui arrive.",'prévisibilité'],['Insécurité',"Ne pas se sentir en sécurité, ou pas à la hauteur.",'sécurité, soutien'],['Angoisse',"La peur diffuse et forte, souvent dans le corps.",'apaisement, sécurité'],['Panique',"La peur qui submerge, le corps en alarme.",'sécurité immédiate']]],
 ['tristesse','Tristesse','#7FA8C8',"Elle signale une perte, un manque. Elle ralentit pour laisser le temps de digérer, et invite les autres à consoler.",
  "L\'accueillir sans te presser, te réconforter, en parler à quelqu\'un.",
  [['Mélancolie',"La douce tristesse du passé ou de ce qui manque.",'sens, mémoire'],['Déception',"L\'écart entre ce que tu espérais et ce qui arrive.",'reconnaissance, fiabilité'],['Nostalgie',"Le manque de ce qui a été.",'continuité, lien'],['Solitude',"Se sentir seul{|e}, même entouré{|e}.",'lien, appartenance'],['Chagrin',"La peine profonde après une perte.",'réconfort, soutien'],['Désespoir',"Ne plus voir d\'issue.",'espoir, soutien']]],
 ['colere','Colère','#D08A7E',"Elle signale qu\'une limite a été franchie ou qu\'un besoin important n\'est pas respecté. Elle donne l\'énergie de se défendre.",
  "Faire baisser la pression avant d\'agir, puis dire calmement ce qui compte pour toi.",
  [['Agacement',"La petite irritation qui monte.",'tranquillité, respect'],['Frustration',"L\'obstacle entre toi et ce que tu veux.",'efficacité, autonomie'],['Indignation',"La colère face à une injustice.",'justice'],['Ressentiment',"La colère ancienne qui reste.",'reconnaissance, réparation'],['Irritation',"Les nerfs à vif.",'repos, espace'],['Rage',"La colère qui déborde.",'respect, sécurité']]],
 ['degout','Dégoût','#8DB48E',"Il éloigne de ce qui pourrait nous contaminer : un aliment, mais aussi un comportement qui heurte nos valeurs.",
  "Prendre de la distance, puis nommer ce qui heurte tes valeurs.",
  [['Lassitude',"Le trop-plein, l\'envie que ça s\'arrête.",'variété, repos'],['Ennui',"Le manque d\'intérêt, de stimulation.",'sens, stimulation'],['Aversion',"L\'envie de s\'éloigner.",'protection'],['Mépris',"Se sentir au-dessus, ou rejeter l\'autre.",'respect, intégrité'],['Écœurement',"Le malaise profond face à quelque chose.",'intégrité'],['Répulsion',"Le rejet fort, presque physique.",'protection']]],
 ['honte','Honte et culpabilité','#B5A36A',"La culpabilité dit « j\'ai fait quelque chose de mal » et pousse à réparer. La honte dit « je suis mal » et pousse à se cacher.",
  "Distinguer ce que tu as fait de qui tu es. Réparer si c\'est possible, et te parler comme à un ami.",
  [['Gêne',"Le petit malaise d\'être vu{|e} dans une situation délicate.",'acceptation'],['Embarras',"Ne pas savoir où se mettre.",'acceptation, discrétion'],['Regret',"Souhaiter avoir agi autrement.",'cohérence, apprentissage'],['Culpabilité',"Le sentiment d\'avoir mal agi.",'réparation, intégrité'],['Humiliation',"Se sentir rabaissé{|e} devant les autres.",'dignité, respect'],['Honte',"Le sentiment d\'être indigne, de vouloir disparaître.",'acceptation, appartenance']]]];

/* Pour les phrases « je me sens… » : nuance → adjectif accordé */
const ADJ={'Satisfaction':'satisfait{|e}','Amusement':'amusé{|e}','Soulagement':'soulagé{|e}','Fierté':'fi{er|ère}','Enthousiasme':'enthousiaste','Émerveillement':'émerveillé{|e}',
 'Gratitude':'reconnaissant{|e}','Affection':'affectueu{x|se}','Compassion':'touché{|e}','Confiance':'en confiance','Attachement':'attaché{|e}','Amour':'amoureu{x|se}',
 'Curiosité':'curieu{x|se}','Étonnement':'étonné{|e}','Perplexité':'perplexe','Confusion':'confus{|e}','Stupeur':'stupéfait{|e}','Choc':'choqué{|e}',
 'Inquiétude':'{inquiet|inquiète}','Nervosité':'nerveu{x|se}','Appréhension':'tendu{|e}','Insécurité':'en insécurité','Angoisse':'angoissé{|e}','Panique':'paniqué{|e}',
 'Mélancolie':'mélancolique','Déception':'déçu{|e}','Nostalgie':'nostalgique','Solitude':'seul{|e}','Chagrin':'triste','Désespoir':'désespéré{|e}',
 'Agacement':'agacé{|e}','Frustration':'frustré{|e}','Indignation':'indigné{|e}','Ressentiment':'plein{|e} de rancœur','Irritation':'irrité{|e}','Rage':'furieu{x|se}',
 'Lassitude':'lassé{|e}','Ennui':'désintéressé{|e}','Aversion':'rebuté{|e}','Mépris':'méprisant{|e}','Écœurement':'écœuré{|e}','Répulsion':'dégoûté{|e}',
 'Gêne':'gêné{|e}','Embarras':'embarrassé{|e}','Regret':'plein{|e} de regrets','Culpabilité':'coupable','Humiliation':'humilié{|e}','Honte':'honteu{x|se}'};

/* Les besoins (inspirés de la communication non violente) : [groupe, [besoins]] */
const BESOINS=[
 ['Sécurité',['Sécurité','Stabilité','Prévisibilité','Protection','Confiance']],
 ['Lien',['Appartenance','Affection','Être compris{|e}','Soutien','Reconnaissance','Intimité']],
 ['Autonomie',['Choisir','Liberté','Espace à moi','Indépendance']],
 ['Estime',['Respect','Être pris{|e} au sérieux','Compétence','Valeur']],
 ['Sens',['Sens','Contribuer','Cohérence avec mes valeurs','Apprendre','Progresser']],
 ['Corps',['Repos','Mouvement','Nourriture','Détente','Santé']],
 ['Légèreté',['Jeu','Humour','Plaisir','Créativité','Beauté']],
 ['Paix',['Calme','Harmonie','Clarté','Ordre','Justice']]];

/* Fiches « Comprendre » : [id, univers, titre, résumé, sections [[titre, texte]], sources]
   sci : ce que dit la recherche ; intro : piste d\'introspection. */
const FICHES=[
 ['emo-servir','emotions','À quoi servent les émotions ?',"Des signaux utiles, pas des ennemies.",[
  ['Ce que dit la recherche',"Les chercheurs décrivent les émotions comme des réponses rapides du corps et de l\'esprit, qui nous préparent à agir face à ce qui compte pour nous : fuir un danger, nous défendre, nous rapprocher, réparer. Chaque émotion a donc une fonction. Elle peut être plus ou moins ajustée à la situation, mais elle n\'est jamais « bête »."],
  ['Ce que ça change',"Au lieu de te demander comment ne plus ressentir quelque chose, tu peux te demander : qu\'est-ce que cette émotion essaie de me dire ? De quoi ai-je besoin ? Une émotion accueillie passe en général plus vite qu\'une émotion combattue."],
  ['Piste d\'introspection',"Pense à une émotion que tu aimerais ne plus ressentir. Si elle pouvait parler, que te dirait-elle ? Qu\'essaie-t-elle de protéger ?"]],
  ['Keltner D, Gross JJ (1999). Functional accounts of emotions. Cognition and Emotion, 13(5), 467-480.']],
 ['emo-nommer','emotions','Nommer pour apaiser',"Mettre un mot sur ce qu\'on ressent aide à le réguler.",[
  ['Ce que dit la recherche',"Dans une étude d\'imagerie célèbre, mettre un mot sur l\'émotion d\'un visage (« colère », « peur ») diminuait l\'activité de l\'amygdale, une zone qui s\'active face aux menaces, comparé au simple fait de regarder. Les chercheurs appellent cela l\'étiquetage affectif. D\'autres travaux montrent que les personnes qui distinguent finement leurs émotions (« déçu{|e} » plutôt que « mal ») les régulent en moyenne mieux : c\'est la granularité émotionnelle."],
  ['Ce que ça change',"Plus ton vocabulaire est précis, plus tu sais quoi faire. « Je suis mal » laisse sans piste. « Je suis déçu{|e} et un peu seul{|e} » indique déjà un besoin : du lien, de la reconnaissance. La roue des émotions est faite pour ça."],
  ['Exercice',"Plusieurs fois par jour, demande-toi : qu\'est-ce que je ressens, là, maintenant ? Essaie de trouver deux mots plutôt qu\'un."]],
  ['Lieberman MD et al. (2007). Putting feelings into words. Psychological Science, 18(5), 421-428.','Kashdan TB, Barrett LF, McKnight PE (2015). Unpacking emotion differentiation. Current Directions in Psychological Science, 24(1), 10-16.']],
 ['emo-reguler','emotions','Réguler : les cinq portes',"On peut agir avant, pendant et après une émotion.",[
  ['Ce que dit la recherche',"Le psychologue James Gross décrit cinq moments où l\'on peut influencer une émotion : choisir les situations, modifier la situation, déplacer son attention, changer de regard sur la situation (la réévaluation) et agir sur la réaction elle-même (souffle, mouvement, expression). Les études comparant deux stratégies montrent que la réévaluation est associée en moyenne à plus de bien-être que la suppression, qui consiste à cacher ou étouffer l\'émotion."],
  ['Ce que ça change',"Il n\'y a pas une bonne stratégie pour tout. Éviter une situation peut aider à court terme mais entretenir la peur ; changer de regard demande un peu de calme pour y arriver. L\'idée est d\'avoir plusieurs portes, et de choisir celle qui convient au moment."],
  ['Piste d\'introspection',"Quand une émotion forte arrive, quelle porte prends-tu le plus souvent ? Laquelle aimerais-tu essayer ?"]],
  ['Gross JJ (1998). The emerging field of emotion regulation. Review of General Psychology, 2(3), 271-299.','Gross JJ, John OP (2003). Individual differences in two emotion regulation processes. Journal of Personality and Social Psychology, 85(2), 348-362.']],
 ['emo-besoin','emotions','Derrière l\'émotion, un besoin',"Ce que la communication non violente propose.",[
  ['L\'approche',"Marshall Rosenberg, qui a créé la communication non violente (CNV), propose de voir chaque émotion comme le signal d\'un besoin : satisfait quand on se sent bien, insatisfait quand on se sent mal. La colère face à un retard peut cacher un besoin de respect, ou de fiabilité ; la tristesse, un besoin de lien."],
  ['Ce qu\'on sait',"La CNV est une approche de communication très utilisée, mais elle a été peu évaluée par des études rigoureuses. On la propose ici comme un outil pour réfléchir, pas comme une méthode prouvée."],
  ['Exercice',"La prochaine fois que tu ressens une émotion désagréable, complète : « Je me sens… parce que j\'ai besoin de… »."]],
  ['Rosenberg MB. Les mots sont des fenêtres (ou bien ce sont des murs). La Découverte.']],
 ['emo-colere','emotions','La colère',"Une énergie qui protège, à canaliser plutôt qu\'à vider.",[
  ['Ce que dit la recherche',"Une idée répandue veut qu\'il faille « vider » sa colère en tapant dans un coussin. Une étude a testé cette idée : les personnes qui avaient tapé dans un sac en pensant à celui qui les avait vexées étaient ensuite plus agressives que celles qui n\'avaient rien fait. Ce qui aide davantage : faire baisser l\'activation (souffle, marche, attendre), puis exprimer clairement ce qui compte."],
  ['Ce que ça change',"Ta colère est légitime : elle dit qu\'une limite compte pour toi. Mais elle n\'est pas une instruction. Entre le moment où elle monte et le moment où tu agis, tu peux t\'accorder un temps."],
  ['Piste d\'introspection',"Quels sont tes premiers signes de colère dans le corps ? À partir de quel niveau ne réfléchis-tu plus ?"]],
  ['Bushman BJ (2002). Does venting anger feed or extinguish the flame? Personality and Social Psychology Bulletin, 28(6), 724-731.']],
 ['emo-tristesse','emotions','La tristesse',"La laisser passer sans s\'y noyer.",[
  ['Ce que dit la recherche',"La tristesse ralentit, tourne l\'attention vers l\'intérieur et signale aux proches qu\'on a besoin de soutien. Elle accompagne naturellement les pertes et les déceptions. Elle n\'est pas la dépression : celle-ci dure, envahit tout et se soigne avec un professionnel."],
  ['Ce que ça change',"On peut accueillir la tristesse tout en prenant soin de soi : dormir, bouger un peu, voir quelqu\'un, faire une petite chose agréable même sans en avoir envie. Si la tristesse dure plus de deux semaines et pèse sur tout, parles-en à ton médecin."],
  ['Piste d\'introspection',"Qu\'est-ce qui te console vraiment ? Qui peut l\'entendre ?"]],[]],
 ['emo-empathie','emotions','L\'empathie',"Comprendre l\'autre sans se perdre.",[
  ['Ce que dit la recherche',"Les chercheurs distinguent l\'empathie émotionnelle (ressentir avec l\'autre) et l\'empathie cognitive (comprendre ce qu\'il vit). La première, sans limites, peut épuiser : on parle de détresse empathique. La compassion, qui ajoute l\'envie d\'aider avec une certaine distance, semble moins épuisante."],
  ['Ce que ça change',"Tu peux comprendre l\'autre sans porter sa peine à sa place. « Je vois que c\'est dur pour toi » soutient souvent plus qu\'un conseil."],
  ['Exercice',"Lors d\'une discussion, essaie de deviner à voix haute : « Tu te sens… parce que tu aurais besoin de… ? » et laisse l\'autre corriger."]],
  ['Singer T, Klimecki OM (2014). Empathy and compassion. Current Biology, 24(18), R875-R878.']],
 ['soi-valeurs','soi','Valeurs et objectifs',"Une boussole n\'est pas une destination.",[
  ['L\'approche',"La thérapie d\'acceptation et d\'engagement (ACT) distingue les valeurs et les objectifs. Un objectif s\'atteint et se coche : courir 5 km. Une valeur est une direction qu\'on ne finit jamais : prendre soin de sa santé. On peut vivre selon ses valeurs aujourd\'hui même, par un tout petit geste."],
  ['Ce que dit la recherche',"Dans les études sur l\'ACT, clarifier ses valeurs et agir dans leur direction fait partie des ingrédients associés à une meilleure qualité de vie, y compris quand des difficultés persistent."],
  ['Piste d\'introspection',"Si personne ne pouvait voir ce que tu fais, qu\'aimerais-tu quand même défendre, cultiver, protéger ?"]],
  ['Hayes SC, Strosahl KD, Wilson KG (2012). Acceptance and Commitment Therapy. Guilford Press.','Wilson KG et al. (2010). The Valued Living Questionnaire. The Psychological Record, 60, 249-272.']],
 ['soi-besoins','soi','Les besoins psychologiques',"Ce dont tout être humain a besoin pour aller bien.",[
  ['Ce que dit la recherche',"La théorie de l\'autodétermination, très étudiée, décrit trois besoins psychologiques fondamentaux : l\'autonomie (se sentir à l\'origine de ses choix), la compétence (se sentir capable) et le lien (se sentir relié{|e} et compté{|e}). Quand ils sont nourris, le bien-être et la motivation augmentent en moyenne ; quand ils sont frustrés, on se sent plus vide ou plus tendu{|e}."],
  ['Ce que ça change',"Un mal-être vient parfois moins de ce qui arrive que de ce qui manque. Repérer le besoin peu nourri permet de chercher une réponse simple : un moment à toi, une chose réussie, un appel."],
  ['Dans ELYRA',"On y ajoute la sécurité, le repos et le sens, souvent cités par les approches cliniques. Le petit bilan des besoins n\'est pas un test validé : c\'est une photo de ce moment, pour réfléchir."]],
  ['Ryan RM, Deci EL (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist, 55(1), 68-78.']],
 ['soi-forces','soi','Tes forces',"Ce qui est déjà là, et qu\'on oublie souvent.",[
  ['Ce que dit la recherche',"Les psychologues Christopher Peterson et Martin Seligman ont décrit 24 forces de caractère que l\'on retrouve dans de nombreuses cultures : la curiosité, la gentillesse, la persévérance, l\'humour… Dans une étude, utiliser chaque jour l\'une de ses forces principales d\'une façon nouvelle, pendant une semaine, était associé à plus de bonheur et moins de symptômes dépressifs, encore mesurables plusieurs mois après."],
  ['Ce que ça change',"On passe beaucoup de temps à corriger ses défauts. S\'appuyer sur ses forces est souvent plus efficace, et plus doux."],
  ['Dans ELYRA',"Le questionnaire officiel des forces (VIA) est protégé. Ici, tu choisis toi-même les forces qui te ressemblent, à partir de descriptions écrites pour ELYRA."]],
  ['Peterson C, Seligman MEP (2004). Character Strengths and Virtues. Oxford University Press.','Seligman MEP, Steen TA, Park N, Peterson C (2005). Positive psychology progress. American Psychologist, 60(5), 410-421.']],
 ['soi-croyances','soi','Les croyances sur soi',"D\'où viennent nos « je suis nul{|le} » ?",[
  ['L\'approche',"En thérapie cognitive (Aaron et Judith Beck), on distingue trois niveaux : les pensées automatiques (« je vais encore rater »), les règles (« si je ne fais pas tout parfaitement, on me rejettera ») et les croyances profondes sur soi, les autres et le monde (« je ne suis pas à la hauteur »). Ces croyances se forment souvent tôt, à partir d\'expériences réelles. Elles ont eu du sens à un moment, mais deviennent trop rigides."],
  ['Ce que ça change',"Une croyance n\'est pas un fait. On peut l\'examiner comme une hypothèse : sur quoi repose-t-elle ? Qu\'est-ce qui la contredit ? Le but n\'est pas de la remplacer par une pensée positive, mais par une pensée plus juste et plus nuancée."],
  ['Piste d\'introspection',"Quelle phrase sur toi-même entends-tu le plus souvent dans ta tête ? De qui est la voix ?"]],
  ['Beck JS (2020). Cognitive Behavior Therapy: Basics and Beyond. 3e éd. Guilford Press.']],
 ['soi-protections','soi','Nos façons de nous protéger',"Ce qui nous a aidés, et nous coûte parfois.",[
  ['L\'approche',"Tout le monde développe des façons de se protéger de la douleur : éviter, tout contrôler, faire plaisir, se suradapter, se replier, faire de l\'humour, rationaliser, se suroccuper. La psychologie parle de mécanismes de défense ou de stratégies d\'adaptation. Ils ont été utiles. Le problème vient quand ils deviennent automatiques et coûtent plus qu\'ils ne protègent."],
  ['Ce que ça change',"Reconnaître une protection, ce n\'est pas se juger. C\'est pouvoir se dire : « Tiens, je recommence à tout contrôler, j\'ai peur de quoi ? » et choisir, parfois, autre chose."],
  ['Prudence',"Ceci est une piste d\'introspection, pas une analyse de ta personnalité."]],[]],
 ['soi-etiquette','soi','Se connaître sans s\'enfermer',"Pourquoi se méfier des tests de personnalité.",[
  ['Ce que dit la recherche',"En 1949, le psychologue Bertram Forer a donné à ses étudiants un « profil de personnalité » soi-disant personnalisé. C\'était en fait le même texte pour tous, tiré d\'horoscopes. Ils l\'ont pourtant trouvé très juste. On appelle cela l\'effet Barnum : nous reconnaissons facilement dans des descriptions vagues."],
  ['Ce que ça change',"Les exercices de cet univers ne te disent pas qui tu es. Ce sont des miroirs pour réfléchir, et ce que tu y découvres peut changer. Tu restes la meilleure source sur toi-même."]],
  ['Forer BR (1949). The fallacy of personal validation. Journal of Abnormal and Social Psychology, 44(1), 118-123.']]];

/* Exercices guidés (moteur à étapes).
   [id, univers, titre, résumé, minutes, approche, étapes, fin, catégorie de journal]
   Étape : {q, aide?, t:'texte'|'court'|'echelle'|'emotions'|'besoins'|'choix'|'multi'|'info', o?:[options], k?:clé} */
const EX=[
 ['nommer','emotions','Nommer ce que je ressens','Une minute pour mettre des mots.',2,'Étiquetage affectif',[
  {t:'emotions',q:'Qu\'est-ce que tu ressens, là, maintenant ?',aide:'Choisis une ou plusieurs nuances. Deux mots valent mieux qu\'un.',k:'emo'},
  {t:'echelle',q:'Avec quelle intensité ?',k:'int'},
  {t:'court',q:'Où le sens-tu dans ton corps ?',aide:'Gorge serrée, ventre noué, épaules lourdes, chaleur…',k:'corps'},
  {t:'besoins',q:'De quoi aurais-tu besoin ?',k:'besoin'}],
  "Tu viens de faire quelque chose de simple et d\'efficace : nommer. Souvent, l\'émotion se desserre déjà un peu.",'emotion'],
 ['analyse','emotions','Analyser une situation','Comprendre ce qui s\'est passé, pas à pas.',8,'TCC et CNV',[
  {t:'texte',q:'Que s\'est-il passé ?',aide:'Les faits, comme une caméra les aurait filmés : qui, quoi, où. Sans interprétation pour l\'instant.',k:'faits'},
  {t:'emotions',q:'Quelles émotions as-tu ressenties ?',k:'emo'},
  {t:'echelle',q:'Avec quelle intensité, au plus fort ?',k:'int'},
  {t:'court',q:'Qu\'as-tu senti dans ton corps ?',k:'corps'},
  {t:'texte',q:'Quelles pensées te sont venues ?',aide:'Ce que tu t\'es dit sur toi, sur l\'autre, sur la suite.',k:'pensees'},
  {t:'besoins',q:'Quels besoins étaient touchés ?',k:'besoin'},
  {t:'texte',q:'Qu\'as-tu fait, ou eu envie de faire ?',k:'action'},
  {t:'texte',q:'Avec un peu de recul, y a-t-il une autre façon de voir la situation ?',aide:'Que dirait une amie bienveillante ? Que verrais-tu dans un an ?',k:'regard'},
  {t:'texte',q:'Qu\'est-ce qui pourrait t\'aider maintenant, ou la prochaine fois ?',k:'aide'},
  {t:'court',q:'Ce que je retiens',k:'retiens'}],
  "Prendre le temps de démêler une situation, c\'est déjà moins la subir. Tu peux relire cette analyse dans ton journal.",'analyse'],
 ['stop','emotions','STOP','Quand une émotion monte trop vite.',2,'Pleine conscience, TCD',[
  {t:'info',q:'S — Stop',aide:'Arrête ce que tu fais. Ne réponds pas, n\'envoie rien. Juste une pause.'},
  {t:'info',q:'T — Temps de respirer',aide:'Une ou deux respirations, en laissant l\'expiration être un peu plus longue. Sans forcer.'},
  {t:'court',q:'O — Observe',aide:'Qu\'est-ce qui se passe en toi ? Pensées, émotions, sensations.',k:'obs'},
  {t:'court',q:'P — Poursuis, en choisissant',aide:'Qu\'est-ce qui serait le plus utile maintenant, d\'après ce qui compte pour toi ?',k:'choix'}],
  "Ces quelques secondes changent souvent tout ce qui suit.",'emotion'],
 ['vague','emotions','Surfer la vague','Laisser une émotion monter et redescendre.',5,'Pleine conscience',[
  {t:'info',q:'Une émotion est une vague',aide:'Elle monte, atteint un sommet, puis redescend, si on ne l\'alimente pas. L\'idée n\'est pas de la faire partir, mais de la traverser.'},
  {t:'court',q:'Comment s\'appelle ta vague ?',aide:'Nomme-la : peur, colère, envie de…',k:'nom'},
  {t:'echelle',q:'Sa hauteur maintenant',k:'avant'},
  {t:'info',q:'Observe-la dans le corps',aide:'Où est-elle ? Est-elle chaude, serrée, mobile ? Respire autour d\'elle, comme si tu lui faisais de la place. Reste ainsi une à deux minutes.'},
  {t:'info',q:'Ne l\'alimente pas',aide:'Si des pensées arrivent (« ça ne s\'arrêtera jamais »), remarque-les et reviens aux sensations. Tu n\'as rien à faire.'},
  {t:'echelle',q:'Sa hauteur maintenant',k:'apres'}],
  "Même si elle n\'a pas beaucoup baissé, tu viens de la traverser sans la combattre. Chaque fois, ça devient un peu plus familier.",'emotion'],
 ['regard','emotions','Changer de regard','Trouver une lecture plus juste d\'une situation.',6,'Réévaluation (TCC)',[
  {t:'texte',q:'La situation',k:'sit'},
  {t:'texte',q:'Ce que je me dis',aide:'La pensée qui fait le plus mal.',k:'pensee'},
  {t:'echelle',q:'À quel point j\'y crois',k:'croit1'},
  {t:'texte',q:'Qu\'est-ce qui va dans le sens de cette pensée ?',k:'pour'},
  {t:'texte',q:'Qu\'est-ce qui la nuance ou la contredit ?',k:'contre'},
  {t:'texte',q:'Une autre façon de voir, plus nuancée',aide:'Pas forcément positive : juste plus juste.',k:'autre'},
  {t:'echelle',q:'À quel point je crois maintenant la première pensée',k:'croit2'}],
  "Tu n\'as pas à te convaincre que tout va bien. Une pensée plus nuancée suffit souvent à respirer un peu.",'pensee'],
 ['oppose','emotions','L\'action opposée','Quand l\'émotion pousse à faire ce qui n\'aide pas.',5,'TCD (Linehan)',[
  {t:'emotions',q:'Quelle émotion ?',k:'emo'},
  {t:'court',q:'À quoi te pousse-t-elle ?',aide:'La peur pousse à éviter, la tristesse à s\'isoler, la colère à attaquer, la honte à se cacher.',k:'envie'},
  {t:'choix',q:'Cette émotion correspond-elle aux faits, et l\'écouter t\'aiderait-il ?',o:['Oui, elle est ajustée et l\'écouter m\'aide','Pas vraiment : elle est trop forte ou l\'écouter me dessert'],k:'ajuste'},
  {t:'texte',q:'Quelle serait l\'action opposée, à faire en douceur et entièrement ?',aide:'Approcher au lieu d\'éviter, appeler quelqu\'un au lieu de t\'isoler, parler calmement au lieu d\'attaquer.',k:'action'}],
  "Si l\'émotion était ajustée, écoute-la : elle te protège. Sinon, l\'action opposée, faite avec tout ton corps, aide souvent l\'émotion à baisser. Va à ton rythme.",'emotion'],
 ['cnv','emotions','Dire les choses sans blesser','Préparer un message avec la CNV.',6,'Communication non violente',[
  {t:'texte',q:'Ce que j\'ai observé',aide:'Les faits, sans jugement. « Quand tu es arrivé à 20 h » plutôt que « quand tu es encore en retard ».',k:'obs'},
  {t:'emotions',q:'Ce que j\'ai ressenti',k:'emo'},
  {t:'besoins',q:'Ce dont j\'avais besoin',k:'besoin'},
  {t:'texte',q:'Ce que je demande',aide:'Une demande précise, faisable et négociable. « Pourrais-tu me prévenir si tu as du retard ? »',k:'dem'}],
  "@cnv",'relation'],
 ['autre','emotions','Deviner ce que vit l\'autre','Un pas vers l\'empathie.',5,'Empathie, CNV',[
  {t:'texte',q:'La situation avec cette personne',k:'sit'},
  {t:'emotions',q:'Que ressent-elle peut-être ?',aide:'Fais une hypothèse, pas une certitude.',k:'emo'},
  {t:'besoins',q:'De quoi aurait-elle peut-être besoin ?',k:'besoin'},
  {t:'texte',q:'Qu\'est-ce que ça change pour toi de voir les choses de son côté ?',k:'change'}],
  "Comprendre l\'autre ne veut pas dire lui donner raison. Mais ça ouvre souvent la discussion.",'relation'],
 ['colere','emotions','Mon thermomètre de la colère','Repérer les signes et préparer un plan.',6,'TCC de la colère',[
  {t:'texte',q:'Quand ma colère est à 3 sur 10, je remarque…',aide:'Les premiers signes : mâchoire, ton de voix, pensées.',k:'n3'},
  {t:'texte',q:'Quand elle est à 6 sur 10…',k:'n6'},
  {t:'texte',q:'Quand elle est à 9 sur 10…',k:'n9'},
  {t:'texte',q:'À partir de quel niveau je prends une pause, et comment ?',aide:'Sortir, marcher, respirer, dire « je reviens dans 20 minutes ».',k:'pause'},
  {t:'texte',q:'Ce que je dirai une fois redescendu{|e}',k:'dire'}],
  "Ton plan est rangé dans ton journal. Le repérer tôt, c\'est déjà avoir le choix.",'emotion'],
 ['ecrire','emotions','Écrire ce que je ressens','Une écriture libre, pour soi.',15,'Écriture expressive (Pennebaker)',[
  {t:'info',q:'Avant de commencer',aide:'Pendant 15 minutes, écris sur une expérience qui te travaille : ce qui s\'est passé, ce que tu as ressenti, ce que ça a touché en toi. Sans te soucier de l\'orthographe. Personne ne le lira. Si cela devient trop lourd, arrête-toi et prends soin de toi : tu n\'as rien à prouver.'},
  {t:'texte',q:'J\'écris…',k:'texte'},
  {t:'echelle',q:'Comment te sens-tu maintenant ?',aide:'0 : très mal, 10 : très bien.',k:'apres'}],
  "Les études sur cette écriture montrent des effets modestes, souvent après plusieurs jours. Il est normal de se sentir un peu remu{é|ée} juste après.",'emotion'],
 ['besoinsemo','soi','Mes besoins émotionnels','Ce qui me fait du bien, ce qui me manque.',5,'Piste d\'introspection',[
  {t:'besoins',q:'Ces temps-ci, quels besoins sont bien nourris ?',k:'ok'},
  {t:'besoins',q:'Et lesquels le sont moins ?',k:'manque'},
  {t:'texte',q:'Un petit geste cette semaine pour nourrir l\'un d\'eux',k:'geste'}],
  "Un besoin nourri un peu, régulièrement, compte plus qu\'un grand changement.",'decouverte'],
 ['schema','soi','Mes scénarios qui se répètent','Repérer un chemin qu\'on reprend souvent.',8,'Inspiré de la thérapie des schémas',[
  {t:'texte',q:'Quelle situation se répète dans ta vie ?',aide:'Par exemple : je me retrouve à tout porter seul{|e}, je m\'efface dans les conflits, je m\'attache à des personnes indisponibles.',k:'sit'},
  {t:'texte',q:'Comment ça se passe, en général ?',k:'deroule'},
  {t:'emotions',q:'Ce que tu ressens à ce moment-là',k:'emo'},
  {t:'texte',q:'Ce que tu fais, presque automatiquement',k:'reaction'},
  {t:'texte',q:'Qu\'est-ce que ça te permet d\'éviter ou de protéger ?',k:'protege'},
  {t:'texte',q:'Qu\'est-ce que ça te coûte ?',k:'coute'},
  {t:'texte',q:'Une toute petite chose différente que tu pourrais essayer la prochaine fois',k:'essai'}],
  "Repérer un scénario, c\'est déjà en sortir un peu : la prochaine fois, tu le verras arriver.",'decouverte'],
 ['croyance','soi','Examiner une croyance','Une phrase dure sur soi, regardée de près.',8,'Thérapie cognitive (Beck)',[
  {t:'court',q:'La croyance',aide:'« Je ne suis pas à la hauteur », « je dois tout faire seul{|e} », « si je dis non, on ne m\'aimera plus ».',k:'croyance'},
  {t:'echelle',q:'À quel point y crois-tu ?',k:'avant'},
  {t:'texte',q:'D\'où vient-elle, à ton avis ?',aide:'Une expérience, une phrase entendue, une époque.',k:'origine'},
  {t:'texte',q:'Ce qui semble la confirmer',k:'pour'},
  {t:'texte',q:'Ce qui la contredit, même un peu',aide:'Des moments, des personnes, des réussites, même petites.',k:'contre'},
  {t:'texte',q:'Une croyance plus juste et plus nuancée',aide:'« Je ne réussis pas tout, et je réussis beaucoup de choses. »',k:'nouvelle'},
  {t:'echelle',q:'À quel point crois-tu maintenant la première ?',k:'apres'}],
  "Une croyance ancienne ne bouge pas en un jour. Chaque fois que tu remarques ce qui la contredit, tu l\'assouplis un peu.",'decouverte'],
 ['chaine','soi','Comprendre une réaction','De l\'étincelle à ce que j\'ai fait.',8,'Analyse en chaîne (TCD)',[
  {t:'texte',q:'Ma réaction',aide:'Ce que j\'ai fait et que j\'aimerais comprendre.',k:'reaction'},
  {t:'texte',q:'Ce qui l\'a déclenchée',k:'declencheur'},
  {t:'multi',q:'Ce qui me rendait plus vulnérable ce jour-là',o:['Fatigue','Faim','Stress accumulé','Douleur','Solitude','Alcool','Une mauvaise nouvelle','Rien de particulier'],k:'vuln'},
  {t:'texte',q:'Mes pensées, juste avant',k:'pensees'},
  {t:'emotions',q:'Mes émotions',k:'emo'},
  {t:'texte',q:'Les conséquences, pour moi et pour les autres',k:'consq'},
  {t:'texte',q:'Où, dans la chaîne, aurais-je pu faire autrement ?',k:'maillon'}],
  "Une réaction n\'arrive jamais de nulle part. Voir la chaîne, c\'est trouver les maillons où tu peux agir.",'decouverte'],
 ['protections','soi','Mes protections','Ce que je fais pour ne pas avoir mal.',6,'Piste d\'introspection',[
  {t:'multi',q:'Lesquelles reconnais-tu chez toi ?',o:['Éviter ce qui fait peur','Tout contrôler, tout prévoir','Faire plaisir, ne pas décevoir','Être parfait{|e}','Me replier, m\'isoler','Me suroccuper','Faire de l\'humour','Tout rationaliser','Attaquer avant d\'être attaqué{|e}','Ne compter que sur moi'],k:'prot'},
  {t:'texte',q:'Contre quoi te protègent-elles ?',k:'contre'},
  {t:'texte',q:'Comment t\'ont-elles aidé{|e} ?',k:'aide'},
  {t:'texte',q:'Quand te coûtent-elles aujourd\'hui ?',k:'coute'}],
  "Ces protections ont été tes alliées. Tu peux les remercier, et choisir quand tu n\'en as plus besoin.",'decouverte'],
 ['relationnel','soi','Moi dans mes relations','Mes façons d\'être avec les autres.',6,'Piste d\'introspection',[
  {t:'choix',q:'Quand quelqu\'un s\'éloigne, j\'ai tendance à…',o:['M\'inquiéter et chercher à me rassurer','Prendre de la distance moi aussi','Faire comme si de rien n\'était','Ça dépend beaucoup des personnes'],k:'eloigne'},
  {t:'choix',q:'Dans un conflit, je…',o:['M\'efface pour éviter la tension','Défends mon point de vue','M\'énerve vite puis regrette','Cherche un compromis','Me ferme'],k:'conflit'},
  {t:'choix',q:'Demander de l\'aide, pour moi, c\'est…',o:['Facile','Possible avec certaines personnes','Difficile','Presque impossible'],k:'aide'},
  {t:'texte',q:'Qu\'aimerais-tu changer, même un peu, dans ta façon d\'être avec les autres ?',k:'changer'}],
  "Ces réponses ne disent pas qui tu es : elles décrivent des habitudes, qui peuvent bouger. L\'univers « Relations » ira plus loin.",'decouverte'],
 ['decouverte','soi','Écrire pour me découvrir','Une question, quelques lignes.',5,'Piste d\'introspection',[
  {t:'texte',q:'@question',k:'texte'}],
  "Une question par jour, et peu à peu une carte de toi se dessine.",'decouverte']];

/* Questions du journal de découverte (une par jour) */
const QUESTIONS=["Qu\'est-ce qui m\'a donné de l\'énergie cette semaine ?","Quand est-ce que je me suis senti{|e} le plus moi-même récemment ?","Qu\'est-ce que je fais parce que je le dois, et que j\'aimerais faire autrement ?","De quoi suis-je fi{er|ère}, même si personne ne le sait ?","Qu\'est-ce que j\'ai appris sur moi cette année ?","Quelle petite chose me rend heureu{x|se} sans que je la remarque ?","Qu\'est-ce que je m\'interdis, et pourquoi ?","Qu\'aurais-je besoin d\'entendre aujourd\'hui ?","Quelle personne me fait du bien, et pourquoi ?","Qu\'est-ce que je laisse passer alors que ça compte pour moi ?","À quoi je dis oui alors que je pense non ?","Qu\'est-ce que l\'enfant que j\'étais aimerait me dire ?","Quelle peur m\'empêche d\'avancer en ce moment ?","Qu\'est-ce qui me repose vraiment ?","Si j\'étais plus doux{|ce} avec moi, que changerais-je ?","Quel compliment ai-je du mal à recevoir ?","Qu\'est-ce qui me met en colère, et qu\'est-ce que ça dit de mes valeurs ?","Quel moment de ma vie m\'a rendu{|e} plus fort{|e} ?"];

/* Les valeurs (à trier) : [nom, description courte] */
const VALEURS=[['Authenticité','Être vrai{|e}, fidèle à soi'],['Liberté','Choisir sa vie'],['Famille','Prendre soin des siens'],['Amitié','Des liens choisis et fidèles'],['Amour','Aimer et être aimé{|e}'],['Sécurité','Un cadre stable et sûr'],['Honnêteté','Dire vrai'],['Justice','Que chacun soit traité équitablement'],['Bienveillance','Vouloir du bien, à soi et aux autres'],['Générosité','Donner, partager'],['Créativité','Inventer, créer'],['Curiosité','Découvrir, comprendre'],['Apprendre','Grandir par la connaissance'],['Aventure','Explorer, oser'],['Nature','Être relié{|e} au vivant'],['Beauté','Remarquer et créer du beau'],['Santé','Prendre soin de son corps'],['Spiritualité','Se relier à plus grand que soi'],['Sens','Que ce que je fais ait du sens'],['Humour','Rire, alléger'],['Loyauté','Être là pour les autres'],['Respect','Respecter et être respecté{|e}'],['Autonomie','Décider par moi-même'],['Courage','Agir malgré la peur'],['Persévérance','Continuer malgré les obstacles'],['Simplicité','Aller à l\'essentiel'],['Harmonie','La paix avec soi et les autres'],['Réussite','Atteindre ce que je vise'],['Transmettre','Partager ce que j\'ai appris'],['Solidarité','Aider, être ensemble'],['Calme','La sérénité, la lenteur'],['Joie','Savourer la vie'],['Indépendance','Ne pas dépendre des autres'],['Accomplissement','Aller au bout de ce qui compte'],['Gratitude','Reconnaître ce que j\'ai reçu'],['Tendresse','La douceur dans les liens']];

/* Les 24 forces de caractère (classification de Peterson et Seligman), descriptions écrites pour ELYRA :
   [nom, description, exemple d\'usage nouveau] */
const FORCES=[
 ['Créativité','Trouver des idées et des façons de faire nouvelles.','Résoudre un petit souci du quotidien d\'une façon inhabituelle.'],
 ['Curiosité','S\'intéresser, poser des questions, explorer.','Essayer un lieu, un plat ou un sujet inconnu.'],
 ['Ouverture d\'esprit','Examiner les choses sous plusieurs angles avant de juger.','Chercher sincèrement l\'argument de quelqu\'un qui pense autrement.'],
 ['Amour d\'apprendre','Aimer acquérir de nouvelles connaissances.','Apprendre une chose nouvelle de 10 minutes chaque jour.'],
 ['Sagesse','Donner de bons conseils, voir l\'essentiel.','Aider quelqu\'un à prendre du recul sur une décision.'],
 ['Courage','Agir malgré la peur ou la difficulté.','Dire une chose importante que tu retenais.'],
 ['Persévérance','Aller au bout de ce qu\'on commence.','Terminer une petite tâche laissée de côté.'],
 ['Honnêteté','Être vrai{|e}, sincère, assumer ses choix.','Dire avec douceur ce que tu penses vraiment.'],
 ['Vitalité','Aborder la vie avec élan et énergie.','Mettre de l\'élan dans une activité ordinaire : danser en rangeant.'],
 ['Capacité d\'aimer','Donner et recevoir de l\'affection.','Dire à quelqu\'un ce qu\'il représente pour toi.'],
 ['Gentillesse','Faire du bien aux autres, sans attendre de retour.','Faire un geste gentil anonyme.'],
 ['Intelligence sociale','Comprendre ce que vivent les autres et s\'ajuster.','Remarquer l\'humeur de quelqu\'un et lui demander comment il va.'],
 ['Esprit d\'équipe','Être fiable et engagé{|e} dans un groupe.','Proposer ton aide dans un projet commun.'],
 ['Équité','Traiter chacun de façon juste.','Donner la parole à quelqu\'un qu\'on écoute peu.'],
 ['Leadership','Organiser, entraîner un groupe avec bienveillance.','Organiser un moment ensemble.'],
 ['Pardon','Laisser une chance, ne pas rester dans la rancune.','Lâcher une petite rancune, pour toi.'],
 ['Humilité','Laisser parler ses actes, sans se mettre en avant.','Mettre en valeur la réussite d\'un autre.'],
 ['Prudence','Réfléchir avant d\'agir, éviter les risques inutiles.','Prendre une décision importante après une nuit de réflexion.'],
 ['Maîtrise de soi','Réguler ses envies et ses réactions.','Attendre 10 minutes avant de répondre à un message qui t\'agace.'],
 ['Sens de la beauté','Remarquer et apprécier le beau, le bien fait.','Prendre chaque jour une photo de quelque chose de beau.'],
 ['Gratitude','Remarquer ce qui est bon et dire merci.','Écrire un mot de remerciement.'],
 ['Espoir','Croire que l\'avenir peut être bon et y travailler.','Écrire ce que tu aimerais vivre dans un an.'],
 ['Humour','Faire rire, voir le côté léger.','Partager quelque chose de drôle avec quelqu\'un qui a une journée difficile.'],
 ['Spiritualité','Chercher du sens, se sentir relié{|e} à plus grand.','Prendre un moment de silence pour réfléchir à ce qui compte.']];

/* Le petit bilan des besoins (questions écrites pour ELYRA, non validées) : [id, nom, [3 affirmations], idées] */
const BILAN=[
 ['autonomie','Autonomie',['Je me sens libre de mes choix au quotidien.','Je fais surtout des choses qui me ressemblent.','Je peux dire ce que je pense.'],'Prendre une petite décision rien que pour toi ; dire non à une chose qui ne te ressemble pas.'],
 ['competence','Compétence',['Je me sens capable de faire ce qu\'on attend de moi.','Je vois mes progrès.','Je réussis des choses qui comptent pour moi.'],'Choisir une petite tâche réalisable et la finir ; noter tes réussites du jour.'],
 ['lien','Lien',['Je me sens proche de certaines personnes.','Je me sens compris{|e}.','Je peux compter sur quelqu\'un.'],'Envoyer un message à quelqu\'un qui compte ; proposer un moment ensemble.'],
 ['securite','Sécurité',['Je me sens globalement en sécurité dans ma vie.','Mon quotidien est assez stable.','Je sais vers qui me tourner en cas de difficulté.'],'Créer une petite routine rassurante ; compléter ton kit de secours.'],
 ['repos','Repos',['Je dors suffisamment.','J\'ai des moments pour souffler.','Je m\'autorise à ne rien faire.'],'Protéger un moment sans rien à faire ; une séance de détente le soir.'],
 ['sens','Sens',['Ce que je fais a du sens pour moi.','Je vis en accord avec mes valeurs.','J\'ai des choses qui me donnent envie d\'avancer.'],'Faire un geste en lien avec l\'une de tes valeurs ; noter ce qui t\'a semblé juste aujourd\'hui.']];
const BILAN_REP=['Pas du tout','Un peu','Moyennement','Plutôt','Tout à fait'];

/* Catégories du journal d\'évolution : [id, nom, couleur] */
const JCAT=[['pensee','Pensée','#7F86B8'],['emotion','Émotion','#9C8FC9'],['analyse','Situation analysée','#D08A7E'],['difficulte','Difficulté','#B89BA6'],['prise','Prise de conscience','#7FA8B8'],['reussite','Réussite','#8DB48E'],['objectif','Objectif','#C7A56A'],['decouverte','Découverte de soi','#E3A3B5'],['relation','Relation','#E8A06A'],['souvenir','Expérience passée','#B5A36A']];

/* Thèmes du profil (pour les suggestions) */
const THEMES=[['emotions','Comprendre mes émotions'],['soi','Mieux me connaître'],['confiance','Confiance en moi'],['relations','Mes relations'],['mental','Mes pensées'],['objectifs','Mes objectifs'],['blessures','Mon histoire'],['epanouir','M\'épanouir']];

return {ADJ,U,INTRO,BIENTOT,DEJA,ROUE,BESOINS,FICHES,EX,QUESTIONS,VALEURS,FORCES,BILAN,BILAN_REP,JCAT,THEMES};
})();
