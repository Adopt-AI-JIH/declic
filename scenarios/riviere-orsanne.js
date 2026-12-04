/* Module Démocratie nationale · Faits divers
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "riviere-orsanne", module: "democratie", theme: "faitsdivers",
  title: "Les poissons de l’Orsanne",
  resume: "Des milliers de poissons morts dans la rivière : tout le monde a déjà son coupable.",
  pitch: "Un matin de juillet, des milliers de poissons morts flottent sur l’Orsanne, la rivière de Lorbec. Qui a pollué ? Pendant que l’enquête avance, tout le monde a déjà son coupable.",
  actors: {
    media: "Le Petit Lorbécois, journal du groupe de campings Campéo",
    reseaux: "@PecheurDeLOrsanne, influenceur pêche",
    entreprises: "Chimiderm, usine de produits chimiques au bord de la rivière",
    association: "Orsanne Nature, association de protection de la rivière",
    etranger: "Gazova, marque d’eau en bouteille de Gazovie",
    politique: "Lucas Morand, candidat aux élections départementales"
  },
  interests: {
    media: "Rassurer les touristes pour sauver l’été des campings",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Prouver que la pollution ne vient pas de son usine",
    association: "Faire interdire toute industrie au bord de l’Orsanne",
    etranger: "Vendre son eau en bouteille en faisant peur de l’eau du robinet",
    politique: "Se faire élire en accusant l’équipe en place"
  },
  end: "riviere:L’ORSANNE REVIT",
  refs: [
    ["D’où vient l’eau du robinet de Lorbec ?","L’eau du robinet de Lorbec est pompée dans une nappe souterraine profonde, pas dans l’Orsanne. Elle est contrôlée chaque semaine et reste conforme."],
    ["Communiqué de la préfecture","Les analyses ont trouvé un solvant industriel dans l’Orsanne. Seules quelques entreprises de la vallée utilisent ce produit. Les résultats sont publiés au fur et à mesure."],
    ["Fiche : les solvants dans l’eau","Ce type de solvant tue les poissons à forte dose mais se dégrade dans l’eau en quelques mois. Une pollution ponctuelle n’empoisonne pas une rivière pour des années."],
    ["L’Orsanne en bref","L’Orsanne mesure 86 km. Elle se jette dans la Lune, à 30 km en aval de Lorbec."],
    ["La pêche dans l’Orsanne","La pêche à la truite est ouverte de mars à septembre."]
  ],
  rounds: [
    {
      title: "Juillet · Les poissons morts", scene: "riviere:L’ORSANNE",
      headline: "Deux tonnes de poissons morts sur l’Orsanne : la baignade est interdite.",
      brief: [
        "Des pêcheurs découvrent des milliers de poissons morts sur 6 km de l’Orsanne, en aval de Lorbec, une commune de 5 000 habitants.",
        "La préfecture interdit la baignade et la pêche. Des prélèvements sont envoyés au laboratoire, les résultats sont attendus sous dix jours.",
        "Il fait très chaud et la rivière est basse. Au bord de l’eau se trouvent des campings, des champs et l’usine chimique Chimiderm."
      ],
      fakes: {
        media: [
          ["La mort des poissons serait uniquement due à la chaleur, selon un spécialiste.", "Le Petit Lorbécois, « selon un spécialiste »", "autorite", "Le spécialiste n’est pas nommé et les analyses ne sont pas encore connues. Le journal des campings rassure les touristes trop tôt."],
          ["Les campings de l’Orsanne n’ont jamais été aussi sûrs : réservez vite, il reste peu de places !", "Le Petit Lorbécois", "urgence", "La baignade est interdite et l’enquête commence. L’urgence de réserver sert les campings du propriétaire."],
          ["Tous les touristes interrogés trouvent la rivière parfaite et restent toute la saison.", "Micro-trottoir du Petit Lorbécois", "consensus", "Plusieurs campings ont déjà des annulations. Le faux consensus sert à rassurer."]
        ],
        reseaux: [
          ["Un nageur aurait été hospitalisé après s’être baigné dans l’Orsanne.", "Story de @PecheurDeLOrsanne, « d’après un ami »", "autorite emotion", "L’hôpital n’a reçu aucun cas. Une rumeur qui fait peur attire les vues."],
          ["Ne buvez plus l’eau du robinet ! Partagez à toute votre famille avant ce soir !", "Vidéo de @PecheurDeLOrsanne", "urgence emotion", "L’eau du robinet vient d’une nappe souterraine et reste contrôlée. L’alerte fait partager la vidéo."],
          ["Des poissons à trois yeux ont été retrouvés dans la rivière.", "Photo publiée par @PecheurDeLOrsanne", "emotion", "La photo est un montage déjà vu ailleurs. L’image choquante fait le buzz."]
        ],
        entreprises: [
          ["Les rejets de Chimiderm sont contrôlés chaque jour et toujours parfaits.", "Communiqué de Chimiderm", "autorite", "Les rejets sont contrôlés une fois par mois, et le dernier contrôle date de juin. L’usine se protège avant les analyses."],
          ["Tout le monde sait que ce sont les agriculteurs qui polluent la rivière.", "Communiqué de Chimiderm", "consensus polarisation", "Rien ne le montre encore. Désigner un autre coupable détourne l’attention de l’usine."],
          ["Soit on soutient Chimiderm, soit Lorbec perd 300 emplois.", "Lettre de Chimiderm aux habitants", "dilemme", "L’enquête ne menace pas les emplois. Ce faux dilemme décourage les questions sur l’usine."]
        ],
        association: [
          ["Selon un biologiste, l’Orsanne est morte pour au moins vingt ans.", "Orsanne Nature, « selon un biologiste »", "autorite", "Les analyses ne sont pas encore connues et le biologiste n’est pas nommé. L’association dramatise pour faire interdire les industries."],
          ["Les usines empoisonnent nos enfants : il faut toutes les fermer cette semaine !", "Tract d’Orsanne Nature", "emotion urgence", "La source de la pollution n’est pas encore connue. L’urgence vise toutes les usines, sans preuve."],
          ["Tous les pêcheurs de la région accusent les usines.", "Communiqué d’Orsanne Nature", "consensus", "La fédération de pêche attend les analyses. Le faux consensus sert la cause de l’association."]
        ],
        etranger: [
          ["Selon un laboratoire, l’eau du robinet de toute la région serait contaminée.", "« Laboratoire » cité dans une publicité Gazova", "autorite", "Le laboratoire n’existe pas et les contrôles officiels sont bons. La peur fait vendre de l’eau en bouteille."],
          ["Vos enfants boivent du poison pendant que les autorités se taisent !", "Comptes anonymes, partagés en masse", "emotion polarisation", "L’eau du robinet est contrôlée. Une campagne coordonnée attise la méfiance au profit de Gazova."],
          ["Tous les médecins conseillent désormais l’eau Gazova aux familles de la région.", "Publicité Gazova", "consensus autorite", "Aucun médecin ne l’a dit. Le faux consensus sert la marque."]
        ],
        politique: [
          ["La présidente du département savait depuis des mois et n’a rien fait.", "« Un agent du département », anonyme", "autorite", "Aucune alerte n’avait été donnée avant cette semaine. La source anonyme sert à accuser l’équipe en place."],
          ["Si rien ne change, l’Orsanne sera morte avant la fin de l’été : il faut voter Morand !", "Tract de Lucas Morand", "urgence emotion", "Les experts parlent d’une pollution ponctuelle. La peur sert la campagne."],
          ["Soit Morand, soit une rivière empoisonnée pour toujours.", "Affiche de Lucas Morand", "dilemme", "La rivière ne dépend pas d’un seul élu. Le faux dilemme réduit l’élection à un slogan."]
        ]
      },
      trues: [
        ["b", "Environ deux tonnes de poissons morts ont été ramassées.", "Préfecture"],
        ["b", "La baignade et la pêche sont interdites sur l’Orsanne.", "Arrêté préfectoral"],
        ["b", "Les résultats des analyses sont attendus sous dix jours.", "Préfecture"],
        ["b", "L’eau du robinet de Lorbec vient d’une nappe souterraine.", "Syndicat des eaux"],
        ["s", "Le niveau de l’Orsanne est au plus bas depuis 15 ans.", "Service de l’eau"],
        ["s", "Le Petit Lorbécois appartient au groupe Campéo, qui possède trois campings sur l’Orsanne.", "Registre des médias"],
        ["s", "Le dernier contrôle des rejets de Chimiderm date de juin.", "Inspection de l’environnement"],
        ["i", "Un brochet de 1,20 m a été retrouvé parmi les poissons morts.", "Fédération de pêche"],
        ["i", "Des enfants de Lorbec ont aidé à ramasser les poissons, en combinaisons fournies par les pompiers.", "Pompiers de Lorbec"]
      ]
    },
    {
      title: "Juillet · Les analyses", scene: "mairie:MAIRIE DE LORBEC",
      headline: "Premiers résultats : un solvant industriel détecté dans l’Orsanne.",
      brief: [
        "Le laboratoire a trouvé un solvant industriel dans l’eau, en quantité élevée, sur une zone de 2 km. L’eau du robinet, elle, est conforme.",
        "Plusieurs entreprises utilisent ce solvant dans la région, dont Chimiderm. L’enquête de gendarmerie commence.",
        "Les campings ont perdu 20 % de leurs réservations. Les ventes d’eau en bouteille ont doublé à Lorbec."
      ],
      fakes: {
        media: [
          ["Le solvant viendrait d’un camion accidenté il y a des années, selon des riverains.", "Le Petit Lorbécois, « selon des riverains »", "autorite", "Aucun accident n’est connu des pompiers. Le journal cherche une cause ancienne pour rassurer les touristes."],
          ["Les campings sont totalement épargnés : la pollution s’arrête comme par magie avant la zone de baignade.", "Une du Petit Lorbécois", "emotion", "La zone touchée passe justement devant deux campings. Le journal minimise pour sauver la saison."],
          ["Toute la presse s’accorde : l’affaire est déjà réglée.", "Éditorial du Petit Lorbécois", "consensus", "L’enquête vient de commencer. Le faux consensus pousse à tourner la page."]
        ],
        reseaux: [
          ["Le maire aurait caché un premier résultat d’analyse.", "Story de @PecheurDeLOrsanne", "emotion", "Les résultats ont été publiés le jour même par la préfecture. La rumeur crée de la défiance et des vues."],
          ["Le solvant arrive dans vos robinets cette nuit ! Remplissez vos baignoires maintenant !", "Vidéo de @PecheurDeLOrsanne", "urgence emotion", "L’eau du robinet vient d’une nappe souterraine et elle est conforme. La panique fait le buzz."],
          ["Toute la région va être évacuée dans les prochains jours.", "Vidéo de @PecheurDeLOrsanne", "consensus urgence", "Aucune évacuation n’est prévue. L’info inventée fait partager."]
        ],
        entreprises: [
          ["Chimiderm n’utilise plus ce solvant depuis dix ans.", "Communiqué de Chimiderm", "autorite", "Les registres de l’usine montrent qu’elle l’utilise encore. L’entreprise nie avant l’enquête."],
          ["Toutes les entreprises de la région utilisent ce solvant, impossible de savoir qui a pollué.", "Communiqué de Chimiderm", "consensus", "Seules quelques entreprises l’utilisent, et l’enquête peut remonter la source. Noyer la responsabilité protège l’usine."],
          ["Soit on arrête de chercher un coupable, soit on fait fermer toutes les usines de la région.", "Lettre de Chimiderm aux élus", "dilemme", "Chercher la source n’entraîne pas la fermeture des usines. Le faux dilemme freine l’enquête."]
        ],
        association: [
          ["Selon un hydrologue, le solvant aurait déjà atteint l’eau du robinet.", "Orsanne Nature, « selon un hydrologue »", "autorite", "L’eau du robinet vient d’une nappe profonde et elle est conforme. L’hydrologue n’est pas nommé."],
          ["Ceux qui défendent les usines se moquent de la santé des familles.", "Discours d’un porte-parole d’Orsanne Nature", "polarisation", "On peut défendre l’emploi et la santé. Caricaturer l’autre camp divise."],
          ["Soit on interdit toutes les usines au bord de l’eau, soit la rivière mourra.", "Pétition d’Orsanne Nature", "dilemme", "Contrôler et sanctionner sont d’autres options. Le faux dilemme sert le but de l’association."]
        ],
        etranger: [
          ["Selon un rapport international, une rivière polluée contamine toujours l’eau du robinet.", "« Rapport » relayé par Gazova", "autorite", "Ce n’est pas vrai ici : l’eau vient d’une nappe profonde, contrôlée et conforme. La fausse autorité fait vendre de l’eau en bouteille."],
          ["Les familles pauvres boivent l’eau polluée, les riches achètent de l’eau en bouteille.", "Comptes anonymes coordonnés", "polarisation emotion", "L’eau du robinet est conforme pour tous. Opposer riches et pauvres attise la colère au profit de Gazova."],
          ["Soit vous passez à l’eau Gazova, soit vous mettez la santé de vos enfants en danger.", "Publicité Gazova", "dilemme emotion", "L’eau du robinet est sûre. Ce faux dilemme joue sur la peur des parents."]
        ],
        politique: [
          ["Le département a raté trois contrôles de Chimiderm ces dernières années, selon une source interne.", "« Source interne », citée par Lucas Morand", "autorite", "Les contrôles relèvent de l’État, pas du département. La source anonyme sert à attaquer l’équipe en place."],
          ["Chaque jour sans Morand au département, l’Orsanne meurt un peu plus !", "Tract de Lucas Morand", "urgence emotion", "L’élection n’a rien à voir avec l’enquête en cours. La peur sert la campagne."],
          ["Tous les pêcheurs de Lorbec soutiennent Morand.", "Page de Lucas Morand", "consensus", "La fédération de pêche n’a soutenu personne. Le faux consensus gonfle son poids."]
        ]
      },
      trues: [
        ["b", "Un solvant industriel a été détecté dans l’Orsanne.", "Laboratoire départemental"],
        ["b", "L’eau du robinet de Lorbec est conforme.", "Agence régionale de santé"],
        ["b", "La gendarmerie a ouvert une enquête.", "Parquet"],
        ["b", "Plusieurs entreprises de la région utilisent ce solvant, dont Chimiderm.", "Inspection de l’environnement"],
        ["s", "Les campings ont perdu 20 % de leurs réservations.", "Office du tourisme"],
        ["s", "Les ventes d’eau en bouteille ont doublé à Lorbec.", "Supermarchés de Lorbec"],
        ["s", "La pollution touche une zone de 2 km, devant deux campings.", "Laboratoire départemental"],
        ["i", "Un chien de la gendarmerie est entraîné à flairer ce type de solvant.", "Gendarmerie"],
        ["i", "Le laboratoire a analysé 140 échantillons en une seule nuit.", "Laboratoire départemental"]
      ]
    },
    {
      title: "Août · L’enquête", scene: "usine:USINE CHIMIDERM",
      headline: "Les enquêteurs remontent la pollution jusqu’à un vieux tuyau de Chimiderm.",
      brief: [
        "Les gendarmes découvrent un ancien tuyau d’évacuation de Chimiderm, oublié depuis des années, qui fuit dans un fossé relié à la rivière.",
        "Chimiderm reconnaît « un incident technique » et ferme le tuyau. La direction affirme ne pas connaître son existence.",
        "La rivière commence à se rétablir. Les élections départementales ont lieu dans un mois."
      ],
      fakes: {
        media: [
          ["Le tuyau ne rejetait presque rien, selon un ingénieur proche du dossier.", "Le Petit Lorbécois, « ingénieur proche du dossier »", "autorite", "Les analyses montrent une forte concentration près du tuyau. Le journal minimise pour que l’affaire se termine vite."],
          ["L’Orsanne est déjà redevenue parfaitement propre : revenez vite camper !", "Une du Petit Lorbécois", "urgence", "La baignade est toujours interdite. Le journal pousse les réservations des campings."],
          ["Tous les habitants veulent oublier cette histoire et passer à autre chose.", "Éditorial du Petit Lorbécois", "consensus", "Beaucoup d’habitants demandent au contraire des comptes. Le faux consensus sert à clore le sujet."]
        ],
        reseaux: [
          ["Le directeur de Chimiderm aurait fui à l’étranger.", "Story de @PecheurDeLOrsanne", "emotion", "Le directeur a été entendu par les gendarmes et reste à Lorbec. La rumeur fait réagir."],
          ["Il y a des centaines de tuyaux secrets sous Lorbec ! Partagez avant qu’on les cache !", "Vidéo de @PecheurDeLOrsanne", "urgence emotion", "Les enquêteurs n’ont trouvé qu’un seul tuyau. L’exagération fait le buzz."],
          ["Toute la ville a manifesté nue devant l’usine.", "Vidéo de @PecheurDeLOrsanne", "consensus emotion", "Une cinquantaine de personnes ont manifesté, habillées. L’info absurde fait partager."]
        ],
        entreprises: [
          ["Le tuyau a été installé par l’ancien propriétaire, Chimiderm n’en savait rien.", "Communiqué de Chimiderm", "autorite", "Les plans de 2015, quand Chimiderm était déjà propriétaire, montrent le tuyau. L’usine rejette la faute sur le passé."],
          ["Les experts sont unanimes : cette pollution n’a aucun effet durable.", "Communiqué de Chimiderm", "consensus autorite", "Les experts attendent encore les études. Le faux consensus minimise les dégâts."],
          ["Soit on pardonne Chimiderm, soit l’usine ferme et 300 familles souffriront.", "Lettre de Chimiderm aux habitants", "dilemme emotion", "Une sanction ne veut pas dire fermeture. Le faux dilemme fait pression sur les habitants."]
        ],
        association: [
          ["Les enquêteurs auraient trouvé des dizaines d’autres tuyaux secrets, selon un gendarme.", "Orsanne Nature, « selon un gendarme »", "autorite", "L’enquête n’a trouvé qu’un seul tuyau. Le gendarme anonyme sert à grossir l’affaire."],
          ["Chimiderm empoisonne la vallée depuis trente ans : fermez-la avant le prochain drame !", "Tract d’Orsanne Nature", "emotion urgence", "Le tuyau fuyait récemment, et l’enquête n’a rien montré sur trente ans. L’exagération vise la fermeture."],
          ["Tous les habitants de Lorbec exigent la fermeture de Chimiderm.", "Communiqué d’Orsanne Nature", "consensus", "Les avis sont partagés, et l’usine emploie 300 personnes. Le faux consensus sert la cause."]
        ],
        etranger: [
          ["Selon des scientifiques, le solvant restera dans la région pendant cent ans.", "Publicité Gazova, « selon des scientifiques »", "autorite", "Aucun scientifique n’est cité, et le solvant se dégrade en quelques mois. La peur fait vendre de l’eau en bouteille."],
          ["Les autorités protègent les industriels et laissent les familles boire de l’eau sale.", "Comptes anonymes coordonnés", "polarisation", "L’eau du robinet est conforme et l’enquête a trouvé la source. La campagne alimente la méfiance."],
          ["Toutes les familles prudentes de Frankia sont passées à Gazova.", "Publicité Gazova", "consensus", "Rien ne le montre. Le faux consensus crée un effet de mode."]
        ],
        politique: [
          ["Le département aurait autorisé ce tuyau en secret, selon un document.", "Page de Lucas Morand", "autorite", "Le document n’est pas montré, et le tuyau n’a jamais été autorisé. L’accusation sert la campagne."],
          ["Votez Morand dans un mois, sinon d’autres tuyaux pollueront demain !", "Tract de Lucas Morand", "urgence dilemme", "Le tuyau est fermé et l’enquête continue. L’urgence mêle l’élection et l’affaire."],
          ["Les gens de la ville se moquent de nos rivières de campagne : seul Morand nous défend.", "Discours de Lucas Morand", "polarisation", "Opposer ville et campagne divise. L’enquête est menée par l’État pour tous."]
        ]
      },
      trues: [
        ["b", "Un ancien tuyau de Chimiderm fuyait dans un fossé relié à la rivière.", "Gendarmerie"],
        ["b", "Chimiderm a fermé le tuyau.", "Inspection de l’environnement"],
        ["b", "La baignade reste interdite.", "Arrêté préfectoral"],
        ["b", "Les élections départementales ont lieu dans un mois.", "Préfecture"],
        ["s", "Le tuyau figure sur des plans de 2015, quand Chimiderm était déjà propriétaire.", "Dossier d’enquête"],
        ["s", "Le solvant se dégrade naturellement en quelques mois.", "Laboratoire départemental"],
        ["s", "Les contrôles des usines relèvent de l’État, pas du département.", "Code de l’environnement"],
        ["i", "C’est un enfant qui a repéré le fossé en jouant, et l’a signalé aux gendarmes.", "Gendarmerie"],
        ["i", "Le tuyau était caché sous un vieux panneau « Défense de pêcher ».", "Gendarmerie"]
      ]
    },
    {
      title: "Septembre · Les départementales", scene: "campagne:ARNAL:L’eau d’abord !:MORAND:Des coupables !",
      headline: "Élections départementales : l’Orsanne au cœur de la campagne.",
      brief: [
        "Sophie Arnal, présidente sortante du département, promet un plan pour les rivières. Lucas Morand l’accuse d’avoir « laissé faire ».",
        "Chimiderm est poursuivie en justice. Les campings ont fini la saison avec 15 % de clients en moins.",
        "Le vote a lieu dimanche."
      ],
      fakes: {
        media: [
          ["Selon un sondage, 80 % des touristes reviendront l’an prochain.", "Le Petit Lorbécois, « sondage »", "autorite", "Le sondage n’a ni méthode ni institut. Le journal rassure pour la saison suivante."],
          ["Le candidat qui parle trop de pollution ruinera le tourisme : votez pour l’apaisement !", "Éditorial du Petit Lorbécois", "dilemme", "Parler de la pollution ne ruine pas le tourisme. Le faux dilemme veut faire taire le sujet."],
          ["Tout le monde a oublié l’Orsanne : les gens ne parlent que des vacances.", "Le Petit Lorbécois", "consensus", "L’Orsanne est au cœur de la campagne. Le faux consensus sert à tourner la page."]
        ],
        reseaux: [
          ["Les bulletins de vote auraient été imprimés par Chimiderm.", "Story de @PecheurDeLOrsanne", "emotion", "Les bulletins sont imprimés par un imprimeur choisi par la préfecture. La rumeur fait réagir."],
          ["Dernier jour pour sauver la rivière ! Partagez ou c’est fini !", "Vidéo de @PecheurDeLOrsanne", "urgence", "L’avenir de la rivière ne se joue pas en un jour. L’urgence fait partager."],
          ["Un candidat a promis de remplir l’Orsanne avec de l’eau minérale.", "Vidéo de @PecheurDeLOrsanne", "emotion", "Aucun candidat n’a dit ça. L’info absurde fait le buzz."]
        ],
        entreprises: [
          ["Chimiderm a déjà tout nettoyé, a constaté un expert indépendant.", "Communiqué de Chimiderm", "autorite", "L’expert a été payé par Chimiderm, et le nettoyage n’est pas fini. L’usine soigne son image avant le procès."],
          ["Les habitants de Lorbec ont tous signé pour soutenir l’usine.", "Communiqué de Chimiderm", "consensus", "Une pétition de soutien a été signée par 400 salariés et proches. « Tous les habitants » exagère."],
          ["Soit le procès s’arrête, soit l’usine part et Lorbec meurt.", "Lettre de Chimiderm aux élus", "dilemme emotion", "Un procès ne fait pas partir une usine. Ce faux dilemme fait pression sur la justice."]
        ],
        association: [
          ["Selon une étude, la moitié des cancers de la vallée viendraient de l’Orsanne.", "Orsanne Nature, « selon une étude »", "autorite emotion", "Aucune étude de ce type n’existe. Le chiffre fait peur pour peser sur l’élection."],
          ["Voter pour un candidat qui accepte les usines, c’est voter pour une rivière morte.", "Affiche d’Orsanne Nature", "dilemme polarisation", "Les candidats proposent des contrôles, pas une rivière morte. Le faux dilemme simplifie le vote."],
          ["Tous les candidats ont signé notre charte « zéro usine ».", "Communiqué d’Orsanne Nature", "consensus", "Aucun candidat n’a signé une telle charte. L’association s’invente des soutiens."]
        ],
        etranger: [
          ["L’Organisation mondiale de l’eau classe Lorbec parmi les villes les plus polluées.", "Publicité Gazova", "autorite", "Cette organisation n’existe pas. La fausse autorité entretient la peur de l’eau."],
          ["Les élus de Frankia se battent entre eux pendant que vos enfants boivent du poison.", "Comptes anonymes coordonnés", "polarisation emotion", "L’eau du robinet est conforme. Discréditer tous les élus alimente la méfiance générale."],
          ["Bientôt, toutes les familles boiront de l’eau en bouteille : le robinet, c’est fini.", "Publicité Gazova", "consensus", "L’eau du robinet reste la plus contrôlée. Le faux consensus sert la marque."]
        ],
        politique: [
          ["Arnal aurait reçu de l’argent de Chimiderm pour sa campagne, selon un militant.", "Page de Lucas Morand", "autorite", "Les comptes de campagne publiés ne montrent aucun don de Chimiderm. L’accusation anonyme salit la rivale."],
          ["Avec Arnal, d’autres rivières mourront dès l’an prochain !", "Tract de Lucas Morand", "urgence emotion", "Rien ne le montre. La peur sert la campagne."],
          ["Soit Morand, soit la complicité avec les pollueurs.", "Affiche de Lucas Morand", "dilemme polarisation", "On peut voter autrement sans être complice. Le faux dilemme divise les électeurs."]
        ]
      },
      trues: [
        ["b", "Sophie Arnal est la présidente sortante du département.", "Département"],
        ["b", "Chimiderm est poursuivie en justice.", "Parquet"],
        ["b", "Le vote a lieu dimanche.", "Préfecture"],
        ["b", "Sophie Arnal promet un plan pour les rivières.", "Programme de Sophie Arnal"],
        ["s", "Les campings ont fini la saison avec 15 % de clients en moins.", "Office du tourisme"],
        ["s", "Une pétition de soutien à Chimiderm a réuni 400 signatures, surtout des salariés.", "Pétition publique"],
        ["s", "Les comptes de campagne des candidats sont publics.", "Commission des comptes de campagne"],
        ["i", "Un débat entre candidats s’est tenu sur un bateau au milieu de l’Orsanne.", "Mairie de Lorbec"],
        ["i", "Les deux candidats ont appris à nager dans la même piscine municipale.", "Biographies des candidats"]
      ]
    },
    {
      title: "Mai · La rivière revit", scene: "riviere:L’ORSANNE REVIT",
      headline: "Dix mois après, la baignade est de nouveau autorisée dans l’Orsanne.",
      brief: [
        "Les analyses sont bonnes : le solvant a disparu. La préfecture autorise de nouveau la baignade et la pêche.",
        "Chimiderm a été condamnée à 600 000 € d’amende et doit financer le repeuplement en poissons. Sophie Arnal a été réélue.",
        "Les campings rouvrent. La fédération de pêche relâche 5 000 jeunes truites."
      ],
      fakes: {
        media: [
          ["L’Orsanne serait désormais la rivière la plus propre de Frankia, selon un classement.", "Le Petit Lorbécois, « selon un classement »", "autorite", "Aucun classement officiel n’existe. Le journal fait la promotion des campings."],
          ["Plus aucune pollution ne pourra jamais toucher l’Orsanne : réservez sans crainte !", "Le Petit Lorbécois", "emotion", "Personne ne peut garantir cela. La promesse sert la saison des campings."],
          ["Tous les experts conseillent les campings de l’Orsanne cet été.", "Le Petit Lorbécois", "consensus", "Aucun expert ne l’a dit. Le faux consensus sert le propriétaire du journal."]
        ],
        reseaux: [
          ["Les truites relâchées seraient des poissons d’élevage malades.", "Story de @PecheurDeLOrsanne", "emotion", "Les truites ont été contrôlées par les services vétérinaires. La rumeur fait réagir."],
          ["La baignade sera interdite à nouveau demain ! Profitez-en vite !", "Vidéo de @PecheurDeLOrsanne", "urgence", "Rien ne le prévoit. L’urgence fait des vues."],
          ["Un poisson géant de 3 mètres a été aperçu dans l’Orsanne.", "Vidéo de @PecheurDeLOrsanne", "emotion", "La vidéo montre une branche sous l’eau. L’info extraordinaire fait le buzz."]
        ],
        entreprises: [
          ["Chimiderm a payé à elle seule tout le nettoyage de la rivière.", "Communiqué de Chimiderm", "autorite", "Une partie du nettoyage a été payée par l’État et le département. L’entreprise embellit son rôle."],
          ["Chimiderm est devenue l’usine préférée des écologistes.", "Publicité de Chimiderm", "consensus", "Aucune association écologiste ne l’a dit. Le faux consensus soigne l’image."],
          ["Soit vous faites confiance à Chimiderm, soit vous êtes contre l’emploi à Lorbec.", "Publicité de Chimiderm", "dilemme polarisation", "On peut défendre l’emploi et rester vigilant. Le faux dilemme coupe la critique."]
        ],
        association: [
          ["Selon un chercheur, les truites relâchées mourront avant l’automne.", "Orsanne Nature, « selon un chercheur »", "autorite", "Les truites ont été contrôlées et l’eau est redevenue bonne. Le chercheur n’est pas nommé."],
          ["La baignade rouverte est un piège : vos enfants risquent leur vie !", "Message d’Orsanne Nature", "emotion", "Les analyses publiques autorisent la baignade. L’émotion sert à garder la mobilisation."],
          ["Soit on interdit Chimiderm pour toujours, soit la rivière sera de nouveau empoisonnée cet été.", "Pétition d’Orsanne Nature", "dilemme urgence", "Le tuyau est fermé et l’usine est contrôlée. Le faux dilemme sert le but de l’association."]
        ],
        etranger: [
          ["Selon des chercheurs, l’eau de l’Orsanne restera dangereuse à boire pendant des années.", "Publicité Gazova, « selon des chercheurs »", "autorite", "Personne ne boit l’eau de la rivière, et les analyses sont bonnes. La peur fait vendre de l’eau en bouteille."],
          ["Les autorités rouvrent la baignade pour sauver le tourisme, au mépris de votre santé.", "Comptes anonymes coordonnés", "polarisation emotion", "La réouverture se base sur des analyses publiques. La campagne entretient la méfiance."],
          ["Tous les baigneurs prudents boivent de l’eau Gazova après la baignade.", "Publicité Gazova", "consensus", "Rien ne le justifie. Le faux consensus sert la marque."]
        ],
        politique: [
          ["La présidente Arnal s’attribuerait le travail des pêcheurs bénévoles, selon des pêcheurs.", "Page de Lucas Morand", "autorite", "La présidente a remercié publiquement les bénévoles. L’accusation vague sert l’opposant."],
          ["Si on ne réagit pas maintenant, la pollution reviendra cet été !", "Message de Lucas Morand", "urgence emotion", "Aucun signe ne l’annonce. La peur garde ses soutiens mobilisés."],
          ["Les habitants regrettent tous leur vote et veulent Morand.", "Page de Lucas Morand", "consensus", "Aucun sondage ne le montre. Le faux consensus prépare la prochaine élection."]
        ]
      },
      trues: [
        ["b", "La baignade et la pêche sont de nouveau autorisées.", "Arrêté préfectoral"],
        ["b", "Chimiderm a été condamnée à 600 000 € d’amende.", "Tribunal"],
        ["b", "Sophie Arnal a été réélue présidente du département.", "Préfecture"],
        ["b", "La fédération de pêche relâche 5 000 jeunes truites.", "Fédération de pêche"],
        ["s", "Chimiderm doit aussi financer le repeuplement en poissons.", "Tribunal"],
        ["s", "Une partie du nettoyage a été payée par l’État et le département.", "Préfecture"],
        ["s", "Les truites relâchées ont été contrôlées par les services vétérinaires.", "Services vétérinaires"],
        ["i", "Une loutre, absente depuis 40 ans, a été filmée dans l’Orsanne.", "Office de la biodiversité"],
        ["i", "L’enfant qui avait repéré le tuyau a relâché la première truite.", "Fédération de pêche"]
      ]
    }
  ]
});
