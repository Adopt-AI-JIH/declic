/* Module Souveraineté nationale · Guerre économique
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "penurie-febrilex", module: "souverainete", theme: "gueco",
  title: "La pénurie de Fébrilex",
  resume: "Un antibiotique pour enfants manque partout : Frankia découvre sa dépendance à l’étranger.",
  pitch: "En plein hiver, le Fébrilex, un antibiotique pour enfants, disparaît des pharmacies. Il est fabriqué presque entièrement en Oriana, qui garde sa production pour elle. Les parents s’inquiètent, et la guerre de l’information commence.",
  actors: {
    media: "Info Santé Frankia, site d’information santé financé par la publicité",
    reseaux: "@MamanNaturo, influenceuse « santé naturelle »",
    entreprises: "Pharmavia, laboratoire pharmaceutique de Frankia",
    association: "Familles en Santé, association de parents",
    politique: "Hugo Dalmas, sénateur candidat à la présidentielle",
    etranger: "Oriana, premier producteur mondial d’antibiotiques"
  },
  interests: {
    media: "Faire des clics avec des titres alarmants",
    reseaux: "Vendre ses remèdes « naturels »",
    entreprises: "Obtenir de grosses aides publiques pour son usine",
    association: "Obtenir le remboursement de tous les traitements de remplacement",
    politique: "Se faire connaître en accusant le gouvernement",
    etranger: "Vendre ses médicaments plus cher et garder Frankia dépendante"
  },
  end: "hopital:PHARMACIE DU CENTRE",
  rounds: [
    {
      title: "Novembre · Les pharmacies vides", scene: "hopital:PHARMACIE DU CENTRE",
      headline: "Pénurie de Fébrilex : six pharmacies sur dix n’ont plus d’antibiotique pour enfants.",
      brief: [
        "Le Fébrilex, un sirop antibiotique très utilisé contre les angines et les otites des enfants, manque dans 60 % des pharmacies. Une épidémie d’angines frappe le pays.",
        "80 % de la substance active du Fébrilex est fabriquée en Oriana. Oriana a réduit ses exportations pour garder sa production pour ses propres habitants.",
        "Les médecins rappellent que deux autres antibiotiques peuvent le remplacer dans la plupart des cas."
      ],
      fakes: {
        media: [
          ["Selon un pédiatre, des enfants seraient déjà morts faute de Fébrilex.", "Info Santé Frankia, « selon un pédiatre »", "autorite emotion", "Aucun décès lié à la pénurie n’a été signalé, et des traitements de remplacement existent. Le pédiatre n’est pas nommé ; le titre fait cliquer."],
          ["Selon un pharmacien, d’autres antibiotiques pour enfants commenceraient aussi à manquer.","Titre d’Info Santé Frankia","autorite emotion","Un seul médicament manque, et il peut être remplacé ; le pharmacien n’est pas nommé. Le titre alarmant fait des clics."],
          ["Tous les parents font des stocks de médicaments.", "Info Santé Frankia", "consensus", "Rien ne le montre, et faire des stocks aggraverait la pénurie. Le faux consensus pousse à la panique."]
        ],
        reseaux: [
          ["Une pharmacienne m’a confié que les antibiotiques ne servent à rien contre les angines.", "Vidéo de @MamanNaturo, « une pharmacienne m’a confié »", "autorite", "Les antibiotiques sont utiles contre les angines bactériennes, selon les médecins. La source anonyme sert à vendre ses produits."],
          ["Des pédiatres recommanderaient désormais le miel plutôt que les antibiotiques pour les angines.","Vidéo de @MamanNaturo","autorite","Le miel peut calmer la gorge mais ne remplace pas un antibiotique quand il est nécessaire. Le message sert à vendre son sirop."],
          ["Toutes les mamans du pays sont passées aux remèdes naturels.", "Vidéo de @MamanNaturo", "consensus", "Rien ne le montre. Le faux consensus sert son commerce."]
        ],
        entreprises: [
          ["Selon nos économistes, Frankia manquera de tous ses médicaments d’ici un an sans notre usine.", "Communiqué de Pharmavia", "autorite", "Les économistes de l’entreprise ne sont pas neutres, et la pénurie concerne quelques médicaments. Pharmavia veut des aides."],
          ["Pharmavia est le seul rempart entre vos enfants et la maladie.", "Publicité de Pharmavia", "emotion", "D’autres laboratoires et d’autres pays produisent des antibiotiques. L’entreprise exagère son rôle."],
          ["Soit l’État finance notre usine, soit la pénurie durera dix ans.", "Lettre de Pharmavia au ministère", "dilemme", "Il existe d’autres solutions, comme les achats groupés ou d’autres fournisseurs. Le faux dilemme sert à obtenir des aides."]
        ],
        association: [
          ["Selon nos adhérents, les médecins refuseraient de soigner les enfants sans Fébrilex.", "Familles en Santé, « selon nos adhérents »", "autorite", "Les médecins prescrivent les traitements de remplacement. Des témoignages d’adhérents ne sont pas une étude."],
          ["Le gouvernement n’aurait encore pris aucune mesure contre la pénurie.","Pétition de Familles en Santé","emotion","Un plan d’urgence est en préparation et les remplacements sont remboursés. L’accusation sert la pétition."],
          ["Tous les traitements de remplacement sont dangereux pour les enfants.", "Tract de Familles en Santé", "consensus", "Les médecins utilisent ces traitements depuis longtemps. Le faux consensus fait peur pour obtenir des remboursements."]
        ],
        politique: [
          ["Selon nos informations, le gouvernement savait depuis un an et n’a rien fait.", "Hugo Dalmas, « selon nos informations »", "autorite", "Les premières alertes datent de septembre. L’accusation exagère pour servir sa campagne."],
          ["Frankia aurait fermé sa dernière usine d’antibiotiques il y a seulement deux ans.","Discours d’Hugo Dalmas","polarisation","La production a quitté Frankia il y a des décennies. L’info fausse sert à accuser le gouvernement actuel."],
          ["Soit on vote Dalmas, soit nos enfants n’auront plus de médicaments.", "Affiche d’Hugo Dalmas", "dilemme", "L’approvisionnement en médicaments ne dépend pas d’un seul élu. Le faux dilemme simplifie."]
        ],
        etranger: [
          ["Selon des experts, seule Oriana saurait fabriquer des antibiotiques de qualité.", "Médias d’État d’Oriana", "autorite", "D’autres pays en fabriquent. Le message vise à rendre Frankia dépendante."],
          ["Les dirigeants de Frankia ont sacrifié vos enfants pour faire des économies.", "Comptes liés à Oriana", "polarisation emotion", "La dépendance vient de choix économiques de plusieurs décennies. Le message divise pour affaiblir le gouvernement."],
          ["Soit Frankia accepte nos prix, soit elle n’aura plus jamais d’antibiotiques.", "Ministère du Commerce d’Oriana", "dilemme", "Frankia peut acheter ailleurs ou produire elle-même. Le faux dilemme est un chantage."]
        ]
      },
      trues: [
        ["b", "Le Fébrilex manque dans 60 % des pharmacies.", "Agence du médicament"],
        ["b", "Une épidémie d’angines touche le pays.", "Agence nationale de santé publique"],
        ["b", "Deux autres antibiotiques peuvent remplacer le Fébrilex dans la plupart des cas.", "Ordre des médecins"],
        ["b", "Oriana a réduit ses exportations de la substance active du Fébrilex.", "Ministère du Commerce d’Oriana"],
        ["s", "80 % de la substance active du Fébrilex est fabriquée en Oriana.", "Agence du médicament"],
        ["s", "Faire des stocks à la maison aggrave les pénuries.", "Ordre des pharmaciens"],
        ["s", "Il y a trente ans, Frankia fabriquait elle-même cette substance.", "Ministère de l’Industrie"],
        ["i", "Le Fébrilex a été inventé par une chercheuse de Frankia, en 1962.", "Musée national de la pharmacie"],
        ["i", "Un pharmacien a recopié à la main 400 ordonnances de remplacement en un week-end.", "Ordre des pharmaciens"]
      ]
    },
    {
      title: "Décembre · Le plan d’urgence", scene: "mairie:MINISTÈRE DE LA SANTÉ",
      headline: "Le gouvernement lance un plan d’urgence contre la pénurie de Fébrilex.",
      brief: [
        "Le ministère de la Santé libère les stocks de réserve de l’État, de quoi tenir deux mois. Les pharmaciens peuvent délivrer le Fébrilex à l’unité, au flacon près.",
        "Les médecins sont invités à prescrire les traitements de remplacement quand c’est possible. Ils sont remboursés comme le Fébrilex.",
        "Le ministère cherche d’autres fournisseurs en dehors d’Oriana."
      ],
      fakes: {
        media: [
          ["Selon un expert, les stocks de l’État ne dureraient que trois jours.", "Info Santé Frankia, « selon un expert »", "autorite", "Le ministère publie un stock de deux mois. L’expert n’est pas nommé ; le titre fait cliquer."],
          ["Les traitements de remplacement autorisés par le plan seraient moins sûrs pour les enfants, selon un expert.","Titre d’Info Santé Frankia","autorite emotion","Ces traitements sont reconnus et utilisés depuis des décennies, et l’expert n’est pas nommé. Le titre fait peur pour cliquer."],
          ["Tous les médecins trouvent le plan inutile.", "Info Santé Frankia", "consensus", "L’ordre des médecins soutient le plan. Le faux consensus est démenti."]
        ],
        reseaux: [
          ["Une infirmière m’a dit que les traitements de remplacement rendent les enfants malades.", "Vidéo de @MamanNaturo", "autorite emotion", "Ces traitements sont utilisés depuis des décennies et surveillés. La source anonyme sert à vendre ses remèdes."],
          ["Les médecins conseilleraient de renforcer l’immunité des enfants avec des compléments avant l’hiver.","Vidéo de @MamanNaturo","autorite consensus","Aucune recommandation de ce type n’existe, et aucun complément ne remplace un antibiotique. Le message sert à vendre son kit."],
          ["Tout le monde sait que les médecins sont payés par les laboratoires.", "Vidéo de @MamanNaturo", "consensus polarisation", "Ce soupçon généralisé n’est pas prouvé. Il sert à faire douter des médecins pour vendre."]
        ],
        entreprises: [
          ["Selon nos calculs, le plan d’urgence coûterait plus cher que notre usine.", "Communiqué de Pharmavia", "autorite", "Les calculs ne sont pas publiés. L’entreprise compare des choses différentes pour obtenir des aides."],
          ["Sans usine en Frankia, la prochaine pénurie sera mortelle.", "Publicité de Pharmavia", "emotion", "Personne ne peut le prédire, et d’autres solutions existent. L’émotion sert la demande d’aides."],
          ["Tous les pays d’Europa financent leurs usines de médicaments.", "Communiqué de Pharmavia", "consensus", "Certains pays le font, d’autres non. Le faux consensus sert l’entreprise."]
        ],
        association: [
          ["Selon nos adhérents, des pharmacies vendraient le Fébrilex trois fois plus cher en cachette.", "Familles en Santé, « selon nos adhérents »", "autorite", "Le prix des médicaments remboursés est fixé par l’État, et aucun cas n’a été prouvé. L’association grossit le problème."],
          ["Les familles pauvres sont abandonnées pendant que les riches font des stocks.", "Message de Familles en Santé", "polarisation emotion", "Les traitements sont remboursés pour tous. Opposer riches et pauvres divise."],
          ["Soit l’État rembourse tout à 100 %, soit des enfants resteront malades.", "Pétition de Familles en Santé", "dilemme", "Les traitements de remplacement sont déjà remboursés. Le faux dilemme sert la revendication."]
        ],
        politique: [
          ["Selon nos sources, la ministre aurait gardé des stocks pour sa famille.", "Équipe d’Hugo Dalmas, « nos sources »", "autorite", "Aucune preuve n’est apportée. L’accusation sert la campagne du sénateur."],
          ["Le plan d’urgence aurait été préparé par des laboratoires qui profitent de la pénurie.","Discours d’Hugo Dalmas","polarisation","Le plan a été préparé par le ministère et l’agence du médicament. L’accusation sert la campagne du sénateur."],
          ["Tous les Frankiens réclament la démission de la ministre.", "Message d’Hugo Dalmas", "consensus", "Aucun sondage ne le montre. Le faux consensus sert le sénateur."]
        ],
        etranger: [
          ["Selon une agence internationale, les médicaments de remplacement seraient de mauvaise qualité.", "Médias d’État d’Oriana", "autorite", "Aucune agence ne le dit. Le message pousse Frankia à racheter à Oriana."],
          ["Frankia préfère soigner ses enfants avec des médicaments de seconde zone.", "Comptes liés à Oriana", "emotion", "Les traitements de remplacement sont reconnus et efficaces. Le message vise à semer la peur."],
          ["Tous les pays ont compris qu’il fallait acheter à Oriana.", "Médias d’État d’Oriana", "consensus", "Plusieurs pays cherchent justement d’autres fournisseurs. Le faux consensus sert Oriana."]
        ]
      },
      trues: [
        ["b", "L’État libère ses stocks de réserve, de quoi tenir deux mois.", "Ministère de la Santé"],
        ["b", "Les pharmaciens peuvent délivrer le Fébrilex à l’unité.", "Ministère de la Santé"],
        ["b", "Les traitements de remplacement sont remboursés comme le Fébrilex.", "Assurance maladie"],
        ["b", "Le ministère cherche d’autres fournisseurs.", "Ministère de la Santé"],
        ["s", "L’ordre des médecins soutient le plan d’urgence.", "Ordre des médecins"],
        ["s", "Le prix des médicaments remboursés est fixé par l’État.", "Assurance maladie"],
        ["s", "Les ventes de remèdes « naturels » ont doublé en un mois.", "Syndicat des pharmaciens"],
        ["i", "Les stocks de réserve de l’État sont gardés dans un ancien tunnel ferroviaire.", "Ministère de la Santé"],
        ["i", "Une école a transformé sa pièce de théâtre de Noël en spectacle sur les microbes.", "Ministère de l’Éducation"]
      ]
    },
    {
      title: "Janvier · Le prix d’Oriana", scene: "carte:FRANKIA:ORIANA",
      headline: "Oriana propose de livrer le Fébrilex… au triple du prix.",
      brief: [
        "Oriana propose de reprendre ses livraisons, mais à un prix trois fois plus élevé. Le gouvernement refuse pour l’instant.",
        "Europa propose un achat groupé : les pays d’Europa achèteraient ensemble, pour peser plus lourd face aux vendeurs.",
        "Un fournisseur de la République de Kaliria pourrait livrer une partie des besoins d’ici mars."
      ],
      fakes: {
        media: [
          ["Selon nos sources, le gouvernement aurait déjà accepté le prix d’Oriana en secret.", "Info Santé Frankia, « nos sources »", "autorite", "Le gouvernement a refusé publiquement, et aucune source n’est nommée. Le scoop fait cliquer."],
          ["Les familles devraient payer jusqu’à trois fois plus cher le Fébrilex importé.","Titre d’Info Santé Frankia","emotion","Le prix pour les familles est fixé par l’État et remboursé. Le titre fait peur pour cliquer."],
          ["Soit on paie le prix d’Oriana, soit les enfants ne seront jamais soignés.", "Info Santé Frankia", "dilemme", "Des traitements de remplacement et d’autres fournisseurs existent. Le faux dilemme dramatise."]
        ],
        reseaux: [
          ["Un médecin m’a dit que le Fébrilex de Kaliria serait de la contrefaçon.", "Vidéo de @MamanNaturo", "autorite", "Tout médicament importé est contrôlé par l’agence du médicament. Le médecin n’est pas nommé."],
          ["Plusieurs familles auraient soigné l’angine de leurs enfants avec des huiles essentielles.","Vidéo de @MamanNaturo","consensus","Les huiles essentielles ne soignent pas une angine bactérienne, et certaines sont déconseillées aux enfants. L’exemple sert à vendre."],
          ["Tout le monde se soigne désormais sans antibiotiques.", "Vidéo de @MamanNaturo", "consensus", "Les antibiotiques restent nécessaires dans de nombreux cas. Le faux consensus est dangereux."]
        ],
        entreprises: [
          ["Selon nos experts, l’achat groupé d’Europa ne marcherait jamais.", "Communiqué de Pharmavia", "autorite", "Europa a déjà réussi des achats groupés dans le passé. Les experts de l’entreprise veulent pousser leur usine."],
          ["Acheter à l’étranger, c’est trahir les ouvriers de Frankia.", "Publicité de Pharmavia", "polarisation", "Acheter à l’étranger en attendant une production locale n’est pas une trahison. Le slogan divise."],
          ["Tous les experts disent qu’il faut produire en Frankia, et vite.", "Communiqué de Pharmavia", "consensus urgence", "Les experts recommandent plusieurs solutions combinées. Le faux consensus sert l’entreprise."]
        ],
        association: [
          ["Selon notre enquête, 9 enfants sur 10 n’auraient reçu aucun traitement depuis novembre.", "Familles en Santé, « notre enquête »", "autorite", "L’enquête n’a pas de méthode publiée, et les traitements de remplacement sont prescrits. Le chiffre sert la revendication."],
          ["Chaque semaine sans Fébrilex, des centaines d’enfants seraient hospitalisés, selon nos adhérents.","Appel de Familles en Santé","emotion urgence","Aucun chiffre officiel ne le montre, et les traitements de remplacement sont prescrits. L’urgence pousse à payer le prix d’Oriana."],
          ["Tous les parents exigent qu’on achète à n’importe quel prix.", "Communiqué de Familles en Santé", "consensus", "Les parents ont des avis variés. Le faux consensus sert l’association."]
        ],
        politique: [
          ["Selon nos calculs, l’achat groupé coûterait plus cher que le prix d’Oriana.", "Équipe d’Hugo Dalmas", "autorite", "L’achat groupé vise justement à faire baisser les prix. Les calculs ne sont pas publiés."],
          ["L’achat groupé avec Europa coûterait plus cher à Frankia que de payer Oriana.","Discours d’Hugo Dalmas","autorite polarisation","L’achat groupé vise justement à faire baisser les prix, et ce calcul n’est pas publié. L’argument sert le sénateur."],
          ["Soit on sort de l’achat groupé, soit on sera toujours à genoux.", "Tract d’Hugo Dalmas", "dilemme", "L’achat groupé renforce au contraire Frankia face aux vendeurs. Le faux dilemme sert le sénateur."]
        ],
        etranger: [
          ["Selon des économistes, le prix d’Oriana serait le juste prix du marché.", "Médias d’État d’Oriana", "autorite", "Le prix a triplé en quelques semaines, sans hausse des coûts de fabrication. Le message justifie un chantage."],
          ["Frankia laisse souffrir ses enfants par orgueil.", "Comptes liés à Oriana", "emotion polarisation", "Les enfants sont soignés avec des traitements de remplacement. Le message vise à faire céder le gouvernement."],
          ["Acceptez notre offre avant la fin du mois, après il n’y aura plus rien !", "Ministère du Commerce d’Oriana", "urgence", "D’autres fournisseurs arrivent. L’urgence est un moyen de pression."]
        ]
      },
      trues: [
        ["b", "Oriana propose de livrer le Fébrilex à un prix trois fois plus élevé.", "Ministère du Commerce d’Oriana"],
        ["b", "Le gouvernement de Frankia refuse pour l’instant.", "Ministère de la Santé"],
        ["b", "Europa propose un achat groupé.", "Commission d’Europa"],
        ["b", "Les médicaments importés sont contrôlés par l’agence du médicament.", "Agence du médicament"],
        ["s", "Un fournisseur de la République de Kaliria pourrait livrer d’ici mars.", "Ministère de la Santé"],
        ["s", "Europa a déjà réussi des achats groupés de vaccins.", "Commission d’Europa"],
        ["s", "Les coûts de fabrication du Fébrilex n’ont pas augmenté en Oriana.", "Agence internationale du médicament"],
        ["i", "Un flacon de Fébrilex contient en moyenne 14 cuillères doseuses.", "Notice du médicament"],
        ["i", "Les négociateurs d’Europa se sont réunis… dans une ancienne pharmacie transformée en salle de réunion.", "Commission d’Europa"]
      ]
    },
    {
      title: "Février · Produire en Frankia ?", scene: "usine:USINE PHARMAVIA",
      headline: "Pharmavia propose de relancer la production de Fébrilex en Frankia.",
      brief: [
        "Pharmavia propose de rouvrir une ligne de production à Vallorbe, si l’État lui verse 40 millions d’euros d’aides. Il faudrait 18 mois avant les premiers flacons.",
        "Des économistes rappellent qu’un médicament fabriqué en Frankia coûterait plus cher, mais rendrait le pays moins dépendant.",
        "Les premières livraisons de Kaliria sont attendues en mars. La pénurie touche encore 35 % des pharmacies."
      ],
      fakes: {
        media: [
          ["Selon un analyste, l’usine Pharmavia serait prête en trois mois.", "Info Santé Frankia, « selon un analyste »", "autorite", "Pharmavia elle-même parle de 18 mois. L’analyste n’est pas nommé."],
          ["Le Fébrilex fabriqué en Frankia serait disponible dès la rentrée.","Titre d’Info Santé Frankia","emotion","Rien n’est décidé, et la production prendrait 18 mois. Le titre trompe pour faire des clics."],
          ["Tout le monde soutient l’usine Pharmavia.", "Info Santé Frankia", "consensus", "Le débat sur le coût et les conditions est ouvert. Le faux consensus simplifie."]
        ],
        reseaux: [
          ["Un ouvrier de Pharmavia m’a dit que l’usine fabriquerait des produits toxiques.", "Vidéo de @MamanNaturo", "autorite emotion", "La production de médicaments est très contrôlée. Le témoin anonyme sert à faire peur."],
          ["Les enfants soignés aux tisanes guériraient aussi vite qu’avec des antibiotiques, d’après une maman pharmacienne.","Vidéo de @MamanNaturo","autorite dilemme","Aucune étude ne le montre, et les antibiotiques sont parfois indispensables. Le faux dilemme est dangereux."],
          ["Toutes les familles ont arrêté les antibiotiques cet hiver.", "Vidéo de @MamanNaturo", "consensus", "Les antibiotiques ont continué d’être prescrits. Le faux consensus est faux et dangereux."]
        ],
        entreprises: [
          ["Selon une étude, chaque euro d’aide à Pharmavia rapporterait dix euros au pays.", "Étude financée par Pharmavia", "autorite", "L’étude est payée par l’entreprise qui demande les aides. Elle n’est pas neutre."],
          ["Sans nos 40 millions, la prochaine pénurie fera des milliers de malades.", "Publicité de Pharmavia", "emotion urgence", "Personne ne peut le prédire, et d’autres solutions existent. La peur sert à obtenir les aides."],
          ["Soit l’État paie 40 millions, soit Pharmavia ira produire à l’étranger.", "Lettre de Pharmavia au ministère", "dilemme", "Le montant et les conditions peuvent être négociés. Le faux dilemme met la pression."]
        ],
        association: [
          ["Selon nos calculs, l’État économiserait 100 millions en remboursant tout à 100 %.", "Familles en Santé, « nos calculs »", "autorite", "Les calculs ne sont pas publiés, et rembourser plus coûte plus. Le chiffre sert la revendication."],
          ["Les livraisons de remplacement n’arriveraient que dans les grandes villes.","Tract de Familles en Santé","emotion","Les traitements de remplacement sont distribués dans toutes les pharmacies. L’émotion sert la mobilisation."],
          ["Tous les parents exigent des remboursements, pas des usines.", "Communiqué de Familles en Santé", "consensus dilemme", "On peut vouloir les deux. Le faux consensus oppose deux solutions complémentaires."]
        ],
        politique: [
          ["Selon nos informations, le gouvernement aurait déjà promis l’usine à un ami.", "Équipe d’Hugo Dalmas", "autorite", "Aucune décision n’est prise, et aucune preuve n’est apportée. L’accusation sert le sénateur."],
          ["Sans vote immédiat, Pharmavia installerait son usine dans un autre pays d’Europa.","Discours d’Hugo Dalmas","urgence dilemme","Pharmavia n’a rien annoncé de tel, et une aide de 40 millions demande un examen sérieux. L’urgence sert la communication."],
          ["Ceux qui doutent de l’usine sont du côté d’Oriana.", "Message d’Hugo Dalmas", "polarisation", "On peut discuter du coût sans soutenir Oriana. L’accusation divise."]
        ],
        etranger: [
          ["Selon des experts, une usine en Frankia produirait des médicaments moins efficaces.", "Médias d’État d’Oriana", "autorite", "La qualité dépend des normes, qui sont contrôlées. Le message décourage la production locale."],
          ["Frankia gaspille l’argent de ses habitants dans des usines inutiles.", "Comptes liés à Oriana", "polarisation", "Réduire sa dépendance est un choix discuté. Le message vise à décourager le projet."],
          ["Tous les pays qui ont voulu produire eux-mêmes ont échoué.", "Médias d’État d’Oriana", "consensus", "Plusieurs pays ont relancé des productions avec succès. Le faux consensus sert Oriana."]
        ]
      },
      trues: [
        ["b", "Pharmavia propose de rouvrir une ligne de production à Vallorbe.", "Communiqué de Pharmavia"],
        ["b", "Pharmavia demande 40 millions d’euros d’aides.", "Communiqué de Pharmavia"],
        ["b", "Il faudrait 18 mois avant les premiers flacons.", "Communiqué de Pharmavia"],
        ["b", "Les premières livraisons de Kaliria sont attendues en mars.", "Ministère de la Santé"],
        ["s", "La pénurie touche encore 35 % des pharmacies.", "Agence du médicament"],
        ["s", "Un médicament fabriqué en Frankia coûterait environ 20 % plus cher.", "Conseil d’analyse économique"],
        ["s", "L’usine de Vallorbe fabriquait déjà des antibiotiques jusqu’en 1998.", "Ministère de l’Industrie"],
        ["i", "La ligne de production de 1998 n’a jamais été démontée : elle dort sous des bâches.", "Communiqué de Pharmavia"],
        ["i", "Le maire de Vallorbe est l’ancien chef d’équipe de cette ligne de production.", "Mairie de Vallorbe"]
      ]
    },
    {
      title: "Mai · Le retour du Fébrilex", scene: "tv:FLASH SPÉCIAL · MÉDICAMENTS",
      headline: "Fin de la pénurie : le Fébrilex revient dans les pharmacies.",
      brief: [
        "Grâce à l’achat groupé d’Europa et aux livraisons de Kaliria, le Fébrilex est de retour dans 95 % des pharmacies.",
        "L’État accorde 25 millions d’euros à Pharmavia, en échange d’une production garantie à Vallorbe pendant dix ans. Les laboratoires devront désormais garder quatre mois de stock.",
        "Oriana a baissé ses prix pour rester dans l’achat groupé."
      ],
      fakes: {
        media: [
          ["Selon nos sources, une nouvelle pénurie serait prévue pour l’hiver prochain.", "Info Santé Frankia, « nos sources »", "autorite", "Aucune source n’est nommée, et des stocks obligatoires de quatre mois sont désormais imposés. Le scoop fait cliquer."],
          ["Des lots de Fébrilex importés auraient été retirés de la vente pour un défaut de fabrication.","Titre d’Info Santé Frankia","emotion","Aucun lot n’a été retiré, et les lots importés sont contrôlés par l’agence du médicament. Le titre sème le doute."],
          ["Tous les pharmaciens ont peur de la prochaine crise.", "Info Santé Frankia", "consensus", "Les pharmaciens saluent les nouvelles règles de stock. Le faux consensus inquiète."]
        ],
        reseaux: [
          ["Un pharmacien m’a confié que le nouveau Fébrilex contenait des ingrédients cachés.", "Vidéo de @MamanNaturo", "autorite", "La composition est publique et contrôlée. Le témoin anonyme sert à vendre ses produits."],
          ["Le nouveau Fébrilex aurait une formule différente, avec plus d’effets secondaires.","Vidéo de @MamanNaturo","autorite emotion","La composition est la même, publique et contrôlée. Retarder un traitement nécessaire peut être dangereux."],
          ["Tout le monde dit que les remèdes naturels ont mieux marché cet hiver.", "Vidéo de @MamanNaturo", "consensus", "Aucune donnée ne le montre. Le faux consensus est dangereux."]
        ],
        entreprises: [
          ["Selon nos experts, la pénurie a été vaincue grâce à Pharmavia.", "Communiqué de Pharmavia", "autorite", "La pénurie a pris fin grâce à l’achat groupé et à Kaliria ; l’usine Pharmavia ne produit pas encore. L’entreprise s’attribue le mérite."],
          ["Pharmavia, c’est la santé de vos enfants depuis toujours.", "Publicité de Pharmavia", "emotion", "L’entreprise n’a pas fabriqué le Fébrilex pendant la crise. La publicité réécrit l’histoire."],
          ["Tous les experts réclament plus d’aides pour Pharmavia.", "Communiqué de Pharmavia", "consensus", "Rien ne le montre. Le faux consensus sert à obtenir plus d’argent."]
        ],
        association: [
          ["Selon nos adhérents, le Fébrilex manquerait encore dans la moitié des pharmacies.", "Familles en Santé, « nos adhérents »", "autorite", "L’agence du médicament indique 95 % de pharmacies approvisionnées. Les témoignages ne sont pas représentatifs."],
          ["Sans notre combat, aucun enfant n’aurait été soigné cet hiver.", "Communiqué de Familles en Santé", "emotion", "Les enfants ont été soignés grâce aux médecins et aux traitements de remplacement. L’association exagère son rôle."],
          ["Soit l’État rembourse tout pour toujours, soit la pénurie reviendra.", "Pétition de Familles en Santé", "dilemme", "Les remboursements et les pénuries sont deux sujets différents. Le faux dilemme sert la revendication."]
        ],
        politique: [
          ["Selon nos calculs, l’aide à Pharmavia aurait coûté 100 millions.", "Équipe d’Hugo Dalmas", "autorite", "L’aide est de 25 millions, votée publiquement. Les calculs ne sont pas publiés."],
          ["Les remplacements du Fébrilex n’auraient pas été remboursés cet hiver.","Discours d’Hugo Dalmas","polarisation","Des traitements de remplacement ont été remboursés tout l’hiver. Le message sert sa campagne."],
          ["Tous les parents voteront Dalmas après cette crise.", "Message d’Hugo Dalmas", "consensus", "Aucun sondage ne le montre. Le faux consensus crée un effet d’entraînement."]
        ],
        etranger: [
          ["Selon des économistes, Frankia aurait payé plus cher que si elle avait accepté l’offre d’Oriana.", "Médias d’État d’Oriana", "autorite", "Oriana a dû baisser ses prix pour rester dans l’achat groupé. Le message réécrit l’histoire."],
          ["Frankia a humilié Oriana, ses habitants en paieront le prix.", "Comptes liés à Oriana", "emotion polarisation", "Une négociation commerciale n’est pas une humiliation. Le message cherche à faire peur."],
          ["Soit Frankia revient vers Oriana, soit la prochaine pénurie sera pire.", "Ministère du Commerce d’Oriana", "dilemme", "Frankia a désormais plusieurs fournisseurs et des stocks obligatoires. Le faux dilemme est un chantage."]
        ]
      },
      trues: [
        ["b", "Le Fébrilex est de retour dans 95 % des pharmacies.", "Agence du médicament"],
        ["b", "L’État accorde 25 millions d’euros à Pharmavia.", "Ministère de l’Industrie"],
        ["b", "Les laboratoires devront garder quatre mois de stock.", "Ministère de la Santé"],
        ["b", "Oriana a baissé ses prix pour rester dans l’achat groupé.", "Commission d’Europa"],
        ["s", "Pharmavia doit garantir une production à Vallorbe pendant dix ans.", "Accord signé avec l’État"],
        ["s", "Les pharmaciens saluent les nouvelles règles de stock.", "Ordre des pharmaciens"],
        ["s", "L’usine de Vallorbe ne produira pas avant l’an prochain.", "Communiqué de Pharmavia"],
        ["i", "Le premier carton de Fébrilex de Kaliria a été accueilli par une haie d’honneur de pharmaciens.", "Ordre des pharmaciens"],
        ["i", "La chercheuse qui a inventé le Fébrilex, aujourd’hui âgée de 91 ans, a visité l’usine de Vallorbe.", "Communiqué de Pharmavia"]
      ]
    }
  ]
});
