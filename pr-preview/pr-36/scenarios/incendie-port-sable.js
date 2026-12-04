/* Module Démocratie nationale · Faits divers
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "incendie-port-sable", module: "democratie", theme: "faitsdivers",
  title: "L’incendie de Port-Sablé",
  resume: "Un entrepôt brûle en pleine nuit : un nuage de fumée noire passe sur la ville.",
  pitch: "À 3 h du matin, un immense entrepôt prend feu à Port-Sablé. Une fumée noire couvre la ville, les habitants sont confinés. Pendant que les pompiers luttent, la bataille des rumeurs commence.",
  actors: {
    media: "TV Littoral, chaîne d’information locale en continu",
    reseaux: "@AlertePortSablé, compte d’alertes locales",
    entreprises: "Logimax, propriétaire de l’entrepôt",
    association: "Air Pur Port-Sablé, association de riverains",
    politique: "Gilles Morvan, député d’opposition",
    etranger: "Kord, via ses médias d’État"
  },
  interests: {
    media: "Faire de l’audience avec des directs spectaculaires",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Prouver qu’elle n’est pas responsable de l’incendie",
    association: "Faire fermer la zone industrielle près des maisons",
    politique: "Gagner en popularité en attaquant le préfet et le gouvernement",
    etranger: "Faire croire que l’État de Frankia ne protège pas ses habitants"
  },
  end: "usine:ZONE DES SABLES",
  refs: [
    ["Consignes de la préfecture","Pendant l’incendie, la consigne est de rester chez soi, fenêtres fermées. Par précaution, ne pas manger les légumes des potagers proches pendant deux semaines."],
    ["Mesures de l’air","Les mesures sont faites par un organisme indépendant et publiées. Elles ne montrent pas de seuil dangereux hors de la zone proche, et sont redevenues normales après l’incendie."],
    ["Rapport d’enquête","L’incendie est parti d’un chargeur défectueux. Les extincteurs automatiques de l’entrepôt Logimax étaient en panne. La préfecture contrôle les autres entrepôts de la zone."],
    ["Port-Sablé en bref","Port-Sablé compte 34 000 habitants. Son port de commerce a été agrandi en 1990."],
    ["Les pompiers de Frankia","Frankia compte environ 250 000 pompiers, dont près de 8 sur 10 sont volontaires."]
  ],
  rounds: [
    {
      title: "Nuit · Le feu", scene: "usine:ENTREPÔT LOGIMAX",
      headline: "Incendie géant dans un entrepôt de Port-Sablé : deux quartiers confinés.",
      brief: [
        "À 3 h du matin, l’entrepôt Logimax de la zone des Sables prend feu. Il stocke des batteries, des appareils électroniques et des emballages plastiques sur 30 000 m².",
        "120 pompiers luttent contre les flammes. Un grand panache de fumée noire part vers la ville. La préfecture demande aux habitants de deux quartiers de rester chez eux, fenêtres fermées.",
        "Il n’y a aucun blessé. Port-Sablé compte 25 000 habitants ; l’entrepôt emploie 60 personnes."
      ],
      fakes: {
        media: [
          ["Selon un pompier, l’entrepôt contiendrait des produits chimiques militaires.", "TV Littoral, « selon un pompier »", "autorite", "La liste des stocks, transmise à la préfecture, ne contient rien de tel, et le pompier n’est pas nommé. Le direct spectaculaire fait de l’audience."],
          ["Restez avec nous : l’explosion peut arriver d’une minute à l’autre !", "Bandeau de TV Littoral", "urgence emotion", "Les pompiers ne signalent aucun risque d’explosion. L’urgence garde les téléspectateurs devant l’écran."],
          ["Toute la ville a fui en pleine nuit.", "TV Littoral", "consensus", "Seuls deux quartiers sont confinés, et personne n’a été évacué. Le faux consensus dramatise."]
        ],
        reseaux: [
          ["Un ami pompier dit que l’air est mortel dans toute la ville.", "Publication de @AlertePortSablé", "autorite emotion", "Les premières mesures ne montrent pas de seuil dangereux hors de la zone proche. Le témoin anonyme fait peur."],
          ["Fuyez Port-Sablé MAINTENANT, partagez à tous vos contacts !", "Publication de @AlertePortSablé", "urgence", "La consigne officielle est de rester chez soi, pas de fuir. Partir sur les routes dans la fumée serait plus dangereux."],
          ["Tout le monde sait que l’entrepôt a été incendié volontairement.", "Publication de @AlertePortSablé", "consensus", "La cause n’est pas encore connue. « Tout le monde sait » remplace la preuve."]
        ],
        entreprises: [
          ["Selon nos ingénieurs, l’incendie viendrait forcément de l’extérieur du bâtiment.", "Communiqué de Logimax", "autorite", "L’enquête vient de commencer. Les ingénieurs de l’entreprise ne sont pas neutres."],
          ["Logimax est la victime de cette nuit, pas la responsable.", "Directeur de Logimax", "emotion", "C’est à l’enquête de le dire. Se présenter en victime détourne les questions."],
          ["Tous les entrepôts du pays stockent les mêmes produits, sans problème.", "Communiqué de Logimax", "consensus", "Les règles de stockage dépendent de chaque site. Le faux consensus banalise."]
        ],
        association: [
          ["Selon un médecin, la fumée provoquera des cancers chez tous les habitants.", "Air Pur Port-Sablé, « selon un médecin »", "autorite emotion", "Aucune donnée ne permet de le dire, et le médecin n’est pas nommé. L’association dramatise pour faire fermer la zone industrielle."],
          ["Il faut fermer toutes les usines de la zone dès demain !", "Appel d’Air Pur Port-Sablé", "urgence", "Un incendie dans un entrepôt ne prouve rien sur les autres entreprises. L’urgence sert la cause de l’association."],
          ["Tous les riverains exigent le départ de la zone industrielle.", "Communiqué d’Air Pur Port-Sablé", "consensus", "Beaucoup de riverains travaillent dans la zone. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Selon nos informations, le préfet aurait été prévenu du danger il y a un an.", "Équipe de Gilles Morvan, « selon nos informations »", "autorite", "Aucun document n’est montré. L’accusation sert le député d’opposition."],
          ["Le gouvernement laisse brûler nos villes : il faut réagir cette nuit !", "Message de Gilles Morvan", "urgence polarisation", "Les secours sont mobilisés en masse. L’urgence sert la communication du député."],
          ["Soit le préfet démissionne, soit les habitants ne seront jamais protégés.", "Message de Gilles Morvan", "dilemme", "La protection des habitants dépend de règles et de contrôles, pas d’une démission. Le faux dilemme simplifie."]
        ],
        etranger: [
          ["Selon des experts, l’air de Port-Sablé serait aussi toxique qu’après une catastrophe nucléaire.", "Télévision d’État de Kord", "autorite emotion", "Aucune mesure ne montre cela. Kord exagère pour faire douter de l’État de Frankia."],
          ["Les autorités de Frankia mentent : elles cachent des morts.", "Comptes liés à Kord", "polarisation", "Il n’y a aucun blessé, et les secours communiquent publiquement. Le message vise à semer la méfiance."],
          ["Tout le pays a peur : Frankia n’est plus sûre.", "Télévision d’État de Kord", "consensus", "Rien ne le montre. Le faux consensus affaiblit la confiance."]
        ]
      },
      trues: [
        ["b", "L’incendie a commencé vers 3 h du matin.", "Pompiers de Port-Sablé"],
        ["b", "120 pompiers ont été mobilisés.", "Pompiers de Port-Sablé"],
        ["b", "Les habitants de deux quartiers doivent rester chez eux, fenêtres fermées.", "Préfecture"],
        ["b", "Il n’y a aucun blessé.", "Préfecture"],
        ["s", "L’entrepôt stockait des batteries, des appareils électroniques et des emballages plastiques.", "Liste des stocks transmise à la préfecture"],
        ["s", "L’entrepôt fait 30 000 m², la taille de quatre terrains de football.", "Logimax"],
        ["s", "Les audiences de TV Littoral ont triplé pendant la nuit.", "Mesure d’audience"],
        ["i", "Un chat a été sauvé du toit voisin par une grande échelle, et le direct l’a montré en boucle.", "Pompiers de Port-Sablé"],
        ["i", "La fumée était visible depuis l’autre côté de la baie, à 40 km.", "Météo nationale"]
      ]
    },
    {
      title: "Jour 2 · La fumée", scene: "mairie:PRÉFECTURE · POINT PRESSE",
      headline: "Incendie éteint : la préfecture publie les premières mesures de l’air.",
      brief: [
        "Le feu est éteint après 14 heures. Le confinement est levé. Les mesures de l’air ne dépassent pas les seuils dangereux, sauf tout près du site pendant la nuit.",
        "De la suie est retombée sur des jardins. Par précaution, la préfecture demande de ne pas manger les légumes du potager pendant deux semaines, le temps des analyses.",
        "Les écoles rouvrent lundi après nettoyage des cours."
      ],
      fakes: {
        media: [
          ["Selon nos informations, les mesures auraient été truquées par la préfecture.", "TV Littoral, « selon nos informations »", "autorite", "Les mesures sont faites par un organisme indépendant et publiées. Le soupçon sans preuve fait de l’audience."],
          ["La suie toxique va empoisonner nos enfants pendant des années !", "Bandeau de TV Littoral", "emotion", "Les analyses sont en cours, et la précaution sur les potagers dure deux semaines. Le bandeau dramatise."],
          ["Soit on ferme les écoles jusqu’à l’été, soit les enfants seront contaminés.", "Débat sur TV Littoral", "dilemme", "Le nettoyage des cours et les analyses sont une autre option, celle qui a été choisie. Le faux dilemme dramatise."]
        ],
        reseaux: [
          ["Mon voisin chimiste dit que la suie contient de l’amiante.", "Publication de @AlertePortSablé", "autorite", "Les analyses n’ont rien trouvé de tel, et le voisin n’est pas nommé. La rumeur fait peur."],
          ["Jetez tous les légumes de votre jardin ET de votre frigo, vite !", "Publication de @AlertePortSablé", "urgence", "La consigne concerne seulement les légumes du potager, par précaution. L’exagération fait partager."],
          ["Tout le monde a mal à la gorge depuis hier.", "Publication de @AlertePortSablé", "consensus", "Les médecins n’ont pas constaté de hausse importante des consultations. Le faux consensus inquiète."]
        ],
        entreprises: [
          ["Selon un expert, notre fumée n’était pas plus dangereuse qu’un barbecue.", "Communiqué de Logimax", "autorite", "La préfecture a confiné deux quartiers et donné des consignes sur les potagers. L’expert de l’entreprise minimise."],
          ["Ceux qui accusent Logimax veulent supprimer 60 emplois.", "Directeur de Logimax", "polarisation", "Poser des questions sur un incendie n’est pas attaquer les salariés. L’accusation détourne le débat."],
          ["Tous les habitants comprennent qu’un accident peut arriver.", "Communiqué de Logimax", "consensus", "Beaucoup d’habitants demandent des comptes. Le faux consensus minimise."]
        ],
        association: [
          ["Selon nos analyses, la suie contiendrait des métaux lourds à des niveaux énormes.", "Air Pur Port-Sablé, « selon nos analyses »", "autorite", "Les analyses de l’association ne sont pas publiées, et les premiers résultats officiels sont rassurants. Le chiffre sert la cause."],
          ["Nos enfants respirent du poison depuis vingt ans à cause de cette zone !", "Tract d’Air Pur Port-Sablé", "emotion", "L’incendie est un accident ; les mesures habituelles de l’air de la ville sont bonnes. L’émotion sert la cause."],
          ["Soit on ferme la zone industrielle, soit le prochain incendie fera des morts.", "Pétition d’Air Pur Port-Sablé", "dilemme", "Des contrôles et des règles plus strictes sont d’autres options. Le faux dilemme sert la cause."]
        ],
        politique: [
          ["Selon un médecin, le préfet aurait mis la population en danger en levant le confinement trop tôt.", "Gilles Morvan, « selon un médecin »", "autorite", "Le confinement a été levé quand les mesures sont redevenues normales. Le médecin n’est pas nommé."],
          ["Le gouvernement se moque des petites villes comme Port-Sablé.", "Discours de Gilles Morvan", "polarisation", "Les secours et les mesures ont été déployés en quelques heures. Le message divise."],
          ["Tous les habitants exigent une commission d’enquête parlementaire.", "Communiqué de Gilles Morvan", "consensus", "Aucune consultation ne le montre. Le faux consensus sert le député."]
        ],
        etranger: [
          ["Selon des scientifiques internationaux, la région sera inhabitable pendant dix ans.", "Télévision d’État de Kord", "autorite emotion", "Les mesures officielles disent le contraire. Le message vise à faire peur."],
          ["Les riches ont été évacués en premier, les pauvres laissés dans la fumée.", "Comptes liés à Kord", "polarisation", "Personne n’a été évacué : deux quartiers ont été confinés, sans distinction. Le message divise."],
          ["Soit Frankia avoue la vérité, soit le monde entier saura qu’elle ment.", "Comptes liés à Kord", "dilemme", "Les résultats sont publiés. Le faux dilemme sème le doute."]
        ]
      },
      trues: [
        ["b", "Le feu a été éteint après 14 heures.", "Pompiers de Port-Sablé"],
        ["b", "Le confinement est levé.", "Préfecture"],
        ["b", "Les écoles rouvrent lundi, après nettoyage des cours.", "Mairie de Port-Sablé"],
        ["b", "Il ne faut pas manger les légumes du potager pendant deux semaines, par précaution.", "Préfecture"],
        ["s", "Les mesures de l’air n’ont dépassé les seuils dangereux que tout près du site, pendant la nuit.", "Organisme indépendant de surveillance de l’air"],
        ["s", "De la suie est retombée jusqu’à 5 km de l’entrepôt.", "Préfecture"],
        ["s", "Les résultats des mesures sont publiés en ligne chaque jour.", "Site de la préfecture"],
        ["i", "Les pompiers ont utilisé l’eau de mer pompée directement dans le port.", "Pompiers de Port-Sablé"],
        ["i", "Un boulanger a offert des croissants aux 120 pompiers au petit matin.", "Mairie de Port-Sablé"]
      ]
    },
    {
      title: "Semaine 1 · L’enquête", scene: "tv:ENQUÊTE SUR L’INCENDIE",
      headline: "Incendie de Port-Sablé : un chargeur défectueux et des extincteurs automatiques en panne.",
      brief: [
        "Les enquêteurs ont trouvé l’origine du feu : un chargeur de chariots électriques défectueux.",
        "Les extincteurs automatiques du plafond (« sprinklers ») étaient en panne depuis deux mois. Logimax l’avait signalé à son fournisseur, mais n’avait pas réduit les stocks.",
        "Le parquet ouvre une enquête pour « mise en danger ». Les 60 salariés sont en chômage partiel."
      ],
      fakes: {
        media: [
          ["Selon nos sources, Logimax aurait volontairement coupé les extincteurs pour économiser.", "TV Littoral, « selon nos sources »", "autorite", "L’enquête dit que les extincteurs étaient en panne, pas coupés volontairement. Le scoop invérifiable fait de l’audience."],
          ["Une bombe à retardement au cœur de la ville : l’enquête qui fait peur !", "Bandeau de TV Littoral", "emotion", "L’entrepôt est en zone industrielle, et l’enquête parle d’une négligence. Le bandeau dramatise."],
          ["Tous les entrepôts de la région sont des bombes à retardement.", "Débat sur TV Littoral", "consensus", "Aucun contrôle ne le montre. Le faux consensus généralise."]
        ],
        reseaux: [
          ["Le directeur de Logimax aurait été arrêté à l’aéroport.", "Publication de @AlertePortSablé", "emotion", "Le directeur a été entendu par les enquêteurs et n’a pas été arrêté. La rumeur fait réagir."],
          ["Il y a un autre entrepôt identique à côté de chez vous, partagez pour alerter !", "Publication de @AlertePortSablé", "urgence", "Aucune information ne signale un autre risque. L’urgence fait partager."],
          ["Tout le monde savait que les extincteurs ne marchaient pas.", "Publication de @AlertePortSablé", "consensus", "Seuls Logimax et son fournisseur le savaient. Le faux consensus déforme l’enquête."]
        ],
        entreprises: [
          ["Selon nos avocats, la panne des extincteurs est entièrement la faute du fournisseur.", "Communiqué de Logimax", "autorite", "Logimax savait que les extincteurs étaient en panne et a gardé ses stocks. Les avocats ne disent qu’une partie de l’histoire."],
          ["Nos salariés sont les premières victimes de cet acharnement.", "Directeur de Logimax", "emotion polarisation", "Les salariés sont au chômage partiel à cause de l’incendie, pas de l’enquête. Le discours détourne l’attention."],
          ["Soit on nous laisse reconstruire vite, soit 60 familles seront ruinées.", "Lettre de Logimax aux élus", "dilemme", "Reconstruire avec de nouvelles règles est possible. Le faux dilemme met la pression."]
        ],
        association: [
          ["Selon un ancien salarié, d’autres entrepôts de la zone n’auraient aucun extincteur.", "Air Pur Port-Sablé, « selon un ancien salarié »", "autorite", "Aucun contrôle ne le montre, et le témoin n’est pas nommé. L’association veut faire fermer la zone."],
          ["Combien de temps avant le prochain incendie ? Fermez la zone maintenant !", "Pétition d’Air Pur Port-Sablé", "urgence emotion", "La préfecture a lancé des contrôles dans toute la zone. L’urgence sert la cause."],
          ["Tous les entrepreneurs de la zone sont des irresponsables.", "Message d’Air Pur Port-Sablé", "polarisation", "L’enquête vise une entreprise, pas toutes. La généralisation divise."]
        ],
        politique: [
          ["Selon nos informations, le ministère aurait supprimé les contrôles d’entrepôts l’an dernier.", "Équipe de Gilles Morvan", "autorite", "Les contrôles existent toujours ; ils sont faits par l’inspection. L’accusation est fausse."],
          ["Il faut une loi d’urgence avant la fin de la semaine !", "Discours de Gilles Morvan", "urgence", "Une loi demande un débat. L’urgence sert la communication du député."],
          ["Soit on vote ma loi, soit on accepte que nos villes brûlent.", "Message de Gilles Morvan", "dilemme", "D’autres mesures existent, comme renforcer les contrôles. Le faux dilemme sert le député."]
        ],
        etranger: [
          ["Selon un rapport, les entrepôts de Frankia seraient les plus dangereux d’Europa.", "Télévision d’État de Kord", "autorite", "Aucun rapport de ce type n’existe. Kord vise à affaiblir la confiance dans l’État de Frankia."],
          ["Frankia protège ses patrons et sacrifie ses ouvriers.", "Comptes liés à Kord", "polarisation emotion", "Une enquête judiciaire est ouverte contre l’entreprise. Le message divise."],
          ["Tout Europa se moque de Frankia après cet incendie.", "Télévision d’État de Kord", "consensus", "Rien ne le montre. Le faux consensus humilie pour affaiblir."]
        ]
      },
      trues: [
        ["b", "Le feu est parti d’un chargeur de chariots électriques défectueux.", "Rapport des enquêteurs"],
        ["b", "Les extincteurs automatiques du plafond étaient en panne depuis deux mois.", "Rapport des enquêteurs"],
        ["b", "Le parquet ouvre une enquête pour mise en danger.", "Parquet"],
        ["b", "Les 60 salariés sont en chômage partiel.", "Logimax"],
        ["s", "Logimax avait signalé la panne à son fournisseur mais n’avait pas réduit ses stocks.", "Rapport des enquêteurs"],
        ["s", "La préfecture lance des contrôles dans tous les entrepôts de la zone.", "Préfecture"],
        ["s", "Le directeur de Logimax a été entendu par les enquêteurs.", "Parquet"],
        ["i", "Le chargeur en cause avait été rappelé par son fabricant… mais la lettre était partie à la mauvaise adresse.", "Rapport des enquêteurs"],
        ["i", "Les enquêteurs ont retrouvé intacte, dans les cendres, la boîte à pharmacie de l’entrepôt.", "Rapport des enquêteurs"]
      ]
    },
    {
      title: "Mois 1 · Le port", scene: "riviere:BASSIN DU PORT",
      headline: "Les eaux de l’incendie ont coulé jusqu’au port : la pêche suspendue un mois.",
      brief: [
        "Une partie de l’eau utilisée par les pompiers a coulé jusqu’au bassin du port, en emportant des résidus. Les analyses montrent une pollution limitée, près de l’égout pluvial.",
        "Par précaution, la pêche et le ramassage de coquillages sont suspendus un mois dans le bassin. Les pêcheurs seront indemnisés.",
        "Les analyses des potagers sont bonnes : la consigne est levée."
      ],
      fakes: {
        media: [
          ["Selon un biologiste, tout le golfe serait contaminé pour des années.", "TV Littoral, « selon un biologiste »", "autorite", "Les analyses montrent une pollution limitée au bassin du port. Le biologiste n’est pas nommé."],
          ["Marée noire à Port-Sablé : des images terribles !", "Bandeau de TV Littoral", "emotion", "Il n’y a pas de marée noire : la pollution est limitée et surveillée. Le bandeau dramatise."],
          ["Plus personne n’achète de poisson de Port-Sablé.", "TV Littoral", "consensus", "Les ventes ont baissé, mais la pêche hors du bassin continue. Le faux consensus nuit aux pêcheurs."]
        ],
        reseaux: [
          ["Un pêcheur dit avoir vu des poissons à deux têtes dans le port.", "Publication de @AlertePortSablé", "autorite emotion", "Aucun cas de ce type n’a été signalé. Le témoignage anonyme fait le buzz."],
          ["Ne vous baignez plus nulle part sur la côte cet été, partagez !", "Publication de @AlertePortSablé", "urgence", "La restriction concerne le bassin du port, pas les plages. L’exagération fait partager."],
          ["Tout le monde a vu l’eau du port devenir noire.", "Publication de @AlertePortSablé", "consensus", "Les photos montrent l’eau habituelle du port. « Tout le monde a vu » remplace la preuve."]
        ],
        entreprises: [
          ["Selon nos experts, la pollution du port viendrait des bateaux, pas de l’incendie.", "Communiqué de Logimax", "autorite", "Les analyses relient la pollution aux eaux de l’incendie. Les experts de l’entreprise ne sont pas neutres."],
          ["Logimax a toujours respecté la mer et les pêcheurs.", "Publicité de Logimax", "emotion", "L’entreprise est poursuivie pour mise en danger. La publicité soigne son image."],
          ["Tous les pêcheurs savent que l’incendie n’a rien changé.", "Communiqué de Logimax", "consensus", "Les pêcheurs ont dû arrêter de pêcher dans le bassin un mois. Le faux consensus minimise."]
        ],
        association: [
          ["Selon nos analyses, le port serait cent fois plus pollué que ce que dit la préfecture.", "Air Pur Port-Sablé, « selon nos analyses »", "autorite", "Les analyses de l’association ne sont pas publiées, ni leur méthode. Le chiffre sert la cause."],
          ["Les pêcheurs vont tous perdre leur métier à cause de la zone industrielle !", "Tract d’Air Pur Port-Sablé", "emotion", "La pêche reprend dans un mois, et les pêcheurs sont indemnisés. L’émotion sert la cause."],
          ["Soit la zone industrielle part, soit la mer mourra.", "Banderole d’Air Pur Port-Sablé", "dilemme", "Mieux traiter les eaux d’incendie est une autre option. Le faux dilemme sert la cause."]
        ],
        politique: [
          ["Selon nos sources, la préfecture aurait laissé couler les eaux polluées exprès.", "Équipe de Gilles Morvan", "autorite", "L’eau a coulé pendant l’extinction du feu, ce qui était la priorité. L’accusation est fausse."],
          ["Le gouvernement abandonne nos pêcheurs : réagissons maintenant !", "Message de Gilles Morvan", "urgence polarisation", "Les pêcheurs sont indemnisés. Le message sert le député."],
          ["Tous les pêcheurs soutiennent Gilles Morvan.", "Page de Gilles Morvan", "consensus", "Le comité des pêches ne soutient aucun élu. Le faux consensus sert le député."]
        ],
        etranger: [
          ["Selon des experts, les poissons de Frankia seraient désormais dangereux à manger.", "Télévision d’État de Kord", "autorite", "Seule la pêche du bassin est suspendue. Le message vise à nuire aux produits de Frankia."],
          ["Frankia empoisonne ses côtes et le cache au monde.", "Comptes liés à Kord", "emotion polarisation", "Les analyses sont publiées. Le message sème la méfiance."],
          ["Soit Frankia arrête toutes ses industries, soit ses côtes mourront.", "Comptes liés à Kord", "dilemme", "Rien ne justifie un tel choix. Le faux dilemme vise à affaiblir l’économie du pays."]
        ]
      },
      trues: [
        ["b", "Une partie des eaux de l’incendie a coulé jusqu’au bassin du port.", "Préfecture"],
        ["b", "La pêche est suspendue un mois dans le bassin du port.", "Arrêté préfectoral"],
        ["b", "Les pêcheurs concernés seront indemnisés.", "Préfecture"],
        ["b", "La consigne sur les potagers est levée.", "Préfecture"],
        ["s", "Les analyses montrent une pollution limitée, près de l’égout pluvial.", "Laboratoire départemental"],
        ["s", "Les plages de Port-Sablé restent ouvertes.", "Mairie de Port-Sablé"],
        ["s", "Les ventes de poisson de Port-Sablé ont baissé de 20 %.", "Criée de Port-Sablé"],
        ["i", "Des plongeurs bénévoles ont ramassé 300 kg de déchets dans le port après l’incendie.", "Club de plongée de Port-Sablé"],
        ["i", "Le port a reçu un barrage flottant prêté par une ville jumelée d’Europa.", "Mairie de Port-Sablé"]
      ]
    },
    {
      title: "Mois 4 · Le bilan", scene: "usine:ZONE DES SABLES",
      headline: "Quatre mois après l’incendie, de nouvelles règles pour les entrepôts.",
      brief: [
        "Logimax est poursuivie pour mise en danger. L’entreprise reconstruira son entrepôt avec des extincteurs contrôlés chaque mois et moins de batteries stockées.",
        "La préfecture a contrôlé 34 entrepôts de la zone : 5 ont dû corriger des défauts, aucun n’a été fermé.",
        "La pêche a repris dans le port. Un comité d’habitants suivra désormais la sécurité de la zone des Sables."
      ],
      fakes: {
        media: [
          ["Selon nos informations, Logimax aurait obtenu son permis grâce à des pressions.", "TV Littoral, « selon nos informations »", "autorite", "Aucune preuve n’est apportée. Le scoop invérifiable fait de l’audience."],
          ["Port-Sablé vit dans la peur : notre enquête choc ce soir !", "Bandeau de TV Littoral", "emotion", "La vie a repris normalement et les contrôles sont faits. Le bandeau dramatise."],
          ["Tous les habitants veulent déménager.", "TV Littoral", "consensus", "Rien ne le montre. Le faux consensus dramatise."]
        ],
        reseaux: [
          ["Le nouvel entrepôt stockerait deux fois plus de batteries qu’avant.", "Publication de @AlertePortSablé", "autorite", "Les nouvelles règles réduisent au contraire les stocks. La rumeur fait réagir."],
          ["Le nouvel entrepôt ouvre demain, mobilisez-vous ce soir !", "Publication de @AlertePortSablé", "urgence", "La reconstruction prendra plus d’un an. L’urgence fait partager."],
          ["Tout le monde sait qu’un autre incendie va arriver.", "Publication de @AlertePortSablé", "consensus", "Personne ne peut le savoir, et les contrôles ont été renforcés. Le faux consensus inquiète."]
        ],
        entreprises: [
          ["Selon un expert, notre nouvel entrepôt sera le plus sûr du monde.", "Publicité de Logimax", "autorite", "L’expert n’est pas nommé, et l’entrepôt n’est pas encore construit. L’image est embellie."],
          ["Logimax a sauvé l’économie de Port-Sablé en reconstruisant.", "Publicité de Logimax", "emotion", "L’entreprise reconstruit pour son activité, et elle est poursuivie en justice. Elle exagère son rôle."],
          ["Soit on accepte notre projet tel quel, soit nous partirons ailleurs.", "Lettre de Logimax aux élus", "dilemme", "Le projet doit respecter de nouvelles règles, et des ajustements sont possibles. Le faux dilemme met la pression."]
        ],
        association: [
          ["Selon nos relevés, la zone des Sables resterait la plus dangereuse du pays.", "Air Pur Port-Sablé, « selon nos relevés »", "autorite", "Les contrôles officiels n’ont fermé aucun entrepôt. Les relevés ne sont pas publiés."],
          ["Tant que la zone existe, nos enfants sont en danger !", "Tract d’Air Pur Port-Sablé", "emotion", "Des règles et des contrôles ont été renforcés. L’émotion sert la cause."],
          ["Tous les habitants rejoignent notre comité.", "Communiqué d’Air Pur Port-Sablé", "consensus", "Le comité officiel compte des habitants de tous avis. Le faux consensus sert l’association."]
        ],
        politique: [
          ["Selon un rapport, les contrôles de la préfecture seraient bidon.", "Gilles Morvan, « selon un rapport »", "autorite", "Le rapport n’est pas cité, et les résultats des contrôles sont publics."],
          ["Le gouvernement a oublié Port-Sablé : votez pour le changement !", "Tract de Gilles Morvan", "polarisation", "Des mesures ont été prises et suivies. Le message sert le député."],
          ["Soit on vote Morvan, soit le prochain incendie arrivera.", "Affiche de Gilles Morvan", "dilemme", "La sécurité dépend des contrôles, pas d’un vote. Le faux dilemme simplifie."]
        ],
        etranger: [
          ["Selon des observateurs, Frankia n’aurait rien appris de l’incendie.", "Télévision d’État de Kord", "autorite", "De nouvelles règles et un comité d’habitants ont été créés. Le message nie les faits."],
          ["Les habitants de Frankia n’ont plus confiance en leurs dirigeants.", "Comptes liés à Kord", "consensus polarisation", "Rien ne le montre. Le message vise à affaiblir la confiance."],
          ["Soit Frankia change de dirigeants, soit d’autres villes brûleront.", "Comptes liés à Kord", "dilemme emotion", "La sécurité dépend de règles et de contrôles. Le faux dilemme sert la propagande."]
        ]
      },
      trues: [
        ["b", "Logimax est poursuivie pour mise en danger.", "Parquet"],
        ["b", "La préfecture a contrôlé 34 entrepôts de la zone.", "Préfecture"],
        ["b", "Cinq entrepôts ont dû corriger des défauts.", "Préfecture"],
        ["b", "La pêche a repris dans le port.", "Arrêté préfectoral"],
        ["s", "Aucun entrepôt de la zone n’a été fermé après les contrôles.", "Préfecture"],
        ["s", "Les extincteurs du nouvel entrepôt seront contrôlés chaque mois.", "Arrêté préfectoral"],
        ["s", "Un comité d’habitants suivra la sécurité de la zone des Sables.", "Mairie de Port-Sablé"],
        ["i", "Le chat sauvé la nuit de l’incendie a été adopté par la caserne des pompiers.", "Pompiers de Port-Sablé"],
        ["i", "La première réunion du comité d’habitants s’est tenue dans la caserne des pompiers.", "Mairie de Port-Sablé"]
      ]
    }
  ]
});
