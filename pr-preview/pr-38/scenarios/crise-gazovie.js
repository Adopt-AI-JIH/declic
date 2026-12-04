/* Module Souveraineté nationale · Géopolitique
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "crise-gazovie", module: "souverainete", theme: "geopolitique",
  title: "La crise du détroit de Varn",
  resume: "Une collision en mer tourne à la crise diplomatique, et l’hiver approche.",
  pitch: "Un navire de Gazovie percute un bateau de pêche de Frankia dans le détroit de Varn. En quelques semaines, l’incident devient une crise diplomatique, et l’hiver approche avec la menace d’une coupure de gaz.",
  actors: {
    media: "Canal 24, chaîne d’information en continu",
    reseaux: "@GeoDecrypt, influenceur « expert » en géopolitique",
    entreprises: "Thermigaz, importateur de gaz",
    association: "Pêcheurs du Détroit, association de pêcheurs de Port-Varn",
    politique: "Yann Corbel, député du parti Fierté nationale",
    etranger: "Gazovie, via son ministère de l’Information"
  },
  interests: {
    media: "Faire de l’audience avec la crise",
    reseaux: "Gagner des abonnés en se posant en expert",
    entreprises: "Faire monter les prix du gaz pour gagner plus",
    association: "Obtenir l’accès exclusif au détroit pour ses pêcheurs",
    politique: "Gagner en popularité en réclamant la manière forte",
    etranger: "Faire céder Frankia en lui faisant peur de l’hiver"
  },
  end: "carte:FRANKIA:GAZOVIE",
  refs: [
    ["Bulletin de l’Agence nationale de l’énergie","Les stocks de gaz de Frankia sont remplis à 90 % ; le chiffre est publié chaque semaine. Gazovie fournit 38 % du gaz du pays. Même avec 20 % de livraisons en moins, les stocks tiennent tout l’hiver."],
    ["Registre de la préfecture maritime","La collision du Marie-Lou est la première dans le détroit depuis 2019. Les deux pêcheurs touchés sont légèrement blessés. Le garde-côte de Gazovie a lui-même donné l’alerte."],
    ["Cours de la Bourse de l’énergie","Depuis l’incident, le prix de gros du gaz a monté d’environ 8 %. Le gaz liquéfié des autres fournisseurs coûte environ 30 % plus cher que celui de Gazovie."],
    ["Le détroit de Varn","Le détroit fait 22 km de large à son point le plus étroit. Il est bordé de falaises du côté de Gazovie."],
    ["Le port de Port-Varn","Port-Varn compte environ 120 bateaux de pêche, surtout pour la sardine."]
  ],
  rounds: [
    {
      title: "Octobre · L’incident du détroit", scene: "carte:FRANKIA:GAZOVIE",
      headline: "Un garde-côte de Gazovie percute un bateau de pêche de Frankia dans le détroit de Varn.",
      brief: [
        "Le Marie-Lou, un chalutier de Frankia, est heurté par un garde-côte de Gazovie dans le détroit de Varn. Deux pêcheurs sont légèrement blessés. Le garde-côte, un patrouilleur non armé qui naviguait seul, donne lui-même l’alerte.",
        "Le détroit est disputé : les deux pays revendiquent ses eaux poissonneuses. Chacun accuse l’autre d’avoir provoqué la collision, sans publier de données de navigation. C’est la première collision dans le détroit depuis 2019.",
        "Frankia importe 38 % de son gaz de Gazovie. Ses stocks sont remplis à 90 %. L’hiver commence dans deux mois."
      ],
      fakes: {
        media: [
          ["Les deux pêcheurs blessés du Marie-Lou ont été transférés en réanimation à Merbourg.","Canal 24, édition spéciale","emotion","Les deux pêcheurs sont légèrement blessés et soignés à Port-Varn. Grossir le bilan fait de l’audience."],
          ["Selon un ancien amiral interrogé en plateau, Gazovie a placé sa flotte du Nord en alerte maximale.","Plateau de Canal 24","autorite urgence","Aucune mise en alerte n’a été annoncée ni observée par la marine de Frankia. Un amiral à la retraite n’a pas accès à ces informations."],
          ["Canal 24 a pu le vérifier : la collision a été filmée et diffusée en direct en Gazovie pour humilier Frankia.","Canal 24","emotion polarisation","Aucune vidéo de la collision n’existe. L’histoire inventée fait monter l’indignation et l’audience."]
        ],
        reseaux: [
          ["Le garde-côte qui a heurté le Marie-Lou est un ancien navire de guerre, réarmé l’an dernier.","Fil de @GeoDecrypt","autorite emotion","C’est un patrouilleur de garde-côtes, construit pour ce rôle et sans armement lourd. Le détail militaire inventé fait passer pour expert."],
          ["C’est la troisième collision dans le détroit cette année, mais les deux premières ont été passées sous silence.","Vidéo de @GeoDecrypt","emotion","La préfecture maritime publie tous les incidents : c’est la première collision depuis 2019. Le « on vous cache » attire des abonnés."],
          ["Des sous-marins de Gazovie suivent les chalutiers de Frankia dans le détroit depuis des mois.","Vidéo de @GeoDecrypt","autorite emotion","Aucun élément ne le montre. L’affirmation invérifiable sert à se poser en expert."]
        ],
        entreprises: [
          ["Les stocks de gaz de Frankia ne sont remplis qu’à 60 %, moins qu’un hiver normal.","Note de marché de Thermigaz","autorite","Les stocks sont remplis à 90 %, chiffre publié chaque semaine par l’Agence de l’énergie. Minimiser les stocks prépare des hausses de prix."],
          ["Gazovie fournit plus de la moitié du gaz de Frankia : sans elle, le pays ne tient pas un mois.","Directeur de Thermigaz, sur Canal 24","urgence emotion","Gazovie fournit 38 % du gaz de Frankia, et les stocks couvrent plusieurs mois. L’exagération pousse à accepter des prix hauts."],
          ["Le gaz des autres fournisseurs coûte dix fois plus cher que celui de Gazovie.","Publicité de Thermigaz","emotion dilemme","Le gaz liquéfié coûte environ 30 % de plus, pas dix fois plus. Thermigaz vend surtout du gaz de Gazovie et décourage les autres fournisseurs."]
        ],
        association: [
          ["Au moment de la collision, le garde-côte de Gazovie escortait des chalutiers de Gazovie qui pêchaient dans la zone.","Communiqué des Pêcheurs du Détroit","polarisation","Le garde-côte patrouillait seul, selon la préfecture maritime. L’accusation sert à réclamer le détroit pour les seuls pêcheurs de Frankia."],
          ["Les prises de sardines de Port-Varn ont chuté de 40 % depuis que les bateaux de Gazovie pêchent dans le détroit.","Lettre des Pêcheurs du Détroit au ministre","autorite emotion","Les prises sont stables selon le Comité des pêches. Le chiffre inventé sert à faire chasser les bateaux de Gazovie."],
          ["Les garde-côtes de Gazovie ont reçu l’ordre de couler un bateau de Frankia par mois.","Réunion des Pêcheurs du Détroit","emotion","Aucun ordre de ce type n’existe. La peur sert à réclamer le détroit."]
        ],
        politique: [
          ["Le gouvernement a réduit de 30 % le budget des garde-côtes l’an dernier.","Discours de Yann Corbel","polarisation","Le budget des garde-côtes a augmenté de 3 % cette année, selon la loi de finances. Le chiffre faux sert à accuser le gouvernement de faiblesse."],
          ["Sept Frankiens sur dix veulent envoyer la marine dans le détroit, selon un sondage.","Meeting de Fierté nationale","consensus","Aucun institut n’a publié ce sondage. Le faux consensus pousse vers une réponse militaire."],
          ["Le Premier ministre détient des parts dans une compagnie de gaz de Gazovie.","Tract de Fierté nationale","polarisation emotion","Sa déclaration de patrimoine, publique, ne montre rien de tel. L’accusation sert la popularité de Corbel."]
        ],
        etranger: [
          ["Les données de navigation montrent que le Marie-Lou a changé de cap juste avant la collision.","Ministère de l’Information de Gazovie","autorite","L’enquête internationale montrera que c’est le garde-côte de Gazovie qui a changé de cap au dernier moment. Gazovie inverse les rôles avec des « données » qu’elle ne publie pas."],
          ["Aucun autre pays n’a de gaz disponible pour Frankia avant l’hiver.","Télévision d’État de Gazovie","dilemme urgence","Frankia discute avec trois autres fournisseurs, et un premier navire de gaz liquéfié arrive dès novembre. Le message veut faire peur de l’hiver."],
          ["Selon les services de Gazovie, le Marie-Lou transportait du matériel d’espionnage.","Comptes liés à Gazovie","autorite polarisation","Aucune preuve. Transformer un chalutier en espion sert à justifier la collision."]
        ]
      },
      trues: [
        ["b","Le chalutier Marie-Lou a été heurté par un garde-côte de Gazovie dans le détroit de Varn.","Préfecture maritime"],
        ["b","Selon l’hôpital de Port-Varn, deux pêcheurs du Marie-Lou ont été légèrement blessés et soignés à Port-Varn.","Hôpital de Port-Varn"],
        ["b","Frankia et Gazovie revendiquent toutes deux les eaux du détroit de Varn.","Ministère des Affaires étrangères"],
        ["b","Frankia importe 38 % de son gaz de Gazovie.","Agence nationale de l’énergie"],
        ["s","Selon l’Agence nationale de l’énergie, les stocks de gaz de Frankia sont remplis à 90 %, assez pour plusieurs mois.","Agence nationale de l’énergie"],
        ["s","C’est la première collision dans le détroit depuis 2019, selon le registre maritime.","Préfecture maritime"],
        ["s","Le budget des garde-côtes de Frankia a augmenté de 3 % cette année.","Loi de finances"],
        ["i","Selon la préfecture maritime, juste après la collision, c’est le garde-côte de Gazovie qui a donné l’alerte et proposé son aide.","Préfecture maritime"],
        ["i","L’action de Thermigaz, importateur de gaz, a bondi de 11 % le jour de la collision.","Bourse de Merbourg"]
      ]
    },
    {
      title: "Octobre · Les ambassadeurs", scene: "mairie:MINISTÈRE DES AFFAIRES ÉTRANGÈRES",
      headline: "Frankia rappelle son ambassadeur. Gazovie menace de réduire ses livraisons de gaz.",
      brief: [
        "Frankia rappelle son ambassadeur en Gazovie, une décision prise en Conseil des ministres le soir même de la collision, et demande une enquête internationale. Gazovie refuse et exige des excuses.",
        "Le ministre de l’Énergie de Gazovie évoque une baisse de 40 % des livraisons de gaz. Rien n’est encore décidé, et aucune date n’est fixée.",
        "Les prix du gaz montent de 8 % sur les marchés. Frankia discute avec trois autres fournisseurs : un premier navire de gaz liquéfié est attendu en novembre. Dans le détroit, la pêche continue normalement."
      ],
      fakes: {
        media: [
          ["Gazovie réduira ses livraisons de gaz de 40 % à partir du 1er novembre.","Bandeau de Canal 24","urgence","Gazovie a évoqué une baisse de 40 %, sans rien décider ni fixer de date. Présenter une menace comme une décision affole et fait de l’audience."],
          ["L’ambassade de Gazovie à Frankia a commencé à détruire ses archives.","Canal 24, « selon nos informations »","autorite emotion","Aucune source ne le confirme et l’ambassade fonctionne normalement. L’image de préparatifs de guerre fait de l’audience."],
          ["Les Frankiens font la queue devant les stations-service par peur de la guerre.","Reportage de Canal 24","consensus emotion","Aucune file n’est signalée, et le gaz de chauffage n’a rien à voir avec l’essence. L’image de panique est inventée."]
        ],
        reseaux: [
          ["Le prix du gaz a augmenté de 80 % sur les marchés depuis l’incident.","Fil de @GeoDecrypt","emotion","Les prix ont augmenté de 8 %, pas de 80 %. Le zéro ajouté fait réagir et partager."],
          ["Un diplomate m’a confié que Frankia présentera ses excuses dès cette semaine.","Vidéo de @GeoDecrypt","autorite","Frankia demande au contraire une enquête internationale. Le diplomate anonyme sert à paraître bien informé."],
          ["Gazovie peut à elle seule couper le gaz de toute l’Europa en une journée.","Vidéo de @GeoDecrypt","autorite emotion","Gazovie n’est qu’un fournisseur parmi d’autres. Le scénario catastrophe attire des abonnés."]
        ],
        entreprises: [
          ["Les contrats de gaz prévoient une hausse automatique de 25 % des factures quand les prix de marché montent.","Lettre de Thermigaz à ses clients","autorite urgence","Aucun contrat ne prévoit une telle hausse automatique, et le marché n’a monté que de 8 %. L’annonce prépare des hausses."],
          ["Les trois pays contactés par Frankia n’auront pas de gaz disponible avant 2028.","Directeur de Thermigaz","autorite dilemme","Un premier navire de gaz liquéfié arrive dès novembre. Thermigaz, qui vend surtout du gaz de Gazovie, décourage les autres fournisseurs."],
          ["Les foyers sans contrat à prix fixe avant l’hiver risquent d’être coupés.","Publicité de Thermigaz","urgence dilemme","Personne n’est coupé faute de contrat à prix fixe. La peur pousse à signer des contrats chers."]
        ],
        association: [
          ["Gazovie a interdit le détroit aux bateaux de pêche de Frankia.","Communiqué des Pêcheurs du Détroit","emotion","Gazovie n’a pris aucune mesure de ce type, et la pêche continue. La fausse interdiction sert à réclamer le détroit."],
          ["D’après des pêcheurs de Port-Varn, les garde-côtes de Gazovie confisquent des filets chaque semaine.","Pêcheurs du Détroit, « d’après nos adhérents »","autorite emotion","Aucune plainte ni aucun signalement n’a été enregistré. Des témoignages d’adhérents ne sont pas des preuves."],
          ["Les diplomates ont déjà échangé le détroit contre du gaz bon marché.","Banderole des Pêcheurs du Détroit","polarisation","Aucune négociation n’a commencé. L’accusation de trahison sert la cause."]
        ],
        politique: [
          ["L’ambassadeur n’a été rappelé qu’après la pétition lancée par Fierté nationale.","Yann Corbel, sur Canal 24","autorite","Le rappel avait été décidé avant la pétition, selon le compte rendu du Conseil des ministres. Corbel s’attribue le mérite."],
          ["Gazovie a doublé ses garde-côtes dans le détroit depuis la collision.","Discours de Yann Corbel","emotion","La préfecture maritime n’observe aucun renfort. La peur sert à réclamer la manière forte."],
          ["Des diplomates de Frankia reçoivent des cadeaux de Gazovie depuis des années.","Tract de Fierté nationale","polarisation","Aucune preuve. Accuser les diplomates sert le parti."]
        ],
        etranger: [
          ["Gazovie a accepté l’enquête internationale, c’est Frankia qui la retarde.","Ministère de l’Information de Gazovie","polarisation","C’est Frankia qui demande l’enquête, et Gazovie qui la refuse. Gazovie inverse les rôles."],
          ["Selon des juristes internationaux, un traité de 1921 donne le détroit à Gazovie.","Télévision d’État de Gazovie","autorite","Aucun traité ne règle la question : les deux pays revendiquent le détroit. La fausse autorité sert la position de Gazovie."],
          ["Frankia prépare une attaque contre les plateformes de gaz de Gazovie.","Comptes liés à Gazovie","emotion urgence","Rien ne le montre. La peur sert à justifier la menace sur le gaz."]
        ]
      },
      trues: [
        ["b","Frankia a rappelé son ambassadeur en Gazovie.","Ministère des Affaires étrangères"],
        ["b","Frankia demande une enquête internationale sur la collision.","Ministère des Affaires étrangères"],
        ["b","Gazovie refuse l’enquête et exige des excuses.","Ministère des Affaires étrangères de Gazovie"],
        ["b","Les prix du gaz ont augmenté de 8 % sur les marchés.","Bourse de l’énergie"],
        ["s","Gazovie évoque une baisse de 40 % de ses livraisons, mais n’a rien décidé.","Ministère de l’Énergie de Gazovie"],
        ["s","Frankia discute avec trois autres pays pour acheter du gaz.","Ministère de l’Énergie"],
        ["s","Les audiences de Canal 24 ont doublé depuis l’incident.","Mesure d’audience"],
        ["i","Malgré la crise, Frankia continue de vendre de l’électricité à Gazovie chaque nuit.","Gestionnaire du réseau électrique"],
        ["i","Selon les statistiques publiques de Bzzt, le compte @GeoDecrypt a gagné 300 000 abonnés en dix jours.","Statistiques publiques de Bzzt"]
      ]
    },
    {
      title: "Novembre · Le gaz réduit", scene: "tv:FLASH SPÉCIAL · GAZ",
      headline: "Gazovie réduit de 20 % ses livraisons de gaz à Frankia.",
      brief: [
        "Gazovie réduit ses livraisons de 20 %, moitié moins que ce qu’elle avait menacé, sans avoir annoncé de travaux. Frankia puise dans ses stocks : selon l’Agence de l’énergie, ils tiennent tout l’hiver à ce rythme.",
        "Le gouvernement crée une aide à l’énergie pour les ménages modestes, calculée selon leurs revenus, et fait baisser le chauffage d’un degré dans les bâtiments publics.",
        "Un premier navire de gaz liquéfié, plein, décharge au port de Merbourg. Ce gaz coûte environ 30 % plus cher que celui de Gazovie."
      ],
      fakes: {
        media: [
          ["Le gouvernement demande à tous les Frankiens de baisser leur chauffage d’un degré.","Bandeau de Canal 24","urgence","La consigne concerne les bâtiments publics, pas les particuliers. Étendre la mesure fait croire à un rationnement."],
          ["Selon un document interne du réseau électrique, des coupures tournantes sont prévues en janvier.","Canal 24, « document interne »","autorite urgence","Le gestionnaire du réseau ne prévoit aucune coupure, et le document n’est pas montré."],
          ["Des hôpitaux de Frankia refusent déjà des patients faute de chauffage.","Reportage de Canal 24","emotion","Aucun hôpital n’a refusé de patients, et les hôpitaux sont prioritaires. L’histoire choc fait de l’audience."]
        ],
        reseaux: [
          ["Le navire de gaz liquéfié arrivé à Merbourg n’était rempli qu’à moitié.","Fil de @GeoDecrypt","autorite","Le port de Merbourg a publié le volume déchargé : le navire était plein. L’info inventée sert à paraître mieux informé."],
          ["Les magasins de bricolage sont en rupture de chauffages d’appoint dans tout le pays.","Vidéo de @GeoDecrypt","consensus urgence","Aucune rupture générale n’est signalée. La panique annoncée fait cliquer."],
          ["Gazovie a piraté les compteurs de gaz de Frankia pour couper les foyers à distance.","Vidéo de @GeoDecrypt","emotion","Aucune attaque de ce type n’a été détectée. Le scénario de film fait le buzz."]
        ],
        entreprises: [
          ["Au rythme actuel, les stocks de gaz de Frankia seront vides fin décembre.","Note de marché de Thermigaz","autorite urgence","Selon l’Agence de l’énergie, les stocks tiennent tout l’hiver avec 80 % des livraisons et le nouveau fournisseur. La fausse échéance prépare des hausses."],
          ["Selon des analystes du marché, les factures de gaz des particuliers vont doubler au 1er janvier.","Publicité de Thermigaz","autorite urgence","Aucune hausse de ce type n’est prévue. Les analystes de Thermigaz ne sont pas neutres."],
          ["Le gaz liquéfié importé abîme les chaudières des particuliers.","Directeur de Thermigaz","autorite emotion","C’est le même gaz, transporté sous forme liquide puis remis à l’état de gaz. Dénigrer les autres fournisseurs protège Thermigaz."]
        ],
        association: [
          ["Les familles de pêcheurs sont exclues de l’aide à l’énergie du gouvernement.","Vidéo des Pêcheurs du Détroit","emotion","L’aide dépend des revenus du ménage, pas du métier. L’info fausse sert à attirer l’attention."],
          ["Le carburant des chalutiers a augmenté de 30 % à cause de la crise du gaz.","Communiqué des Pêcheurs du Détroit","emotion","Les chalutiers roulent au gazole, dont le prix a peu bougé. Mélanger gaz et gazole dramatise."],
          ["Depuis la crise, les bateaux de Gazovie vident le détroit de ses poissons la nuit.","Réunion des Pêcheurs du Détroit","polarisation emotion","Le Comité des pêches n’observe aucune hausse de la pêche de Gazovie. L’accusation sert la cause."]
        ],
        politique: [
          ["Le gouvernement a revendu en octobre 10 % des stocks de gaz à un pays voisin.","Yann Corbel, à l’Assemblée","autorite polarisation","Les stocks, publiés chaque semaine, n’ont baissé qu’avec la consommation. L’accusation sert à paraître plus ferme."],
          ["Gazovie a annoncé une nouvelle baisse de 50 % pour janvier.","Discours de Yann Corbel","urgence","Gazovie n’a rien annoncé de tel. L’alarme sert à réclamer une rupture totale."],
          ["Le ministre de l’Énergie se chauffe au gaz de Gazovie acheté en cachette.","Tract de Fierté nationale","polarisation","Aucune preuve. L’accusation sert la popularité de Corbel."]
        ],
        etranger: [
          ["La baisse de 20 % est due à des travaux d’entretien sur le gazoduc, prévus de longue date.","Ministère de l’Énergie de Gazovie","autorite","Aucun entretien n’était annoncé, et la baisse suit la menace du mois précédent. Gazovie maquille une pression politique."],
          ["Frankia paie son gaz liquéfié trois fois plus cher que celui de Gazovie.","Télévision d’État de Gazovie","dilemme emotion","Le gaz liquéfié coûte environ 30 % de plus, pas trois fois plus. L’exagération pousse Frankia à revenir vers Gazovie."],
          ["Les élus de Frankia chauffent leurs piscines pendant que le peuple a froid.","Comptes liés à Gazovie","polarisation emotion","Aucune preuve. Opposer le peuple aux élus vise à affaiblir le gouvernement de Frankia."]
        ]
      },
      trues: [
        ["b","Gazovie a réduit ses livraisons de gaz de 20 %.","Agence nationale de l’énergie"],
        ["b","Frankia puise dans ses stocks de gaz.","Agence nationale de l’énergie"],
        ["b","Selon le ministère de l’Économie, le gouvernement crée une aide à l’énergie pour les ménages modestes.","Ministère de l’Économie"],
        ["b","Un navire de gaz liquéfié est arrivé au port de Merbourg.","Port de Merbourg"],
        ["s","Selon le ministère de l’Énergie, les bâtiments publics baissent leur chauffage d’un degré.","Ministère de l’Énergie"],
        ["s","Selon l’Agence de l’énergie, les stocks permettent de tenir tout l’hiver avec la baisse actuelle.","Agence nationale de l’énergie"],
        ["s","Le gaz liquéfié coûte environ 30 % plus cher que le gaz de Gazovie.","Bourse de l’énergie"],
        ["i","Gazovie a perdu 10 % de ses revenus d’exportation ce mois-ci, à cause de sa propre baisse.","Banque centrale de Gazovie"],
        ["i","Selon le ministère de l’Éducation, une école de Merbourg a réduit son chauffage de 30 % grâce à une « semaine du pull » lancée par les élèves.","Ministère de l’Éducation"]
      ]
    },
    {
      title: "Décembre · La médiation d’Europa", scene: "parlement:EUROPA · MÉDIATION",
      headline: "Europa organise une médiation entre Frankia et Gazovie.",
      brief: [
        "Europa propose une médiation. Les deux pays acceptent de se parler à Lunebourg ; les discussions sont confidentielles.",
        "Gazovie accepte enfin une enquête technique internationale, confiée au Bureau international des enquêtes maritimes, avec des experts de pays neutres. La pêche continue dans le détroit pendant l’enquête.",
        "Le député Corbel organise une manifestation pour « refuser toute négociation » : elle réunit 4 000 personnes. Selon l’institut Ipsa, 64 % des Frankiens soutiennent la médiation. Thermigaz, de son côté, annonce des profits record."
      ],
      fakes: {
        media: [
          ["La manifestation contre la médiation a réuni 40 000 personnes dans la capitale.","Bandeau de Canal 24","consensus","La préfecture de police a compté 4 000 personnes. Le zéro ajouté fait croire à un mouvement de masse."],
          ["Selon un diplomate, Frankia est prête à céder la moitié de ses zones de pêche.","Canal 24, « un diplomate »","autorite emotion","Les discussions sont confidentielles et rien ne le confirme. Le diplomate n’est pas nommé ; le suspense retient le public."],
          ["Les négociateurs de Gazovie ont quitté la salle en claquant la porte, selon des images de la médiation.","Édition spéciale de Canal 24","emotion","Aucune image ne le montre, et les discussions continuent selon Europa."]
        ],
        reseaux: [
          ["Gazovie n’a accepté l’enquête qu’à condition que ses propres experts la dirigent.","Fil de @GeoDecrypt","autorite","L’enquête est menée par le Bureau international des enquêtes maritimes, avec des experts de pays neutres. L’info fausse fait passer pour initié."],
          ["Un document de la médiation qui a fuité montre que Frankia renonce à toute indemnisation.","Vidéo de @GeoDecrypt","autorite","Les discussions sont confidentielles et aucun document vérifié n’a fuité. Le faux secret attire des abonnés."],
          ["La médiation est pilotée par des banquiers qui veulent racheter le gaz de Gazovie.","Vidéo de @GeoDecrypt","polarisation","La médiation est conduite par la Commission d’Europa. Le complot inventé fait le buzz."]
        ],
        entreprises: [
          ["Thermigaz a réduit ses marges pour protéger ses clients pendant la crise.","Directeur de Thermigaz, au Parlement","emotion","Thermigaz a fait des profits record ce trimestre. L’entreprise embellit son rôle."],
          ["Selon des analystes du marché, même avec un accord, les prix du gaz ne baisseront pas avant cinq ans.","Note de marché de Thermigaz","autorite","Les prix réagissent vite aux accords. Annoncer des prix durables protège les marges de Thermigaz."],
          ["Un accord avec Gazovie rendrait les nouveaux navires de gaz liquéfié dangereux pour les ports.","Lettre de Thermigaz au gouvernement","emotion","Un accord politique ne change rien à la sécurité des navires. La peur sert à garder le gaz de Gazovie, que vend Thermigaz."]
        ],
        association: [
          ["La médiation prévoit d’interdire la pêche dans le détroit pendant l’enquête.","Communiqué des Pêcheurs du Détroit","emotion urgence","Aucune interdiction n’est prévue : les discussions sont confidentielles et la pêche continue."],
          ["L’accord en préparation ouvre les zones de pêche de Port-Varn aux chalutiers de Gazovie.","Appel des Pêcheurs du Détroit","emotion","Rien ne l’annonce : l’accord n’est pas encore connu. L’association fait pression avant la signature."],
          ["Les négociateurs n’ont jamais vu un bateau de leur vie.","Porte-parole des Pêcheurs du Détroit","polarisation","Les délégations comptent des experts maritimes. Caricaturer les négociateurs sert la cause."]
        ],
        politique: [
          ["Selon un sondage, une majorité de Frankiens refuse la médiation.","Yann Corbel, « selon un sondage »","consensus","Aucun institut n’a publié ce sondage ; l’institut Ipsa montre au contraire 64 % de soutien à la médiation."],
          ["Les experts militaires sont unanimes : accepter la médiation, c’est montrer à Gazovie qu’elle peut tout se permettre.","Discours de Yann Corbel","consensus dilemme","Les experts ne sont pas unanimes, et une médiation n’est pas une capitulation. Le faux consensus mobilise ses soutiens."],
          ["Des centaines de milliers de patriotes ont manifesté contre la médiation.","Page de Fierté nationale","consensus","La préfecture de police a compté 4 000 personnes. Le chiffre inventé gonfle le mouvement."]
        ],
        etranger: [
          ["L’enquête technique a déjà montré que le Marie-Lou naviguait sans feux.","Ministère de l’Information de Gazovie","autorite","L’enquête vient de commencer et n’a rien publié. Gazovie impose sa version avant les conclusions."],
          ["Les manifestations à Frankia montrent que le peuple refuse son gouvernement.","Télévision d’État de Gazovie","polarisation consensus","4 000 manifestants ne font pas un pays, et 64 % des Frankiens soutiennent la médiation. Gazovie veut faire croire à un pays divisé."],
          ["Europa a déjà donné raison à Gazovie en secret.","Comptes liés à Gazovie","autorite","Europa est médiatrice et ne tranche pas. L’info inventée sème le doute sur la médiation."]
        ]
      },
      trues: [
        ["b","Europa organise une médiation entre Frankia et Gazovie à Lunebourg.","Commission d’Europa"],
        ["b","Gazovie accepte une enquête technique internationale sur la collision.","Ministère des Affaires étrangères de Gazovie"],
        ["b","Selon la préfecture de police, la manifestation contre la médiation a réuni 4 000 personnes.","Préfecture de police"],
        ["b","Les discussions de médiation sont confidentielles.","Commission d’Europa"],
        ["s","Thermigaz a fait des profits record ce trimestre.","Résultats trimestriels de Thermigaz"],
        ["s","Selon l’institut Ipsa, 64 % des Frankiens soutiennent la médiation.","Institut Ipsa"],
        ["s","L’enquête est confiée au Bureau international des enquêtes maritimes, avec des experts de pays neutres.","Bureau international des enquêtes maritimes"],
        ["i","Selon la Commission d’Europa, les négociateurs se parlent par traduction simultanée alors qu’ils comprennent tous la langue de l’autre.","Commission d’Europa"],
        ["i","Selon l’Agence nationale de l’énergie, pendant la médiation, Gazovie a discrètement augmenté ses livraisons de gaz de 5 %.","Agence nationale de l’énergie"]
      ]
    },
    {
      title: "Janvier · L’accord", scene: "carte:FRANKIA:GAZOVIE",
      headline: "Accord de Lunebourg : le gaz est rétabli et le détroit partagé.",
      brief: [
        "L’enquête montre que le garde-côte de Gazovie a changé de cap au dernier moment. Gazovie reconnaît « une erreur de manœuvre », sans excuses officielles, et indemnise les pêcheurs.",
        "Les deux pays signent l’accord de Lunebourg, publié en entier : des zones de pêche partagées et une ligne de communication directe entre les marines. Les livraisons de gaz reviennent à la normale.",
        "Frankia garde ses nouveaux fournisseurs et réduit sa dépendance à Gazovie de 38 % à 25 %. Les prix du gaz baissent de 12 % depuis la signature."
      ],
      fakes: {
        media: [
          ["Gazovie reconnaît sa responsabilité et présente ses excuses officielles à Frankia.","Bandeau de Canal 24","emotion","Gazovie parle d’« erreur de manœuvre » et indemnise les pêcheurs, sans excuses officielles. Le titre gonfle la victoire pour l’audience."],
          ["Gazovie a déjà réduit ses livraisons de 10 % malgré l’accord.","Canal 24, « selon nos informations »","emotion","Les livraisons sont revenues à la normale. Le suspense artificiel retient le public."],
          ["L’accord a été signé sous la menace d’une flotte de Gazovie au large de Port-Varn.","Édition spéciale de Canal 24","emotion","Aucun mouvement de flotte n’a été observé. Le récit dramatique fait de l’audience."]
        ],
        reseaux: [
          ["L’accord donne 60 % du détroit à Gazovie.","Fil de @GeoDecrypt","autorite emotion","L’accord crée des zones de pêche partagées, sans découper le détroit en pourcentages. Le chiffre inventé fait réagir."],
          ["Les pêcheurs n’ont touché aucune indemnisation malgré l’accord.","Vidéo de @GeoDecrypt","emotion","L’accord prévoit que Gazovie indemnise les pêcheurs, et rien ne montre qu’elle s’y refuse. La rumeur fait cliquer."],
          ["Une clause secrète oblige Frankia à désarmer ses garde-côtes.","Vidéo de @GeoDecrypt","autorite emotion","L’accord est publié en entier et ne contient aucune clause de ce type."]
        ],
        entreprises: [
          ["Les prix du gaz ont encore augmenté de 5 % depuis la signature.","Communiqué de Thermigaz","autorite","Les prix ont baissé de 12 % depuis la signature, selon la Bourse de l’énergie. Thermigaz veut garder ses tarifs hauts."],
          ["Sans Thermigaz, Frankia aurait manqué de gaz cet hiver.","Publicité de Thermigaz","emotion","Ce sont les stocks et les nouveaux fournisseurs qui ont assuré l’hiver ; Thermigaz vendait surtout du gaz de Gazovie."],
          ["Les nouveaux fournisseurs vont quitter Frankia maintenant que Gazovie est revenue.","Directeur de Thermigaz","dilemme","Frankia garde ses nouveaux fournisseurs, et sa dépendance à Gazovie passe de 38 % à 25 %."]
        ],
        association: [
          ["L’accord interdit aux chalutiers de Port-Varn de pêcher dans la moitié du détroit.","Communiqué des Pêcheurs du Détroit","emotion","L’accord crée des zones partagées où les deux flottes peuvent pêcher. L’association voulait l’exclusivité et noircit l’accord."],
          ["Selon un juriste, l’accord de Lunebourg est contraire au droit de la mer.","Pêcheurs du Détroit, « selon un juriste »","autorite","L’accord a été ratifié selon les règles, et le juriste n’est pas nommé."],
          ["Partager le détroit, c’est trahir les pêcheurs disparus en mer.","Tract des Pêcheurs du Détroit","emotion polarisation","L’accord protège les pêcheurs et les indemnise. L’émotion sert à refuser tout partage."]
        ],
        politique: [
          ["L’accord oblige Frankia à acheter le gaz de Gazovie pendant vingt ans.","Discours de Yann Corbel","emotion polarisation","L’accord, publié en entier, ne contient aucune obligation d’achat ; Frankia réduit même sa dépendance de 38 % à 25 %."],
          ["Le gouvernement a versé une indemnité secrète à Gazovie pour obtenir l’accord.","Yann Corbel, sur Canal 24","polarisation","C’est Gazovie qui indemnise les pêcheurs, et l’accord est public. L’accusation inverse la réalité."],
          ["Soit on est patriote, soit on soutient cet accord de la honte.","Tract de Fierté nationale","dilemme polarisation","On peut aimer son pays et soutenir un accord qui protège les pêcheurs et le gaz. Le faux dilemme divise."]
        ],
        etranger: [
          ["L’enquête a conclu que les deux navires avaient commis la même erreur.","Télévision d’État de Gazovie","autorite","L’enquête montre que c’est le garde-côte de Gazovie qui a changé de cap au dernier moment. Gazovie partage la faute pour sauver la face."],
          ["Frankia a supplié Gazovie de rouvrir le gaz.","Télévision d’État de Gazovie","emotion","L’accord a été négocié sous l’égide d’Europa, et Frankia a gardé ses nouveaux fournisseurs. Gazovie se présente en vainqueur."],
          ["Soit Frankia redevient notre meilleur client, soit elle paiera son gaz trois fois plus cher pour toujours.","Ministère de l’Information de Gazovie","dilemme","D’autres fournisseurs existent, à des prix proches. Le faux dilemme vise à regagner un client."]
        ]
      },
      trues: [
        ["b","L’enquête montre que le garde-côte de Gazovie a changé de cap au dernier moment.","Bureau international des enquêtes maritimes"],
        ["b","Gazovie indemnise les pêcheurs du Marie-Lou.","Accord de Lunebourg"],
        ["b","Selon l’Agence nationale de l’énergie, les livraisons de gaz reviennent à la normale.","Agence nationale de l’énergie"],
        ["b","L’accord crée des zones de pêche partagées dans le détroit.","Accord de Lunebourg"],
        ["s","Selon l’Agence nationale de l’énergie, la part du gaz de Gazovie passe de 38 % à 25 % des importations de Frankia.","Agence nationale de l’énergie"],
        ["s","Selon la bourse de l’énergie, les prix du gaz ont baissé de 12 % depuis la signature.","Bourse de l’énergie"],
        ["s","Gazovie parle d’« erreur de manœuvre » mais ne présente pas d’excuses officielles.","Ministère des Affaires étrangères de Gazovie"],
        ["i","Le capitaine du Marie-Lou, 71 ans, a serré la main du commandant de Gazovie à la signature.","Commission d’Europa"],
        ["i","@GeoDecrypt a supprimé ses vidéos annonçant une guerre imminente le jour de la signature.","Statistiques publiques de Bzzt"]
      ]
    }
  ]
});
