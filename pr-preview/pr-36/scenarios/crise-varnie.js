/* Module Souveraineté nationale · Guerre
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "crise-varnie", module: "souverainete", theme: "guerre",
  title: "La guerre de Varnie",
  resume: "Un pays voisin d’Europa est envahi : la guerre de l’information arrive jusqu’ici.",
  pitch: "L’armée de la République de Kord envahit la Varnie, un petit pays aux portes d’Europa. Frankia n’est pas en guerre, mais la guerre de l’information, elle, arrive jusque dans les salons.",
  actors: {
    media: "Frankia Soir, journal du groupe d’armement Arméo",
    reseaux: "@TémoinDuFront, compte anonyme qui publie des « images du front »",
    entreprises: "Agrinord, géant du commerce de blé",
    association: "Solidarité Varnie, association d’aide aux réfugiés",
    etranger: "République de Kord, le pays agresseur",
    politique: "Romain Sallès, chef du parti Paix d’abord"
  },
  interests: {
    media: "Faire augmenter les commandes d’armes du groupe Arméo",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Faire monter le prix du blé pour vendre plus cher",
    association: "Récolter un maximum de dons",
    etranger: "Faire renoncer Frankia à aider la Varnie",
    politique: "Gagner des voix en promettant de rester à l’écart"
  },
  end: "carte:VARNIE:KORD",
  refs: [
    ["Point de situation du ministère des Armées","Frankia n’est ni attaquée ni menacée directement. Aucune troupe de Kord n’est signalée près de ses frontières."],
    ["Les chiffres de l’accueil","Frankia accueille 40 000 réfugiés varniens. Chacun est enregistré à son arrivée dans un centre d’accueil de l’État."],
    ["Le marché du blé","Le blocage des ports de Varnie a fait monter le prix du blé. Frankia produit plus de blé qu’elle n’en consomme ; le prix du pain dépend aussi de l’énergie et des salaires."],
    ["La Varnie en bref","La Varnie compte 9 millions d’habitants. Sa capitale est Varna, et sa monnaie le florin varnien."],
    ["Le Conseil des Nations","Le Conseil des Nations réunit 40 pays et siège à Genève depuis 1946."]
  ],
  rounds: [
    {
      title: "Jour 1 · L’invasion", scene: "frontiere:FRONTIÈRE VARNIE",
      headline: "L’armée de Kord franchit la frontière de la Varnie.",
      brief: [
        "À l’aube, l’armée de la République de Kord entre en Varnie, un pays de 9 millions d’habitants voisin d’Europa. Kord parle d’une « opération de protection ».",
        "Europa et Frankia condamnent l’invasion. La Varnie demande de l’aide. Frankia n’est pas en guerre et n’envoie pas de soldats.",
        "La Varnie est un grand producteur de blé. Ses ports sont fermés."
      ],
      fakes: {
        media: [
          ["Selon un général, l’armée de Frankia ne tiendrait pas trois jours face à Kord.", "Frankia Soir, « un général »", "autorite emotion", "Le général n’est pas nommé, et Frankia n’est pas attaquée. La peur sert à réclamer plus d’armes, que vend le propriétaire du journal."],
          ["Il faut doubler le budget militaire avant la fin de la semaine !", "Éditorial de Frankia Soir", "urgence", "Un budget se décide au Parlement, après débat. L’urgence sert les intérêts d’Arméo."],
          ["Tous les experts disent que Kord attaquera Frankia ensuite.", "Frankia Soir", "consensus emotion", "Les experts sont partagés et aucun signe ne le montre. Le faux consensus fait peur."]
        ],
        reseaux: [
          ["Vidéo exclusive : des chars de Kord aperçus à la frontière de Frankia !", "@TémoinDuFront", "emotion", "La vidéo date d’un exercice d’il y a deux ans, dans un autre pays. Une image sortie de son contexte fait le buzz."],
          ["Faites des réserves MAINTENANT, la guerre arrive chez nous ce soir ! Partagez !", "@TémoinDuFront", "urgence emotion", "Frankia n’est pas attaquée. La panique fait partager et gagner des abonnés."],
          ["Des millions de personnes fuient déjà Frankia.", "@TémoinDuFront", "consensus", "Personne ne fuit Frankia. L’info inventée fait réagir."]
        ],
        entreprises: [
          ["Le prix du pain doublerait dès la semaine prochaine, selon nos analystes.", "Communiqué d’Agrinord", "autorite", "Le blé a monté de 15 %, mais le pain dépend aussi d’autres coûts. Annoncer un doublement justifie des hausses."],
          ["Achetez vos stocks de farine tant qu’il en reste !", "Publicité d’Agrinord", "urgence", "Les stocks de blé de Frankia sont suffisants. L’urgence fait acheter et monter les prix."],
          ["Tous les boulangers ont déjà augmenté leurs prix.", "Communiqué d’Agrinord", "consensus", "La plupart n’ont pas changé leurs prix. Le faux consensus prépare les hausses."]
        ],
        association: [
          ["Selon nos bénévoles, dix millions de Varniens seraient déjà sur les routes.", "Solidarité Varnie, « selon nos bénévoles »", "autorite", "La Varnie compte 9 millions d’habitants, et l’exode commence à peine. Le chiffre gonflé vise à collecter plus de dons."],
          ["Chaque minute sans votre don, un enfant varnien meurt de froid !", "Appel aux dons de Solidarité Varnie", "emotion urgence", "Aucun chiffre ne permet de le dire. L’émotion et l’urgence poussent à donner sans réfléchir."],
          ["Tous les Frankiens ont déjà donné, sauf vous.", "Publicité de Solidarité Varnie", "consensus", "Rien ne le montre. Le faux consensus culpabilise pour faire donner."]
        ],
        etranger: [
          ["Selon des observateurs neutres, la Varnie aurait attaqué Kord en premier.", "Télévision d’État de Kord", "autorite", "Aucun observateur indépendant ne le confirme, et ce sont les troupes de Kord qui ont franchi la frontière. Kord inverse les rôles."],
          ["La Varnie est dirigée par des extrémistes qui menacent toute la région.", "Comptes liés à Kord", "polarisation emotion", "Le gouvernement de la Varnie a été élu. Diaboliser l’adversaire sert à justifier l’invasion."],
          ["Soit Frankia reste neutre, soit elle sera entraînée dans une guerre mondiale.", "Comptes liés à Kord", "dilemme emotion", "Aider un pays agressé n’entraîne pas forcément une guerre mondiale. Le faux dilemme vise à décourager l’aide."]
        ],
        politique: [
          ["Selon un diplomate, aider la Varnie ferait de Frankia une cible.", "Romain Sallès, « un diplomate »", "autorite", "Le diplomate n’est pas nommé. La peur sert le programme du parti."],
          ["Il faut déclarer la neutralité de Frankia aujourd’hui même !", "Discours de Romain Sallès", "urgence", "Une telle décision demande un débat. L’urgence sert sa campagne."],
          ["Soit on reste à l’écart, soit nos enfants iront mourir en Varnie.", "Tract de Paix d’abord", "dilemme emotion", "Aider ne veut pas dire envoyer des soldats. Le faux dilemme joue sur la peur des parents."]
        ]
      },
      trues: [
        ["b", "L’armée de Kord est entrée en Varnie.", "Conseil des Nations"],
        ["b", "Europa et Frankia condamnent l’invasion.", "Commission d’Europa"],
        ["b", "Frankia n’envoie pas de soldats en Varnie.", "Ministère de la Défense"],
        ["b", "La Varnie compte 9 millions d’habitants.", "Institut statistique de Varnie"],
        ["s", "Le prix du blé a augmenté de 15 % en une journée.", "Bourse des matières premières"],
        ["s", "Kord appelle l’invasion une « opération de protection ».", "Télévision d’État de Kord"],
        ["s", "Frankia Soir appartient au groupe d’armement Arméo.", "Registre des médias"],
        ["i", "Le président de la Varnie était comédien avant d’entrer en politique.", "Biographie officielle"],
        ["i", "La Varnie produit à elle seule assez de blé pour nourrir 400 millions de personnes.", "Organisation pour l’alimentation"]
      ]
    },
    {
      title: "Semaine 2 · Les réfugiés", scene: "mairie:CENTRE D’ACCUEIL",
      headline: "Deux millions de Varniens ont fui. Frankia en accueille 40 000.",
      brief: [
        "Deux millions de personnes, surtout des femmes et des enfants, ont fui la Varnie. Europa organise leur accueil.",
        "Frankia accueille 40 000 réfugiés. Des centres ouvrent dans plusieurs villes, et des milliers de familles proposent de les héberger.",
        "Kord affirme que ses troupes ne visent « aucun civil ». Des journalistes sur place montrent des quartiers bombardés."
      ],
      fakes: {
        media: [
          ["Selon un expert en sécurité, des espions de Kord se cacheraient parmi les réfugiés.", "Frankia Soir, « un expert en sécurité »", "autorite emotion", "Aucun cas n’est connu, et chaque réfugié est enregistré. La peur sert le discours sécuritaire du journal."],
          ["Il faut armer la police aux frontières dès maintenant !", "Éditorial de Frankia Soir", "urgence", "Les frontières de Frankia ne sont pas menacées. L’urgence sert à vendre du matériel."],
          ["Tout le monde réclame plus d’armes pour se protéger.", "Frankia Soir", "consensus", "Les sondages montrent des avis partagés. Le faux consensus sert Arméo."]
        ],
        reseaux: [
          ["Un réfugié aurait reçu une voiture de luxe de l’État.", "@TémoinDuFront", "emotion polarisation", "Aucune aide de ce type n’existe. L’info inventée provoque la colère et les partages."],
          ["Les centres d’accueil vont fermer demain, partagez pour les sauver !", "@TémoinDuFront", "urgence", "Aucune fermeture n’est prévue. L’urgence fait partager."],
          ["Toute la Varnie s’est vidée, il n’y reste plus personne.", "@TémoinDuFront", "consensus", "Deux millions ont fui sur neuf. L’exagération fait réagir."]
        ],
        entreprises: [
          ["Les réfugiés feraient monter le prix du pain, selon une étude.", "Étude d’Agrinord", "autorite polarisation", "C’est le blé bloqué dans les ports qui fait monter les prix, pas les réfugiés. Désigner un bouc émissaire protège Agrinord."],
          ["Achetez notre farine maintenant, les prix ne redescendront jamais.", "Publicité d’Agrinord", "urgence", "Les prix varient selon les récoltes et les ports. L’urgence pousse à acheter cher."],
          ["Tous les experts prévoient une famine en Europa.", "Communiqué d’Agrinord", "consensus emotion", "Europa a des réserves suffisantes. La peur fait grimper les prix."]
        ],
        association: [
          ["Selon nos équipes, les réfugiés en Frankia n’auraient reçu aucune aide de l’État.", "Solidarité Varnie, « selon nos équipes »", "autorite", "L’État a ouvert des centres et enregistre chaque réfugié. L’association minimise l’action publique pour mettre la sienne en avant."],
          ["Ceux qui ne donnent pas sont complices de la guerre.", "Message de Solidarité Varnie", "polarisation", "On peut aider autrement, ou ne pas pouvoir donner. Accuser divise et culpabilise."],
          ["Soit vous donnez aujourd’hui, soit des familles dormiront dehors ce soir.", "Appel aux dons de Solidarité Varnie", "dilemme urgence", "Les centres d’accueil hébergent les réfugiés. Le faux dilemme pousse à donner dans l’urgence."]
        ],
        etranger: [
          ["Les images de quartiers bombardés seraient des décors de cinéma, selon des spécialistes.", "Télévision d’État de Kord", "autorite", "Des journalistes de plusieurs pays ont filmé sur place. Nier les images protège l’image de Kord."],
          ["Les réfugiés vont prendre vos emplois et vos logements.", "Comptes liés à Kord", "polarisation emotion", "40 000 réfugiés, c’est très peu pour Frankia, et beaucoup veulent rentrer. Diviser l’opinion affaiblit le soutien à la Varnie."],
          ["Soit Frankia arrête d’accueillir, soit elle sera envahie de réfugiés.", "Comptes liés à Kord", "dilemme", "L’accueil est organisé et limité. Le faux dilemme cherche à faire peur."]
        ],
        politique: [
          ["Selon nos informations, le gouvernement prévoirait d’accueillir un million de réfugiés.", "Romain Sallès", "autorite", "Le gouvernement parle de 40 000 personnes. Gonfler le chiffre fait peur."],
          ["Fermons les frontières aujourd’hui, avant le chaos !", "Discours de Romain Sallès", "urgence emotion", "L’accueil se passe dans le calme. L’urgence sert sa campagne."],
          ["Les Frankiens en ont tous assez de payer pour cette guerre.", "Tract de Paix d’abord", "consensus", "Des milliers de familles proposent au contraire d’héberger des réfugiés. Le faux consensus est contredit."]
        ]
      },
      trues: [
        ["b", "Deux millions de personnes ont fui la Varnie.", "Agence des réfugiés"],
        ["b", "Frankia accueille 40 000 réfugiés.", "Ministère de l’Intérieur"],
        ["b", "Chaque réfugié est enregistré à son arrivée.", "Ministère de l’Intérieur"],
        ["b", "Des centres d’accueil ont ouvert dans plusieurs villes.", "Préfectures"],
        ["s", "Des milliers de familles de Frankia proposent d’héberger des réfugiés.", "Plateforme nationale d’hébergement"],
        ["s", "Des journalistes de plusieurs pays ont filmé des quartiers bombardés.", "Agences de presse"],
        ["s", "La plupart des réfugiés disent vouloir rentrer chez eux dès que possible.", "Agence des réfugiés"],
        ["i", "Un orchestre de réfugiés varniens a donné un concert dès sa première semaine en Frankia.", "Mairie de Lunelle"],
        ["i", "Une réfugiée de 92 ans a traversé la frontière à vélo avec son chat.", "Agence des réfugiés"]
      ]
    },
    {
      title: "Mois 2 · L’aide militaire", scene: "parlement:EUROPA · AIDE À LA VARNIE",
      headline: "Le Parlement de Frankia vote une aide militaire défensive à la Varnie.",
      brief: [
        "Le Parlement vote l’envoi de matériel défensif à la Varnie : systèmes antiaériens, gilets, matériel médical. Aucun soldat de Frankia n’est envoyé.",
        "Une partie du matériel sera commandée au groupe Arméo. Europa coordonne l’aide de ses membres.",
        "Kord menace de « conséquences » les pays qui aident la Varnie."
      ],
      fakes: {
        media: [
          ["Selon des militaires, l’aide votée serait ridicule et totalement inutile.", "Frankia Soir, « des militaires »", "autorite", "Les militaires cités ne sont pas nommés. Le journal réclame plus de commandes pour Arméo."],
          ["Chaque jour sans nouvelles armes, la Varnie recule : il faut commander plus, tout de suite !", "Éditorial de Frankia Soir", "urgence emotion", "L’aide est en cours de livraison. L’urgence sert les commandes d’Arméo."],
          ["Tous les pays d’Europa ont triplé leurs commandes d’armes.", "Frankia Soir", "consensus", "Les budgets ont augmenté, mais pas triplé. Le faux consensus pousse à acheter."]
        ],
        reseaux: [
          ["Des soldats de Frankia auraient été vus en Varnie, selon une vidéo.", "@TémoinDuFront", "autorite emotion", "La vidéo montre des volontaires d’une ONG médicale. L’info choc fait le buzz."],
          ["La guerre mondiale commence cette nuit, regardez avant suppression !", "@TémoinDuFront", "urgence", "Rien ne l’indique. « Avant suppression » pousse à cliquer."],
          ["Tout le monde en Frankia a reçu un ordre de mobilisation.", "@TémoinDuFront", "consensus emotion", "Aucune mobilisation n’existe. L’info inventée crée la panique."]
        ],
        entreprises: [
          ["L’aide militaire ferait exploser le prix du pain, selon nos économistes.", "Communiqué d’Agrinord", "autorite", "L’aide militaire n’a pas de lien avec le prix du blé. L’entreprise justifie ses hausses."],
          ["Stockez maintenant : avec cette aide, Kord bloquera tout le blé du monde !", "Publicité d’Agrinord", "urgence emotion", "Kord ne contrôle pas le blé du monde. L’urgence fait acheter."],
          ["Tous les agriculteurs approuvent nos prix actuels.", "Communiqué d’Agrinord", "consensus", "Plusieurs syndicats agricoles critiquent les marges d’Agrinord. Le faux consensus est contredit."]
        ],
        association: [
          ["Selon un responsable du Conseil des Nations, l’aide militaire aurait doublé le nombre de réfugiés.", "Solidarité Varnie, « selon un responsable »", "autorite", "Aucun responsable ne l’a dit, et celui qui est cité n’a pas de nom. L’association veut que l’argent aille à l’aide humanitaire plutôt qu’aux armes."],
          ["Chaque euro donné aux armes est un euro volé aux enfants réfugiés.", "Affiche de Solidarité Varnie", "emotion polarisation", "Les budgets de l’aide militaire et de l’aide humanitaire sont séparés. Le slogan oppose deux aides pour attirer les dons."],
          ["Tous les humanitaires du monde condamnent l’aide militaire.", "Communiqué de Solidarité Varnie", "consensus", "Les ONG ont des avis différents. Le faux consensus sert la cause de l’association."]
        ],
        etranger: [
          ["Selon des experts, l’aide de Frankia finirait vendue au marché noir.", "Télévision d’État de Kord", "autorite", "Le matériel est suivi par des contrôleurs d’Europa. Le doute vise à faire arrêter l’aide."],
          ["Vos impôts paient la guerre des autres pendant que vos hôpitaux manquent de tout.", "Comptes liés à Kord", "polarisation emotion", "L’aide représente une petite part du budget. Opposer aide et hôpitaux divise l’opinion."],
          ["Soit Frankia arrête l’aide, soit elle subira les conséquences.", "Ministère des Affaires étrangères de Kord", "dilemme", "La menace vise à faire peur. Céder à un chantage n’est pas la seule option."]
        ],
        politique: [
          ["Selon nos calculs, l’aide coûterait 1 000 € à chaque famille.", "Romain Sallès", "autorite", "Le coût réel est d’environ 20 € par habitant. Gonfler le chiffre sert le parti."],
          ["Il faut arrêter l’aide avant que Kord nous attaque !", "Discours de Romain Sallès", "urgence emotion", "Aucune attaque de Kord contre Frankia n’est signalée. La peur sert sa campagne."],
          ["Soit la paix avec Paix d’abord, soit la guerre avec les autres partis.", "Tract de Paix d’abord", "dilemme", "Les autres partis ne veulent pas la guerre. Le faux dilemme caricature les adversaires."]
        ]
      },
      trues: [
        ["b", "Le Parlement a voté une aide militaire défensive à la Varnie.", "Assemblée nationale"],
        ["b", "Aucun soldat de Frankia n’est envoyé en Varnie.", "Ministère de la Défense"],
        ["b", "Europa coordonne l’aide de ses membres.", "Commission d’Europa"],
        ["b", "Kord menace de « conséquences » les pays qui aident la Varnie.", "Ministère des Affaires étrangères de Kord"],
        ["s", "Une partie du matériel est commandée au groupe Arméo.", "Ministère de la Défense"],
        ["s", "L’aide coûte environ 20 € par habitant de Frankia.", "Cour des comptes"],
        ["s", "Des contrôleurs d’Europa suivent le matériel livré.", "Commission d’Europa"],
        ["i", "Le vote a eu lieu à 3 h du matin après 19 heures de débat.", "Assemblée nationale"],
        ["i", "Des tricoteuses de Frankia ont envoyé 30 000 bonnets aux soldats varniens.", "Croix-Rouge"]
      ]
    },
    {
      title: "Mois 4 · Le blé bloqué", scene: "champs:PRIX DU BLÉ",
      headline: "Ports de Varnie bloqués : le prix du blé a augmenté de 40 %.",
      brief: [
        "Les ports de Varnie restent bloqués par la marine de Kord. Le prix mondial du blé a augmenté de 40 % depuis le début de la guerre.",
        "En Frankia, le prix de la baguette a augmenté de 6 centimes en moyenne. Agrinord annonce des bénéfices record.",
        "Un accord sur un « couloir du blé » est en négociation au Conseil des Nations."
      ],
      fakes: {
        media: [
          ["Selon des stratèges, seule une flotte armée pourrait débloquer les ports.", "Frankia Soir, « des stratèges »", "autorite", "Un accord diplomatique est en négociation. Le journal pousse vers une solution qui rapporterait à Arméo."],
          ["Famine en vue : il faut réarmer avant que tout manque !", "Une de Frankia Soir", "urgence emotion", "Frankia produit du blé et n’est pas menacée de famine. La peur sert le réarmement."],
          ["Tous les experts s’accordent : la diplomatie a échoué.", "Frankia Soir", "consensus", "Les négociations continuent au Conseil des Nations. Le faux consensus sert la solution militaire."]
        ],
        reseaux: [
          ["La baguette coûterait 5 € la semaine prochaine, selon un boulanger.", "@TémoinDuFront", "autorite emotion", "La hausse moyenne est de 6 centimes. Le chiffre absurde fait réagir."],
          ["Videz les supermarchés avant la pénurie ! Partagez !", "@TémoinDuFront", "urgence", "Aucune pénurie n’existe. L’appel crée la ruée qu’il annonce."],
          ["Tout le monde fait déjà son pain avec de la farine de criquets.", "@TémoinDuFront", "consensus", "C’est inventé. L’info absurde fait le buzz."]
        ],
        entreprises: [
          ["Les prix resteront hauts pendant dix ans, selon nos experts.", "Communiqué d’Agrinord", "autorite", "Les experts de l’entreprise ne sont pas neutres. Annoncer des prix durables justifie les marges."],
          ["Sans Agrinord, Frankia n’aurait plus de pain.", "Publicité d’Agrinord", "emotion dilemme", "Les agriculteurs de Frankia produisent le blé, Agrinord le revend. L’entreprise exagère son rôle."],
          ["Tous les pays ont accepté de payer le blé plus cher.", "Communiqué d’Agrinord", "consensus", "Plusieurs pays limitent les prix ou aident les ménages. Le faux consensus justifie les hausses."]
        ],
        association: [
          ["Selon nos experts, la famine tuerait déjà des millions de personnes à cause du blé bloqué.", "Solidarité Varnie, « selon nos experts »", "autorite emotion", "L’Organisation pour l’alimentation parle de hausse des prix, pas de millions de morts. Les experts ne sont pas nommés."],
          ["Donnez avant la fin de la semaine, sinon notre convoi de blé ne partira jamais !", "Appel aux dons de Solidarité Varnie", "urgence", "Aucun convoi de l’association n’est prévu, et les ports sont bloqués. L’urgence sert la collecte."],
          ["Soit vous nous aidez, soit vous laissez mourir la Varnie.", "Publicité de Solidarité Varnie", "dilemme emotion", "Beaucoup d’acteurs aident la Varnie. Le faux dilemme culpabilise pour faire donner."]
        ],
        etranger: [
          ["Selon des économistes, ce sont les sanctions contre Kord qui font monter le blé.", "Télévision d’État de Kord", "autorite", "C’est le blocus des ports de Varnie par Kord qui fait monter les prix. Kord retourne la responsabilité."],
          ["Les pays pauvres vont mourir de faim à cause de l’égoïsme d’Europa.", "Comptes liés à Kord", "polarisation emotion", "C’est le blocus de Kord qui bloque le blé. Accuser Europa sert à diviser."],
          ["Soit le monde lève les sanctions, soit il n’aura plus de blé.", "Ministère des Affaires étrangères de Kord", "dilemme", "Un couloir du blé est en négociation. Le faux dilemme sert de chantage."]
        ],
        politique: [
          ["Selon une étude, l’aide à la Varnie aurait fait monter le prix du pain.", "Romain Sallès", "autorite", "C’est le blocus des ports qui fait monter le blé. Lier les deux sert le parti."],
          ["Il faut arrêter de soutenir la Varnie avant que les Frankiens aient faim !", "Discours de Romain Sallès", "urgence emotion", "Les Frankiens ne sont pas menacés de faim. La peur sert sa campagne."],
          ["Tous les boulangers soutiennent Paix d’abord.", "Page de Paix d’abord", "consensus", "La fédération des boulangers n’a soutenu aucun parti. Le faux consensus gonfle son poids."]
        ]
      },
      trues: [
        ["b", "Les ports de Varnie sont bloqués par la marine de Kord.", "Conseil des Nations"],
        ["b", "Le prix mondial du blé a augmenté de 40 %.", "Bourse des matières premières"],
        ["b", "La baguette a augmenté de 6 centimes en moyenne en Frankia.", "Institut statistique de Frankia"],
        ["b", "Un « couloir du blé » est en négociation.", "Conseil des Nations"],
        ["s", "Agrinord annonce des bénéfices record.", "Résultats d’Agrinord"],
        ["s", "Plusieurs pays aident les ménages pour compenser la hausse des prix.", "Organisation pour l’alimentation"],
        ["s", "Frankia produit plus de blé qu’elle n’en consomme.", "Ministère de l’Agriculture"],
        ["i", "Des cargos de blé attendent au large depuis quatre mois avec leurs équipages à bord.", "Organisation maritime"],
        ["i", "Un agriculteur varnien a semé ses champs en gilet pare-balles.", "Agences de presse"]
      ]
    },
    {
      title: "Mois 8 · Le cessez-le-feu", scene: "carte:VARNIE:KORD",
      headline: "Cessez-le-feu entre Kord et la Varnie. Le couloir du blé est ouvert.",
      brief: [
        "Après des mois de combats, Kord et la Varnie signent un cessez-le-feu sous l’égide du Conseil des Nations. Les négociations de paix commencent.",
        "Le couloir du blé est ouvert : les premiers cargos quittent les ports de Varnie. Le prix du blé baisse de 20 %.",
        "Une partie des réfugiés commence à rentrer. Frankia participera à la reconstruction."
      ],
      fakes: {
        media: [
          ["Selon des généraux, le cessez-le-feu ne tiendra pas un mois.", "Frankia Soir, « des généraux »", "autorite", "Personne ne peut le savoir, et les généraux ne sont pas nommés. Le journal entretient la demande d’armes."],
          ["Il faut réarmer plus que jamais, avant que Kord frappe de nouveau !", "Éditorial de Frankia Soir", "urgence", "Le cessez-le-feu vient d’être signé. L’urgence sert les ventes d’Arméo."],
          ["Tout le monde sait que la paix est impossible avec Kord.", "Frankia Soir", "consensus", "Des négociations de paix ont commencé. Le faux consensus sert le réarmement."]
        ],
        reseaux: [
          ["Une vidéo prouverait que le cessez-le-feu est déjà rompu.", "@TémoinDuFront", "autorite emotion", "La vidéo date de trois mois. Une image sortie de son contexte fait le buzz."],
          ["La guerre reprend cette nuit, restez connectés !", "@TémoinDuFront", "urgence", "Rien ne l’indique. L’urgence garde les abonnés."],
          ["Tous les soldats de Kord ont déserté en même temps.", "@TémoinDuFront", "consensus", "C’est inventé. L’info spectaculaire fait partager."]
        ],
        entreprises: [
          ["Le prix du blé ne baissera pas avant des années, selon nos analystes.", "Communiqué d’Agrinord", "autorite", "Le prix a déjà baissé de 20 %. Les analystes de l’entreprise ne sont pas neutres."],
          ["Sans Agrinord, le couloir du blé n’aurait jamais ouvert.", "Publicité d’Agrinord", "emotion", "Le couloir a été négocié par le Conseil des Nations. L’entreprise s’attribue un rôle."],
          ["Tous les clients préfèrent garder les prix actuels par sécurité.", "Communiqué d’Agrinord", "consensus", "Personne ne veut payer plus cher. Le faux consensus justifie des prix hauts."]
        ],
        association: [
          ["Selon nos équipes, le cessez-le-feu serait déjà rompu partout.", "Solidarité Varnie, « selon nos équipes »", "autorite", "Le Conseil des Nations confirme que le cessez-le-feu tient. L’association entretient l’urgence pour garder les dons."],
          ["La paix ne change rien : sans vos dons, les réfugiés ne rentreront jamais chez eux !", "Appel aux dons de Solidarité Varnie", "emotion urgence", "Une partie des réfugiés commence déjà à rentrer. L’émotion sert à prolonger la collecte."],
          ["Tous les réfugiés remercient notre association, et elle seule.", "Communiqué de Solidarité Varnie", "consensus", "De nombreux acteurs ont aidé, État compris. L’association s’attribue tout le mérite pour attirer des dons."]
        ],
        etranger: [
          ["Selon des observateurs, Kord aurait remporté une victoire totale.", "Télévision d’État de Kord", "autorite", "Le cessez-le-feu est un compromis, et la Varnie existe toujours. Kord se présente en vainqueur pour son public."],
          ["Europa a abandonné la Varnie, comme elle vous abandonnera.", "Comptes liés à Kord", "polarisation emotion", "Europa participe à la reconstruction. La campagne vise à décourager la confiance."],
          ["Soit Europa lève toutes les sanctions, soit la guerre reprendra.", "Ministère des Affaires étrangères de Kord", "dilemme", "Les sanctions se négocient avec la paix. Le faux dilemme reste du chantage."]
        ],
        politique: [
          ["Selon nos informations, la paix a été obtenue malgré Frankia, pas grâce à elle.", "Romain Sallès", "autorite", "L’aide défensive a fait partie du rapport de forces. L’affirmation sert le parti."],
          ["Il faut retirer toute aide maintenant, la guerre est finie !", "Discours de Romain Sallès", "urgence", "Un cessez-le-feu n’est pas la paix, et la reconstruction commence. L’urgence sert sa campagne."],
          ["Tout le monde reconnaît que Paix d’abord avait raison.", "Page de Paix d’abord", "consensus", "Rien ne le montre. Le faux consensus réécrit l’histoire."]
        ]
      },
      trues: [
        ["b", "Kord et la Varnie ont signé un cessez-le-feu.", "Conseil des Nations"],
        ["b", "Les négociations de paix ont commencé.", "Conseil des Nations"],
        ["b", "Le couloir du blé est ouvert.", "Organisation maritime"],
        ["b", "Frankia participera à la reconstruction de la Varnie.", "Ministère des Affaires étrangères"],
        ["s", "Le prix du blé a baissé de 20 % depuis l’ouverture du couloir.", "Bourse des matières premières"],
        ["s", "Une partie des réfugiés commence à rentrer en Varnie.", "Agence des réfugiés"],
        ["s", "Les sanctions contre Kord seront discutées pendant les négociations.", "Commission d’Europa"],
        ["i", "Le premier cargo sorti du port s’appelle « Espoir ».", "Organisation maritime"],
        ["i", "Le cessez-le-feu a été signé dans une école, choisie parce qu’elle était à égale distance des deux capitales.", "Conseil des Nations"]
      ]
    }
  ]
});
