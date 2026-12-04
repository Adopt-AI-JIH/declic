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
    etranger: "Gazovie, via son ministère de l’Information",
    politique: "Yann Corbel, député du parti Fierté nationale"
  },
  interests: {
    media: "Faire de l’audience avec la crise",
    reseaux: "Gagner des abonnés en se posant en expert",
    entreprises: "Faire monter les prix du gaz pour gagner plus",
    association: "Obtenir l’accès exclusif au détroit pour ses pêcheurs",
    etranger: "Faire céder Frankia en lui faisant peur de l’hiver",
    politique: "Gagner en popularité en réclamant la manière forte"
  },
  end: "carte:FRANKIA:GAZOVIE",
  rounds: [
    {
      title: "Octobre · L’incident du détroit", scene: "carte:FRANKIA:GAZOVIE",
      headline: "Un garde-côte de Gazovie percute un bateau de pêche de Frankia dans le détroit de Varn.",
      brief: [
        "Le Marie-Lou, un chalutier de Frankia, est heurté par un navire garde-côte de Gazovie dans le détroit de Varn. Deux pêcheurs sont légèrement blessés.",
        "Le détroit est disputé : les deux pays revendiquent ses eaux poissonneuses. Chacun accuse l’autre d’avoir provoqué la collision.",
        "Frankia importe 38 % de son gaz de Gazovie. L’hiver commence dans deux mois."
      ],
      fakes: {
        media: [
          ["Selon un expert militaire, la collision serait un acte de guerre.", "Canal 24, « un expert militaire »", "autorite emotion", "Aucun gouvernement ne parle de guerre, et l’expert n’est pas nommé. Le mot choc fait monter l’audience."],
          ["Selon un ancien amiral, Gazovie aurait mis plusieurs navires de guerre en alerte dans le détroit.","Bandeau de Canal 24","autorite urgence","La marine de Frankia ne voit aucun mouvement de ce type, et l’amiral n’est pas nommé. L’alerte garde les téléspectateurs devant l’écran."],
          ["Tout le pays a peur d’une guerre, d’après nos téléspectateurs.", "Canal 24", "consensus emotion", "Quelques appels de téléspectateurs ne représentent pas le pays. Le faux consensus entretient l’angoisse."]
        ],
        reseaux: [
          ["D’après mes sources militaires, Gazovie a déjà envoyé dix navires de guerre.", "Vidéo de @GeoDecrypt", "autorite", "La marine de Frankia ne voit aucun mouvement de ce type. Les « sources » invérifiables servent à paraître expert."],
          ["Ce n’est pas la première fois : Gazovie aurait déjà percuté trois bateaux de Frankia cette année.","Vidéo de @GeoDecrypt","emotion","Aucune autre collision n’a eu lieu cette année. La rumeur sert à paraître bien informé et à gagner des abonnés."],
          ["Tous les experts sérieux me donnent raison : la guerre est inévitable.", "Vidéo de @GeoDecrypt", "consensus dilemme", "Les diplomates parlent de négociation. Le faux consensus gonfle son statut d’expert."]
        ],
        entreprises: [
          ["Les stocks de gaz de Frankia ne tiendraient que trois semaines, selon nos calculs.", "Communiqué de Thermigaz", "autorite", "Les stocks sont remplis à 90 %, assez pour plusieurs mois. Faire peur justifie des prix plus hauts."],
          ["Les fournisseurs d’énergie prévoient une hausse de 30 % des factures de gaz dès le mois prochain.","Publicité de Thermigaz","urgence","Les stocks sont remplis à 90 % et les prix de marché bougent peu. Annoncer une hausse prépare des contrats plus chers."],
          ["Tous les foyers prudents ont déjà fait le plein de gaz.", "Publicité de Thermigaz", "consensus", "Rien ne le montre. Le faux consensus pousse à acheter."]
        ],
        association: [
          ["Selon un capitaine, le navire de Gazovie a foncé volontairement sur le Marie-Lou.", "Pêcheurs du Détroit, « selon un capitaine »", "autorite", "L’enquête n’a pas commencé et le capitaine n’est pas nommé. L’association veut faire chasser les navires de Gazovie du détroit."],
          ["Depuis la collision, les pêcheurs de Port-Varn n’osent plus sortir : la pêche serait à l’arrêt.","Appel des Pêcheurs du Détroit","emotion","La pêche continue dans le détroit. L’émotion sert à réclamer la fermeture du détroit aux navires étrangers."],
          ["Tous les pêcheurs de Frankia exigent l’expulsion des bateaux de Gazovie.", "Communiqué des Pêcheurs du Détroit", "consensus", "Le comité national des pêches appelle au calme. Le faux consensus gonfle la revendication."]
        ],
        etranger: [
          ["Les images radar prouvent que le Marie-Lou a foncé sur notre navire.", "Ministère de l’Information de Gazovie", "autorite", "Les images ne sont pas publiées et aucun expert indépendant ne les a vues. Gazovie impose sa version."],
          ["Cet hiver, les familles de Frankia auront froid à cause de leurs dirigeants.", "Télévision d’État de Gazovie", "emotion polarisation", "Aucune coupure n’est décidée. La menace vise à faire pression sur la population."],
          ["Soit Frankia s’excuse, soit elle passera l’hiver dans le noir.", "Comptes liés à Gazovie", "dilemme", "D’autres solutions existent : enquête, médiation, autres fournisseurs. Le faux dilemme fait peur pour faire céder."]
        ],
        politique: [
          ["Selon nos informations, le gouvernement savait que Gazovie préparait une attaque.", "Yann Corbel, « selon nos informations »", "autorite", "Rien ne le montre. L’accusation sert à paraître plus ferme que le gouvernement."],
          ["Selon un sondage, sept Frankiens sur dix veulent une riposte militaire dans le détroit.","Discours de Yann Corbel","consensus urgence","Aucun institut n’a publié ce sondage. Le faux consensus pousse vers une réponse militaire."],
          ["Soit la manière forte, soit Frankia sera humiliée pour toujours.", "Tract de Fierté nationale", "dilemme", "La diplomatie n’est pas une humiliation. Le faux dilemme réduit les choix à la force."]
        ]
      },
      trues: [
        ["b", "Le chalutier Marie-Lou a été heurté par un garde-côte de Gazovie.", "Préfecture maritime"],
        ["b", "Deux pêcheurs ont été légèrement blessés.", "Hôpital de Port-Varn"],
        ["b", "Frankia et Gazovie revendiquent toutes deux les eaux du détroit de Varn.", "Ministère des Affaires étrangères"],
        ["b", "Frankia importe 38 % de son gaz de Gazovie.", "Agence nationale de l’énergie"],
        ["s", "Les stocks de gaz de Frankia sont remplis à 90 %.", "Agence nationale de l’énergie"],
        ["s", "Le détroit de Varn ne fait que 22 km de large à son point le plus étroit.", "Service hydrographique"],
        ["s", "Thermigaz réalise la moitié de ses ventes avec du gaz de Gazovie.", "Rapport annuel de Thermigaz"],
        ["i", "Le capitaine du Marie-Lou a 71 ans et pêche dans le détroit depuis 55 ans.", "Comité des pêches"],
        ["i", "Le chien du bord est tombé à l’eau pendant la collision et a nagé jusqu’au navire de Gazovie, qui l’a rendu.", "Préfecture maritime"]
      ]
    },
    {
      title: "Octobre · Les ambassadeurs", scene: "mairie:MINISTÈRE DES AFFAIRES ÉTRANGÈRES",
      headline: "Frankia rappelle son ambassadeur. Gazovie menace de réduire ses livraisons de gaz.",
      brief: [
        "Frankia rappelle son ambassadeur en Gazovie et demande une enquête internationale. Gazovie refuse et exige des excuses.",
        "Le ministre de l’Énergie de Gazovie évoque une baisse de 40 % des livraisons de gaz. Rien n’est encore décidé.",
        "Les prix du gaz montent de 8 % sur les marchés. Le gouvernement de Frankia cherche d’autres fournisseurs."
      ],
      fakes: {
        media: [
          ["Selon nos sources, l’ambassade de Gazovie à Frankia serait évacuée cette nuit.", "Canal 24, « nos sources »", "autorite", "L’ambassade fonctionne normalement. Le scoop invérifiable fait monter l’audience."],
          ["Des supermarchés signalent une ruée sur les radiateurs électriques et les bougies.","Bandeau de Canal 24","consensus emotion","Aucune hausse notable des ventes n’est signalée, et les stocks de gaz sont pleins. L’image de panique fait de l’audience."],
          ["Tous les spécialistes s’attendent au pire cet hiver.", "Canal 24", "consensus", "Les spécialistes sont partagés et soulignent les stocks élevés. Le faux consensus inquiète pour retenir le public."]
        ],
        reseaux: [
          ["Un diplomate m’a confié que les négociations sont mortes.", "Vidéo de @GeoDecrypt", "autorite", "Les contacts continuent, selon les deux ministères. Le « diplomate » anonyme sert à paraître bien informé."],
          ["Des images satellites qui circulent montreraient des missiles de Gazovie déplacés vers la côte.","Vidéo de @GeoDecrypt","autorite emotion","Aucune image vérifiée ne le montre, et personne ne parle de missiles. L’image floue fait le buzz."],
          ["Tout le monde suit mes analyses, même le gouvernement.", "Vidéo de @GeoDecrypt", "consensus autorite", "Rien ne le montre. Se donner de l’importance attire des abonnés."]
        ],
        entreprises: [
          ["Thermigaz devra augmenter ses prix de 50 % dès le mois prochain, selon ses contrats.", "Communiqué de Thermigaz", "autorite", "Les prix de marché ont monté de 8 %. Annoncer 50 % prépare des hausses injustifiées."],
          ["Les experts du secteur sont d’accord : aucun autre fournisseur ne pourra livrer Frankia avant deux ans.","Directeur de Thermigaz","consensus autorite","D’autres pays proposent du gaz, plus cher mais disponible. Le faux consensus justifie des prix hauts."],
          ["Soit vous payez plus cher, soit vous aurez froid.", "Publicité de Thermigaz", "dilemme emotion", "Des aides et d’autres fournisseurs existent. Le faux dilemme pousse à accepter la hausse."]
        ],
        association: [
          ["D’après nos adhérents, les garde-côtes de Gazovie volent nos filets chaque semaine.", "Pêcheurs du Détroit, « d’après nos adhérents »", "autorite", "Aucune plainte de ce type n’a été déposée. Des témoignages d’adhérents ne sont pas des preuves."],
          ["Les diplomates boivent du champagne pendant que nos pêcheurs se font couler.", "Banderole des Pêcheurs du Détroit", "polarisation emotion", "Personne n’a été coulé, et les diplomates négocient. Opposer élites et pêcheurs divise."],
          ["Soit le détroit nous appartient, soit la pêche de Frankia disparaît.", "Tract des Pêcheurs du Détroit", "dilemme", "Les zones de pêche peuvent être partagées. Le faux dilemme sert la revendication de l’association."]
        ],
        etranger: [
          ["L’enquête internationale serait truquée d’avance, selon des juristes.", "Ministère de l’Information de Gazovie", "autorite", "Les juristes ne sont pas nommés, et l’enquête n’a pas commencé. Gazovie discrédite l’enquête pour l’éviter."],
          ["Les dirigeants de Frankia sacrifient leur peuple pour leur orgueil.", "Télévision d’État de Gazovie", "polarisation emotion", "Opposer peuple et dirigeants divise Frankia. C’est un moyen de pression."],
          ["Tous les pays d’Europa soutiennent Gazovie dans cette affaire.", "Comptes liés à Gazovie", "consensus", "Europa appelle au calme et soutient une enquête. Le faux consensus isole Frankia."]
        ],
        politique: [
          ["L’ambassadeur aurait été rappelé seulement après la pression de Fierté nationale.", "Yann Corbel", "autorite", "Le rappel a été décidé avant toute déclaration du parti. Corbel s’attribue le mérite."],
          ["Selon le parti de Corbel, Gazovie préparerait déjà une deuxième provocation dans le détroit.","Discours de Yann Corbel","emotion urgence","Aucun renseignement ne le montre. La peur sert à paraître plus ferme que le gouvernement."],
          ["Les Frankiens veulent tous la fermeté : les diplomates sont des lâches.", "Tract de Fierté nationale", "consensus polarisation", "Les avis sont partagés. Traiter les diplomates de lâches divise."]
        ]
      },
      trues: [
        ["b", "Frankia a rappelé son ambassadeur en Gazovie.", "Ministère des Affaires étrangères"],
        ["b", "Frankia demande une enquête internationale.", "Ministère des Affaires étrangères"],
        ["b", "Gazovie exige des excuses.", "Ministère des Affaires étrangères de Gazovie"],
        ["b", "Les prix du gaz ont augmenté de 8 % sur les marchés.", "Bourse de l’énergie"],
        ["s", "Gazovie évoque une baisse de 40 % des livraisons, sans l’avoir décidée.", "Ministère de l’Énergie de Gazovie"],
        ["s", "Frankia discute avec trois autres pays pour acheter du gaz.", "Ministère de l’Énergie"],
        ["s", "Les audiences de Canal 24 ont doublé depuis l’incident.", "Mesure d’audience"],
        ["i", "Les deux ministres des Affaires étrangères ont fait leurs études dans la même université.", "Biographies officielles"],
        ["i", "Un pêcheur de Gazovie a envoyé une lettre d’excuses au Marie-Lou, en son nom personnel.", "Comité des pêches"]
      ]
    },
    {
      title: "Novembre · Le gaz réduit", scene: "tv:FLASH SPÉCIAL · GAZ",
      headline: "Gazovie réduit de 20 % ses livraisons de gaz à Frankia.",
      brief: [
        "Gazovie réduit ses livraisons de 20 %, moitié moins que ce qu’elle avait menacé. Frankia puise dans ses stocks.",
        "Le gouvernement annonce une aide pour les ménages modestes et demande de baisser le chauffage d’un degré dans les bâtiments publics.",
        "Un premier navire de gaz liquéfié arrive d’un autre fournisseur."
      ],
      fakes: {
        media: [
          ["Selon un document confidentiel, des coupures d’électricité seraient programmées.", "Canal 24, « document confidentiel »", "autorite", "Le réseau électrique ne prévoit aucune coupure. Le document n’est pas montré."],
          ["Un ménage sur trois aurait déjà du mal à se chauffer, selon une association de consommateurs.","Bandeau de Canal 24","autorite emotion","Aucune enquête de ce type n’a été publiée, et les stocks couvrent les besoins. Le chiffre fait de l’audience."],
          ["Tout le monde a déjà acheté un chauffage d’appoint.", "Canal 24", "consensus", "Quelques magasins ont vu des ventes en hausse. Le faux consensus nourrit l’inquiétude."]
        ],
        reseaux: [
          ["Mes informateurs confirment que le navire de gaz liquéfié est vide.", "Vidéo de @GeoDecrypt", "autorite", "Le déchargement a été suivi par les autorités du port. L’info inventée sert à se démarquer."],
          ["Les magasins seraient déjà en rupture de couvertures de survie et de bougies.","Vidéo de @GeoDecrypt","consensus urgence","Aucune rupture n’est signalée. La peur sert à vendre les kits du lien sponsorisé."],
          ["Tous mes abonnés ont déjà quitté les villes pour la campagne.", "Vidéo de @GeoDecrypt", "consensus", "Personne ne quitte les villes. L’info absurde fait réagir."]
        ],
        entreprises: [
          ["La baisse de 20 % équivaut en réalité à une coupure totale, selon nos ingénieurs.", "Communiqué de Thermigaz", "autorite", "20 % de moins, c’est 80 % des livraisons maintenues. Exagérer justifie des hausses."],
          ["Avec 20 % de gaz en moins, les prix devraient doubler d’ici Noël, selon nos analystes.","Publicité de Thermigaz","autorite urgence","80 % des livraisons sont maintenues et les prix de marché ont peu bougé. Les « analystes » de l’entreprise ne sont pas neutres."],
          ["Soit le gaz Thermigaz au prix fort, soit rien du tout.", "Publicité de Thermigaz", "dilemme", "D’autres fournisseurs et des aides existent. Le faux dilemme sert ses ventes."]
        ],
        association: [
          ["Selon un économiste, chaque pêcheur perdrait 5 000 € par mois à cause de la crise.", "Pêcheurs du Détroit, « selon un économiste »", "autorite", "L’économiste n’est pas nommé, et la pêche continue dans le détroit. Le chiffre sert à réclamer des aides."],
          ["Les familles de pêcheurs de Port-Varn seraient exclues des aides à l’énergie.","Vidéo des Pêcheurs du Détroit","emotion","Les aides dépendent des revenus, pas du métier. L’info fausse sert à réclamer des aides."],
          ["Tout le pays soutient notre blocus du port de Merbourg.", "Communiqué des Pêcheurs du Détroit", "consensus", "Le blocus a réuni quelques dizaines de bateaux. Le faux consensus gonfle l’action."]
        ],
        etranger: [
          ["Selon des scientifiques, le gaz liquéfié importé serait dangereux pour la santé.", "Télévision d’État de Gazovie", "autorite", "Le gaz liquéfié est le même gaz, transporté autrement. La fausse autorité dénigre la concurrence."],
          ["Les élus de Frankia ont chaud dans leurs palais pendant que le peuple gèle.", "Comptes liés à Gazovie", "polarisation emotion", "Les bâtiments publics baissent justement leur chauffage. La campagne attise la colère."],
          ["Tout le monde le sait : sans Gazovie, Frankia ne passera pas l’hiver.", "Comptes liés à Gazovie", "consensus dilemme", "Les stocks et les nouveaux fournisseurs montrent le contraire. Le faux consensus fait pression."]
        ],
        politique: [
          ["Selon un rapport secret, le gouvernement aurait vendu nos stocks à l’étranger.", "Yann Corbel", "autorite", "Les stocks sont publics et suivis chaque semaine. L’accusation sans preuve sert l’opposant."],
          ["Gazovie aurait déjà annoncé une nouvelle baisse de 50 % pour janvier.","Discours de Yann Corbel","urgence","Gazovie n’a rien annoncé de tel. L’alarme sert à réclamer une rupture totale."],
          ["Soit on frappe fort, soit on se met à genoux.", "Tract de Fierté nationale", "dilemme", "La diplomatie et la diversification sont d’autres voies. Le faux dilemme réduit tout à la force."]
        ]
      },
      trues: [
        ["b", "Gazovie a réduit ses livraisons de 20 %.", "Agence nationale de l’énergie"],
        ["b", "Frankia puise dans ses stocks de gaz.", "Agence nationale de l’énergie"],
        ["b", "Le gouvernement annonce une aide pour les ménages modestes.", "Ministère de l’Économie"],
        ["b", "Un navire de gaz liquéfié est arrivé d’un autre fournisseur.", "Port de Merbourg"],
        ["s", "Les bâtiments publics baissent leur chauffage d’un degré.", "Ministère de l’Énergie"],
        ["s", "Gazovie a réduit deux fois moins que ce qu’elle avait menacé.", "Agence nationale de l’énergie"],
        ["s", "Gazovie a perdu 10 % de ses revenus d’exportation ce mois-ci.", "Banque centrale de Gazovie"],
        ["i", "Le navire de gaz liquéfié est plus long que trois terrains de football.", "Port de Merbourg"],
        ["i", "Une école a battu un record en économisant 30 % de chauffage grâce aux pulls des élèves.", "Ministère de l’Éducation"]
      ]
    },
    {
      title: "Décembre · La médiation d’Europa", scene: "parlement:EUROPA · MÉDIATION",
      headline: "Europa organise une médiation entre Frankia et Gazovie.",
      brief: [
        "Europa, l’union dont Frankia fait partie, propose une médiation. Les deux pays acceptent de se parler à Lunebourg.",
        "Une enquête technique internationale sur la collision est enfin acceptée par Gazovie.",
        "Le député Corbel organise une manifestation pour « refuser toute négociation ». Elle réunit 4 000 personnes."
      ],
      fakes: {
        media: [
          ["Selon nos informations, la médiation aurait déjà échoué.", "Canal 24, « nos informations »", "autorite", "Les discussions continuent, selon Europa. Le scoop invérifiable entretient le suspense."],
          ["Selon un diplomate, Frankia serait prête à céder la moitié de ses zones de pêche.","Bandeau de Canal 24","autorite emotion","Les discussions sont confidentielles et rien ne le confirme. Le diplomate n’est pas nommé ; le suspense retient le public."],
          ["Tout le monde dit que Frankia a déjà cédé sur tout.", "Canal 24", "consensus", "Aucun accord n’est conclu. Le faux consensus crée le débat sur le plateau."]
        ],
        reseaux: [
          ["Un participant m’a envoyé la liste des concessions de Frankia.", "Vidéo de @GeoDecrypt", "autorite", "La liste n’est pas montrée et les discussions sont confidentielles. Le faux secret attire des abonnés."],
          ["Un document de la médiation qui a fuité montre que Frankia renoncerait à toute indemnisation.","Vidéo de @GeoDecrypt","autorite","Les discussions sont confidentielles et aucun document vérifié n’a fuité. Le faux secret attire des abonnés."],
          ["Tous les médias me copient depuis le début de la crise.", "Vidéo de @GeoDecrypt", "consensus", "Rien ne le montre. Se mettre en avant sert à attirer des abonnés."]
        ],
        entreprises: [
          ["Même avec un accord, les prix du gaz ne baisseront pas avant cinq ans, selon nos analystes.", "Communiqué de Thermigaz", "autorite", "Les prix de marché réagissent vite aux accords. Annoncer des prix durables protège les marges."],
          ["Un accord serait mauvais pour la sécurité de nos approvisionnements.", "Directeur de Thermigaz", "emotion", "Un accord rétablirait les livraisons. Thermigaz profite de prix élevés."],
          ["Soit on garde les prix hauts, soit les entreprises de gaz feront faillite.", "Lettre de Thermigaz au gouvernement", "dilemme", "Les entreprises ont fait des profits record. Le faux dilemme justifie des prix hauts."]
        ],
        association: [
          ["Selon nos informations, la médiation prévoit de donner tout le détroit à Gazovie.", "Pêcheurs du Détroit, « selon nos informations »", "autorite", "Les discussions sont confidentielles et rien ne le prévoit. L’information invérifiable sert à faire pression."],
          ["L’accord ouvrirait les zones de pêche de Port-Varn aux chalutiers de Gazovie.","Appel des Pêcheurs du Détroit","emotion","Rien ne l’annonce : l’accord n’est pas encore connu. L’association fait pression avant la signature."],
          ["Les négociateurs n’ont jamais vu un bateau de leur vie.", "Discours d’un porte-parole des Pêcheurs du Détroit", "polarisation", "Les représentants des pêcheurs sont consultés. Caricaturer les négociateurs divise."]
        ],
        etranger: [
          ["L’enquête technique confirmerait déjà la faute du Marie-Lou, selon des fuites.", "Ministère de l’Information de Gazovie", "autorite", "L’enquête vient de commencer. Les « fuites » servent à imposer la version de Gazovie."],
          ["Les manifestants de Frankia montrent que le peuple refuse son gouvernement.", "Télévision d’État de Gazovie", "polarisation", "4 000 manifestants ne représentent pas un pays. Gazovie exagère les divisions."],
          ["Tout le monde sait que Frankia n’a pas le choix : elle devra s’excuser.", "Comptes liés à Gazovie", "consensus dilemme", "La médiation vise un compromis. Le faux consensus fait pression."]
        ],
        politique: [
          ["Selon un sondage, 80 % des Frankiens refuseraient la médiation.", "Yann Corbel, « selon un sondage »", "autorite", "Aucun institut n’a publié ce chiffre. La fausse donnée sert sa manifestation."],
          ["Les experts militaires sont unanimes : accepter la médiation, c’est montrer à Gazovie qu’elle peut tout se permettre.","Discours de Yann Corbel","consensus dilemme","Les experts ne sont pas unanimes, et une médiation n’est pas une capitulation. Le faux consensus mobilise ses soutiens."],
          ["Des centaines de milliers de patriotes ont manifesté contre la médiation.", "Page de Fierté nationale", "consensus", "La manifestation a réuni 4 000 personnes. Gonfler le chiffre crée un faux consensus."]
        ]
      },
      trues: [
        ["b", "Europa organise une médiation entre Frankia et Gazovie.", "Commission d’Europa"],
        ["b", "Les discussions ont lieu à Lunebourg.", "Commission d’Europa"],
        ["b", "Gazovie accepte une enquête technique internationale.", "Ministère des Affaires étrangères de Gazovie"],
        ["b", "La manifestation contre la médiation a réuni 4 000 personnes.", "Préfecture de police"],
        ["s", "Thermigaz a fait des profits record ce trimestre.", "Résultats trimestriels de Thermigaz"],
        ["s", "Les discussions de médiation sont confidentielles.", "Commission d’Europa"],
        ["s", "Les enquêteurs vont analyser la boîte noire du garde-côte de Gazovie.", "Bureau international des enquêtes maritimes"],
        ["i", "Les négociateurs se parlent par traduction simultanée alors qu’ils comprennent tous la langue de l’autre.", "Commission d’Europa"],
        ["i", "La table de la médiation est ronde pour qu’aucun pays ne soit en bout de table.", "Commission d’Europa"]
      ]
    },
    {
      title: "Janvier · L’accord", scene: "carte:FRANKIA:GAZOVIE",
      headline: "Accord de Lunebourg : le gaz est rétabli et le détroit partagé.",
      brief: [
        "L’enquête montre que le garde-côte de Gazovie a changé de cap au dernier moment. Gazovie reconnaît « une erreur de manœuvre » et indemnise les pêcheurs.",
        "Les deux pays signent l’accord de Lunebourg : des zones de pêche partagées et une ligne de communication directe entre les marines. Les livraisons de gaz reviennent à la normale.",
        "Frankia garde ses nouveaux fournisseurs et réduit sa dépendance à Gazovie de 38 % à 25 %."
      ],
      fakes: {
        media: [
          ["Selon un juriste, l’accord serait illégal et annulé sous peu.", "Canal 24, « un juriste »", "autorite", "Le juriste n’est pas nommé et l’accord a été ratifié. La polémique sert l’audience."],
          ["Gazovie aurait déjà réduit ses livraisons malgré l’accord.","Bandeau de Canal 24","emotion","Le gaz est rétabli et aucune baisse n’est signalée. Le suspense artificiel retient le public."],
          ["Tout le pays est furieux contre cet accord.", "Canal 24", "consensus emotion", "Les sondages montrent une majorité soulagée. Le faux consensus crée du débat."]
        ],
        reseaux: [
          ["Mes sources confirment une clause secrète dans l’accord.", "Vidéo de @GeoDecrypt", "autorite", "L’accord est publié en entier. La clause secrète inventée attire l’attention."],
          ["Les pêcheurs n’auraient touché aucune indemnisation malgré l’accord.","Vidéo de @GeoDecrypt","emotion","L’accord prévoit que Gazovie indemnise les pêcheurs, et rien ne montre qu’elle s’y refuse. La rumeur fait cliquer."],
          ["J’avais tout prédit depuis le premier jour, comme tout le monde le reconnaît.", "Vidéo de @GeoDecrypt", "consensus", "Il annonçait une guerre inévitable. Réécrire ses prédictions sert sa réputation."]
        ],
        entreprises: [
          ["Les prix du gaz resteront hauts toute l’année, garantissent nos experts.", "Communiqué de Thermigaz", "autorite", "Les prix baissent déjà sur les marchés. Les « experts » de l’entreprise ne sont pas neutres."],
          ["Sans Thermigaz, Frankia aurait gelé cet hiver.", "Publicité de Thermigaz", "emotion", "Les stocks publics et les nouveaux fournisseurs ont joué le rôle principal. L’entreprise embellit son rôle."],
          ["Tous les clients nous remercient pour notre gestion de la crise.", "Publicité de Thermigaz", "consensus", "Beaucoup se plaignent au contraire des hausses. Le faux consensus soigne l’image."]
        ],
        association: [
          ["Selon un juriste, l’accord de Lunebourg serait illégal.", "Pêcheurs du Détroit, « selon un juriste »", "autorite", "L’accord a été ratifié et le juriste n’est pas nommé. L’association conteste parce qu’elle n’a pas obtenu l’exclusivité."],
          ["Partager le détroit, c’est trahir les pêcheurs disparus en mer.", "Tract des Pêcheurs du Détroit", "emotion polarisation", "Personne n’est mort dans cette crise, et l’accord protège les pêcheurs. L’émotion sert la revendication."],
          ["Tous les pêcheurs refusent l’accord.", "Communiqué des Pêcheurs du Détroit", "consensus", "Le comité national des pêches a salué l’accord. Le faux consensus est démenti."]
        ],
        etranger: [
          ["L’enquête a été écrite par Frankia, selon des experts indépendants.", "Télévision d’État de Gazovie", "autorite", "Les enquêteurs viennent de pays neutres. Gazovie cherche à sauver la face devant sa population."],
          ["Frankia a supplié Gazovie de rouvrir le gaz.", "Télévision d’État de Gazovie", "emotion", "L’accord est un compromis signé par les deux pays. Gazovie réécrit l’histoire pour son public."],
          ["Soit Frankia redevient notre meilleur client, soit elle paiera son gaz trois fois plus cher pour toujours.", "Ministère de l’Information de Gazovie", "dilemme", "D’autres fournisseurs existent et les prix varient. Le faux dilemme prépare la prochaine négociation."]
        ],
        politique: [
          ["Selon nos sources, le gouvernement a payé Gazovie en secret.", "Yann Corbel", "autorite", "C’est Gazovie qui indemnise les pêcheurs. L’accusation inverse la réalité."],
          ["L’accord obligerait Frankia à acheter le gaz de Gazovie pendant vingt ans.","Discours de Yann Corbel","emotion polarisation","L’accord rétablit les livraisons sans obligation d’achat de cette durée ; il est publié en entier. L’indignation sert sa popularité."],
          ["Soit on est patriote, soit on soutient cet accord de la honte.", "Tract de Fierté nationale", "dilemme polarisation", "On peut aimer son pays et soutenir un accord. Le faux dilemme divise."]
        ]
      },
      trues: [
        ["b", "L’enquête montre que le garde-côte de Gazovie a changé de cap au dernier moment.", "Bureau international des enquêtes maritimes"],
        ["b", "Gazovie indemnise les pêcheurs du Marie-Lou.", "Accord de Lunebourg"],
        ["b", "Les livraisons de gaz reviennent à la normale.", "Agence nationale de l’énergie"],
        ["b", "L’accord crée des zones de pêche partagées dans le détroit.", "Accord de Lunebourg"],
        ["s", "La part du gaz de Gazovie passe de 38 % à 25 % des importations de Frankia.", "Agence nationale de l’énergie"],
        ["s", "Une ligne de communication directe relie désormais les deux marines.", "Accord de Lunebourg"],
        ["s", "Les prix du gaz ont baissé de 12 % depuis la signature.", "Bourse de l’énergie"],
        ["i", "Le capitaine du Marie-Lou a été invité à la signature et a serré la main du commandant de Gazovie.", "Commission d’Europa"],
        ["i", "L’accord a été signé avec deux stylos, un de chaque pays, échangés ensuite comme souvenirs.", "Commission d’Europa"]
      ]
    }
  ]
});
