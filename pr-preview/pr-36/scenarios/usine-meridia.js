/* Module Démocratie nationale · Entreprises locales
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "usine-meridia", module: "democratie", theme: "entreprises",
  title: "Le plan social de Méridia",
  resume: "Une usine de batteries annonce 220 licenciements dans une ville qui vit d’elle.",
  pitch: "À Sorvelle, l’usine Méridia fabrique des batteries de vélos électriques et fait vivre toute la ville. Le jour où elle annonce 220 suppressions de postes, chacun se met à raconter sa propre histoire.",
  actors: {
    media: "La Voix de Sorvelle, journal du groupe industriel Kalto",
    reseaux: "@TotoSorvelle, influenceur local aux vidéos virales",
    entreprises: "Méridia, l’usine de batteries",
    association: "Les Amis de la Vallée, association écologiste",
    etranger: "Gazovia Industrie, conglomérat d’État de Gazovie",
    politique: "Marc Delaunay, député de la circonscription"
  },
  interests: {
    media: "Faire baisser le prix de l’usine pour que Kalto la rachète",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Faire accepter le plan social sans abîmer son image",
    association: "Faire fermer l’usine, jugée polluante",
    etranger: "Attirer la production de Méridia en Gazovie",
    politique: "Se faire réélire en jouant les sauveurs"
  },
  end: "usine:NOUVELLE LIGNE MÉRIDIA",
  refs: [
    ["Le plan social de Méridia","Le plan prévoit 220 départs sur 600, étalés sur un an. Ce n’est pas une fermeture."],
    ["Comptes de Méridia","Les commandes ont baissé de 30 % en deux ans. Les lignes de production ont été modernisées il y a quatre ans."],
    ["Qui choisit le repreneur ?","Le repreneur est choisi par Méridia et sa banque, après avis du gouvernement. Les élections n’y changent rien."],
    ["Sorvelle en bref","Sorvelle compte 14 000 habitants. Son équipe de rugby joue en deuxième division."],
    ["Le vélo électrique","Une batterie de vélo électrique pèse environ 3 kg et permet de rouler 60 à 100 km."]
  ],
  rounds: [
    {
      title: "Février · L’annonce", scene: "usine:USINE MÉRIDIA",
      headline: "Méridia annonce la suppression de 220 postes sur 600 à Sorvelle.",
      brief: [
        "L’usine Méridia fabrique des batteries pour vélos électriques. Ses ventes ont baissé de 30 % en un an, face à des batteries importées moins chères.",
        "La direction annonce un plan social : 220 postes supprimés sur 600. C’est le premier employeur de Sorvelle, une ville de 18 000 habitants.",
        "Les syndicats parlent d’un « coup de massue ». Le député Marc Delaunay promet de « tout faire » pour l’usine."
      ],
      fakes: {
        media: [
          ["Méridia serait au bord de la faillite et ne passerait pas l’été, selon des sources financières.", "La Voix de Sorvelle, « sources financières »", "autorite", "Les comptes publiés montrent une entreprise en difficulté, pas en faillite. Le journal appartient à Kalto, qui veut racheter l’usine à bas prix."],
          ["Les machines de Méridia sont des antiquités : plus personne n’en voudra, il faut vendre vite.", "Éditorial de La Voix de Sorvelle", "urgence", "Les lignes ont été modernisées il y a quatre ans. Pousser à vendre vite fait baisser le prix pour Kalto."],
          ["Tous les experts s’accordent : seule une reprise par Kalto peut sauver Sorvelle.", "La Voix de Sorvelle", "consensus dilemme", "Aucun expert n’est cité, et d’autres solutions existent. Le journal fait la promotion de son propre propriétaire."]
        ],
        reseaux: [
          ["La direction de Méridia aurait fêté l’annonce au restaurant le soir même.", "Story de @TotoSorvelle, « un serveur m’a dit »", "autorite emotion", "Aucune preuve, et le témoin est anonyme. La colère fait partager la vidéo."],
          ["L’usine ferme DEMAIN, tout le monde dehors ! Partagez avant que ça soit supprimé !", "Vidéo de @TotoSorvelle", "urgence emotion", "Le plan prévoit 220 départs étalés sur un an, pas une fermeture. L’urgence fait des vues."],
          ["Toute la ville va déménager : Sorvelle sera une ville fantôme dans six mois.", "Vidéo de @TotoSorvelle", "consensus emotion", "Rien ne le montre. Le scénario catastrophe attire l’attention et les abonnés."]
        ],
        entreprises: [
          ["Le plan social est imposé par une baisse des ventes de 60 %.", "Communiqué de Méridia", "autorite", "La baisse réelle est de 30 %. Doubler le chiffre rend le plan social plus acceptable."],
          ["Sans ce plan, les 600 salariés perdraient leur emploi dès cette année.", "Lettre de la direction aux salariés", "dilemme emotion", "D’autres options existent : chômage partiel, nouvelles productions. Ce faux dilemme fait accepter les suppressions."],
          ["Les salariés eux-mêmes comprennent et soutiennent le plan, d’après un sondage interne.", "Communiqué de Méridia", "consensus autorite", "Le sondage a été fait par la direction et les syndicats contestent. Un faux consensus protège l’image de l’entreprise."]
        ],
        association: [
          ["Selon un chimiste, les batteries Méridia polluent la nappe d’eau de toute la vallée.", "Les Amis de la Vallée, « selon un chimiste »", "autorite", "Le chimiste n’est pas nommé et les contrôles de l’eau sont bons. L’association profite du plan social pour pousser sa cause."],
          ["Les enfants de Sorvelle respirent des métaux lourds chaque jour : il faut fermer l’usine maintenant !", "Tract des Amis de la Vallée", "emotion urgence", "Les mesures de l’air ne montrent pas de pollution de ce type. La peur pour les enfants sert à réclamer la fermeture."],
          ["Tous les habitants de Sorvelle veulent que l’usine ferme.", "Pétition des Amis de la Vallée", "consensus", "La pétition compte quelques centaines de signatures, et beaucoup d’habitants vivent de l’usine. Le faux consensus sert la cause."]
        ],
        etranger: [
          ["Selon une étude, fabriquer des batteries en Frankia coûte trois fois plus cher qu’en Gazovie.", "Rapport d’un cabinet lié à Gazovia Industrie", "autorite", "Le cabinet est financé par Gazovia Industrie et l’écart réel est bien moindre. L’étude pousse à délocaliser."],
          ["Les syndicats de Frankia tuent l’industrie : chez nous, on travaille au lieu de faire grève.", "Comptes anonymes, partagés en masse", "polarisation", "Opposer les travailleurs des deux pays divise. Une campagne coordonnée prépare une délocalisation."],
          ["Soit Méridia part en Gazovie, soit elle disparaît : il n’y a pas d’autre chemin.", "Télévision d’État de Gazovie", "dilemme", "D’autres pistes existent, comme une reprise ou une nouvelle production. Le faux dilemme sert Gazovia Industrie."]
        ],
        politique: [
          ["Le député Delaunay a obtenu un rendez-vous d’urgence avec le ministre, selon son entourage.", "Entourage de Marc Delaunay", "autorite", "Le ministère n’a aucun rendez-vous prévu. Le député s’attribue une action pour paraître indispensable."],
          ["Sans Delaunay, Sorvelle perdrait 600 emplois dès la semaine prochaine !", "Tract de Marc Delaunay", "urgence emotion", "Le plan prévoit 220 départs étalés sur un an. La peur sert l’image du député sauveur."],
          ["Tous les maires de la région supplient Delaunay de prendre le dossier en main.", "Page de Marc Delaunay", "consensus", "Aucun maire ne s’est exprimé en ce sens. Le faux consensus gonfle son rôle."]
        ]
      },
      trues: [
        ["b", "Méridia emploie 600 personnes à Sorvelle.", "Registre des entreprises"],
        ["b", "Le plan social prévoit 220 suppressions de postes.", "Communiqué de Méridia"],
        ["b", "Les ventes de Méridia ont baissé de 30 % en un an.", "Comptes publiés de Méridia"],
        ["b", "Méridia est le premier employeur de Sorvelle.", "Chambre de commerce"],
        ["s", "La Voix de Sorvelle appartient au groupe industriel Kalto.", "Registre des médias"],
        ["s", "Les lignes de production de Méridia ont été modernisées il y a quatre ans.", "Rapport annuel de Méridia"],
        ["s", "Les batteries importées de Gazovie coûtent 25 % moins cher.", "Douanes de Frankia"],
        ["i", "Méridia a été fondée dans un garage par deux sœurs, il y a 40 ans.", "Histoire de l’entreprise"],
        ["i", "Une batterie Méridia a traversé le désert de Gazovie sur un vélo, en record mondial.", "Fédération du cyclisme"]
      ]
    },
    {
      title: "Mars · La grève", scene: "reunion:ASSEMBLÉE DES SALARIÉS",
      headline: "Grève à Méridia : les salariés bloquent l’usine depuis cinq jours.",
      brief: [
        "Les salariés votent la grève à 72 %. Ils réclament moins de suppressions de postes et un plan de formation.",
        "La production est à l’arrêt. La direction dit perdre 200 000 € par jour, les syndicats contestent ce chiffre.",
        "Des habitants apportent des repas aux grévistes. Une vidéo de la grève tourne sur les réseaux."
      ],
      fakes: {
        media: [
          ["Les grévistes auraient abîmé des machines, selon la direction.", "La Voix de Sorvelle, « selon la direction »", "autorite", "L’huissier n’a constaté aucun dégât. Le journal fait passer les salariés pour des casseurs, ce qui fait baisser la valeur de l’usine."],
          ["Chaque jour de grève rapproche la fermeture définitive : Sorvelle joue avec le feu.", "Éditorial de La Voix de Sorvelle", "urgence emotion", "Aucune fermeture n’est annoncée. La peur pousse à une vente rapide."],
          ["Toute la ville en a assez des grévistes, d’après les commerçants.", "Micro-trottoir de La Voix de Sorvelle", "consensus polarisation", "Les habitants apportent au contraire des repas aux grévistes. Opposer commerçants et ouvriers divise la ville."]
        ],
        reseaux: [
          ["La police arriverait cette nuit pour déloger les grévistes.", "Story de @TotoSorvelle", "urgence", "La préfecture n’a prévu aucune intervention. La rumeur fait réagir et partager."],
          ["Un gréviste s’est enchaîné à une machine depuis trois jours, sans manger !", "Vidéo de @TotoSorvelle", "emotion", "Personne n’est enchaîné, les grévistes se relaient. L’émotion fait des vues."],
          ["Des stars du pays entier sont venues soutenir la grève cette nuit.", "Montage de @TotoSorvelle", "consensus autorite", "Aucune célébrité n’est venue. Le montage invente un soutien pour faire le buzz."]
        ],
        entreprises: [
          ["La grève coûte 500 000 € par jour à l’usine.", "Communiqué de Méridia", "autorite", "La direction parlait elle-même de 200 000 €, et ce chiffre est contesté. Gonfler les pertes fait pression sur les grévistes."],
          ["Chaque jour de grève supprime dix emplois de plus.", "Lettre de la direction aux salariés", "emotion urgence", "Le plan social ne dépend pas de la durée de la grève. La menace sert à faire reprendre le travail."],
          ["Soit la grève s’arrête, soit c’est toute l’usine qui ferme.", "Direction de Méridia", "dilemme", "Les comptes ne montrent pas de risque de fermeture immédiate. Le faux dilemme fait céder."]
        ],
        association: [
          ["Les grévistes auraient découvert des fûts toxiques cachés dans l’usine.", "Les Amis de la Vallée, « d’après des salariés »", "autorite emotion", "L’inspection n’a trouvé aucun fût toxique. Les « salariés » ne sont pas nommés."],
          ["Les ouvriers défendent leur salaire, nous défendons la vie : choisissez votre camp.", "Banderole des Amis de la Vallée", "polarisation dilemme", "On peut défendre l’emploi et l’environnement. Opposer ouvriers et écologistes divise la ville."],
          ["La grève prouve que l’usine est finie : fermons-la pour de bon.", "Communiqué des Amis de la Vallée", "dilemme", "Une grève n’annonce pas la fin d’une usine. Le raisonnement saute aux conclusions pour servir la cause."]
        ],
        etranger: [
          ["Un rapport montre que les grèves font fuir tous les investisseurs étrangers de Frankia.", "« Observatoire de l’investissement » lié à Gazovie", "autorite", "Cet observatoire est financé par Gazovia Industrie et ne publie pas ses méthodes. Il prépare le terrain à une délocalisation."],
          ["En Frankia, les ouvriers font grève ; en Gazovie, ils travaillent. Les clients ont choisi.", "Comptes anonymes coordonnés", "polarisation", "Opposer les ouvriers des deux pays divise. La campagne vante la Gazovie comme lieu de production."],
          ["Soit Frankia accepte de produire en Gazovie, soit elle n’aura plus jamais de batteries.", "Télévision d’État de Gazovie", "dilemme", "D’autres pays et entreprises produisent des batteries. Le faux dilemme sert Gazovia Industrie."]
        ],
        politique: [
          ["Le député Delaunay a dormi avec les grévistes devant l’usine.", "Page de Marc Delaunay", "emotion", "Il est passé une heure, photo à l’appui, puis est reparti. Le récit héroïque sert sa réélection."],
          ["Si le gouvernement ne bouge pas cette semaine, ce sera trop tard pour Sorvelle !", "Discours de Marc Delaunay", "urgence", "Aucune échéance n’existe cette semaine. L’urgence le place au centre du jeu."],
          ["Tous les grévistes ont demandé que Delaunay négocie à leur place.", "Communiqué de Marc Delaunay", "consensus", "Les syndicats négocient eux-mêmes et n’ont rien demandé de tel. Le faux consensus gonfle son rôle."]
        ]
      },
      trues: [
        ["b", "Les salariés ont voté la grève à 72 %.", "Syndicats de Méridia"],
        ["b", "La production de l’usine est à l’arrêt.", "Direction de Méridia"],
        ["b", "Les grévistes demandent moins de suppressions et un plan de formation.", "Syndicats de Méridia"],
        ["b", "La direction estime perdre 200 000 € par jour.", "Communiqué de Méridia"],
        ["s", "Des habitants apportent chaque jour des repas aux grévistes.", "Mairie de Sorvelle"],
        ["s", "Un huissier n’a constaté aucun dégât dans l’usine.", "Constat d’huissier"],
        ["s", "La vidéo de la grève a été vue 400 000 fois.", "Statistiques publiques de la vidéo"],
        ["i", "La plus ancienne salariée de l’usine fait grève pour la première fois en 38 ans.", "Syndicats de Méridia"],
        ["i", "Le boulanger de Sorvelle a créé un « pain de la grève » qui se vend jusqu’en ville voisine.", "Chambre des métiers"]
      ]
    },
    {
      title: "Mai · Les repreneurs", scene: "carte:FRANKIA:GAZOVIE",
      headline: "Deux offres pour reprendre une partie de Méridia : Kalto et Gazovia Industrie.",
      brief: [
        "La grève s’est arrêtée après trois semaines. Méridia cherche un partenaire pour financer une nouvelle ligne de production.",
        "Deux offres arrivent. Kalto, groupe de Frankia, propose de reprendre l’usine en gardant 450 emplois. Gazovia Industrie propose plus d’argent, mais déplacerait la moitié de la production en Gazovie.",
        "Le gouvernement doit donner son avis, car les batteries sont jugées stratégiques."
      ],
      fakes: {
        media: [
          ["L’offre de Gazovia cacherait la fermeture totale de Sorvelle dans deux ans, selon un document confidentiel.", "La Voix de Sorvelle, « document confidentiel »", "autorite", "Le document n’est pas montré et l’offre publique ne le prévoit pas. Le journal discrédite le concurrent de son propriétaire Kalto."],
          ["Il faut choisir Kalto avant la fin du mois, sinon l’usine sera vendue à la découpe.", "Éditorial de La Voix de Sorvelle", "urgence dilemme", "Aucune échéance de ce type n’existe. L’urgence pousse vers l’offre de Kalto."],
          ["Tous les salariés ont déjà choisi Kalto.", "La Voix de Sorvelle", "consensus", "Les syndicats n’ont pas encore donné d’avis. Le faux consensus sert le propriétaire du journal."]
        ],
        reseaux: [
          ["Le patron de Kalto aurait été vu en train de visiter l’usine en cachette, la nuit.", "Story de @TotoSorvelle", "emotion", "La visite a eu lieu en plein jour avec les syndicats. Le mystère inventé fait des vues."],
          ["Méridia vendue à Gazovie ce soir ! C’est fini pour Sorvelle ! Partagez !", "Vidéo de @TotoSorvelle", "urgence emotion", "Aucune décision n’est prise et le gouvernement doit donner son avis. L’alerte fait partager."],
          ["Un milliardaire mystère va racheter l’usine et offrir une voiture à chaque salarié.", "Vidéo de @TotoSorvelle", "emotion", "Rien de tel n’existe. Une histoire extraordinaire attire les abonnés."]
        ],
        entreprises: [
          ["Les deux offres garantissent tous les emplois restants, selon la direction.", "Communiqué de Méridia", "autorite", "L’offre de Gazovia déplacerait la moitié de la production. La direction rassure pour protéger son image."],
          ["Les clients de Méridia ont tous signé pour soutenir la vente.", "Communiqué de Méridia", "consensus", "Aucun client ne s’est exprimé. Le faux consensus rend la vente plus présentable."],
          ["Soit on vend vite au plus offrant, soit on recommence un plan social.", "Direction de Méridia", "dilemme", "D’autres choix existent, comme une aide publique ou une offre mixte. Le faux dilemme justifie la décision."]
        ],
        association: [
          ["Kalto aurait déjà été condamné pour pollution dans trois pays, selon un rapport.", "Les Amis de la Vallée, « selon un rapport »", "autorite", "Le rapport n’est pas cité et aucune condamnation n’est connue. L’accusation vise à faire capoter la reprise."],
          ["Si un repreneur arrive, la vallée sera polluée pour cinquante ans !", "Tract des Amis de la Vallée", "emotion urgence", "Une reprise ne change pas les règles environnementales, contrôlées par l’État. La peur sert la cause de l’association."],
          ["Tous les scientifiques disent que les usines de batteries sont des bombes chimiques.", "Vidéo des Amis de la Vallée", "consensus emotion", "Les usines de batteries sont encadrées et contrôlées. « Tous les scientifiques » est un faux consensus."]
        ],
        etranger: [
          ["Les experts sont unanimes : l’offre de Gazovia est la seule réaliste.", "Communiqué de Gazovia Industrie", "consensus autorite", "Aucun expert indépendant n’est cité. Le faux consensus sert l’offre de Gazovie."],
          ["Refuser Gazovia, ce serait insulter tout un peuple ami de Frankia.", "Ambassade de Gazovie", "emotion polarisation", "Un choix industriel n’est pas une insulte à un peuple. L’émotion sert à faire pression sur le gouvernement."],
          ["Sans Gazovia, Frankia sera privée de batteries pendant dix ans.", "Télévision d’État de Gazovie", "dilemme emotion", "Kalto et d’autres fabricants existent. Ce faux dilemme exagère la dépendance."]
        ],
        politique: [
          ["Le député Delaunay a personnellement fait venir les deux repreneurs.", "Page de Marc Delaunay", "autorite", "Les offres ont été trouvées par une banque mandatée par Méridia. Le député s’attribue le mérite."],
          ["Il faut voter Delaunay pour que l’usine ne parte pas en Gazovie : vite, avant les législatives !", "Tract de Marc Delaunay", "urgence dilemme", "Le choix du repreneur ne dépend pas de l’élection. Le faux dilemme mélange les deux pour gagner des voix."],
          ["Toute la ville remercie Delaunay pour l’offre de Kalto.", "Page de Marc Delaunay", "consensus", "Rien ne le montre, et Delaunay n’est pas à l’origine de l’offre. Le faux consensus sert sa campagne."]
        ]
      },
      trues: [
        ["b", "La grève s’est arrêtée après trois semaines.", "Syndicats de Méridia"],
        ["b", "Kalto propose de reprendre l’usine en gardant 450 emplois.", "Offre publique de Kalto"],
        ["b", "Gazovia Industrie déplacerait la moitié de la production en Gazovie.", "Offre publique de Gazovia Industrie"],
        ["b", "Le gouvernement doit donner son avis sur la vente.", "Ministère de l’Industrie"],
        ["s", "Les batteries sont classées « production stratégique » en Frankia.", "Ministère de l’Industrie"],
        ["s", "Gazovia Industrie appartient à l’État de Gazovie.", "Registre officiel de Gazovie"],
        ["s", "Les offres ont été trouvées par une banque mandatée par Méridia.", "Communiqué de Méridia"],
        ["i", "L’offre de Gazovia est arrivée avec 200 pages, entièrement traduites en vers par erreur.", "Ministère de l’Industrie"],
        ["i", "Kalto avait déjà failli racheter Méridia il y a 20 ans, à un jour près.", "Archives de la presse économique"]
      ]
    },
    {
      title: "Juillet · L’accord", scene: "mairie:PRÉFECTURE · ACCORD",
      headline: "Accord trouvé : Kalto reprend Méridia, 90 postes supprimés au lieu de 220.",
      brief: [
        "Le gouvernement s’oppose à l’offre de Gazovia, jugée trop risquée pour une production stratégique. Kalto reprend l’usine.",
        "Après négociation, le plan social passe de 220 à 90 suppressions, avec des départs volontaires et des formations. La région verse une aide de 8 millions.",
        "Les législatives approchent. Le député Delaunay est candidat à sa réélection."
      ],
      fakes: {
        media: [
          ["Kalto aurait payé l’usine bien trop cher, selon des analystes.", "La Voix de Sorvelle, « selon des analystes »", "autorite", "Aucun analyste n’est cité et le prix n’est pas publié. Le journal de Kalto prépare une demande d’aides supplémentaires."],
          ["Kalto a sauvé Sorvelle d’une catastrophe certaine.", "Une de La Voix de Sorvelle", "emotion", "L’accord a été négocié par les syndicats, l’État et la région, pas par Kalto seul. Le journal fait l’éloge de son propriétaire."],
          ["Tout le monde reconnaît qu’il fallait vendre à Kalto dès le début.", "Éditorial de La Voix de Sorvelle", "consensus", "Personne ne le dit en dehors du journal. Le faux consensus réécrit l’histoire."]
        ],
        reseaux: [
          ["L’accord serait annulé dès la semaine prochaine.", "Story de @TotoSorvelle", "urgence", "L’accord est signé et validé par l’État. La rumeur fait réagir."],
          ["Les 90 salariés licenciés ont été tirés au sort dans un chapeau !", "Vidéo de @TotoSorvelle", "emotion", "Les départs sont volontaires et encadrés. L’histoire choquante fait des vues."],
          ["Tous les habitants de Sorvelle vont recevoir une prime de 1 000 €.", "Vidéo de @TotoSorvelle", "consensus", "Rien de tel n’est prévu. L’annonce fait partager la vidéo."]
        ],
        entreprises: [
          ["Le plan social n’aura finalement aucun départ contraint, garantit la direction.", "Communiqué de Méridia", "autorite", "Des départs contraints restent possibles si les volontaires manquent. La direction embellit l’accord."],
          ["Méridia a toujours été l’entreprise la plus sociale de la région.", "Publicité de Méridia", "emotion", "Le plan social initial prévoyait 220 suppressions. L’entreprise soigne son image."],
          ["Les syndicats remercient la direction pour sa générosité.", "Communiqué de Méridia", "consensus", "Les syndicats ont signé l’accord mais restent critiques. Le faux consensus protège l’image."]
        ],
        association: [
          ["Selon un expert, l’aide de 8 millions servira à polluer davantage.", "Les Amis de la Vallée, « selon un expert »", "autorite", "L’aide finance la formation et l’emploi. L’expert n’est pas nommé."],
          ["Chaque emploi sauvé à Méridia, c’est un enfant malade de plus.", "Affiche des Amis de la Vallée", "emotion polarisation", "Rien ne relie les emplois de l’usine à des maladies d’enfants. Le slogan choque pour diviser."],
          ["Toute la région exige la fermeture plutôt que cet accord.", "Communiqué des Amis de la Vallée", "consensus", "L’accord a été accueilli avec soulagement par une majorité d’habitants. Le faux consensus gonfle l’opposition."]
        ],
        etranger: [
          ["Selon une agence de notation, l’usine Kalto fera faillite d’ici deux ans.", "« Agence » liée à Gazovia Industrie", "autorite", "Cette agence n’est pas reconnue. Elle veut faire douter de la reprise par Kalto."],
          ["Le gouvernement a préféré ses amis de Kalto au détriment des ouvriers.", "Comptes anonymes coordonnés", "polarisation", "L’offre de Kalto gardait plus d’emplois. Dénigrer la décision sert la prochaine offre de Gazovie."],
          ["Soit Frankia revient vers Gazovia, soit Sorvelle fermera à la prochaine crise.", "Télévision d’État de Gazovie", "dilemme", "Rien ne lie l’avenir de Sorvelle à Gazovia. Le faux dilemme garde la porte ouverte à la délocalisation."]
        ],
        politique: [
          ["C’est Delaunay qui a obtenu les 8 millions de la région, selon son équipe.", "Équipe de Marc Delaunay", "autorite", "L’aide a été votée par le conseil régional, où Delaunay ne siège pas. Il s’attribue le mérite."],
          ["Sans Delaunay réélu, l’accord sera déchiré dès septembre !", "Tract de Marc Delaunay", "urgence dilemme", "L’accord est signé et ne dépend pas de l’élection. La peur sert sa campagne."],
          ["Les salariés de Méridia votent tous Delaunay.", "Page de Marc Delaunay", "consensus", "Le vote est secret et aucun sondage n’existe. Le faux consensus crée un effet d’entraînement."]
        ]
      },
      trues: [
        ["b", "Kalto reprend l’usine Méridia.", "Ministère de l’Industrie"],
        ["b", "Le plan social passe de 220 à 90 suppressions de postes.", "Accord signé à la préfecture"],
        ["b", "La région verse une aide de 8 millions d’euros.", "Conseil régional"],
        ["b", "Le député Delaunay est candidat à sa réélection.", "Préfecture"],
        ["s", "Le gouvernement s’est opposé à l’offre de Gazovia Industrie.", "Ministère de l’Industrie"],
        ["s", "Les départs se feront d’abord sur la base du volontariat.", "Accord signé à la préfecture"],
        ["s", "Le propriétaire de La Voix de Sorvelle est désormais aussi celui de Méridia.", "Registre des entreprises"],
        ["i", "La négociation finale a duré 31 heures sans interruption.", "Préfecture"],
        ["i", "L’accord a été signé avec le stylo de la fondatrice de Méridia, prêté par sa famille.", "Communiqué de Méridia"]
      ]
    },
    {
      title: "Décembre · La nouvelle ligne", scene: "usine:NOUVELLE LIGNE MÉRIDIA",
      headline: "Méridia ouvre une ligne de recyclage de batteries et embauche 40 personnes.",
      brief: [
        "Kalto investit dans une nouvelle ligne : le recyclage des vieilles batteries. Elle crée 40 emplois, en partie pour d’anciens salariés formés.",
        "Les ventes repartent légèrement. Delaunay a été réélu de justesse.",
        "Gazovia Industrie annonce construire sa propre usine de batteries en Gazovie."
      ],
      fakes: {
        media: [
          ["La nouvelle ligne de recyclage serait la plus moderne du monde, selon des ingénieurs.", "La Voix de Sorvelle, « selon des ingénieurs »", "autorite", "Aucun ingénieur n’est cité et rien ne permet de le dire. Le journal vante l’investissement de son propriétaire."],
          ["Sans Kalto, Sorvelle aurait disparu de la carte.", "Une de La Voix de Sorvelle", "emotion", "La ville a d’autres employeurs et l’accord est collectif. Le journal exagère le rôle de Kalto."],
          ["Tous les habitants veulent que Kalto rachète aussi l’usine voisine.", "La Voix de Sorvelle", "consensus", "Personne ne l’a demandé. Le faux consensus prépare un nouveau rachat."]
        ],
        reseaux: [
          ["Les batteries recyclées pourraient exploser, selon un ancien salarié.", "Story de @TotoSorvelle", "autorite emotion", "Le recyclage suit des normes de sécurité contrôlées. Un témoin anonyme fait peur pour faire des vues."],
          ["Kalto va tout fermer à Noël, c’est sûr à 100 % ! Partagez !", "Vidéo de @TotoSorvelle", "urgence", "Kalto vient d’investir et d’embaucher. L’urgence fait partager."],
          ["Toute la planète parle de Sorvelle et de ses batteries recyclées !", "Vidéo de @TotoSorvelle", "consensus", "Quelques médias régionaux en ont parlé. Gonfler la notoriété attire les abonnés."]
        ],
        entreprises: [
          ["La ligne de recyclage rendra l’usine 100 % écologique dès l’an prochain.", "Publicité de Méridia", "autorite", "Le recyclage ne concerne qu’une partie de la production. L’entreprise embellit son image."],
          ["Tous les anciens salariés ont retrouvé un emploi grâce à Méridia.", "Communiqué de Méridia", "consensus", "40 embauches ne couvrent pas les 90 départs. L’entreprise efface ceux qui cherchent encore."],
          ["Soit vous achetez des batteries Méridia, soit vous laissez mourir l’industrie de Frankia.", "Publicité de Méridia", "dilemme emotion", "Acheter ailleurs ne tue pas l’industrie. Ce faux dilemme culpabilise les clients."]
        ],
        association: [
          ["Le recyclage des batteries rejetterait des gaz toxiques, selon un ingénieur.", "Les Amis de la Vallée, « selon un ingénieur »", "autorite", "La ligne de recyclage suit des normes contrôlées, et l’ingénieur n’est pas nommé. L’association s’oppose par principe à l’usine."],
          ["La nouvelle ligne va transformer Sorvelle en décharge géante : réagissez avant Noël !", "Pétition des Amis de la Vallée", "urgence emotion", "La ligne recycle de vieilles batteries, elle ne stocke pas de déchets. L’urgence sert à remplir la pétition."],
          ["Soit on ferme l’usine, soit on accepte d’empoisonner nos enfants.", "Tract des Amis de la Vallée", "dilemme emotion", "D’autres choix existent : contrôles, normes, transparence. Le faux dilemme réduit le débat à la peur."]
        ],
        etranger: [
          ["Selon une étude, les batteries recyclées durent deux fois moins longtemps.", "Institut lié à Gazovia Industrie", "autorite", "Les tests publiés montrent des durées proches. L’étude dénigre le concurrent de la future usine de Gazovie."],
          ["Frankia jette l’argent public dans une usine condamnée pendant que ses habitants ont froid.", "Comptes anonymes coordonnés", "polarisation emotion", "L’aide est régionale et l’usine embauche. Opposer usine et habitants divise."],
          ["Bientôt, tout le monde achètera des batteries de Gazovie : c’est inévitable.", "Télévision d’État de Gazovie", "consensus", "Rien n’est inévitable sur un marché ouvert. Le faux consensus décourage la production locale."]
        ],
        politique: [
          ["Delaunay a été réélu grâce aux voix de tous les salariés de Méridia.", "Page de Marc Delaunay", "consensus", "Le vote est secret et personne ne peut le savoir. Le faux consensus renforce son image."],
          ["C’est le député qui a eu l’idée de la ligne de recyclage, selon son équipe.", "Équipe de Marc Delaunay", "autorite", "Le projet figurait dans le plan de Kalto dès le mois de mai. Le député s’attribue l’idée."],
          ["Sans Delaunay, la nouvelle ligne fermera dès son départ !", "Discours de Marc Delaunay", "dilemme emotion", "La ligne ne dépend pas du député. La peur entretient son image de sauveur."]
        ]
      },
      trues: [
        ["b", "Méridia ouvre une ligne de recyclage de batteries.", "Communiqué de Kalto"],
        ["b", "La nouvelle ligne crée 40 emplois.", "Communiqué de Kalto"],
        ["b", "Le député Delaunay a été réélu.", "Préfecture"],
        ["b", "Gazovia Industrie va construire sa propre usine en Gazovie.", "Annonce de Gazovia Industrie"],
        ["s", "Une partie des 40 embauches concerne d’anciens salariés formés.", "Agence pour l’emploi"],
        ["s", "Delaunay a été réélu avec seulement 312 voix d’avance.", "Préfecture"],
        ["s", "Le projet de recyclage figurait dans l’offre de Kalto dès le mois de mai.", "Offre publique de Kalto"],
        ["i", "La première batterie recyclée a servi à éclairer le sapin de Noël de la mairie.", "Mairie de Sorvelle"],
        ["i", "L’ancienne cheffe syndicale dirige désormais la nouvelle ligne de recyclage.", "Communiqué de Kalto"]
      ]
    }
  ]
});
