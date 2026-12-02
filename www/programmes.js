/* ELYRA — Santé & Équilibre : Mes programmes bien-être (7, 14 ou 30 jours), qui s'appuient sur les exercices existants.
   Chaque jour : une action simple, un exercice de l'appli, une case « fait », un mot sur le ressenti. Bilan à la fin.
   Données : ST.prof.sante.prog = {k:{done:{jour:{t,r}}, bilan}} */
(function(){
const A=window.ElyraApp;if(!A)return;const {$,$$,esc,G,setP,doEx}=A;
const P=[
 ['energie','Retrouver son énergie',"Une semaine pour remettre doucement de l'élan dans tes journées, sans forcer.","Mieux repérer ce qui te recharge et ce qui te vide, et installer de petites habitudes qui redonnent de l'énergie.",[
  ['Observer ton énergie',"Note ton énergie trois fois aujourd'hui (matin, midi, soir) dans « Noter ma journée ».",'med:minute'],
  ['La lumière du matin',"Sors ou mets-toi près d'une fenêtre 10 minutes dans l'heure qui suit ton réveil.",'med:matin'],
  ['Bouger un peu',"Marche 10 minutes, idéalement après un repas.",'med:marche'],
  ['Un petit-déjeuner qui tient',"Ajoute une protéine à ton petit-déjeuner (yaourt, œuf, skyr…).",'rec:pdj2'],
  ['Les pauses qui rechargent',"Prends 2 vraies pauses de 3 minutes, sans écran.",'med:pause'],
  ['Le corps qui se réveille',"Fais quelques étirements doux le matin.",'med:yogamatin'],
  ['Bilan',"Qu'est-ce qui t'a le plus redonné d'énergie cette semaine ?",'']]],
 ['dormir','Mieux dormir',"Sept soirs pour préparer un sommeil plus apaisé.","Construire une routine du soir rassurante et réduire les ruminations au coucher.",[
  ['Un horaire régulier',"Choisis une heure de lever fixe pour la semaine, même le week-end.",'med:soir'],
  ['La lumière du soir',"Une heure avant de dormir, baisse les lumières et les écrans.",'med:relax'],
  ['Vider sa tête',"Écris tes pensées et ta liste du lendemain avant de te coucher.",'med:penseeslit'],
  ['Le corps qui se pose',"Fais le scan du corps pour dormir une fois couchée.",'med:scandodo'],
  ['Une boisson douce',"Remplace le café de l'après-midi par une tisane.",'med:tisane'],
  ['Si tu te réveilles',"Écoute la séance des réveils nocturnes si tu te réveilles cette nuit.",'med:reveil'],
  ['Bilan',"Qu'est-ce qui a le plus aidé ton sommeil ?",'']]],
 ['tensions','Apaiser les tensions physiques',"Une semaine courte pour relâcher le corps. Pour aller plus loin, le programme « Relâcher le corps anxieux » en 30 jours est dans Moi.","Repérer et relâcher les tensions des épaules, de la mâchoire et du dos.",[
  ['État des lieux',"Fais l'état des lieux du corps et note la zone la plus tendue.",'med:rc_etat'],
  ['La mâchoire',"Dents séparées, langue posée : rappelle-toi ce geste 5 fois aujourd'hui.",'med:rc_machoire'],
  ['Les trapèzes',"Fais les gestes doux pour les trapèzes.",'med:rc_trapezes'],
  ['Le dos',"Lève-toi et bouge toutes les heures si tu es assise longtemps.",'med:rc_omoplates'],
  ['Relâcher tout le corps',"Essaie la relaxation musculaire progressive.",'med:jacobsonexpress'],
  ['Récupérer',"Offre-toi 5 minutes de vraie récupération ce soir.",'med:rc_recup'],
  ['Bilan',"Quelle zone s'est le plus apaisée ?",'']]],
 ['digestion','Améliorer son confort digestif',"Une semaine d'observation douce de ta digestion, sans régime strict.","Mieux comprendre ce qui aide ton ventre : rythme des repas, stress, aliments, sans conclure trop vite.",[
  ['Observer',"Note ta digestion du jour dans « Noter ma journée ».",''],
  ['Manger posément',"Prends au moins 20 minutes pour un repas, assise, sans écran.",'med:respi'],
  ['Le journal des repas',"Note tes repas d'aujourd'hui dans « Scanner mes repas ».",''],
  ['Le stress et le ventre',"Fais une respiration lente avant le repas du soir.",'br:coh'],
  ['Bouger après manger',"Marche 10 minutes après un repas.",'med:marche'],
  ['Une recette douce',"Essaie une recette du filtre « Digestif ».",'rec:dej4'],
  ['Bilan',"Qu'as-tu remarqué sur ton ventre cette semaine ? Si des douleurs, du sang ou une perte de poids apparaissent, consulte un médecin.",'']]],
 ['alimentation','Rééquilibrer son alimentation',"Une semaine de petits pas, sans interdits.","Composer des repas plus équilibrés, avec plaisir et sans restriction.",[
  ['L\'assiette équilibrée',"À un repas, vise : la moitié de légumes, un quart de protéines, un quart de féculents.",'rec:dej1'],
  ['Les protéines',"Ajoute une source de protéines à chaque repas aujourd'hui.",'rec:pdj4'],
  ['Les fibres',"Ajoute un fruit ou un légume de plus que d'habitude.",'rec:col1'],
  ['Boire',"Vise 6 à 8 verres d'eau, note-les dans « Noter ma journée ».",''],
  ['Préparer à l\'avance',"Génère un menu de la semaine et ta liste de courses.",''],
  ['Le plaisir',"Savoure un aliment que tu aimes, lentement, sans culpabilité.",'col4'],
  ['Bilan',"Quel petit changement veux-tu garder ?",'']]],
 ['peri','Accompagner la périménopause',"Une semaine pour mieux comprendre ce que ton corps traverse, et te soutenir.","Suivre tes symptômes, soutenir ton sommeil et ton humeur, et savoir quand en parler à ton médecin.",[
  ['Suivre sans juger',"Note tes ressentis du jour dans « Mon cycle & mes hormones ».",''],
  ['Le sommeil',"Garde la chambre fraîche et une routine du soir.",'med:longdodo'],
  ['Les bouffées de chaleur',"Repère ce qui les déclenche (chaleur, alcool, épices, stress) sans tout supprimer.",'br:coh'],
  ['Les os et les muscles',"Bouge 20 minutes : marche rapide ou renforcement doux.",'med:yogachaise'],
  ['L\'humeur',"Prends un moment de calme pour toi.",'med:douceur'],
  ['L\'assiette',"Pense calcium, protéines et oméga-3 (recettes « Ménopause »).",'rec:din5'],
  ['Bilan',"Note tes questions pour ton ou ta gynécologue : des traitements existent, parles-en.",'']]],
 ['meno','Mieux vivre la ménopause',"Sept jours pour prendre soin de toi à cette étape de la vie.","Apaiser les symptômes du quotidien et prendre soin de ton corps sur le long terme.",[
  ['Faire le point',"Note tes ressentis du jour (bouffées, sommeil, humeur).",''],
  ['Rafraîchir',"Prépare une routine fraîcheur : vêtements en couches, eau, respiration lente.",'br:coh'],
  ['Dormir mieux',"Écoute « Glisser vers le sommeil » ce soir.",'med:longdodo'],
  ['Bouger pour ses os',"Marche 20 à 30 minutes, ou du renforcement doux.",'med:marche'],
  ['La confiance',"Prends un moment pour toi et ce que tu aimes.",'med:estime'],
  ['L\'assiette',"Une recette riche en calcium et en protéines.",'rec:din2'],
  ['Bilan',"Un saignement après la ménopause doit toujours être montré à un médecin. Quelles questions veux-tu poser lors de ta prochaine consultation ?",'']]],
 ['habitudes','Installer des habitudes durables',"Une semaine pour apprendre à installer une habitude qui tienne.","Choisir une petite habitude, l'accrocher à ton quotidien et la garder sans pression.",[
  ['Choisir petit',"Choisis UNE habitude minuscule (par exemple : 1 minute de respiration après le café).",'med:minute'],
  ['L\'accrocher',"Associe-la à quelque chose que tu fais déjà chaque jour.",''],
  ['La rendre agréable',"Ajoute un petit plaisir : une musique, une tasse de thé.",'snd'],
  ['Les obstacles',"Prévois quoi faire si tu oublies : « si je n'ai pas pu, je la fais le soir ».",''],
  ['La célébrer',"Félicite-toi à chaque fois, même pour une minute.",''],
  ['Être douce avec soi',"Un jour raté n'efface rien : on reprend simplement.",'med:douceur'],
  ['Bilan',"Ton habitude a-t-elle trouvé sa place ? Faut-il la rendre plus petite ?",'']]],
 ['securite','Retrouver sa sécurité',"Une semaine pour renforcer ta sensation de sécurité intérieure.","Retrouver des appuis concrets quand l'angoisse monte, et les rendre familiers.",[
  ['Les appuis du corps',"Fais l'ancrage par les pieds.",'med:ancragepieds'],
  ['Les sens',"Essaie l'ancrage 5-4-3-2-1.",'med:ancrage54321'],
  ['Ton lieu sûr',"Écoute « Ma sécurité intérieure ».",'med:longsecu'],
  ['Ton kit',"Complète ton kit de secours personnel (Moi › Kit).",''],
  ['Les personnes ressources',"Ajoute une ou deux personnes de confiance à ton kit.",''],
  ['La respiration douce',"Essaie l'expiration prolongée, sans forcer.",'med:expiration'],
  ['Bilan',"Quel appui veux-tu garder pour les jours difficiles ?",'']]],
 ['relations','Mes relations, en douceur (7 jours)',"Une semaine pour prendre ta place dans tes relations : dire tes besoins, poser des limites, prendre soin de toi et des autres.","Oser dire, oser refuser, et se sentir plus en paix avec les autres.",[
  ['Ce que je donne',"Écoute « Prendre soin de soi quand on s'occupe des autres ».",'med:lien_aidant'],
  ['Mes besoins',"Prépare une demande que tu aimerais faire à quelqu'un.",'med:lien_besoin'],
  ['Dire non',"Repère une situation où tu aimerais dire non, et prépare ta phrase.",'med:lien_limite'],
  ['Après une tension',"Si une dispute a eu lieu, prends ce moment pour redescendre.",'med:lien_dispute'],
  ['Mes proches',"Dépose ce qui ne dépend pas de toi dans tes inquiétudes pour un proche.",'med:lien_proche'],
  ['Un petit pas',"Fais la demande ou pose la limite préparée cette semaine, même en petit.",'med:act_pas'],
  ['Bilan',"Qu'est-ce qui a changé dans tes relations cette semaine ?",'']]],
 ['emotions','Apprivoiser les émotions fortes (7 jours)',"Les outils de la TCD, une semaine pour apprendre à traverser les émotions qui débordent.","Avoir des gestes simples quand la colère, la panique ou la tristesse montent trop fort.",[
  ['Redescendre',"Apprends les quatre gestes TIP pour faire redescendre le corps.",'med:tcd_tip'],
  ['Les cinq sens',"Note ce qui t'apaise par la vue, l'ouïe, l'odorat, le goût et le toucher.",'med:tcd_sens'],
  ['Vérifier les faits',"Reprends une situation récente et sépare les faits de l'interprétation.",'med:tcd_faits'],
  ['L\'action opposée',"Choisis une petite action opposée à ce que l'émotion te pousse à faire.",'med:tcd_oppose'],
  ['Accepter',"Essaie l'acceptation radicale sur une situation que tu ne peux pas changer.",'med:tcd_accept'],
  ['L\'esprit sage',"Avant une décision, prends le temps de consulter ton esprit sage.",'med:tcd_sage'],
  ['Bilan',"Quel outil garderas-tu pour les moments où ça déborde ?",'']]],
 ['act14','Vivre avec l\'anxiété autrement (14 jours)',"Deux semaines inspirées de la thérapie d'acceptation et d'engagement (ACT) : moins lutter contre l'anxiété, et reprendre de la place pour ce qui compte.","Apprendre à prendre du recul sur les pensées, à faire de la place aux émotions, et à agir selon tes valeurs.",[
  ['La lutte',"Remarque aujourd'hui tout ce que tu fais pour éviter ou chasser l'anxiété. Juste remarquer.",'med:stop'],
  ['Les pensées collantes',"Essaie : « je remarque que j'ai la pensée que… ».",'med:act_pensee'],
  ['La rivière',"Regarde tes pensées passer comme des feuilles sur l'eau.",'med:riviere'],
  ['Faire de la place',"Respire autour d'une émotion difficile au lieu de la repousser.",'med:act_place'],
  ['Le ciel et la météo',"Découvre la partie de toi qui observe, toujours calme.",'med:act_ciel'],
  ['Accueillir une sensation',"Observe une sensation du corps comme un scientifique curieux.",'med:rc_accueil'],
  ['Bilan de la semaine',"Qu'est-ce qui change quand tu luttes un peu moins ?",''],
  ['Ce qui compte',"Retrouve tes valeurs, au-delà de l'anxiété.",'med:act_valeurs'],
  ['Un petit pas',"Choisis une petite action guidée par une valeur, et fais-la.",'med:act_pas'],
  ['Le moment présent',"Reviens trois fois aujourd'hui à tes cinq sens.",'med:ancrage54321'],
  ['La bienveillance',"Parle-toi comme tu parlerais à une amie qui a peur.",'med:douceur'],
  ['Encore un pas',"Choisis une action un peu plus grande vers ce qui compte, avec l'anxiété dans le sac si elle est là.",'med:act_pas'],
  ['Ta boussole',"Note dans ton journal tes valeurs et un pas pour la semaine prochaine.",''],
  ['Bilan',"Qu'est-ce que tu gardes de ces deux semaines ?",'']]],
 ['serenite30','30 jours pour apprivoiser l\'anxiété',"Un mois, un petit pas par jour : apaiser le corps, prendre du recul sur les pensées, retrouver confiance et élan.","Construire, jour après jour, une boîte à outils solide contre l'anxiété, à ton rythme.",[
  ['Faire le point',"Note ton niveau de stress aujourd'hui, sans le juger.",'med:minute'],
  ['Respirer doucement',"Essaie l'expiration prolongée, sans forcer.",'med:expiration'],
  ['Les appuis',"Fais l'ancrage par les pieds.",'med:ancragepieds'],
  ['Relâcher',"Repère et relâche tes tensions.",'med:rc_lacher'],
  ['Les cinq sens',"Essaie l'ancrage 5-4-3-2-1.",'med:ancrage54321'],
  ['La pause STOP',"Fais une pause STOP au milieu de ta journée.",'med:stop'],
  ['Bilan de la semaine 1',"Quel outil t'a le plus aidé{e} ?",''],
  ['L\'alarme',"Comprends ton alarme intérieure.",'med:rc_alarme'],
  ['Les pensées collantes',"Prends du recul sur une pensée qui revient.",'med:act_pensee'],
  ['La rivière',"Laisse passer tes pensées.",'med:riviere'],
  ['Faire de la place',"Respire autour d'une émotion difficile.",'med:act_place'],
  ['La peur de perdre le contrôle',"Regarde cette peur avec un peu de recul.",'med:rc_controle'],
  ['Différer',"Repousse une vérification de cinq minutes.",'med:rc_differer'],
  ['Bilan de la semaine 2',"Qu'est-ce qui a changé dans ta façon de vivre l'anxiété ?",''],
  ['Le flottement',"Si tu connais la sensation de flottement, entraîne-toi à t'appuyer sur le sol.",'med:flotte'],
  ['Des jambes solides',"Fais les petits gestes pour des jambes solides.",'med:jambes'],
  ['Marcher en confiance',"Marche lentement en sentant tes appuis.",'med:rc_marche'],
  ['Les sensations ordinaires',"Nomme tes sensations de façon neutre.",'med:rc_ordinaire'],
  ['L\'anticipation',"Prépare une situation qui t'inquiète, avec un corps plus calme.",'med:rc_anticip'],
  ['Le ciel et la météo',"Retrouve la partie de toi qui observe.",'med:act_ciel'],
  ['Bilan de la semaine 3',"De quoi es-tu fier{e} cette semaine ?",''],
  ['Ce qui compte',"Retrouve tes valeurs.",'med:act_valeurs'],
  ['Un petit pas',"Fais une petite action vers ce qui compte.",'med:act_pas'],
  ['Savourer',"Savoure trois petits moments aujourd'hui.",'med:rc_plaisir'],
  ['Le repos',"Repose-toi sans surveiller ton corps.",'med:rc_repos'],
  ['Ta sécurité intérieure',"Écoute « Ma sécurité intérieure ».",'med:longsecu'],
  ['Ton kit',"Complète ton kit de secours avec tes meilleurs outils.",''],
  ['Ton rituel',"Fais ton rituel du corps.",'med:rc_rituel'],
  ['Être douce avec soi',"Offre-toi un moment de bienveillance.",'med:douceur'],
  ['Bilan',"Qu'est-ce que tu retiens de ce mois ? Qu'est-ce que tu veux garder ?",'']]],
 ["vn7","Découvrir son système nerveux (7 jours)","Une semaine pour comprendre comment ton corps passe du mode alerte au mode repos, et goûter aux premiers outils.","Comprendre le rôle du nerf vague et du système parasympathique, et repérer les exercices qui t'apaisent le mieux.",[
  ["Comprendre","Lis la partie « Comprendre » de l'espace Nerf vague, puis fais 3 minutes de respiration lente.","br:coh"],
  ["Le souffle lent","5 minutes à environ 6 respirations par minute, assis{e}, sans forcer.","br:coh"],
  ["L'expiration qui apaise","Allonge un peu tes expirations, juste ce qui reste confortable.","med:expiration"],
  ["La voix qui vibre","Fredonne doucement, bouche fermée, sur quelques longues expirations.","med:vn_fredon"],
  ["Le corps qui relâche","Contracte puis relâche les muscles, des pieds à la tête.","med:jacobsonexpress"],
  ["S'orienter","Laisse ton regard explorer la pièce, lentement, pour dire au corps qu'ici tout va bien.","med:vn_orient"],
  ["Bilan","Quel exercice t'a le plus apaisé{e} cette semaine ? Garde-le dans ton kit.",""]]],
 ["vn14","Installer des habitudes de régulation (14 jours)","Deux semaines pour faire de la régulation nerveuse une petite habitude quotidienne, comme se brosser les dents.","Pratiquer chaque jour quelques minutes, à un moment fixe, et apprendre à revenir au calme plus vite.",[
  ["Choisir ton moment","Choisis un moment fixe pour les 14 prochains jours (après le café, avant de dormir…). Commence par 5 minutes de respiration lente.","br:coh"],
  ["Le ventre qui respire","Respire avec le ventre, une main posée dessus.","med:vn_diaph"],
  ["Fredonner","Fredonne quelques minutes, puis remarque ton souffle.","med:vn_fredon"],
  ["La mâchoire","Dents séparées, langue posée : rappelle-toi ce geste 5 fois aujourd'hui.","med:rc_machoire"],
  ["S'orienter","Fais l'exercice d'orientation une fois au calme, une fois après un moment tendu.","med:vn_orient"],
  ["L'étreinte du papillon","Tapote doucement, en alternance, les bras croisés.","med:vn_papillon"],
  ["Mi-parcours","Refais 5 minutes de respiration lente. Remarques-tu une différence avec le premier jour ?","br:coh"],
  ["Le son « vou »","Un son grave et long, qui vibre dans le ventre.","med:vn_voo"],
  ["Les épaules","Relâche les trapèzes avec des gestes doux.","med:rc_trapezes"],
  ["Le balancement","Berce-toi doucement quelques minutes.","med:vn_balance"],
  ["Après un stress","La prochaine fois qu'un moment est tendu, fais le retour au calme juste après.","med:vn_retour"],
  ["L'expiration longue","Inspire 4 temps, expire 6 temps, pendant quelques minutes.","br:apaise"],
  ["Ton mélange","Laisse ELYRA te proposer un enchaînement selon ton état du moment.","guide"],
  ["Bilan","Quel petit rituel veux-tu garder pour la suite ?",""]]],
 ["vn30","30 jours pour mieux gérer son stress","Un mois en quatre étapes : le souffle, la voix et le corps, les émotions, puis la récupération.","Disposer d'une boîte à outils variée pour réguler ton système nerveux, et savoir lesquels utiliser selon le moment.",[
  ["Semaine 1 · Le souffle","5 minutes de respiration lente, à environ 6 respirations par minute.","br:coh"],
  ["L'expiration 4-6","Inspire 4 temps, expire 6 temps.","br:apaise"],
  ["Le ventre","Respiration diaphragmatique, une main sur le ventre.","med:vn_diaph"],
  ["Expirer longtemps","Allonge doucement tes expirations.","med:expiration"],
  ["L'espace de respiration","Trois minutes pour passer du pilote automatique à la présence, trois fois aujourd'hui.","med:pc_er3"],
  ["Respirer en marchant","Pendant une marche, cale tes pas sur ton souffle : 3 pas en inspirant, 4 en expirant.","med:marche"],
  ["Bilan de la semaine 1","Quel souffle te convient le mieux ? Note-le.",""],
  ["Semaine 2 · La voix","Fredonne quelques minutes.","med:vn_fredon"],
  ["Le son « vou »","Un son grave, long, qui vibre dans le ventre.","med:vn_voo"],
  ["Chanter doucement","Tiens des voyelles, comme une berceuse sans paroles.","med:vn_chant"],
  ["Le corps · Jacobson","Contracter puis relâcher, groupe par groupe.","med:jacobson"],
  ["Les épaules","Relâche les trapèzes.","med:rc_trapezes"],
  ["Le balancement","Berce-toi doucement.","med:vn_balance"],
  ["Bilan de la semaine 2","La voix ou le corps : qu'est-ce qui t'apaise le plus vite ?",""],
  ["Semaine 3 · L'ancrage","Fais l'ancrage 5-4-3-2-1 : 5 choses que tu vois, 4 que tu touches, 3 que tu entends…","sos:ground"],
  ["S'orienter","Laisse ton regard explorer lentement la pièce.","med:vn_orient"],
  ["L'étreinte du papillon","Tapotements doux et alternés, bras croisés.","med:vn_papillon"],
  ["Apprivoiser les sensations","À un moment calme, observe une sensation du corps avec curiosité.","med:vn_sensations"],
  ["Sortir de l'alerte","Tourne ton attention vers l'extérieur.","med:rc_dehors"],
  ["Pleine conscience","Quelques minutes d'attention au souffle.","med:pc_souffle"],
  ["Bilan de la semaine 3","Qu'est-ce qui t'aide quand tu te sens en alerte ?",""],
  ["Semaine 4 · Après un stress","Fais le retour au calme après un moment tendu.","med:vn_retour"],
  ["Détente profonde","Un long moment allongé{e}, pour toi.","med:vn_profond"],
  ["L'eau fraîche","Essaie l'eau fraîche sur le visage, si aucune précaution ne te concerne.","med:vn_eau"],
  ["Acupression du soir","Fais la séance d'acupression avant le coucher.","mtc:coucher"],
  ["Le scan du soir","Le scan du corps pour s'endormir.","med:scandodo"],
  ["Récupérer","Offre-toi 5 minutes de vraie récupération.","med:rc_recup"],
  ["Ton plan d'entretien","Note dans ton plan les 3 outils que tu gardes.","rechute"],
  ["Ton mélange","Laisse ELYRA te proposer un enchaînement selon ton état du moment.","guide"],
  ["Bilan","Qu'est-ce qui a le plus changé en un mois ?",""]]],
 ["vntag","Spécial anxiété généralisée (14 jours)","Deux semaines pour calmer le corps qui s'inquiète, en lien avec les outils de l'anxiété généralisée.","Associer la régulation du corps aux outils qui travaillent sur les inquiétudes : le moment d'inquiétude, la relaxation appliquée, l'attention.",[
  ["Le souffle qui ralentit","Inspire 4 temps, expire 6 temps, 5 minutes.","br:apaise"],
  ["Ranger les inquiétudes","Mets en place ton moment d'inquiétude.","inquietude"],
  ["Fredonner","Quand les pensées tournent, fredonne quelques minutes.","med:vn_fredon"],
  ["La détente éclair","Apprends la relaxation éclair.","med:ra_eclair"],
  ["L'attention","Entraîne ton attention avec la version courte.","med:att_court"],
  ["Le corps en alerte","Relâche la mâchoire et les épaules.","med:rc_machoire"],
  ["Bilan à mi-parcours","Refais 5 minutes de souffle lent. Qu'est-ce qui a déjà changé ?","br:coh"],
  ["L'espace de respiration","Trois minutes, trois fois aujourd'hui.","med:pc_er3"],
  ["Apprivoiser les sensations","À un moment calme, observe une sensation sans la fuir.","med:vn_sensations"],
  ["Le papillon","L'étreinte du papillon quand l'inquiétude monte.","med:vn_papillon"],
  ["Acupression","Fais la séance anti-stress express.","mtc:antistress"],
  ["Après un pic","Utilise le retour au calme après un moment d'inquiétude.","med:vn_retour"],
  ["Ton mélange","Laisse ELYRA te proposer un enchaînement selon ton état.","guide"],
  ["Bilan","Quels outils veux-tu garder pour les jours d'inquiétude ?",""]]],
 ["vnhyper","Spécial hypervigilance corporelle (14 jours)","Deux semaines pour que le corps cesse d'être surveillé en permanence, et retrouve une sensation de sécurité.","Déplacer doucement l'attention du corps vers le monde, et apprendre à tolérer les sensations ordinaires sans s'alarmer.",[
  ["S'orienter","Regarde lentement autour de toi : ici, maintenant, pas de danger.","med:vn_orient"],
  ["Le dehors","Tourne ton attention vers l'extérieur.","med:rc_dehors"],
  ["Le souffle lent","5 minutes de respiration lente, sans contrôler.","br:coh"],
  ["L'alarme du corps","Comprendre la fausse alarme.","med:rc_alarme"],
  ["Le papillon","Tapotements doux et alternés.","med:vn_papillon"],
  ["L'ordinaire","Remarque les sensations ordinaires, sans les interpréter.","med:rc_ordinaire"],
  ["Bilan à mi-parcours","As-tu moins vérifié ton corps cette semaine ? Même un peu, c'est un progrès.",""],
  ["Apprivoiser les sensations","Observe une sensation avec curiosité, à un moment calme.","med:vn_sensations"],
  ["Lâcher la surveillance","Pratique le lâcher-prise.","med:rc_lacher"],
  ["Le balancement","Berce-toi doucement.","med:vn_balance"],
  ["Fredonner","La vibration de la voix comme point d'appui.","med:vn_fredon"],
  ["Différer la vérification","Quand l'envie de vérifier vient, attends 10 minutes.","med:rc_differer"],
  ["Ton mélange","Laisse ELYRA te proposer un enchaînement selon ton état.","guide"],
  ["Bilan","Qu'est-ce qui t'aide à faire de nouveau confiance à ton corps ?",""]]],
 ["vnsommeil","Spécial sommeil et récupération (7 jours)","Sept soirs pour aider le corps à passer en mode repos avant de dormir.","Installer un rituel du soir qui ralentit le corps : souffle, détente, acupression, récupération.",[
  ["Le souffle du soir","Au lit, quelques minutes de respiration lente pour dormir.","br:dodo"],
  ["Détente profonde","Un long moment allongé{e}.","med:vn_profond"],
  ["Acupression avant le coucher","Les points du soir, au lit.","mtc:coucher"],
  ["Après une journée chargée","Le retour au calme avant d'aller te coucher.","med:vn_retour"],
  ["Le scan du soir","Le scan du corps pour s'endormir.","med:scandodo"],
  ["Glisser vers le sommeil","Une longue séance pour t'endormir.","med:longdodo"],
  ["Bilan","Quel rituel du soir veux-tu garder ?",""]]]
];
const RS=[['bien','Ça m\'a fait du bien'],['pareil','Neutre'],['dur','C\'était difficile']];
const S=()=>{const P=A.st().prof;if(!P.sante)P.sante={ok:null,stage:'',days:{},meno:{}};const s=P.sante;if(!s.prog)s.prog={};return s};
let ui={k:null};
function exLink(x){if(!x)return '';if(x.startsWith('rec:'))return `<button class="ghost mt" data-pgrec="${x.slice(4)}">Voir la recette</button>`;if(x==='snd')return `<a class="btn ghost mt" href="#calme">Ouvrir les sons et musiques</a>`;if(x==='col4')return `<button class="ghost mt" data-pgrec="col4">Voir l'idée gourmande</button>`;return `<button class="ghost mt" data-pgex="${x}">Faire l'exercice</button>`}
function render(){const box=$('#santeBox');if(!box)return;const s=S();
  if(!ui.k){box.innerHTML=`<button class="ghost" data-pg="hub">← Santé & Équilibre</button><div class="card mt nu-top"><h2>Mes programmes</h2><p class="sub">De 7 à 30 jours, à ton rythme. Tu peux en suivre plusieurs, faire une pause et reprendre.</p></div>
    <div class="rc-list">${P.map(p=>{const n=Object.keys((s.prog[p[0]]||{}).done||{}).length;return `<button class="rc-c" data-pgk="${p[0]}"><span class="rc-cov rc-${['dej','din','pdj','col'][P.indexOf(p)%4]}" aria-hidden="true"></span><span><b>${esc(p[1])}</b><small>${n?n+' jour'+(n>1?'s':'')+' sur 7':'7 jours'} · ${esc(G(p[2])).slice(0,70)}…</small></span></button>`}).join('')}</div>
    <p class="note">Le programme « Relâcher le corps anxieux » (30 jours) reste dans Moi, et les programmes anxiété dans « Apprivoiser l'anxiété ».</p>`;return}
  const p=P.find(x=>x[0]===ui.k),st=s.prog[p[0]]||{done:{}},nd=Object.keys(st.done).length;
  box.innerHTML=`<button class="ghost" data-pg="liste">← Mes programmes</button>
   <div class="card mt nu-top"><h2>${esc(p[1])}</h2><p>${esc(G(p[2]))}</p><p class="mt"><b>Objectif :</b> ${esc(G(p[3]))}</p>
    <div class="pg-bar mt" aria-label="${nd} jours sur ${p[4].length}"><i style="width:${Math.round(nd/p[4].length*100)}%"></i></div><p class="sub">${nd} jour${nd>1?'s':''} sur ${p[4].length}</p></div>
   ${p[4].map(([t,a,x],i)=>{const d=st.done[i+1];return `<div class="card pg-j${d?' fait':''}"><span class="tag lav">Jour ${i+1}</span><h3 class="mt">${esc(G(t))}</h3><p>${esc(G(a))}</p>${exLink(x)}
     ${i<p[4].length-1?`<div class="row chips mt">${RS.map(([k,n])=>`<button data-pgr="${i+1}" data-v="${k}" aria-pressed="${d&&d.r===k}">${n}</button>`).join('')}</div>`
      :`<textarea class="mt" id="pgBilan" maxlength="800" placeholder="Ton bilan, en quelques mots…">${esc(st.bilan||'')}</textarea><button class="main mt" data-pg="bilan">Enregistrer mon bilan</button>`}
     ${d?'<p class="sub mt">✓ Fait</p>':''}</div>`}).join('')}`}
document.addEventListener('click',e=>{const b=e.target.closest('#santeBox [data-pg],#santeBox [data-pgk],#santeBox [data-pgr],#santeBox [data-pgex],#santeBox [data-pgrec]');if(!b)return;const d=b.dataset;
  if(d.pgk){ui.k=d.pgk;render();window.scrollTo(0,0);return}
  if(d.pgex){doEx(d.pgex);return}
  if(d.pgrec){window.ElyraSante&&window.ElyraSante.render('rec');const r=window.ElyraRecettes;r&&r.open(d.pgrec);return}
  if(d.pgr){setP(()=>{const s=S(),k=ui.k;s.prog[k]=s.prog[k]||{done:{}};s.prog[k].done[d.pgr]={t:Date.now(),r:d.v}});A.addItem({kind:'pratique',ex:'sprog:'+ui.k,label:'Programme : '+P.find(x=>x[0]===ui.k)[1],min:5});render();return}
  const a=d.pg;if(a==='hub'){ui.k=null;window.ElyraSante&&window.ElyraSante.render('hub')}else if(a==='liste'){ui.k=null;render()}
  else if(a==='bilan'){const t=$('#pgBilan').value.trim();setP(()=>{const s=S(),k=ui.k;s.prog[k]=s.prog[k]||{done:{}};s.prog[k].bilan=t.slice(0,800);s.prog[k].done[P.find(x=>x[0]===k)[4].length]={t:Date.now(),r:'bilan'}});render()}});
window.ElyraProgrammes={render:k=>{if(k!==undefined)ui.k=k;render()},P};
})();
