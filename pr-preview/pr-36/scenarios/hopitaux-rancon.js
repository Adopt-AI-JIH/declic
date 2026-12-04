/* Module Souveraineté nationale · Cyberattaque
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "hopitaux-rancon", module: "souverainete", theme: "cyber",
  title: "Le CHU en otage",
  resume: "Des pirates bloquent un grand hôpital et réclament une rançon.",
  pitch: "Une nuit, des pirates bloquent tous les ordinateurs du CHU de Lorval et réclament une rançon. L’hôpital repasse au papier. Dehors, une autre bataille commence : celle des rumeurs.",
  actors: {
    media: "La Gazette de Lorval, journal du groupe de cliniques privées Santéa",
    reseaux: "@HackerMalin, compte qui prétend tout savoir sur les pirates",
    entreprises: "Cybergarde, vendeur de logiciels de sécurité",
    association: "Patients en colère, association de patients",
    etranger: "« Nuit Noire », groupe de pirates basé en Kord",
    politique: "Hervé Lacombe, élu régional opposant à la ministre de la Santé"
  },
  interests: {
    media: "Faire passer les patients vers les cliniques privées de Santéa",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Vendre ses logiciels de sécurité à tous les hôpitaux",
    association: "Obtenir de gros dédommagements pour les patients",
    etranger: "Obtenir le paiement de la rançon",
    politique: "Faire tomber la ministre de la Santé"
  },
  end: "hopital:CHU DE LORVAL",
  refs: [
    ["Fonctionnement du CHU en mode dégradé","Pendant l’attaque, les urgences et les soins vitaux continuent sur papier. Les machines médicales, comme la réanimation, fonctionnent sans le réseau informatique."],
    ["Conseil de l’ANCF sur les rançons","L’ANCF déconseille de payer : payer ne garantit pas la récupération des données et finance d’autres attaques. Beaucoup d’hôpitaux redémarrent grâce à leurs sauvegardes."],
    ["Ce que contient la fuite","Les données publiées concernent 10 000 patients : noms, adresses et téléphones. Pas de dossiers médicaux complets ni de codes bancaires. Le CHU ne demande jamais d’informations par lien ou par téléphone."],
    ["Le CHU de Lorval en bref","Le CHU de Lorval compte 1 800 lits et emploie 7 000 personnes. Il a ouvert en 1972."],
    ["Les rançongiciels, une histoire","Le premier rançongiciel connu circulait en 1989 sur des disquettes."]
  ],
  rounds: [
    {
      title: "Dimanche 3 h · L’attaque", scene: "alerte:CHU DE LORVAL BLOQUÉ",
      headline: "Cyberattaque au CHU de Lorval : tous les ordinateurs sont bloqués.",
      brief: [
        "Dans la nuit, un logiciel pirate chiffre les ordinateurs du CHU de Lorval, un hôpital de 2 000 lits. Un message réclame 5 millions en cryptomonnaie.",
        "L’hôpital passe en « mode dégradé » : dossiers papier, téléphones, ordonnances à la main. Les urgences les moins graves sont orientées vers d’autres hôpitaux.",
        "Les opérations urgentes continuent. L’Agence nationale de cybersécurité (ANCF) est sur place."
      ],
      fakes: {
        media: [
          ["Selon un médecin, des patients seraient morts à cause de l’attaque.", "La Gazette de Lorval, « un médecin »", "autorite emotion", "L’hôpital et l’ARS ne signalent aucun décès lié à l’attaque. Le journal du groupe Santéa fait peur pour orienter les patients vers ses cliniques."],
          ["Ne vous faites pas soigner au CHU cette semaine : choisissez une clinique, vite !", "Une de La Gazette de Lorval", "urgence dilemme", "Les soins urgents continuent au CHU. Le conseil profite aux cliniques Santéa, propriétaires du journal."],
          ["Tous les patients fuient le CHU pour les cliniques privées.", "La Gazette de Lorval", "consensus", "Seules les urgences les moins graves sont réorientées. Le faux consensus sert Santéa."]
        ],
        reseaux: [
          ["D’après mes contacts, les pirates contrôlent aussi les machines des blocs opératoires.", "@HackerMalin", "autorite emotion", "Les machines médicales fonctionnent sans le réseau informatique. Les « contacts » invérifiables font peur et des vues."],
          ["Toutes les données de santé de la région sont en ligne CE SOIR ! Partagez !", "@HackerMalin", "urgence", "Aucune donnée n’a été publiée. L’urgence fait partager."],
          ["Tous les hôpitaux du pays sont tombés en même temps.", "@HackerMalin", "consensus", "Un seul hôpital est touché. L’exagération fait le buzz."]
        ],
        entreprises: [
          ["Le CHU aurait été protégé avec un logiciel Cybergarde, selon nos experts.", "Communiqué de Cybergarde", "autorite", "Aucun logiciel ne protège à 100 %, et l’enquête commence à peine. L’entreprise profite de l’attaque pour vendre."],
          ["Équipez votre établissement avant ce soir, vous êtes le prochain !", "Publicité de Cybergarde", "urgence emotion", "Aucune menace précise ne vise « ce soir » d’autres établissements. La peur sert à vendre."],
          ["Tous les experts recommandent Cybergarde.", "Publicité de Cybergarde", "consensus", "Les experts recommandent surtout les sauvegardes et la formation. Le faux consensus sert la marque."]
        ],
        association: [
          ["Selon une infirmière, des patients auraient été oubliés dans les couloirs pendant des heures.", "Patients en colère, « selon une infirmière »", "autorite emotion", "Les soins urgents ont continué et aucun incident de ce type n’est signalé. Le témoin anonyme sert à réclamer des dédommagements."],
          ["Inscrivez-vous vite à notre plainte collective avant qu’il soit trop tard !", "Appel de Patients en colère", "urgence", "Aucune date limite n’existe, et l’enquête commence à peine. L’urgence sert à faire grossir l’association."],
          ["Tous les patients du CHU vont porter plainte.", "Communiqué de Patients en colère", "consensus", "Rien ne le montre. Le faux consensus gonfle le poids de l’association."]
        ],
        etranger: [
          ["Payez maintenant ou les patients en réanimation mourront.", "Message de Nuit Noire", "urgence emotion", "Les machines de réanimation fonctionnent sans le réseau. La menace vise à faire payer vite."],
          ["Selon des experts, aucun hôpital n’a jamais récupéré ses données sans payer.", "Message de Nuit Noire", "autorite consensus", "De nombreux hôpitaux ont redémarré grâce à leurs sauvegardes. La fausse autorité pousse à payer."],
          ["Soit le CHU paie, soit il restera bloqué pour toujours.", "Message de Nuit Noire", "dilemme", "Les sauvegardes et les experts permettent de redémarrer. Le faux dilemme est un chantage."]
        ],
        politique: [
          ["Selon nos informations, la ministre savait que le CHU était vulnérable.", "Hervé Lacombe, « selon nos informations »", "autorite", "Aucune preuve n’est apportée. L’accusation vise la ministre."],
          ["La ministre doit démissionner aujourd’hui !", "Message d’Hervé Lacombe", "urgence", "L’attaque est en cours et il faut d’abord soigner. L’urgence sert l’opposant."],
          ["Tous les soignants accusent la ministre.", "Message d’Hervé Lacombe", "consensus", "Les soignants sont mobilisés pour soigner. Le faux consensus sert l’opposant."]
        ]
      },
      trues: [
        ["b", "Les ordinateurs du CHU de Lorval sont bloqués par un logiciel pirate.", "CHU de Lorval"],
        ["b", "Les pirates réclament 5 millions en cryptomonnaie.", "Agence nationale de cybersécurité"],
        ["b", "L’hôpital fonctionne avec des dossiers papier.", "CHU de Lorval"],
        ["b", "Les opérations urgentes continuent.", "Agence régionale de santé"],
        ["s", "Les machines médicales fonctionnent sans le réseau informatique.", "CHU de Lorval"],
        ["s", "La Gazette de Lorval appartient au groupe de cliniques privées Santéa.", "Registre des médias"],
        ["s", "L’attaque a commencé à 3 h du matin, un dimanche, quand le personnel informatique est réduit.", "Agence nationale de cybersécurité"],
        ["i", "Des infirmières ont ressorti un fax de 1998 pour envoyer les résultats d’analyses.", "CHU de Lorval"],
        ["i", "Le message des pirates contenait une adresse de « service client » pour aider à payer.", "Agence nationale de cybersécurité"]
      ]
    },
    {
      title: "Mardi · La rançon", scene: "hopital:CHU DE LORVAL",
      headline: "L’État refuse de payer la rançon. Les pirates menacent de publier les données des patients.",
      brief: [
        "Le gouvernement refuse de payer : payer financerait d’autres attaques et ne garantit pas de récupérer les données.",
        "Les pirates, qui se font appeler « Nuit Noire », affirment avoir volé les données de 300 000 patients et menacent de les publier.",
        "L’ANCF indique que les pirates sont entrés grâce à un faux e-mail ouvert par un employé, il y a trois semaines."
      ],
      fakes: {
        media: [
          ["Selon un juriste, refuser de payer serait illégal.", "La Gazette de Lorval, « un juriste »", "autorite", "Aucune loi n’oblige à payer, et les autorités le déconseillent. Le journal entretient l’inquiétude."],
          ["Vos données vont être publiées : transférez votre dossier en clinique, vite !", "Une de La Gazette de Lorval", "urgence", "Transférer son dossier ne protège pas les données déjà volées. Le conseil sert Santéa."],
          ["Tous les patients exigent que l’État paie.", "La Gazette de Lorval", "consensus", "Aucune enquête ne le montre. Le faux consensus fait pression."]
        ],
        reseaux: [
          ["Mon contact chez Nuit Noire dit que l’État a déjà payé en secret.", "@HackerMalin", "autorite", "Aucune preuve, et l’État affirme le contraire. Se dire en contact avec les pirates attire des abonnés."],
          ["Changez TOUS vos mots de passe dans l’heure, sinon c’est fini !", "@HackerMalin", "urgence", "Le CHU ne gère pas vos mots de passe personnels. L’urgence fait le buzz."],
          ["Tout le monde sait que l’employé piégé a été licencié.", "@HackerMalin", "consensus", "Aucune sanction n’est annoncée. La rumeur fait réagir."]
        ],
        entreprises: [
          ["Selon nos ingénieurs, le faux e-mail aurait été bloqué par Cybergarde.", "Communiqué de Cybergarde", "autorite", "Aucun outil n’arrête tous les faux e-mails. L’entreprise vend une promesse impossible."],
          ["Soit les hôpitaux achètent Cybergarde, soit ils paieront des rançons.", "Publicité de Cybergarde", "dilemme", "Les sauvegardes et la formation du personnel sont aussi efficaces. Le faux dilemme sert ses ventes."],
          ["Tous les hôpitaux du pays nous ont appelés cette semaine.", "Communiqué de Cybergarde", "consensus", "Rien ne le montre. Le faux consensus crée un effet de mode."]
        ],
        association: [
          ["Selon un avocat, chaque patient toucherait 10 000 € de dédommagement.", "Patients en colère, « selon un avocat »", "autorite", "Aucun tribunal n’a décidé de dédommagement. L’avocat n’est pas nommé."],
          ["Vos dossiers médicaux seront vendus demain matin : rejoignez-nous ce soir !", "Message de Patients en colère", "urgence emotion", "Personne ne sait ce que feront les pirates, et rejoindre l’association ne protège pas les données. L’urgence sert à recruter."],
          ["Soit l’hôpital paie la rançon, soit il nous dédommage tous.", "Communiqué de Patients en colère", "dilemme", "Payer la rançon financerait d’autres attaques, et le dédommagement se décide en justice. Le faux dilemme met la pression."]
        ],
        etranger: [
          ["Selon des spécialistes, les données seront revendues dans le monde entier si vous ne payez pas.", "Message de Nuit Noire", "autorite emotion", "Le chantage vise à faire payer. Payer ne garantit rien : les pirates peuvent revendre quand même."],
          ["L’État préfère sacrifier vos secrets médicaux que payer.", "Message de Nuit Noire", "polarisation emotion", "Ne pas payer vise à ne pas financer de futures attaques. Le message dresse les patients contre l’État."],
          ["Soit le paiement d’ici vendredi, soit 300 000 dossiers publiés.", "Message de Nuit Noire", "dilemme urgence", "Payer ne garantit pas que les données ne seront pas publiées. Le faux dilemme est un chantage."]
        ],
        politique: [
          ["Selon un rapport, le budget informatique du CHU aurait été divisé par deux par la ministre.", "Hervé Lacombe", "autorite", "Le budget a augmenté de 10 %, même s’il reste jugé insuffisant. Le chiffre faux vise la ministre."],
          ["Il faut payer maintenant pour protéger les patients !", "Message d’Hervé Lacombe", "urgence emotion", "Payer ne garantit pas la protection des données et finance d’autres attaques. L’émotion sert l’opposant."],
          ["Tous les élus de la région sont contre la ministre.", "Message d’Hervé Lacombe", "consensus", "Plusieurs élus soutiennent la décision de ne pas payer. Le faux consensus sert l’opposant."]
        ]
      },
      trues: [
        ["b", "Le gouvernement refuse de payer la rançon.", "Ministère de la Santé"],
        ["b", "Les pirates se font appeler « Nuit Noire ».", "Agence nationale de cybersécurité"],
        ["b", "Les pirates menacent de publier des données de patients.", "Agence nationale de cybersécurité"],
        ["b", "Les autorités déconseillent de payer les rançons.", "Agence nationale de cybersécurité"],
        ["s", "Les pirates sont entrés grâce à un faux e-mail ouvert il y a trois semaines.", "Agence nationale de cybersécurité"],
        ["s", "Les pirates affirment avoir volé les données de 300 000 patients.", "Message des pirates"],
        ["s", "Le budget informatique du CHU a augmenté de 10 % cette année.", "Budget du CHU"],
        ["i", "Le faux e-mail invitait à un « pot de départ à la retraite » avec un lien piégé.", "Agence nationale de cybersécurité"],
        ["i", "Des étudiants infirmiers ont tenu les standards téléphoniques jour et nuit.", "CHU de Lorval"]
      ]
    },
    {
      title: "Semaine 2 · La fuite", scene: "ecrans:#FUITE",
      headline: "Les pirates publient les données de 10 000 patients. Des arnaques par téléphone apparaissent.",
      brief: [
        "Les pirates publient une partie des données : noms, adresses et numéros de téléphone de 10 000 patients. Pas de dossiers médicaux complets.",
        "Des escrocs appellent des patients en se faisant passer pour le CHU et demandent leurs coordonnées bancaires. Le CHU rappelle qu’il ne demande jamais cela par téléphone.",
        "L’ANCF relie Nuit Noire à un groupe basé en Kord."
      ],
      fakes: {
        media: [
          ["Selon un expert, tous les dossiers médicaux seraient désormais en ligne.", "La Gazette de Lorval, « un expert »", "autorite", "Les données publiées sont des coordonnées, pas des dossiers médicaux complets. L’exagération pousse vers les cliniques."],
          ["Changez d’hôpital maintenant pour protéger votre famille !", "Une de La Gazette de Lorval", "urgence emotion", "Changer d’hôpital ne protège pas des données déjà volées. Le conseil sert Santéa."],
          ["Tous les habitants de Lorval ont été touchés.", "La Gazette de Lorval", "consensus", "10 000 patients sont concernés, pas toute la ville. Le faux consensus inquiète."]
        ],
        reseaux: [
          ["Un fichier de la fuite contiendrait les codes bancaires des patients.", "@HackerMalin", "autorite emotion", "Le CHU ne détient pas les codes bancaires. L’info fausse fait peur et partager."],
          ["Vérifiez si vous êtes dans la fuite en entrant vos infos sur ce lien !", "@HackerMalin", "urgence", "Donner ses infos sur un lien inconnu est exactement ce que cherchent les escrocs. Le conseil est dangereux."],
          ["Tout le monde a reçu un appel d’arnaque.", "@HackerMalin", "consensus", "Quelques centaines de signalements ont été faits. L’exagération fait réagir."]
        ],
        entreprises: [
          ["Selon nos tests, Cybergarde aurait empêché la fuite.", "Communiqué de Cybergarde", "autorite", "Personne ne peut le prouver. L’entreprise vend à partir d’une hypothèse invérifiable."],
          ["Équipez vos ordinateurs personnels avant d’être la prochaine victime !", "Publicité de Cybergarde", "urgence", "La fuite concerne le CHU, pas les ordinateurs des patients. La peur sert à vendre."],
          ["Tous les patients touchés achètent désormais Cybergarde.", "Publicité de Cybergarde", "consensus", "Rien ne le montre. Le faux consensus crée un effet de mode."]
        ],
        association: [
          ["Selon nos informations, les dossiers médicaux complets seraient en ligne.", "Patients en colère, « selon nos informations »", "autorite", "Les pirates ont publié des coordonnées, pas des dossiers médicaux complets. L’association exagère pour grossir la plainte."],
          ["Les dirigeants de l’hôpital se moquent de vos secrets médicaux.", "Tract de Patients en colère", "polarisation", "Le CHU a prévenu les patients le jour même. Accuser divise sans aider."],
          ["Tous les patients touchés ont déjà été arnaqués par téléphone.", "Communiqué de Patients en colère", "consensus", "Quelques centaines de signalements ont été faits, pour 10 000 patients concernés. Le faux consensus dramatise."]
        ],
        etranger: [
          ["Selon des spécialistes, la prochaine fuite touchera les dossiers des enfants.", "Message de Nuit Noire", "autorite emotion", "La menace vise à faire payer en jouant sur la peur des parents."],
          ["Les autorités de Frankia vous ont abandonnés : seuls les pirates disent la vérité.", "Message de Nuit Noire", "polarisation", "L’ANCF et le CHU informent les patients. Le message vise à détruire la confiance."],
          ["Soit le paiement cette semaine, soit tout est publié.", "Message de Nuit Noire", "dilemme urgence", "Payer ne garantit pas que les données ne seront pas publiées. C’est un chantage."]
        ],
        politique: [
          ["Selon nos sources, le gouvernement aurait caché la fuite pendant une semaine.", "Hervé Lacombe", "autorite", "Le CHU a prévenu les patients le jour même. L’accusation est fausse."],
          ["Il faut une commission d’enquête ce soir !", "Message d’Hervé Lacombe", "urgence", "Une enquête est déjà menée par l’ANCF et la justice. L’urgence sert l’opposant."],
          ["Soit la ministre part, soit vos données ne seront jamais protégées.", "Message d’Hervé Lacombe", "dilemme", "La protection des données ne dépend pas d’une seule personne. Le faux dilemme vise la ministre."]
        ]
      },
      trues: [
        ["b", "Les pirates ont publié les coordonnées de 10 000 patients.", "Agence nationale de cybersécurité"],
        ["b", "Les dossiers médicaux complets n’ont pas été publiés.", "Agence nationale de cybersécurité"],
        ["b", "Le CHU ne demande jamais de coordonnées bancaires par téléphone.", "CHU de Lorval"],
        ["b", "Des escrocs appellent des patients en se faisant passer pour le CHU.", "Police nationale"],
        ["s", "L’ANCF relie Nuit Noire à un groupe basé en Kord.", "Agence nationale de cybersécurité"],
        ["s", "Le CHU a prévenu les patients concernés le jour même de la fuite.", "CHU de Lorval"],
        ["s", "La police a reçu quelques centaines de signalements d’appels d’arnaque.", "Police nationale"],
        ["i", "Le groupe Nuit Noire publie un « rapport annuel » de ses attaques, comme une entreprise.", "Agence nationale de cybersécurité"],
        ["i", "Un patient piégé par un faux appel était lui-même… un policier spécialisé en cybercriminalité.", "Police nationale"]
      ]
    },
    {
      title: "Mois 1 · Le redémarrage", scene: "hopital:CHU REDÉMARRE",
      headline: "Le CHU de Lorval redémarre grâce à ses sauvegardes, sans avoir payé.",
      brief: [
        "Grâce à des sauvegardes conservées hors du réseau, le CHU a reconstruit ses systèmes. 80 % des services fonctionnent normalement.",
        "Aucune rançon n’a été payée. Le coût de l’attaque est estimé à 12 millions d’euros.",
        "La police d’Europa annonce la création d’une équipe commune pour traquer Nuit Noire."
      ],
      fakes: {
        media: [
          ["Selon un médecin, le CHU ne serait pas sûr avant des années.", "La Gazette de Lorval, « un médecin »", "autorite", "Le CHU fonctionne à 80 % et les systèmes ont été vérifiés. Le journal pousse vers les cliniques Santéa."],
          ["Prenez rendez-vous en clinique en attendant, les places partent vite !", "La Gazette de Lorval", "urgence", "Le CHU reprend ses rendez-vous. L’urgence sert Santéa."],
          ["Tous les médecins quittent le CHU après l’attaque.", "La Gazette de Lorval", "consensus", "Aucun départ massif n’est signalé. Le faux consensus inquiète."]
        ],
        reseaux: [
          ["Mon contact dit que les pirates sont toujours cachés dans le réseau du CHU.", "@HackerMalin", "autorite", "L’ANCF a vérifié et nettoyé les systèmes. Le « contact » invérifiable entretient le buzz."],
          ["Nouvelle attaque imminente, regardez vite ma vidéo !", "@HackerMalin", "urgence", "Aucune nouvelle attaque n’est signalée. L’urgence fait des vues."],
          ["Tout le monde dit que l’État a finalement payé.", "@HackerMalin", "consensus", "Le CHU a redémarré grâce à ses sauvegardes, sans payer. Le faux consensus est démenti."]
        ],
        entreprises: [
          ["Le redémarrage aurait été impossible sans les outils Cybergarde, selon nos ingénieurs.", "Communiqué de Cybergarde", "autorite", "Le redémarrage a été mené par l’ANCF et les équipes du CHU, grâce aux sauvegardes. L’entreprise s’attribue le mérite."],
          ["Sans Cybergarde, le prochain hôpital ne s’en remettra pas.", "Publicité de Cybergarde", "emotion dilemme", "Les sauvegardes et la formation ont permis de s’en remettre. Le faux dilemme sert à vendre."],
          ["Tous les CHU du pays ont signé avec Cybergarde.", "Communiqué de Cybergarde", "consensus", "Aucun contrat de ce type n’est public. Le faux consensus crée un effet de mode."]
        ],
        association: [
          ["Selon un informaticien, le CHU ne serait pas vraiment réparé.", "Patients en colère, « selon un informaticien »", "autorite", "L’ANCF a vérifié les systèmes avant le redémarrage. L’informaticien n’est pas nommé."],
          ["Retourner au CHU aujourd’hui, c’est mettre votre vie en danger !", "Message de Patients en colère", "emotion", "Le CHU fonctionne à 80 % et soigne normalement. La peur sert la plainte de l’association."],
          ["Soit on nous dédommage, soit on boycotte l’hôpital.", "Communiqué de Patients en colère", "dilemme", "Boycotter l’hôpital mettrait des patients en danger. Le faux dilemme sert la négociation."]
        ],
        etranger: [
          ["Selon des experts, les sauvegardes du CHU seraient elles aussi piégées.", "Message de Nuit Noire", "autorite", "L’ANCF a vérifié les sauvegardes avant de les utiliser. La menace vise à semer le doute."],
          ["La prochaine fois, ce sera un hôpital pour enfants, et l’État ne paiera pas non plus.", "Message de Nuit Noire", "emotion polarisation", "La menace vise à faire peur pour obtenir des rançons à l’avenir."],
          ["Tous les pays finissent par payer : Frankia paiera aussi.", "Message de Nuit Noire", "consensus", "Beaucoup d’hôpitaux redémarrent sans payer, comme le CHU de Lorval. Le faux consensus pousse à céder."]
        ],
        politique: [
          ["Selon nos calculs, l’attaque aurait coûté 100 millions.", "Hervé Lacombe", "autorite", "Le coût estimé est de 12 millions. Gonfler le chiffre vise la ministre."],
          ["Il faut un ministre de la cybersécurité nommé dès demain !", "Message d’Hervé Lacombe", "urgence", "L’ANCF existe déjà. L’urgence sert l’opposant."],
          ["Tous les soignants disent que le redémarrage est un échec.", "Message d’Hervé Lacombe", "consensus", "80 % des services fonctionnent. Le faux consensus est démenti."]
        ]
      },
      trues: [
        ["b", "Le CHU a redémarré grâce à ses sauvegardes.", "CHU de Lorval"],
        ["b", "80 % des services fonctionnent normalement.", "CHU de Lorval"],
        ["b", "Aucune rançon n’a été payée.", "Ministère de la Santé"],
        ["b", "Le coût de l’attaque est estimé à 12 millions d’euros.", "CHU de Lorval"],
        ["s", "Les sauvegardes étaient conservées hors du réseau.", "Agence nationale de cybersécurité"],
        ["s", "La police d’Europa crée une équipe commune contre Nuit Noire.", "Police d’Europa"],
        ["s", "L’ANCF a vérifié les sauvegardes avant de les utiliser.", "Agence nationale de cybersécurité"],
        ["i", "Les sauvegardes étaient stockées sur des cassettes, une technologie des années 1990.", "CHU de Lorval"],
        ["i", "Le premier ordinateur réparé a été celui de la maternité, qui a fêté l’occasion avec un gâteau.", "CHU de Lorval"]
      ]
    },
    {
      title: "Mois 3 · Les leçons", scene: "mairie:MINISTÈRE DE LA SANTÉ",
      headline: "Plan de 500 millions pour protéger les hôpitaux. Deux membres de Nuit Noire arrêtés.",
      brief: [
        "Le gouvernement annonce un plan de 500 millions pour la cybersécurité des hôpitaux : sauvegardes, formation du personnel, exercices.",
        "Deux membres de Nuit Noire sont arrêtés dans un pays d’Europa, grâce à l’équipe commune. Le reste du groupe court toujours.",
        "Tout le personnel du CHU suit une formation pour repérer les faux e-mails."
      ],
      fakes: {
        media: [
          ["Selon un expert, le plan de 500 millions irait surtout aux bureaux du ministère.", "La Gazette de Lorval, « un expert »", "autorite", "Le plan détaille les dépenses par hôpital. L’accusation vise à faire douter de l’hôpital public."],
          ["Les cliniques privées, elles, n’ont jamais été attaquées : choisissez la sécurité !", "Une de La Gazette de Lorval", "dilemme", "Plusieurs cliniques privées ont été attaquées dans d’autres pays. Le faux dilemme sert Santéa."],
          ["Tous les experts jugent le plan inutile.", "La Gazette de Lorval", "consensus", "L’ANCF et les fédérations hospitalières le soutiennent. Le faux consensus est démenti."]
        ],
        reseaux: [
          ["Mon contact affirme que les arrêtés ne sont que des figurants.", "@HackerMalin", "autorite", "Les arrestations ont été menées par la police d’Europa sur preuves. Le « contact » sert le buzz."],
          ["Formation anti-pirates gratuite dans ma bio, plus que 10 places !", "@HackerMalin", "urgence", "La limite de places est inventée, et le lien peut être piégé. L’urgence fait cliquer."],
          ["Tout le monde sait que Nuit Noire va se venger cette semaine.", "@HackerMalin", "consensus emotion", "Rien ne l’indique. La peur fait des vues."]
        ],
        entreprises: [
          ["Selon nos experts, le plan n’aura aucun effet sans les logiciels Cybergarde.", "Communiqué de Cybergarde", "autorite", "Le plan mise sur les sauvegardes et la formation. L’entreprise veut une part du budget."],
          ["Les hôpitaux doivent signer avant la fin du mois pour toucher l’argent du plan !", "Lettre de Cybergarde aux hôpitaux", "urgence", "Le plan n’impose aucune date de ce type. L’urgence pousse à signer."],
          ["Tous les directeurs d’hôpitaux ont choisi Cybergarde.", "Communiqué de Cybergarde", "consensus", "Les achats passent par des appels d’offres publics. Le faux consensus est inventé."]
        ],
        association: [
          ["Selon nos juristes, le plan de 500 millions servirait à éviter de dédommager les patients.", "Patients en colère, « selon nos juristes »", "autorite", "Le plan finance la sécurité des hôpitaux ; les dédommagements sont une question séparée. Les juristes ne sont pas nommés."],
          ["Sans notre plainte, personne n’aurait arrêté les pirates.", "Communiqué de Patients en colère", "emotion", "Les arrestations viennent de la police d’Europa. L’association exagère son rôle."],
          ["Tous les hôpitaux de Frankia seront attaqués cet hiver, et rien n’est fait.", "Tract de Patients en colère", "consensus urgence", "Un plan de 500 millions vient d’être lancé. Le faux consensus dramatise pour garder la pression."]
        ],
        etranger: [
          ["Selon des juristes, les arrestations seraient illégales et les suspects bientôt libres.", "Comptes liés à Nuit Noire", "autorite", "Les arrestations suivent une procédure judiciaire. Le message vise à décourager."],
          ["Frankia dépense des millions pour la police pendant que ses hôpitaux manquent de lits.", "Comptes liés à Nuit Noire", "polarisation emotion", "Le plan est destiné aux hôpitaux eux-mêmes. Opposer sécurité et soins divise."],
          ["Soit Frankia libère nos membres, soit tous ses hôpitaux tomberont.", "Message de Nuit Noire", "dilemme emotion", "La menace vise à faire peur. Les hôpitaux se renforcent justement."]
        ],
        politique: [
          ["Selon nos informations, le plan aurait été copié sur le programme de l’opposition.", "Hervé Lacombe", "autorite", "Plusieurs mesures étaient recommandées par l’ANCF depuis longtemps. L’opposant s’attribue le mérite."],
          ["Il faut doubler le plan avant Noël, sinon un drame arrivera !", "Message d’Hervé Lacombe", "urgence emotion", "Le plan s’étale sur plusieurs années. L’urgence sert l’opposant."],
          ["Tous les soignants réclament la démission de la ministre malgré le plan.", "Message d’Hervé Lacombe", "consensus", "Aucune pétition de ce type n’existe. Le faux consensus sert l’opposant."]
        ]
      },
      trues: [
        ["b", "Le gouvernement annonce un plan de 500 millions pour la cybersécurité des hôpitaux.", "Ministère de la Santé"],
        ["b", "Deux membres de Nuit Noire ont été arrêtés.", "Police d’Europa"],
        ["b", "Le personnel du CHU suit une formation pour repérer les faux e-mails.", "CHU de Lorval"],
        ["b", "Le plan finance des sauvegardes, des formations et des exercices.", "Ministère de la Santé"],
        ["s", "Le reste du groupe Nuit Noire court toujours.", "Police d’Europa"],
        ["s", "Plusieurs cliniques privées ont été attaquées dans d’autres pays ces dernières années.", "Agence européenne de cybersécurité"],
        ["s", "Les mesures du plan étaient recommandées par l’ANCF depuis plusieurs années.", "Rapports de l’ANCF"],
        ["i", "Lors d’un exercice, 1 employé sur 4 a cliqué sur un faux e-mail envoyé par l’hôpital lui-même.", "CHU de Lorval"],
        ["i", "Un des pirates arrêtés avait utilisé sa vraie photo de profil sur un forum.", "Police d’Europa"]
      ]
    }
  ]
});
