/* Module Souveraineté nationale · Ingérence étrangère
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "faux-comptes", module: "souverainete", theme: "ingerence",
  title: "Les 4 000 faux comptes",
  resume: "Avant la présidentielle, un réseau de faux comptes inonde les réseaux sociaux.",
  pitch: "À trois mois de la présidentielle, l’agence de cybersécurité de Frankia découvre un réseau de faux comptes qui inonde les réseaux. Qui tire les ficelles ? Et qui profite du chaos ?",
  actors: {
    media: "Frankia Matin, quotidien national en difficulté",
    reseaux: "Bzzt, le réseau social le plus utilisé du pays",
    entreprises: "Datalis, société de ciblage publicitaire politique",
    association: "Vigilance Démocratie, association contre la désinformation",
    etranger: "Gazovie, via son agence d’influence « Horizon »",
    politique: "Hugo Vernet, candidat face à la présidente Anne Leclerc"
  },
  interests: {
    media: "Vendre des abonnements grâce aux scoops chocs",
    reseaux: "Garder les utilisateurs connectés le plus longtemps possible",
    entreprises: "Vendre ses services de ciblage aux partis",
    association: "Obtenir des subventions en grossissant la menace",
    etranger: "Diviser Frankia et affaiblir sa démocratie",
    politique: "Faire gagner Hugo Vernet à la présidentielle"
  },
  end: "mairie:COMMISSION D’ENQUÊTE",
  refs: [
    ["Rapport de l’ANCF","L’agence de cybersécurité a identifié un réseau de 4 000 faux comptes coordonnés, attribué à Horizon, une société liée à Gazovie. Elle publie ses preuves techniques."],
    ["Comment on vote en Frankia","Le vote se fait au bureau de vote, avec des bulletins papier et des urnes transparentes. Le dépouillement est public. Aucune machine ni connexion Internet n’intervient."],
    ["Mesures d’audience du débat","Le débat Leclerc–Vernet a réuni 12 millions de téléspectateurs, selon la mesure officielle d’audience."],
    ["Les présidentielles de Frankia","Le président de Frankia est élu pour cinq ans. La première élection au suffrage universel direct date de 1965."],
    ["Bzzt en chiffres","Bzzt revendique 18 millions d’utilisateurs en Frankia. Le réseau a été lancé en 2016."]
  ],
  rounds: [
    {
      title: "J-90 · Les comptes suspects", scene: "ecrans:#PRÉSIDENTIELLE",
      headline: "L’agence de cybersécurité révèle un réseau de 4 000 faux comptes avant la présidentielle.",
      brief: [
        "L’Agence nationale de cybersécurité de Frankia (ANCF) a repéré 4 000 comptes créés en quelques semaines. Ils publient tous aux mêmes heures, avec les mêmes fautes.",
        "Ces comptes partagent des messages sur l’immigration, l’énergie et la sécurité, en attisant la colère des deux côtés. L’ANCF ne dit pas encore qui est derrière.",
        "La présidentielle oppose la présidente sortante, Anne Leclerc, à Hugo Vernet. Le vote a lieu dans trois mois."
      ],
      fakes: {
        media: [
          ["Le réseau compterait en réalité 400 000 comptes, selon une source au sein de l’ANCF.", "Frankia Matin, « source au sein de l’ANCF »", "autorite", "L’ANCF a publié le chiffre de 4 000 comptes. Multiplier par cent fait vendre, mais trompe le lecteur."],
          ["L’élection est déjà truquée : il faut la reporter avant qu’il soit trop tard !", "Une de Frankia Matin", "urgence emotion", "Les faux comptes influencent le débat, pas le comptage des votes. Le titre choc fait vendre."],
          ["Tous les experts pensent que l’élection sera annulée.", "Frankia Matin", "consensus", "Aucun expert cité ne le dit. Le faux consensus crée l’affolement et des ventes."]
        ],
        reseaux: [
          ["Bzzt affirme avoir déjà supprimé tous les faux comptes en une nuit.", "Communiqué de Bzzt", "autorite", "L’ANCF en voit encore des centaines actifs. Bzzt rassure pour que les utilisateurs restent."],
          ["Les faux comptes sont si rares qu’ils ne changent rien : continuez à débattre sur Bzzt !", "Message de Bzzt à ses utilisateurs", "consensus", "4 000 comptes coordonnés peuvent faire monter un sujet. Minimiser garde les gens connectés."],
          ["Soit vous restez sur Bzzt, soit vous ne saurez plus rien de l’élection.", "Publicité de Bzzt", "dilemme", "Il existe d’autres sources d’information. Le faux dilemme retient les utilisateurs."]
        ],
        entreprises: [
          ["Les partis qui n’utilisent pas de ciblage perdent 20 points, selon une étude.", "Étude publiée par Datalis", "autorite", "L’étude est faite par Datalis, qui vend ce ciblage. Elle n’est pas neutre."],
          ["Face aux faux comptes, les candidats doivent s’équiper tout de suite ou disparaître.", "Lettre de Datalis aux partis", "urgence dilemme", "Il existe d’autres réponses, comme le signalement ou la transparence. L’urgence sert à vendre."],
          ["Tous les grands partis ont déjà signé avec Datalis.", "Communiqué de Datalis", "consensus", "Aucun parti ne l’a confirmé. Le faux consensus pousse les autres à signer."]
        ],
        association: [
          ["Selon nos analystes, 40 000 faux comptes seraient actifs, pas 4 000.", "Rapport de Vigilance Démocratie", "autorite", "L’ANCF a compté 4 000 comptes, et la méthode de l’association n’est pas publiée. Grossir la menace aide à obtenir des subventions."],
          ["Sans un financement d’urgence de notre association, l’élection est perdue d’avance !", "Appel aux dons de Vigilance Démocratie", "urgence emotion", "L’ANCF et la justice travaillent déjà sur l’affaire. L’urgence sert à collecter de l’argent."],
          ["Tous les experts disent que la moitié des électeurs ont déjà été manipulés.", "Communiqué de Vigilance Démocratie", "consensus", "Aucun expert ne donne ce chiffre. Le faux consensus dramatise pour attirer l’attention."]
        ],
        etranger: [
          ["Les faux comptes viendraient d’un parti de Frankia, selon des hackers indépendants.", "Média en ligne financé par Horizon", "autorite", "Les « hackers » ne sont pas identifiés et l’ANCF n’a rien conclu de tel. Horizon détourne les soupçons."],
          ["Les élites de Frankia méprisent le peuple et manipulent l’élection.", "Faux comptes du réseau", "polarisation", "Opposer peuple et élites divise. C’est justement le type de message que diffusent les faux comptes."],
          ["Soit les citoyens boycottent l’élection, soit ils valident une mascarade.", "Faux comptes du réseau", "dilemme", "Voter reste le moyen de choisir. Pousser au boycott affaiblit la démocratie, ce que cherche Horizon."]
        ],
        politique: [
          ["Les faux comptes travailleraient pour la présidente Leclerc, selon un proche de l’enquête.", "Équipe d’Hugo Vernet, « un proche de l’enquête »", "autorite", "L’ANCF n’a désigné aucun bénéficiaire. La source anonyme sert à salir la rivale."],
          ["Si Leclerc reste, notre démocratie mourra dans trois mois !", "Meeting d’Hugo Vernet", "urgence emotion", "Rien ne le montre. La peur mobilise les électeurs."],
          ["Tous les Frankiens ont compris : il faut tourner la page Leclerc.", "Tract d’Hugo Vernet", "consensus", "Les sondages sont serrés. Le faux consensus crée un effet d’entraînement."]
        ]
      },
      trues: [
        ["b", "L’ANCF a repéré 4 000 faux comptes coordonnés.", "Agence nationale de cybersécurité"],
        ["b", "La présidentielle a lieu dans trois mois.", "Conseil constitutionnel"],
        ["b", "Les faux comptes publient aux mêmes heures, avec les mêmes fautes.", "Agence nationale de cybersécurité"],
        ["b", "Anne Leclerc est candidate à sa réélection.", "Conseil constitutionnel"],
        ["s", "Les faux comptes attisent la colère des deux camps à la fois.", "Agence nationale de cybersécurité"],
        ["s", "Les ventes de Frankia Matin ont baissé de 30 % en deux ans.", "Office de la presse"],
        ["s", "Datalis travaille pour des partis dans six pays.", "Rapport annuel de Datalis"],
        ["i", "Un faux compte utilisait la photo d’un chat comme candidat à la présidentielle.", "Agence nationale de cybersécurité"],
        ["i", "Plusieurs faux comptes publiaient encore à 4 h du matin des messages signés « bonne journée ».", "Agence nationale de cybersécurité"]
      ]
    },
    {
      title: "J-60 · Le faux document", scene: "ecrans:#LECLERCGATE",
      headline: "Un document attribué à la présidente devient viral. L’ANCF parle d’un faux.",
      brief: [
        "Un « mémo secret » attribué à Anne Leclerc circule. Il annoncerait une hausse des impôts après l’élection. En 24 heures, il est vu 3 millions de fois.",
        "L’ANCF montre que le document a été fabriqué : sa police d’écriture n’existe pas dans les services de l’État, et il a d’abord été diffusé par les faux comptes.",
        "Bzzt met une étiquette « contexte » sur le document, mais seulement au bout de deux jours."
      ],
      fakes: {
        media: [
          ["Selon un graphologue, la signature du mémo serait bien celle de la présidente.", "Frankia Matin, « un graphologue »", "autorite", "Le mémo est un faux selon l’ANCF, et la signature est copiée d’un discours public. L’expert sert le scoop."],
          ["Mémo Leclerc : ce que le gouvernement vous cache, lisez vite avant la censure !", "Une de Frankia Matin", "urgence", "Le document est un faux démontré. L’urgence fait vendre."],
          ["Tout le pays ne parle que du mémo, et presque tout le monde le croit vrai.", "Frankia Matin", "consensus", "Rien ne le montre. Le faux consensus rend le mémo plus crédible."]
        ],
        reseaux: [
          ["Bzzt a étiqueté le mémo dès la première heure.", "Communiqué de Bzzt", "autorite", "L’étiquette est arrivée au bout de deux jours. Bzzt réécrit l’histoire."],
          ["Les messages viraux montrent ce que les gens pensent vraiment : laissez-les circuler.", "Directeur de Bzzt", "consensus", "Un message viral peut être poussé par des faux comptes. Laisser circuler garde l’attention, donc l’audience."],
          ["Soit Bzzt laisse tout circuler, soit c’est la censure totale.", "Directeur de Bzzt", "dilemme", "Entre tout laisser et tout censurer, il y a le contexte, la modération et la transparence. Le faux dilemme protège le modèle de Bzzt."]
        ],
        entreprises: [
          ["Les candidats qui ont acheté le ciblage de Datalis n’ont pas été touchés par le mémo.", "Communiqué de Datalis", "autorite", "Aucune mesure ne le montre. Datalis profite de la crise pour se vendre."],
          ["Tous les partis vont devoir payer pour se protéger des faux, c’est inévitable.", "Lettre de Datalis", "consensus", "Se protéger passe aussi par la vérification gratuite et l’ANCF. Le faux consensus sert à vendre."],
          ["Soit vous ciblez vos électeurs, soit les faux comptes les cibleront à votre place.", "Publicité de Datalis", "dilemme", "D’autres moyens existent pour informer les électeurs. Le faux dilemme sert à vendre."]
        ],
        association: [
          ["Selon nos sources, le faux mémo aurait été vu par 30 millions de personnes.", "Vigilance Démocratie, « selon nos sources »", "autorite", "L’ANCF parle de 3 millions de vues. Multiplier par dix grossit la menace."],
          ["Ceux qui ont partagé le mémo sont complices de l’ingérence.", "Message de Vigilance Démocratie", "polarisation", "La plupart l’ont partagé de bonne foi. Les traiter de complices divise au lieu d’éduquer."],
          ["Soit l’État finance notre association, soit les faux documents gagneront l’élection.", "Lettre de Vigilance Démocratie aux députés", "dilemme", "D’autres acteurs luttent déjà contre les faux. Le faux dilemme sert à obtenir des subventions."]
        ],
        etranger: [
          ["L’ANCF aurait elle-même fabriqué le mémo pour accuser Gazovie, selon un ancien agent.", "Télévision d’État de Gazovie", "autorite", "Aucune preuve, et l’« ancien agent » est inconnu. Gazovie retourne l’accusation pour semer le doute."],
          ["Les gens de la capitale paieront moins d’impôts que ceux des campagnes, dit le mémo.", "Faux comptes du réseau", "polarisation", "Le mémo est faux. Opposer capitale et campagnes divise le pays."],
          ["Tous les journalistes honnêtes confirment le mémo, seuls les vendus le contestent.", "Faux comptes du réseau", "consensus polarisation", "Les journalistes qui ont vérifié parlent d’un faux. Diviser entre « honnêtes » et « vendus » empêche le débat."]
        ],
        politique: [
          ["Selon nos informations, le mémo serait authentique.", "Porte-parole d’Hugo Vernet", "autorite", "L’ANCF a montré que c’est un faux. Relayer le mémo sert la campagne de Vernet."],
          ["Il faut réagir maintenant : les impôts exploseront dès le lendemain du vote !", "Tract d’Hugo Vernet", "urgence emotion", "Aucune hausse n’est prévue, le mémo est faux. La peur mobilise."],
          ["Soit vous votez Vernet, soit vous votez pour les impôts.", "Affiche d’Hugo Vernet", "dilemme", "Le vote ne se réduit pas aux impôts, et le mémo est faux. Le faux dilemme simplifie le choix."]
        ]
      },
      trues: [
        ["b", "Le mémo a été vu 3 millions de fois en 24 heures.", "Agence nationale de cybersécurité"],
        ["b", "L’ANCF affirme que le mémo est un faux.", "Agence nationale de cybersécurité"],
        ["b", "Bzzt a ajouté une étiquette « contexte » au mémo.", "Bzzt"],
        ["b", "Le mémo annonçait une hausse des impôts après l’élection.", "Document diffusé"],
        ["s", "Le mémo a d’abord été diffusé par les faux comptes repérés en juin.", "Agence nationale de cybersécurité"],
        ["s", "Bzzt a mis deux jours à étiqueter le mémo.", "Agence nationale de cybersécurité"],
        ["s", "La police d’écriture du mémo n’existe pas dans les services de l’État.", "Agence nationale de cybersécurité"],
        ["i", "Le mémo contenait une date qui n’existe pas : le 31 juin.", "Agence nationale de cybersécurité"],
        ["i", "Une classe de collège a repéré la fausse date avant les journalistes.", "Ministère de l’Éducation"]
      ]
    },
    {
      title: "J-30 · Le grand débat", scene: "campagne:LECLERC:Continuons !:VERNET:Renouveau !",
      headline: "Débat télévisé Leclerc–Vernet : 12 millions de téléspectateurs.",
      brief: [
        "Le grand débat oppose Anne Leclerc et Hugo Vernet. Pendant l’émission, des milliers de messages identiques inondent Bzzt.",
        "L’ANCF attribue le réseau de faux comptes à « Horizon », une agence d’influence liée à l’État de Gazovie. Gazovie dément.",
        "Datalis reconnaît avoir travaillé pour un parti, sans dire lequel."
      ],
      fakes: {
        media: [
          ["Selon un sondage express, Vernet aurait écrasé le débat à 75 %.", "Frankia Matin, « sondage express »", "autorite", "Le sondage n’a ni institut ni méthode. Un chiffre choc fait vendre."],
          ["Le débat a tourné au pugilat : les candidats ont failli en venir aux mains !", "Une de Frankia Matin", "emotion", "Le débat a été vif mais courtois. L’exagération fait vendre."],
          ["Tout le monde le dit : ce débat était le pire de l’histoire.", "Éditorial de Frankia Matin", "consensus", "Rien ne le montre. Le faux consensus crée du buzz."]
        ],
        reseaux: [
          ["Les messages pendant le débat venaient de vrais électeurs passionnés.", "Communiqué de Bzzt", "autorite", "L’ANCF a montré que des milliers de messages identiques venaient du réseau. Bzzt minimise."],
          ["Le débat a battu tous les records d’engagement : restez connectés pour la suite !", "Notification de Bzzt", "urgence", "Le chiffre n’est pas vérifié. La notification sert à garder les utilisateurs."],
          ["Tout le pays a commenté le débat sur Bzzt, et nulle part ailleurs.", "Publicité de Bzzt", "consensus", "Beaucoup l’ont regardé à la télévision sans commenter. Le faux consensus vante la plateforme."]
        ],
        entreprises: [
          ["Datalis n’a travaillé que pour des campagnes de vaccination, jamais pour l’élection.", "Communiqué de Datalis", "autorite", "Datalis a reconnu avoir travaillé pour un parti. L’entreprise brouille les pistes."],
          ["Le ciblage ne change jamais un vote : les électeurs sont bien trop malins.", "Directeur de Datalis", "consensus", "Le ciblage cherche justement à influencer. Minimiser protège l’entreprise."],
          ["Soit on autorise le ciblage, soit plus aucun parti ne pourra faire campagne.", "Lettre de Datalis aux députés", "dilemme", "Les partis faisaient campagne avant le ciblage. Le faux dilemme défend le business de Datalis."]
        ],
        association: [
          ["Selon nos experts, 80 % des messages pendant le débat venaient de faux comptes.", "Rapport express de Vigilance Démocratie", "autorite", "L’ANCF a repéré 9 000 messages identiques, une petite part du total. Le chiffre de 80 % n’a pas de méthode publiée."],
          ["Le débat a été entièrement truqué par des robots : la démocratie est morte ce soir !", "Vidéo de Vigilance Démocratie", "emotion", "Des messages coordonnés ont circulé, mais le débat lui-même n’a pas été truqué. Le drame sert à faire parler de l’association."],
          ["Tous les pays voisins ont déjà interdit les réseaux sociaux pendant les élections.", "Communiqué de Vigilance Démocratie", "consensus", "Aucun pays voisin n’a fait cela. Le faux consensus pousse vers des mesures extrêmes."]
        ],
        etranger: [
          ["Horizon serait une invention des services de Frankia, selon des experts internationaux.", "Télévision d’État de Gazovie", "autorite", "Les experts ne sont pas nommés, et l’ANCF a publié ses preuves techniques. Gazovie sème le doute."],
          ["Leclerc et Vernet sont tous les deux corrompus : aucun ne mérite votre voix.", "Faux comptes du réseau", "polarisation dilemme", "Rien ne le montre. Décourager de voter affaiblit la démocratie."],
          ["Les Frankiens sont si divisés que le pays va éclater après l’élection.", "Faux comptes du réseau", "emotion", "Les désaccords sont normaux en démocratie. Annoncer un éclatement attise la peur."]
        ],
        politique: [
          ["Les faux comptes auraient été payés par l’équipe de Leclerc, selon un ancien collaborateur.", "Équipe d’Hugo Vernet", "autorite", "L’ANCF a attribué le réseau à Horizon, liée à Gazovie. L’accusation sans preuve détourne l’attention."],
          ["Le pays a assisté à la fin du règne Leclerc, il faut le confirmer dans les urnes vite !", "Tract d’Hugo Vernet", "urgence", "L’issue du vote n’est pas connue. L’urgence mobilise."],
          ["Tous les observateurs ont désigné Vernet vainqueur du débat.", "Page d’Hugo Vernet", "consensus", "Les avis sont partagés. Le faux consensus crée un élan."]
        ]
      },
      trues: [
        ["b", "Le débat a réuni 12 millions de téléspectateurs.", "Mesure d’audience"],
        ["b", "L’ANCF attribue le réseau de faux comptes à l’agence Horizon.", "Agence nationale de cybersécurité"],
        ["b", "Gazovie dément toute ingérence.", "Ministère des Affaires étrangères de Gazovie"],
        ["b", "Datalis reconnaît avoir travaillé pour un parti.", "Communiqué de Datalis"],
        ["s", "Horizon est liée à l’État de Gazovie.", "Agence nationale de cybersécurité"],
        ["s", "Pendant le débat, 9 000 messages identiques ont été publiés en 10 minutes.", "Agence nationale de cybersécurité"],
        ["s", "Bzzt tire 90 % de ses revenus de la publicité.", "Rapport financier de Bzzt"],
        ["i", "Un faux compte d’Horizon a oublié d’effacer la consigne « publier à 21 h 12 ».", "Agence nationale de cybersécurité"],
        ["i", "La présidente et son rival ont fêté leur anniversaire le même jour, pendant la campagne.", "Biographies des candidats"]
      ]
    },
    {
      title: "J-3 · Le dernier week-end", scene: "ecrans:#VOTEZ",
      headline: "Fausses consignes de vote : des messages annoncent que l’élection est reportée.",
      brief: [
        "Des SMS et des messages Bzzt annoncent que « le vote est reporté » ou qu’on peut « voter par SMS ». C’est faux : le vote a lieu dimanche, uniquement au bureau de vote ou par procuration.",
        "Le ministère de l’Intérieur publie un démenti. L’ANCF relie les messages au réseau d’Horizon.",
        "Les sondages donnent les deux candidats au coude à coude."
      ],
      fakes: {
        media: [
          ["Selon une source policière, des milliers de bureaux de vote seraient piratés.", "Frankia Matin, « source policière »", "autorite", "Les bureaux de vote utilisent des bulletins papier, sans connexion. Le scoop fait vendre mais inquiète à tort."],
          ["Chaos électoral : votez tôt avant que les bureaux ferment !", "Une de Frankia Matin", "urgence", "Les bureaux restent ouverts toute la journée. Le titre affolant fait vendre."],
          ["La moitié des Frankiens auraient reçu les faux messages.", "Frankia Matin", "consensus", "Aucun chiffre officiel ne le montre. L’exagération fait vendre."]
        ],
        reseaux: [
          ["Bzzt a bloqué 100 % des faux messages de vote.", "Communiqué de Bzzt", "autorite", "Des messages circulent encore, selon l’ANCF. Bzzt se donne le beau rôle."],
          ["Suivez l’élection en direct seulement sur Bzzt, c’est le plus sûr.", "Notification de Bzzt", "dilemme", "Les sources officielles et les médias diffusent aussi les résultats. Bzzt veut garder l’attention."],
          ["Tout le monde vote via Bzzt cette année !", "Publicité mal ciblée de Bzzt", "consensus", "On ne vote pas sur un réseau social. Le message est faux et dangereux."]
        ],
        entreprises: [
          ["Datalis a aidé l’État à repérer les faux messages.", "Communiqué de Datalis", "autorite", "Le repérage a été fait par l’ANCF. Datalis s’attribue un rôle."],
          ["Sans ciblage, les vrais messages des partis ne passeront plus jamais.", "Directeur de Datalis", "dilemme emotion", "Les partis peuvent informer sans ciblage. Le faux dilemme défend le business."],
          ["Tous les partis ont fait appel à Datalis ce week-end.", "Communiqué de Datalis", "consensus", "Aucun parti ne le confirme. Le faux consensus sert l’image."]
        ],
        association: [
          ["Selon nos relevés, un Frankien sur deux aurait reçu un faux SMS de vote.", "Vigilance Démocratie, « selon nos relevés »", "autorite", "Aucun chiffre officiel ne le montre, et les relevés ne sont pas publiés."],
          ["Faites un don avant dimanche, ou les pirates décideront à votre place !", "Appel aux dons de Vigilance Démocratie", "urgence", "Le vote se fait au bureau de vote, avec des bulletins papier. L’urgence sert à collecter des dons."],
          ["Soit on reporte l’élection, soit elle sera volée.", "Communiqué de Vigilance Démocratie", "dilemme", "Le ministère a démenti les faux SMS et le vote est sécurisé. Le faux dilemme alimente la peur."]
        ],
        etranger: [
          ["Selon des observateurs internationaux, l’élection de Frankia sera truquée.", "Télévision d’État de Gazovie", "autorite", "Aucun observateur reconnu ne le dit. Gazovie sème le doute sur le résultat."],
          ["Ne vous déplacez pas : le vote est reporté, vous pouvez voter par SMS.", "SMS diffusés par le réseau d’Horizon", "urgence", "Le vote a lieu dimanche, au bureau de vote. Ce faux message cherche à empêcher les gens de voter."],
          ["Soit vous croyez le gouvernement, soit vous ouvrez les yeux : l’élection est une farce.", "Faux comptes du réseau", "dilemme polarisation", "On peut vérifier sur les sites officiels. Le faux dilemme pousse au rejet de la démocratie."]
        ],
        politique: [
          ["Selon un juriste, l’élection pourrait être annulée si Leclerc gagne.", "Équipe d’Hugo Vernet", "autorite", "Le juriste n’est pas nommé et rien ne le prévoit. Préparer la contestation sert le camp Vernet."],
          ["Dernière chance avant la catastrophe : votez Vernet !", "Message d’Hugo Vernet", "urgence emotion", "Aucune catastrophe n’est annoncée. La peur mobilise les électeurs."],
          ["Tous les Frankiens raisonnables votent Vernet.", "Tract d’Hugo Vernet", "consensus polarisation", "Les électeurs des deux camps sont raisonnables. Le message divise."]
        ]
      },
      trues: [
        ["b", "Le vote a lieu dimanche, au bureau de vote ou par procuration.", "Ministère de l’Intérieur"],
        ["b", "On ne peut pas voter par SMS en Frankia.", "Ministère de l’Intérieur"],
        ["b", "Le ministère de l’Intérieur a démenti le report du vote.", "Ministère de l’Intérieur"],
        ["b", "Les sondages donnent les candidats au coude à coude.", "Commission des sondages"],
        ["s", "L’ANCF relie les faux SMS au réseau d’Horizon.", "Agence nationale de cybersécurité"],
        ["s", "Les bureaux de vote utilisent des bulletins papier, sans connexion.", "Code électoral"],
        ["s", "Les faux SMS ont été envoyés depuis des numéros étrangers.", "Agence nationale de cybersécurité"],
        ["i", "Un des faux SMS indiquait de voter « avec un emoji pouce levé ».", "Agence nationale de cybersécurité"],
        ["i", "Le plus vieil électeur de Frankia, 109 ans, a annoncé qu’il irait voter à pied.", "Mairie de son village"]
      ]
    },
    {
      title: "Après le vote · Le rapport", scene: "mairie:COMMISSION D’ENQUÊTE",
      headline: "Anne Leclerc réélue. Une commission d’enquête publie son rapport sur l’ingérence.",
      brief: [
        "Anne Leclerc est réélue avec 51,8 % des voix. La participation atteint 74 %, plus qu’à l’élection précédente.",
        "La commission d’enquête confirme qu’Horizon, liée à Gazovie, a piloté les faux comptes et les faux SMS. Bzzt a supprimé 12 000 comptes au total.",
        "Datalis est sanctionnée pour avoir caché un contrat politique. Une loi sur la transparence des réseaux est en préparation."
      ],
      fakes: {
        media: [
          ["Selon une source à la commission, le rapport cacherait le nom d’un ministre impliqué.", "Frankia Matin, « source à la commission »", "autorite", "Le rapport est public et ne cite aucun ministre. Le scoop invérifiable fait vendre."],
          ["Scandale : l’élection s’est jouée à quelques faux comptes près !", "Une de Frankia Matin", "emotion", "L’écart est de plus d’un million de voix. Le titre choc fait vendre."],
          ["Tous les spécialistes réclament une nouvelle élection.", "Frankia Matin", "consensus", "Le rapport ne conclut pas à une fraude du vote. Le faux consensus fait vendre."]
        ],
        reseaux: [
          ["Bzzt a découvert seul le réseau d’Horizon.", "Communiqué de Bzzt", "autorite", "C’est l’ANCF qui l’a découvert, et Bzzt a agi après. La plateforme se donne le beau rôle."],
          ["Une loi sur les réseaux sociaux, ce serait la fin de la liberté d’expression.", "Directeur de Bzzt", "emotion dilemme", "La loi parle de transparence, pas d’interdire les opinions. Le faux dilemme protège le modèle de Bzzt."],
          ["Tous les utilisateurs refusent la nouvelle loi.", "Sondage de Bzzt sur sa plateforme", "consensus", "Un sondage sur sa propre plateforme n’est pas représentatif. Le faux consensus sert Bzzt."]
        ],
        entreprises: [
          ["La sanction de Datalis serait une erreur, a reconnu un juge.", "Communiqué de Datalis", "autorite", "Aucun juge ne l’a dit. Datalis conteste en inventant un soutien."],
          ["Sans Datalis, les partis ne pourront plus parler aux jeunes.", "Directeur de Datalis", "dilemme", "Les partis peuvent parler aux jeunes autrement. Le faux dilemme défend l’entreprise."],
          ["Tous les pays voisins utilisent le ciblage politique sans limite.", "Lettre de Datalis", "consensus", "Plusieurs pays l’encadrent. Le faux consensus pousse à ne rien réguler."]
        ],
        association: [
          ["Selon notre contre-rapport, l’ingérence aurait changé le résultat de l’élection.", "Contre-rapport de Vigilance Démocratie", "autorite", "L’écart dépasse un million de voix et la commission ne conclut pas à un vote faussé. Le contre-rapport n’a pas de méthode publique."],
          ["Sans notre association, la démocratie de Frankia n’aurait pas survécu.", "Communiqué de Vigilance Démocratie", "emotion", "Le travail a été fait par l’ANCF, la justice et les citoyens. L’association exagère son rôle pour obtenir des fonds."],
          ["Tous les députés soutiennent désormais notre demande de financement.", "Communiqué de Vigilance Démocratie", "consensus", "Aucun vote n’a eu lieu sur cette demande. Le faux consensus met la pression."]
        ],
        etranger: [
          ["Selon des diplomates, Frankia préparerait une ingérence en Gazovie.", "Télévision d’État de Gazovie", "autorite", "Aucune preuve. Gazovie retourne l’accusation pour se poser en victime."],
          ["La présidente a été élue par les riches des villes contre le peuple.", "Comptes anonymes", "polarisation", "Le vote est réparti partout. Opposer les Frankiens continue à les diviser."],
          ["Les élections ne servent à rien : tout est joué d’avance.", "Comptes anonymes", "emotion consensus", "La participation a augmenté et les votes ont décidé. Décourager le vote est l’objectif d’Horizon."]
        ],
        politique: [
          ["Selon nos juristes, le résultat devrait être annulé.", "Équipe d’Hugo Vernet", "autorite", "Le Conseil constitutionnel a validé le résultat. Contester sans base entretient le doute."],
          ["Il faut descendre dans la rue maintenant, sinon la démocratie est morte !", "Message d’Hugo Vernet", "urgence emotion", "Le résultat est validé. L’urgence attise la colère."],
          ["La majorité des Frankiens pensent que Vernet a vraiment gagné.", "Page d’Hugo Vernet", "consensus", "Le résultat montre le contraire. Le faux consensus nourrit la contestation."]
        ]
      },
      trues: [
        ["b", "Anne Leclerc est réélue avec 51,8 % des voix.", "Conseil constitutionnel"],
        ["b", "La participation atteint 74 %.", "Ministère de l’Intérieur"],
        ["b", "Bzzt a supprimé 12 000 comptes au total.", "Rapport de transparence de Bzzt"],
        ["b", "Datalis est sanctionnée pour avoir caché un contrat politique.", "Autorité des élections"],
        ["s", "La commission confirme qu’Horizon a piloté les faux comptes et les faux SMS.", "Rapport de la commission d’enquête"],
        ["s", "Une loi sur la transparence des réseaux est en préparation.", "Assemblée nationale"],
        ["s", "L’écart entre les deux candidats est de plus d’un million de voix.", "Conseil constitutionnel"],
        ["i", "Le rapport de la commission fait 1 200 pages, et une version illustrée existe pour les collégiens.", "Assemblée nationale"],
        ["i", "Un agent de l’ANCF a démasqué Horizon grâce à une faute d’orthographe répétée 4 000 fois.", "Rapport de la commission d’enquête"]
      ]
    }
  ]
});
