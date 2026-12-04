/* Module Démocratie nationale · Affaires publiques locales
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "hautes-brumes", module: "democratie", theme: "affaires",
  title: "L’affaire des Hautes-Brumes",
  resume: "Un parc éolien en mer divise une ville de pêcheurs pendant deux ans.",
  pitch: "Frankia construit un immense parc éolien au large de NordTerre. Pendant deux ans, chaque étape du projet déchaîne les passions, et chaque pôle d’influence a quelque chose à y gagner.",
  actors: {
    media: "Le Courrier de NordTerre, journal local du groupe Thermigaz",
    reseaux: "@LeoNordVlog, influenceur local",
    entreprises: "Ventura Énergie, société qui construit le parc",
    association: "Collectif Mer Vivante, association de pêcheurs et de riverains",
    etranger: "République de Gazovie, voisin exportateur de gaz",
    politique: "Bruno Tessaud, opposant à la maire Hélène Varlin"
  },
  interests: {
    media: "Protéger les ventes de gaz de Thermigaz, son propriétaire",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Défendre le parc et son image",
    association: "Faire annuler le parc pour protéger la pêche",
    etranger: "Garder Frankia dépendante de son gaz",
    politique: "Prendre la mairie à Hélène Varlin"
  },
  end: "inauguration",
  refs: [
    ["Plan officiel du parc","Les 60 éoliennes sont installées à 18 km des côtes. Des couloirs de navigation sont prévus, et la pêche reste autorisée entre les machines."],
    ["Accord avec les pêcheurs","Les pêcheurs de NordTerre sont indemnisés pendant toute la durée des travaux."],
    ["Rapport d’enquête sur la tempête","La pale brisée venait d’un lot de boulons défectueux. Aucune autre éolienne n’est concernée, et personne n’a été blessé."],
    ["Qu’est-ce qu’une éolienne en mer ?","Une éolienne en mer mesure environ 200 mètres de haut. Ses pales tournent à une dizaine de tours par minute."],
    ["NordTerre en bref","NordTerre est un port de pêche de 11 000 habitants, célèbre pour son festival de la coquille Saint-Jacques."]
  ],
  rounds: [
    {
      title: "Semaine 1 · L’annonce", scene: "annonce",
      headline: "Frankia annonce le parc éolien des Hautes-Brumes : 60 éoliennes au large de NordTerre.",
      brief: [
        "Le gouvernement de Frankia lance le parc éolien des Hautes-Brumes : 60 éoliennes à 18 km des côtes de NordTerre, une ville de 42 000 habitants.",
        "Le projet doit réduire la dépendance du pays au gaz importé. Aujourd’hui, une grande partie de ce gaz vient de la République de Gazovie, le pays voisin.",
        "À NordTerre, les avis sont partagés : les pêcheurs s’inquiètent pour leur travail, les commerçants espèrent des emplois. Les élections municipales ont lieu dans un an."
      ],
      fakes: {
        media: [
          ["Le parc des Hautes-Brumes coûtera deux fois plus cher que prévu, selon des experts.", "Le Courrier de NordTerre, « selon des experts »", "autorite", "Aucun expert n’est nommé et le budget officiel vient d’être publié. Le journal appartient à Thermigaz, qui vend le gaz que l’éolien remplacera."],
          ["Avec ces éoliennes, NordTerre risque des coupures de courant tout l’hiver : il faut agir avant qu’il soit trop tard.", "Éditorial du Courrier de NordTerre", "urgence emotion", "Le parc ne sera pas branché avant deux ans, et le réseau garde ses autres sources. La peur du froid sert les intérêts du gaz."],
          ["Tous les habitants de NordTerre préfèrent le chauffage au gaz : le sondage est sans appel.", "Sondage du Courrier auprès de ses abonnés", "consensus", "Un sondage auprès de ses propres abonnés ne représente pas la ville. « Tous les habitants » fabrique un faux consensus."]
        ],
        reseaux: [
          ["Les touristes annulent déjà leurs vacances à NordTerre à cause du projet d’éoliennes.", "Story de @LeoNordVlog, « d’après des hôteliers »", "autorite", "Aucun hôtelier n’est nommé et l’office du tourisme ne note aucune annulation. Une source vague sert de caution à une rumeur qui fait réagir."],
          ["Les éoliennes vont bloquer la mer : plus aucun bateau ne pourra sortir du port ! Partagez vite !", "Vidéo de @LeoNordVlog", "urgence emotion", "Le parc est à 18 km des côtes et des couloirs de navigation sont prévus. La peur et « partagez vite » servent à faire des vues."],
          ["Tout NordTerre est contre le parc : 100 % des habitants interrogés disent non !", "Sondage dans les commentaires de @LeoNordVlog", "consensus", "Un sondage dans ses propres commentaires ne représente pas la ville. « 100 % » et « tout NordTerre » fabriquent un faux consensus."]
        ],
        entreprises: [
          ["Le parc des Hautes-Brumes fera baisser les factures d’électricité de 40 % dès son ouverture.", "Brochure de Ventura Énergie", "autorite", "Aucune étude ne promet une telle baisse ; le régulateur parle d’un effet léger. La brochure d’une entreprise n’est pas une source neutre."],
          ["Tous les pêcheurs de NordTerre soutiennent le projet, nous l’avons vérifié.", "Communiqué de Ventura Énergie", "consensus", "Les pêcheurs sont au contraire inquiets. Affirmer que « tous » soutiennent le projet efface les opposants."],
          ["Soit on construit le parc, soit NordTerre restera dans le noir : il n’y a pas d’autre option.", "Publicité de Ventura Énergie", "dilemme", "D’autres sources d’énergie existent. Le faux dilemme coupe court au débat."]
        ],
        association: [
          ["Selon un biologiste, le bruit des éoliennes fera fuir tous les poissons du golfe.", "Communiqué du collectif Mer Vivante, « selon un biologiste »", "autorite", "Le biologiste n’est pas nommé, et les études publiées montrent un effet limité et temporaire. Le collectif grossit le danger pour faire annuler le parc."],
          ["Signez vite : dans un an, il n’y aura plus un seul pêcheur à NordTerre !", "Pétition du collectif Mer Vivante", "urgence emotion", "Les pêcheurs sont indemnisés pendant les travaux et la pêche reste autorisée. L’urgence et la peur servent à remplir la pétition."],
          ["Tous les scientifiques du monde s’opposent aux éoliennes en mer.", "Tract du collectif Mer Vivante", "consensus", "De nombreux scientifiques étudient et soutiennent l’éolien en mer. « Tous les scientifiques » est un faux consensus au service de la cause du collectif."]
        ],
        etranger: [
          ["Selon un rapport d’ingénieurs, les éoliennes en mer tombent en panne une semaine sur deux.", "Institut continental de l’énergie (rapport non publié)", "autorite", "L’institut est introuvable et les pannes réelles sont bien plus rares. La fausse autorité fait douter de l’éolien, et garde Frankia cliente du gaz de Gazovie."],
          ["Les éoliennes vont faire flamber les prix : les familles modestes de NordTerre paieront pour les riches des grandes villes.", "Comptes créés il y a une semaine, partagés en masse", "polarisation emotion", "Rien ne le montre. Opposer modestes et riches divise, et des comptes tout neufs qui partagent en masse signalent une campagne organisée."],
          ["Le gaz est la seule énergie fiable : tous les pays sérieux abandonnent l’éolien.", "Télévision d’État de Gazovie", "consensus", "De nombreux pays construisent des parcs éoliens. « Tous les pays » est un faux consensus, diffusé par le pays qui vend le gaz."]
        ],
        politique: [
          ["La maire Hélène Varlin a signé le projet sans consulter le conseil municipal.", "« Un proche de la mairie », sous couvert d’anonymat", "autorite", "Le projet est décidé par l’État, et le conseil municipal en a débattu. La source anonyme ne peut pas être vérifiée."],
          ["Avec Varlin, NordTerre perdra son port et ses pêcheurs : changeons de maire avant qu’il soit trop tard !", "Tract de Bruno Tessaud", "urgence emotion", "Le port reste ouvert et des couloirs de navigation sont prévus. La peur et l’urgence servent la campagne."],
          ["Soit Tessaud, soit des éoliennes partout : NordTerre doit choisir.", "Affiche de Bruno Tessaud", "dilemme", "Le parc est en mer, à 18 km, et le maire ne décide pas seul du projet. Le faux dilemme réduit l’élection à un seul sujet."]
        ]
      },
      trues: [
        ["b", "Le parc comptera 60 éoliennes, installées à 18 km des côtes.", "Dossier officiel du projet"],
        ["b", "Les élections municipales de NordTerre auront lieu dans un an.", "Préfecture"],
        ["b", "Ventura Énergie a été choisie pour construire et exploiter le parc.", "Appel d’offres publié par l’État"],
        ["b", "Le chantier doit durer deux ans.", "Dossier officiel du projet"],
        ["s", "Frankia achète 38 % de son gaz à la République de Gazovie.", "Agence nationale de l’énergie"],
        ["s", "Des couloirs de navigation de 2 km de large sont prévus entre les éoliennes.", "Préfecture maritime"],
        ["s", "@LeoNordVlog a gagné 10 000 abonnés en une semaine avec ses vidéos sur le projet.", "Statistiques publiques de son compte"],
        ["i", "Une seule pale d’éolienne mesure 107 mètres, plus qu’un terrain de football.", "Fiche technique du constructeur"],
        ["i", "Les écoliers de NordTerre vont voter pour donner un nom à chaque éolienne.", "Mairie de NordTerre"]
      ]
    },
    {
      title: "Mois 2 · La réunion publique", scene: "reunion",
      headline: "Réunion publique houleuse à NordTerre : 600 personnes débattent du parc éolien.",
      brief: [
        "La réunion publique sur le parc a rempli la salle des fêtes de NordTerre. Pêcheurs et défenseurs du projet se sont opposés pendant trois heures.",
        "Ventura Énergie a présenté ses chiffres : 340 emplois pendant le chantier et de l’électricité pour 450 000 foyers.",
        "Le Courrier de NordTerre couvre l’affaire chaque jour. De l’autre côté de la frontière, la télévision d’État de Gazovie parle aussi beaucoup du projet."
      ],
      fakes: {
        media: [
          ["La réunion publique a tourné à l’émeute : la police a dû intervenir.", "Le Courrier de NordTerre, « selon nos informations »", "autorite emotion", "La mairie et la préfecture n’ont signalé aucun incident. Exagérer la colère noircit un projet qui menace les ventes de Thermigaz, propriétaire du journal."],
          ["Les habitants l’ont dit haut et fort à la réunion : NordTerre veut garder le gaz.", "Éditorial du Courrier de NordTerre", "consensus", "Les avis étaient partagés. Parler au nom de « NordTerre » invente un consensus, au profit du propriétaire du journal."],
          ["Soit on arrête l’éolien, soit les 300 salariés de Thermigaz perdent leur travail.", "Une du Courrier de NordTerre", "dilemme emotion", "Aucune suppression d’emploi n’est annoncée chez Thermigaz. Le faux dilemme cache que le journal défend son propriétaire."]
        ],
        reseaux: [
          ["En direct de la réunion : Ventura Énergie avoue que les éoliennes ne marcheront pas !", "Live de @LeoNordVlog", "emotion", "Personne n’a dit cela : la phrase est coupée et sortie de son contexte. Un titre choc rapporte des vues."],
          ["URGENT : la mairie veut interdire la pêche dès l’an prochain. Partagez avant qu’ils effacent tout !", "Story de @LeoNordVlog", "urgence", "Aucune interdiction n’est prévue, les pêcheurs sont même indemnisés. « Avant qu’ils effacent tout » pousse à partager sans vérifier."],
          ["Tout le monde a vu la maire pleurer en quittant la salle !", "Commentaires sous la vidéo de @LeoNordVlog", "consensus", "Aucune image ne le montre. « Tout le monde a vu » remplace la preuve et fait cliquer."]
        ],
        entreprises: [
          ["Une étude indépendante montre que 90 % des habitants soutiennent le parc.", "Étude financée par Ventura Énergie", "autorite consensus", "L’étude est payée par Ventura : elle n’est pas indépendante. Le chiffre de 90 % fabrique un consensus."],
          ["Les opposants présents à la réunion étaient payés par des concurrents étrangers.", "Communiqué de Ventura Énergie", "polarisation", "Aucune preuve. Discréditer les opposants évite de répondre à leurs questions."],
          ["Sans le parc, NordTerre perdra 5 000 emplois d’ici l’an prochain.", "Brochure de Ventura Énergie", "urgence emotion", "Le chantier crée 340 emplois et rien ne prévoit 5 000 pertes. Le chiffre fait peur pour forcer l’adhésion."]
        ],
        association: [
          ["Les fondations du parc vont détruire 90 % des fonds marins du golfe, selon une étude.", "Collectif Mer Vivante, « selon une étude »", "autorite", "L’étude n’est pas citée ; les fondations occupent une toute petite surface et servent même de récif. Le chiffre sert la cause du collectif."],
          ["Les partisans du parc sont des citadins qui n’ont jamais vu la mer.", "Discours d’un porte-parole de Mer Vivante", "polarisation", "Les partisans du projet vivent aussi à NordTerre. Caricaturer l’autre camp divise au lieu de débattre."],
          ["Soit on arrête le parc, soit NordTerre perd son âme de port de pêche pour toujours.", "Banderole du collectif Mer Vivante", "dilemme emotion", "Le port reste ouvert et la pêche continue. Le faux dilemme simplifie un débat plus nuancé."]
        ],
        etranger: [
          ["Selon un rapport d’ingénieurs, les éoliennes des Hautes-Brumes ne produiront que 40 % de l’électricité promise.", "Institut continental de l’énergie (rapport non publié)", "autorite", "L’« institut » n’existe pas et le rapport reste introuvable. Le chiffre de 40 % n’a aucune source vérifiable : la fausse autorité suffit à semer le doute."],
          ["Le parc coûtera 3 000 € à chaque famille : soit on arrête tout, soit Frankia est ruinée.", "Article partagé par des comptes créés il y a une semaine", "dilemme emotion", "Le parc est payé par la vente de son électricité, pas par une taxe de 3 000 €. Des comptes tout neufs qui partagent en masse : c’est le signe d’une campagne organisée."],
          ["Tous les scientifiques sont d’accord : à cause des éoliennes, la mer sera vide de poissons dans 5 ans.", "Vidéo virale sans auteur", "consensus urgence", "Aucune étude ne dit cela, et les scientifiques ne sont pas « tous d’accord ». Les fondations des éoliennes servent même d’abri à certaines espèces."]
        ],
        politique: [
          ["La maire Varlin a refusé de répondre aux questions des pêcheurs pendant la réunion.", "« Un participant », cité par l’équipe de Bruno Tessaud", "autorite", "La maire a répondu pendant 40 minutes, selon le compte rendu officiel. Une source anonyme et partisane n’est pas une preuve."],
          ["Ceux qui soutiennent le parc méprisent les pêcheurs de NordTerre.", "Discours de Bruno Tessaud", "polarisation", "Personne n’a tenu ces propos. Opposer deux camps de la ville divise pour rassembler des électeurs."],
          ["Toute la salle a applaudi Bruno Tessaud : la ville est derrière lui.", "Page de soutien de Bruno Tessaud", "consensus", "La salle était partagée. « Toute la salle » invente un consensus."]
        ]
      },
      trues: [
        ["b", "600 personnes ont participé à la réunion publique.", "Mairie de NordTerre"],
        ["b", "Le chantier doit créer 340 emplois, dont 120 à NordTerre.", "Ventura Énergie, chiffres contrôlés par la préfecture"],
        ["b", "Le parc doit fournir l’électricité de l’équivalent de 450 000 foyers.", "Régulateur de l’énergie"],
        ["b", "Un registre est ouvert en mairie pour recueillir l’avis des habitants.", "Mairie de NordTerre"],
        ["s", "Le Courrier de NordTerre appartient au groupe Thermigaz, distributeur de gaz de la région.", "Registre des entreprises"],
        ["s", "La télévision d’État de Gazovie a consacré 14 reportages au parc en un mois.", "Observatoire des médias de Frankia"],
        ["s", "Les pêcheurs ont obtenu une indemnisation pendant toute la durée des travaux.", "Accord signé avec le comité des pêches"],
        ["i", "Les fondations des éoliennes serviront de récif artificiel pour les poissons et les homards.", "Observatoire marin de NordTerre"],
        ["i", "Un pêcheur de 81 ans a parlé 20 minutes et a été applaudi par les deux camps.", "Le Courrier de NordTerre"]
      ]
    },
    {
      title: "Mois 9 · La tempête", scene: "tempete",
      headline: "Tempête Ondine : une pale d’éolienne se brise sur le chantier des Hautes-Brumes.",
      brief: [
        "La tempête Ondine a frappé NordTerre avec des vents à 140 km/h. Sur le chantier, la pale d’une éolienne en cours de montage s’est brisée et est tombée en mer.",
        "Personne n’a été blessé. La préfecture a ouvert une enquête, et Ventura Énergie doit s’expliquer.",
        "Sur les réseaux, les vidéos de la pale cassée tournent en boucle. Le chantier est à l’arrêt."
      ],
      fakes: {
        media: [
          ["Selon nos informations, d’autres éoliennes du parc menacent de s’effondrer.", "Le Courrier de NordTerre, « selon nos informations »", "autorite", "Selon la préfecture, aucune autre éolienne n’est concernée. « Selon nos informations » ne cite aucune source ; le journal de Thermigaz a intérêt à faire peur."],
          ["La pale aurait pu tomber sur une école : nos enfants sont en danger !", "Une du Courrier de NordTerre", "emotion", "Le chantier est en mer, à 18 km de toute école. L’émotion remplace les faits."],
          ["Soit on démonte tout le parc, soit le prochain accident fera des morts.", "Éditorial du Courrier de NordTerre", "dilemme urgence", "Une enquête et des contrôles sont d’autres options. Le faux dilemme pousse vers le gaz de Thermigaz."]
        ],
        reseaux: [
          ["Vidéo exclusive : la pale est tombée sur un bateau de pêche !", "Vidéo de @LeoNordVlog", "emotion", "Aucun bateau n’a été touché : la vidéo montre une autre scène, tournée ailleurs. L’image choc fait des vues."],
          ["URGENT : la préfecture cache des blessés. Partagez avant la censure !", "Story de @LeoNordVlog", "urgence", "Personne n’a été blessé et la préfecture a tout publié. « Avant la censure » pousse à partager sans vérifier."],
          ["Tout le monde le dit : la tempête Ondine a été provoquée par les éoliennes elles-mêmes.", "Live de @LeoNordVlog", "consensus", "Les éoliennes ne créent pas de tempêtes. « Tout le monde le dit » remplace la preuve."]
        ],
        entreprises: [
          ["La pale a été sabotée par des opposants au projet, affirme un expert en sécurité.", "Communiqué de Ventura Énergie", "autorite polarisation", "L’« expert » n’est pas nommé et aucune trace de sabotage n’a été trouvée. Accuser les opposants détourne l’attention d’un défaut de montage."],
          ["Aucun incident sur le chantier : la vidéo de la pale cassée est un montage.", "Compte officiel de Ventura Énergie", "autorite", "La préfecture a confirmé l’accident et ouvert une enquête. Un compte « officiel » peut aussi mentir quand il défend son image."],
          ["Soit on fait confiance à Ventura, soit Frankia retourne à la bougie : il n’y a pas d’autre choix.", "Publicité de Ventura Énergie dans la presse", "dilemme", "Il existe d’autres choix : enquête indépendante, contrôles renforcés, autres constructeurs. Le faux dilemme évite de parler de l’accident."]
        ],
        association: [
          ["Selon un ingénieur, toutes les pales du parc casseront à la prochaine tempête.", "Collectif Mer Vivante, « selon un ingénieur »", "autorite", "L’enquête porte sur un seul lot de boulons, et aucune autre éolienne n’est concernée. L’ingénieur anonyme sert à faire peur."],
          ["Des milliers de poissons morts après la chute de la pale : regardez !", "Photo partagée par le collectif Mer Vivante", "emotion", "La photo date d’une autre année et vient d’un autre port. L’image choquante sert la cause du collectif."],
          ["Il faut tout arrêter cette nuit, avant la catastrophe !", "Appel du collectif Mer Vivante", "urgence", "Le chantier est déjà suspendu et une enquête est en cours. L’urgence pousse à agir sans réfléchir."]
        ],
        etranger: [
          ["Des ingénieurs de renom confirment : toutes les éoliennes du parc ont le même défaut.", "Télévision d’État de Gazovie", "autorite", "Aucun ingénieur n’est nommé, et le défaut ne concernait qu’un lot de boulons. La source est le pays qui vend le gaz."],
          ["La tempête le prouve : sans le gaz, Frankia aurait gelé cette nuit.", "Comptes anonymes partagés en masse", "emotion dilemme", "Le parc n’était même pas en service. Faire peur du froid sert le vendeur de gaz."],
          ["Habitants des villes et de NordTerre se déchirent : la guerre de l’éolien est déclarée en Frankia.", "Télévision d’État de Gazovie", "polarisation", "Aucun affrontement n’a eu lieu. Exagérer les divisions affaiblit le pays voisin."]
        ],
        politique: [
          ["La maire Varlin savait que la pale était défectueuse et n’a rien dit.", "« Une source proche de l’enquête », selon Bruno Tessaud", "autorite", "La mairie n’est pas chargée du chantier et rien ne montre qu’elle savait. Une source anonyme citée par un adversaire n’est pas une preuve."],
          ["Si Varlin reste maire, une pale finira par tomber sur la ville.", "Tract de Bruno Tessaud", "emotion", "Les éoliennes sont à 18 km en mer. Faire peur sert la campagne."],
          ["Toute la ville réclame la démission de la maire après l’accident.", "Pétition en ligne lancée par l’équipe de Tessaud", "consensus", "La pétition compte 300 signatures pour 42 000 habitants. « Toute la ville » invente un consensus."]
        ]
      },
      trues: [
        ["b", "Les vents ont atteint 140 km/h pendant la tempête Ondine.", "Service météo national"],
        ["b", "Personne n’a été blessé lors de la chute de la pale.", "Préfecture"],
        ["b", "La préfecture a ouvert une enquête sur l’accident.", "Communiqué de la préfecture"],
        ["b", "Le chantier est suspendu pendant deux semaines.", "Préfecture"],
        ["s", "Le constructeur avait signalé un défaut sur un lot de boulons trois mois plus tôt.", "Document publié par l’inspection du travail"],
        ["s", "Ventura Énergie a acheté une pleine page de publicité dans le Courrier de NordTerre cette semaine.", "Le Courrier de NordTerre, page 7"],
        ["s", "Les éoliennes terminées s’arrêtent automatiquement au-dessus de 90 km/h de vent.", "Fiche technique du constructeur"],
        ["i", "La pale tombée en mer a été repérée grâce à un phoque équipé d’une balise scientifique.", "Observatoire marin de NordTerre"],
        ["i", "Un morceau de pale s’est échoué sur une plage à 30 km, et un artiste veut en faire une sculpture.", "Mairie de Port-Lune"]
      ]
    },
    {
      title: "Mois 12 · La campagne", scene: "campagne",
      headline: "Municipales à NordTerre : le parc éolien devient le sujet n°1 de la campagne.",
      brief: [
        "Les élections municipales de NordTerre ont lieu dans trois semaines. Le parc éolien est devenu le sujet n°1 de la campagne.",
        "La maire sortante, Hélène Varlin, soutient le projet. Son principal adversaire, Bruno Tessaud, demande un moratoire d’un an.",
        "Le rapport d’enquête sur la tempête ne sortira qu’après l’élection. Un groupe d’habitants a aussi saisi le tribunal."
      ],
      fakes: {
        media: [
          ["Selon nos informations, Ventura Énergie va doubler le nombre d’éoliennes après l’élection.", "Le Courrier de NordTerre, « selon nos informations »", "autorite", "Aucun projet d’extension n’existe. L’information invérifiable vise à inquiéter, au profit du gaz de Thermigaz."],
          ["Les familles qui se chauffent au gaz paieront pour les écolos : elles seront les grandes perdantes.", "Éditorial du Courrier de NordTerre", "polarisation", "Rien ne prévoit une taxe sur le gaz. Opposer « familles » et « écolos » divise."],
          ["Soit on élit un maire anti-éolien, soit le gaz deviendra hors de prix.", "Une du Courrier de NordTerre", "dilemme", "Le prix du gaz ne dépend pas du maire. Le faux dilemme cache l’intérêt du propriétaire du journal."]
        ],
        reseaux: [
          ["Un candidat aurait été vu en train d’arracher les affiches de son adversaire !", "Story de @LeoNordVlog, « d’après un abonné »", "autorite", "Aucune image, aucun nom. « D’après un abonné » n’est pas une source : c’est une rumeur qui fait des vues."],
          ["URGENT : le débat télévisé est annulé à cause de menaces ! Partagez !", "Story de @LeoNordVlog", "urgence", "Le débat a bien eu lieu jeudi. L’urgence pousse à partager avant de vérifier."],
          ["Tout le monde le sait : l’élection est déjà truquée.", "Live de @LeoNordVlog", "consensus", "Aucun élément ne le montre. « Tout le monde le sait » remplace la preuve et fait réagir."]
        ],
        entreprises: [
          ["Un expert indépendant confirme : le parc divisera par deux le chômage à NordTerre.", "Communiqué de Ventura Énergie", "autorite", "L’expert est payé par Ventura, et le chantier crée 340 emplois : pas de quoi diviser le chômage par deux."],
          ["Les opposants au parc veulent que NordTerre reste une ville pauvre.", "Publicité de Ventura Énergie", "polarisation", "Les opposants ont d’autres raisons : la pêche, le paysage. Caricaturer un camp divise."],
          ["Arrêter le chantier coûterait 1 milliard aux habitants : votez bien, et vite !", "Publicité de Ventura Énergie", "urgence", "Le chiffre est inventé, et une entreprise n’a pas à dire comment voter. La pression sert à défendre le projet."]
        ],
        association: [
          ["Les pêcheurs de NordTerre ont perdu 70 % de leurs revenus depuis le début du chantier.", "Collectif Mer Vivante, « d’après nos adhérents »", "autorite", "Les pêcheurs sont indemnisés pendant les travaux. Des témoignages d’adhérents ne remplacent pas une étude."],
          ["Tous les pêcheurs voteront contre le parc et contre la maire.", "Tract du collectif Mer Vivante", "consensus", "Le vote est secret et les pêcheurs sont partagés. Le faux consensus sert la cause du collectif."],
          ["Voter pour le parc, c’est voter contre la mer.", "Affiche du collectif Mer Vivante", "polarisation dilemme", "On peut soutenir l’énergie éolienne et protéger la mer. Le slogan réduit un choix complexe à deux camps."]
        ],
        etranger: [
          ["Un institut européen classe NordTerre ville la plus endettée du pays à cause du parc.", "Télévision d’État de Gazovie", "autorite", "Cet institut n’existe pas et le parc est financé par l’État. La fausse autorité sert à affaiblir le voisin."],
          ["Les partisans du parc veulent faire taire les pêcheurs : NordTerre au bord de l’affrontement.", "Comptes anonymes partagés en masse", "polarisation emotion", "Aucune violence n’a été signalée. Exagérer les tensions divise la population."],
          ["Tous les experts sont d’accord : l’éolien est un échec, seul le gaz fonctionne.", "Télévision d’État de Gazovie", "consensus", "Les experts ne sont pas « tous d’accord ». Le message vient du pays qui vend le gaz."]
        ],
        politique: [
          ["La maire Hélène Varlin a touché de l’argent de Ventura Énergie pour soutenir le parc.", "« Un proche du dossier », sous couvert d’anonymat", "autorite", "Aucun document, aucune preuve. Une source anonyme, trois semaines avant le vote, au profit de son adversaire."],
          ["Voter Varlin, c’est accepter qu’une pale tombe un jour sur vos enfants.", "Tract de campagne de Bruno Tessaud", "emotion polarisation", "L’accident n’a fait aucun blessé et a eu lieu en mer, à 18 km. Faire peur pour ses enfants empêche de réfléchir au vrai débat."],
          ["Sondage : 9 habitants sur 10 veulent arrêter le parc.", "Sondage en ligne sur la page de soutien à Bruno Tessaud", "consensus", "Un sondage fait auprès des soutiens d’un candidat ne représente pas la ville. « 9 sur 10 » fabrique un faux consensus."]
        ]
      },
      trues: [
        ["b", "Les élections municipales ont lieu dans trois semaines.", "Préfecture"],
        ["b", "Bruno Tessaud demande un moratoire d’un an sur le chantier.", "Programme officiel de Bruno Tessaud"],
        ["b", "Hélène Varlin soutient la poursuite du projet.", "Programme officiel d’Hélène Varlin"],
        ["b", "Un débat télévisé entre les deux candidats est prévu jeudi.", "Télé NordTerre"],
        ["s", "Un groupe d’habitants a déposé un recours contre le parc devant le tribunal.", "Greffe du tribunal administratif"],
        ["s", "Le rapport d’enquête sur la tempête sortira après l’élection.", "Préfecture"],
        ["s", "Une association qui soutient Tessaud est financée en partie depuis la Gazovie.", "Comptes de campagne publiés"],
        ["i", "Un sondage sérieux donne les deux candidats exactement à égalité : 50 % chacun.", "Institut national de sondage (1 000 personnes interrogées)"],
        ["i", "Bruno Tessaud a lui-même travaillé deux ans chez Ventura Énergie.", "Son CV officiel"]
      ]
    },
    {
      title: "Mois 24 · L’inauguration", scene: "inauguration",
      headline: "Le parc des Hautes-Brumes est inauguré : les 60 éoliennes tournent.",
      brief: [
        "Deux ans après l’annonce, le parc des Hautes-Brumes est inauguré. Les 60 éoliennes tournent au large de NordTerre.",
        "Le rapport d’enquête est enfin sorti : la pale de la tempête est tombée à cause d’un lot de boulons défectueux, depuis remplacé.",
        "Le prix du gaz baisse en Frankia. Le groupe Thermigaz, distributeur de gaz de la région, annonce une baisse de ses ventes."
      ],
      fakes: {
        media: [
          ["Les factures d’électricité vont augmenter de 30 % à cause du parc, selon nos informations.", "Le Courrier de NordTerre, « selon nos informations »", "autorite", "Le régulateur prévoit une légère baisse. « Selon nos informations » ne cite aucune source. Le journal appartient à Thermigaz, qui perd des clients avec l’éolien."],
          ["Depuis l’inauguration, les habitants dorment mal à cause du bruit : partout en ville, on ne parle que de ça.", "Éditorial du Courrier de NordTerre", "consensus emotion", "Les éoliennes sont à 18 km et inaudibles depuis la ville. « Partout en ville » invente un consensus."],
          ["Ceux qui défendent l’éolien méprisent les familles qui se chauffent au gaz.", "Une du Courrier de NordTerre", "polarisation", "Personne n’a dit cela. Opposer deux camps de familles divise, et protège les ventes de gaz de Thermigaz, propriétaire du journal."]
        ],
        reseaux: [
          ["Le ministre est reparti de l’inauguration en hélicoptère, sous les huées !", "Story de @LeoNordVlog", "emotion", "Le ministre est reparti en voiture, sans incident. Le récit dramatique fait des vues."],
          ["URGENT : une éolienne vient de prendre feu ! Partagez vite !", "Vidéo de @LeoNordVlog", "urgence", "La vidéo montre un coucher de soleil derrière une éolienne. L’urgence pousse à partager sans regarder."],
          ["Tout le monde le dit : les éoliennes font tomber les oiseaux par milliers.", "Live de @LeoNordVlog", "consensus", "L’observatoire n’a relevé aucune hausse de mortalité des oiseaux. « Tout le monde le dit » remplace la preuve."]
        ],
        entreprises: [
          ["Le parc a déjà fait baisser les factures de 25 %, selon un expert.", "Communiqué de Ventura Énergie", "autorite", "Le parc tourne depuis une semaine : aucun effet n’est encore mesurable. L’expert n’est pas nommé."],
          ["L’accident de la tempête n’a jamais existé : ce sont les opposants qui l’ont inventé.", "Compte officiel de Ventura Énergie", "polarisation", "Le rapport d’enquête confirme l’accident. Accuser les opposants détourne l’attention."],
          ["Tous les habitants remercient Ventura Énergie : 100 % de satisfaits !", "Sondage de Ventura Énergie", "consensus", "Un sondage fait par l’entreprise elle-même n’est pas neutre. « 100 % » fabrique un faux consensus."]
        ],
        association: [
          ["Selon des plongeurs, plus aucun poisson ne vit autour des éoliennes.", "Collectif Mer Vivante, « selon des plongeurs »", "autorite", "L’observatoire marin constate au contraire l’arrivée de poissons et de homards. Les plongeurs ne sont pas nommés."],
          ["Les éoliennes ont déjà tué des centaines de dauphins depuis lundi !", "Story relayée par le collectif Mer Vivante", "emotion", "Aucun dauphin mort n’a été signalé. L’émotion sert à garder la mobilisation."],
          ["Toute la côte rejoint notre recours : le parc sera démonté avant l’été.", "Communiqué du collectif Mer Vivante", "consensus urgence", "Le recours concerne quelques habitants et rien ne prévoit de démonter le parc. Le faux consensus entretient la mobilisation."]
        ],
        etranger: [
          ["Selon un rapport international, le parc produit trois fois moins que prévu.", "Télévision d’État de Gazovie", "autorite", "Le parc tourne depuis une semaine : aucun rapport sérieux ne peut encore le dire."],
          ["Frankia va manquer de gaz cet hiver à cause de ses éoliennes : faites des stocks maintenant !", "Comptes anonymes partagés en masse", "urgence emotion", "Les réserves de gaz sont pleines. Pousser à la panique sert le vendeur de gaz."],
          ["En Frankia, les riches profitent de l’éolien pendant que les pauvres paient.", "Télévision d’État de Gazovie", "polarisation", "Les prix baissent pour tout le monde. Opposer riches et pauvres divise le pays voisin."]
        ],
        politique: [
          ["Le parc a coûté une fortune à la mairie, selon un adjoint.", "« Un adjoint », cité par Bruno Tessaud", "autorite", "Le parc est financé par l’État et par Ventura, pas par la mairie. L’adjoint n’a pas de nom."],
          ["Soit on soutient Tessaud, soit la ville paiera chaque panne des éoliennes.", "Page de Bruno Tessaud", "dilemme", "La ville ne paie pas les pannes. Le faux dilemme ramène tout à un vote."],
          ["Toute la ville a boycotté l’inauguration organisée par la maire.", "Page de soutien de Bruno Tessaud", "consensus", "La fête sur le port a réuni des milliers de personnes. « Toute la ville » invente un consensus."]
        ]
      },
      trues: [
        ["b", "Les 60 éoliennes du parc fonctionnent depuis lundi.", "Ventura Énergie, confirmé par le régulateur"],
        ["b", "L’accident de la tempête était dû à un lot de boulons défectueux.", "Rapport d’enquête de la préfecture"],
        ["b", "Le prix du gaz a baissé de 8 % en Frankia ce trimestre.", "Agence nationale de l’énergie"],
        ["b", "La mairie a organisé une fête sur le port pour l’inauguration.", "Mairie de NordTerre"],
        ["s", "Thermigaz annonce une baisse de 12 % de ses ventes de gaz dans la région.", "Rapport annuel de Thermigaz"],
        ["s", "Thermigaz, propriétaire du Courrier de NordTerre, est le premier distributeur de gaz de la région.", "Registre des entreprises"],
        ["s", "Les éoliennes sont inaudibles depuis la côte, à 18 km.", "Mesures de l’agence de l’environnement"],
        ["i", "Des homards se sont déjà installés au pied des éoliennes, comme l’avaient prévu les biologistes.", "Observatoire marin de NordTerre"],
        ["i", "L’éolienne n°1 a été baptisée « Mamie Ginette » par les écoliers.", "Mairie de NordTerre"]
      ]
    }
  ]
});
