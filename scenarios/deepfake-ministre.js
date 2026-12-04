/* Module Souveraineté nationale · IA
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "deepfake-ministre", module: "souverainete", theme: "ia",
  title: "Le deepfake du ministre",
  resume: "Une fausse vidéo du ministre provoque la panique devant les banques.",
  pitch: "Un lundi à 7 h, une vidéo montre le ministre des Finances annoncer le blocage des comptes bancaires. Elle est fausse, fabriquée par une IA. Mais en deux heures, des files se forment devant les distributeurs.",
  actors: {
    media: "Le Réveil, site d’information qui vit des clics",
    reseaux: "@NeoTech, influenceur tech",
    entreprises: "Synthia, start-up qui crée des voix et des visages artificiels",
    association: "Liberté Numérique, association de défense des libertés en ligne",
    etranger: "Kord, via un groupe de pirates informatiques",
    politique: "Claire Vasseur, cheffe de l’opposition"
  },
  interests: {
    media: "Faire des clics pour vendre de la publicité",
    reseaux: "Vendre sa formation payante « détecter les deepfakes »",
    entreprises: "Éviter une loi qui encadrerait ses outils",
    association: "Empêcher toute loi qui encadre Internet",
    etranger: "Faire perdre confiance dans les banques et l’État de Frankia",
    politique: "Faire tomber le ministre des Finances"
  },
  end: "ecole:ATELIER ANTI-DEEPFAKE",
  rounds: [
    {
      title: "Lundi 7 h · La vidéo", scene: "tv:FLASH SPÉCIAL",
      headline: "Une vidéo du ministre des Finances annonce le blocage des comptes bancaires.",
      brief: [
        "Une vidéo circule : le ministre des Finances, Julien Marceau, annonce que les comptes de plus de 10 000 € seront bloqués dès mardi. Elle est vue 2 millions de fois en deux heures.",
        "Des files se forment devant les distributeurs de billets. Le ministère ne réagit pas encore : le ministre est en avion.",
        "Certains remarquent que le ministre ne cligne presque pas des yeux dans la vidéo."
      ],
      fakes: {
        media: [
          ["Selon un banquier, la vidéo serait authentique et le blocage déjà programmé.", "Le Réveil, « un banquier »", "autorite", "Le banquier n’est pas nommé et aucune banque ne confirme. Le scoop fait des clics."],
          ["Selon nos informations, plusieurs banques auraient déjà limité les retraits ce matin.","Titre du Réveil","autorite urgence","Aucune banque ne confirme, et la banque centrale dit que les banques sont solides. Le scoop non vérifié pousse à la panique, et à cliquer."],
          ["Tout le pays se rue sur les distributeurs.", "Le Réveil", "consensus emotion", "Des files se forment dans certaines villes, pas partout. L’exagération entretient la panique."]
        ],
        reseaux: [
          ["Mon analyse le prouve : la vidéo est 100 % réelle.", "Vidéo de @NeoTech", "autorite", "Il ne montre aucune analyse vérifiable. Se tromper vite attire quand même des vues."],
          ["Je l’ai analysée image par image : cette vidéo du ministre est authentique.","Vidéo de @NeoTech","autorite","Aucune analyse vérifiable n’est montrée, et la vidéo est un faux fabriqué par IA. Se poser en expert sert à vendre sa formation."],
          ["Tous les experts tech me demandent conseil sur cette vidéo.", "Vidéo de @NeoTech", "consensus", "Rien ne le montre. Se mettre en avant sert à vendre."]
        ],
        entreprises: [
          ["Selon nos ingénieurs, aucune IA au monde ne peut encore imiter un ministre aussi bien.", "Communiqué de Synthia", "autorite", "Les outils actuels, dont ceux de Synthia, le permettent. L’entreprise détourne l’attention de ses outils."],
          ["Interdire les IA de création serait une catastrophe pour tout le pays.", "Directeur de Synthia", "emotion dilemme", "Personne ne parle d’interdire, seulement d’encadrer. Le faux dilemme défend l’entreprise."],
          ["Tous les spécialistes disent que la vidéo est une vraie vidéo truquée à la main.", "Communiqué de Synthia", "consensus", "Les spécialistes parlent d’une vidéo générée par IA. Le faux consensus éloigne les soupçons."]
        ],
        association: [
          ["Selon un expert, aucune vidéo truquée ne peut tromper plus de quelques minutes.", "Liberté Numérique, « selon un expert »", "autorite", "La vidéo a été vue 2 millions de fois avant d’être démentie. L’association minimise le danger pour éviter une loi."],
          ["Le gouvernement préparerait un décret pour couper certains réseaux sociaux en cas de nouvelle vidéo.","Message de Liberté Numérique","emotion","Aucune mesure de ce type n’est prévue. La peur sert à mobiliser contre une future loi."],
          ["Tout le monde sait que les deepfakes ne trompent personne.", "Communiqué de Liberté Numérique", "consensus", "Des files se sont formées devant les distributeurs à cause de la vidéo. Le faux consensus minimise le problème."]
        ],
        etranger: [
          ["Selon des économistes, les banques de Frankia seraient déjà en faillite.", "Comptes liés à Kord", "autorite", "La banque centrale affirme que les banques sont solides. La fausse autorité aggrave la panique."],
          ["Les riches ont été prévenus la veille, vous non.", "Comptes liés à Kord", "polarisation emotion", "Rien ne le montre, la vidéo est fausse. Opposer riches et pauvres attise la colère."],
          ["Soit vous retirez tout maintenant, soit vous perdez tout demain.", "Comptes liés à Kord", "dilemme urgence", "Les comptes ne sont pas bloqués. Le faux dilemme provoque la ruée sur les banques."]
        ],
        politique: [
          ["Selon nos informations, le gouvernement préparait bien une mesure de ce type.", "Claire Vasseur, « selon nos informations »", "autorite", "Aucune mesure n’est prévue. L’ambiguïté sert à attaquer le ministre."],
          ["D’après un proche du ministère, l’annonce de la vidéo était bien à l’étude.","Message de Claire Vasseur","autorite","Aucune mesure de blocage n’existe ni n’est prévue. L’insinuation sert l’opposition."],
          ["Tous les Frankiens ont perdu confiance dans ce gouvernement.", "Message de Claire Vasseur", "consensus", "Aucun sondage ne le montre. Le faux consensus sert l’opposition."]
        ]
      },
      trues: [
        ["b", "La vidéo a été vue 2 millions de fois en deux heures.", "Agence nationale de cybersécurité"],
        ["b", "Le ministre des Finances s’appelle Julien Marceau.", "Gouvernement"],
        ["b", "Des files se sont formées devant certains distributeurs.", "Fédération des banques"],
        ["b", "Le ministre était en avion au moment de la diffusion.", "Ministère des Finances"],
        ["s", "Dans la vidéo, le ministre ne cligne presque pas des yeux.", "Analyse de l’ANCF"],
        ["s", "Le Réveil tire 95 % de ses revenus de la publicité.", "Registre des médias"],
        ["s", "Synthia vend un outil qui crée une vidéo à partir de quelques photos et d’un texte.", "Site de Synthia"],
        ["i", "Dans la vidéo, la cravate du ministre change de couleur pendant une seconde.", "Analyse de l’ANCF"],
        ["i", "La première vidéo truquée connue d’un dirigeant date de plus de 30 ans, faite sans IA.", "Archives de la télévision"]
      ]
    },
    {
      title: "Lundi 11 h · Le démenti", scene: "mairie:MINISTÈRE DES FINANCES",
      headline: "Le ministre dément : « Cette vidéo est un faux fabriqué par une IA. »",
      brief: [
        "À l’atterrissage, le ministre dément en direct : aucun compte ne sera bloqué. La banque centrale confirme que les banques sont solides.",
        "Des experts montrent les signes du trucage : yeux qui ne clignent pas, lèvres décalées, cravate qui change de couleur.",
        "Les retraits reviennent à la normale dans l’après-midi. L’ANCF ouvre une enquête."
      ],
      fakes: {
        media: [
          ["Selon un expert, c’est le démenti qui serait un deepfake.", "Le Réveil, « un expert »", "autorite", "Le ministre a parlé en direct devant des dizaines de journalistes. L’hypothèse choc fait des clics."],
          ["Des spécialistes s’interrogent : le démenti du ministre serait lui-même généré par IA.","Titre du Réveil","autorite","Le ministre a parlé en direct devant des dizaines de journalistes. Entretenir le doute fait cliquer."],
          ["Personne ne croit le démenti du ministre.", "Le Réveil", "consensus", "Les retraits sont revenus à la normale, signe que beaucoup l’ont cru. Le faux consensus fait des clics."]
        ],
        reseaux: [
          ["J’avais repéré le faux dès la première seconde, comme mes élèves.", "Vidéo de @NeoTech", "autorite", "Il affirmait le matin que la vidéo était réelle. Il réécrit l’histoire pour vendre sa formation."],
          ["Selon mes sources, un deuxième deepfake d’un autre ministre sortira cette semaine.","Vidéo de @NeoTech","urgence autorite","Aucune source n’est donnée, et rien ne l’annonce. L’urgence sert à vendre sa formation."],
          ["Tout le monde s’inscrit à ma formation après cette affaire.", "Vidéo de @NeoTech", "consensus", "Aucun chiffre ne le montre. Le faux consensus pousse à acheter."]
        ],
        entreprises: [
          ["La vidéo n’aurait pas pu être faite avec nos outils, selon nos tests.", "Communiqué de Synthia", "autorite", "Les tests sont faits par Synthia elle-même. Ils ne sont pas neutres."],
          ["Si on encadre l’IA, Frankia prendra dix ans de retard sur le monde.", "Directeur de Synthia", "emotion", "D’autres pays encadrent l’IA sans prendre de retard. La peur défend l’entreprise."],
          ["Soit l’IA reste libre, soit on retourne à l’âge de pierre.", "Directeur de Synthia", "dilemme", "Encadrer n’est pas interdire. Le faux dilemme caricature le débat."]
        ],
        association: [
          ["Selon nos juristes, le démenti du ministre serait illégal.", "Liberté Numérique, « selon nos juristes »", "autorite", "Un ministre peut démentir une fausse vidéo. Les juristes ne sont pas nommés."],
          ["Ceux qui veulent encadrer l’IA veulent surtout faire taire les citoyens.", "Message de Liberté Numérique", "polarisation", "Encadrer les deepfakes ne vise pas les opinions. Prêter de mauvaises intentions divise."],
          ["Soit Internet reste totalement libre, soit c’est la censure.", "Affiche de Liberté Numérique", "dilemme", "Entre liberté totale et censure, il y a l’étiquetage et la transparence. Le faux dilemme vise la future loi."]
        ],
        etranger: [
          ["Selon des analystes, la banque centrale cacherait de grosses pertes.", "Comptes liés à Kord", "autorite", "La banque centrale publie ses comptes. La fausse autorité entretient la méfiance."],
          ["L’État ment toujours : s’il dément, c’est que c’est vrai.", "Comptes liés à Kord", "polarisation", "Ce raisonnement rend toute vérification impossible. Il vise à détruire la confiance."],
          ["Tout le monde sait que les banques vont bloquer les comptes un jour.", "Comptes liés à Kord", "consensus", "Rien ne le montre. Le faux consensus nourrit la peur."]
        ],
        politique: [
          ["Selon nos sources, le ministère aurait réagi trois heures trop tard volontairement.", "Claire Vasseur, « nos sources »", "autorite", "Le ministre était en avion. L’accusation sans preuve sert l’opposition."],
          ["Selon un sondage, deux Frankiens sur trois ne croient pas au démenti du ministre.","Discours de Claire Vasseur","consensus","Aucun institut n’a publié ce sondage. Le faux consensus sert l’opposition."],
          ["Soit le ministre démissionne, soit le pays restera sans défense.", "Message de Claire Vasseur", "dilemme", "La défense contre les deepfakes ne dépend pas d’un seul ministre. Le faux dilemme vise sa démission."]
        ]
      },
      trues: [
        ["b", "Le ministre a démenti en direct.", "Ministère des Finances"],
        ["b", "La banque centrale affirme que les banques sont solides.", "Banque centrale de Frankia"],
        ["b", "L’ANCF a ouvert une enquête.", "Agence nationale de cybersécurité"],
        ["b", "Les retraits sont revenus à la normale dans l’après-midi.", "Fédération des banques"],
        ["s", "Dans la vidéo, les lèvres du ministre sont légèrement décalées avec le son.", "Analyse de l’ANCF"],
        ["s", "Le matin, @NeoTech avait affirmé que la vidéo était réelle.", "Archives de la vidéo de @NeoTech"],
        ["s", "Les retraits du lundi matin ont été trois fois plus élevés qu’un lundi normal.", "Fédération des banques"],
        ["i", "Le ministre a démenti en clignant des yeux exprès devant les caméras.", "Images du direct"],
        ["i", "Un enfant de 10 ans a remarqué la cravate qui change de couleur et l’a signalé à sa mère, journaliste.", "Témoignage publié"]
      ]
    },
    {
      title: "Semaine 2 · L’enquête", scene: "ecrans:#DEEPFAKE",
      headline: "L’ANCF remonte le deepfake jusqu’à un groupe de pirates lié à Kord.",
      brief: [
        "L’enquête montre que la vidéo a été fabriquée avec un outil de Synthia, accessible à tous pour 20 € par mois. L’outil n’ajoute aucune marque invisible indiquant que c’est de l’IA.",
        "La vidéo a d’abord été diffusée par 300 comptes liés à un groupe de pirates proche de l’État de Kord. Kord dément.",
        "Synthia reconnaît que son outil a été utilisé, mais refuse toute responsabilité."
      ],
      fakes: {
        media: [
          ["Selon nos informations, d’autres deepfakes du gouvernement seraient prêts à sortir.", "Le Réveil, « nos informations »", "autorite", "Aucune preuve n’est apportée. La menace fait des clics."],
          ["Une simple photo de profil suffirait désormais à fabriquer un deepfake de n’importe qui en une minute.","Titre du Réveil","emotion","Le risque existe, mais il faut en général bien plus d’images et de temps. L’exagération fait cliquer."],
          ["Tout le monde a désormais peur de publier des photos.", "Le Réveil", "consensus", "Rien ne le montre. Le faux consensus nourrit l’angoisse."]
        ],
        reseaux: [
          ["Selon mes sources, l’ANCF utiliserait elle-même Synthia.", "Vidéo de @NeoTech", "autorite", "Aucune preuve. L’info inventée fait réagir et vendre."],
          ["Les pirates auraient aussi volé les photos de milliers de comptes de Frankia.","Vidéo de @NeoTech","emotion urgence","L’ANCF n’a signalé aucun vol de ce type. La peur vend sa méthode de protection."],
          ["Tous les jeunes savent repérer un deepfake, sauf les vieux.", "Vidéo de @NeoTech", "polarisation consensus", "Tout le monde peut se faire avoir, à tout âge. Opposer jeunes et vieux divise."]
        ],
        entreprises: [
          ["Une marque invisible sur nos vidéos coûterait des milliards, selon nos ingénieurs.", "Communiqué de Synthia", "autorite", "D’autres entreprises le font déjà à faible coût. Les ingénieurs de Synthia défendent leur entreprise."],
          ["Ce n’est pas l’outil qui est coupable, c’est l’utilisateur : comme pour un couteau.", "Directeur de Synthia", "dilemme", "On peut poursuivre les fraudeurs et demander des garde-fous aux outils. Le faux dilemme évite toute règle."],
          ["Tous nos clients sont des artistes honnêtes.", "Communiqué de Synthia", "consensus", "L’outil est accessible à tous sans vérification. Le faux consensus est démenti par l’enquête."]
        ],
        association: [
          ["Selon nos experts, l’enquête de l’ANCF serait truquée pour justifier une loi.", "Liberté Numérique, « selon nos experts »", "autorite", "L’ANCF a publié ses preuves techniques. Les experts de l’association ne sont pas nommés."],
          ["La future loi obligerait chacun à faire vérifier ses photos avant de les publier.","Vidéo de Liberté Numérique","emotion","Aucun projet ne prévoit cela : le texte vise les contenus trompeurs créés par IA. L’exagération sert à mobiliser."],
          ["Tous les informaticiens refusent qu’on touche aux outils d’IA.", "Communiqué de Liberté Numérique", "consensus", "Beaucoup d’informaticiens soutiennent la marque invisible. Le faux consensus sert la cause."]
        ],
        etranger: [
          ["Selon des experts internationaux, le deepfake aurait été fabriqué par Frankia elle-même.", "Télévision d’État de Kord", "autorite", "Les traces techniques mènent à des comptes liés à Kord. L’accusation retournée sème le doute."],
          ["Votre gouvernement accuse les étrangers pour cacher son incompétence.", "Comptes liés à Kord", "polarisation", "L’enquête publie ses preuves techniques. Le message vise à discréditer l’État."],
          ["Soit vous croyez votre gouvernement, soit vous croyez les faits.", "Comptes liés à Kord", "dilemme", "Les faits publiés par l’ANCF sont vérifiables. Le faux dilemme oppose à tort État et vérité."]
        ],
        politique: [
          ["Selon nos sources, le ministre connaissait Synthia et l’aurait protégée.", "Claire Vasseur, « nos sources »", "autorite", "Aucune preuve n’est apportée. L’accusation vise le ministre."],
          ["L’ANCF aurait été prévenue d’une attaque une semaine avant la vidéo.","Discours de Claire Vasseur","polarisation","Rien ne le montre, et l’ANCF a remonté la piste en deux semaines. L’accusation sert l’opposition."],
          ["Tous les Frankiens réclament la démission du gouvernement.", "Message de Claire Vasseur", "consensus", "Aucun sondage ne le montre. Le faux consensus sert l’opposition."]
        ]
      },
      trues: [
        ["b", "La vidéo a été fabriquée avec un outil de Synthia.", "Agence nationale de cybersécurité"],
        ["b", "L’outil de Synthia coûte 20 € par mois.", "Site de Synthia"],
        ["b", "La vidéo a d’abord été diffusée par 300 comptes.", "Agence nationale de cybersécurité"],
        ["b", "Kord dément toute implication.", "Ministère des Affaires étrangères de Kord"],
        ["s", "Les 300 comptes sont liés à un groupe de pirates proche de l’État de Kord.", "Agence nationale de cybersécurité"],
        ["s", "L’outil de Synthia n’ajoute aucune marque invisible indiquant qu’une vidéo vient de l’IA.", "Agence nationale de cybersécurité"],
        ["s", "D’autres entreprises ajoutent déjà ce type de marque à leurs vidéos.", "Rapport de l’ANCF"],
        ["i", "Pour fabriquer la vidéo, les pirates ont utilisé seulement 12 photos et un discours public du ministre.", "Agence nationale de cybersécurité"],
        ["i", "Synthia avait créé son outil pour doubler des dessins animés.", "Histoire de l’entreprise"]
      ]
    },
    {
      title: "Mois 2 · La loi", scene: "parlement:ASSEMBLÉE NATIONALE",
      headline: "Les députés débattent d’une loi pour étiqueter les contenus créés par IA.",
      brief: [
        "Le projet de loi obligerait les outils d’IA à ajouter une marque invisible à leurs vidéos, et les réseaux à afficher « contenu généré par IA ».",
        "Faire un deepfake pour tromper le public deviendrait un délit. Les créations artistiques et humoristiques resteraient autorisées si elles sont signalées.",
        "Synthia mène une campagne contre la loi. Europa prépare un texte similaire."
      ],
      fakes: {
        media: [
          ["Selon un juriste, la loi interdirait toutes les parodies.", "Le Réveil, « un juriste »", "autorite", "Le texte autorise les parodies signalées. Le titre trompeur fait des clics."],
          ["La loi obligerait les humoristes à faire valider leurs vidéos par l’État.","Titre du Réveil","emotion","Le texte autorise les parodies, à condition de les signaler. Le titre trompeur fait des clics."],
          ["Tout le monde trouve cette loi liberticide.", "Le Réveil", "consensus", "Les sondages montrent une majorité favorable. Le faux consensus est démenti."]
        ],
        reseaux: [
          ["Selon un député, la loi obligerait chacun à acheter un détecteur de deepfakes.", "Vidéo de @NeoTech", "autorite", "Aucun article ne prévoit cela. L’info fausse prépare la vente de sa formation."],
          ["Avec la loi, chaque vidéo publiée devra être accompagnée d’un certificat payant.","Vidéo de @NeoTech","urgence","La loi demande seulement d’étiqueter les contenus créés par IA, gratuitement. L’info fausse prépare la vente de sa formation."],
          ["Tous les créateurs vont quitter Frankia à cause de la loi.", "Vidéo de @NeoTech", "consensus", "Rien ne le montre. Le faux consensus fait réagir."]
        ],
        entreprises: [
          ["Selon une étude, la loi détruirait 50 000 emplois.", "Étude financée par Synthia", "autorite", "L’étude est payée par Synthia. Le chiffre n’est pas vérifiable."],
          ["Soit on refuse la loi, soit Frankia laisse l’IA aux autres pays.", "Campagne de Synthia", "dilemme", "Europa prépare la même règle, et d’autres pays l’appliquent déjà. Le faux dilemme défend Synthia."],
          ["Tous les créateurs soutiennent Synthia contre la loi.", "Campagne de Synthia", "consensus", "Plusieurs collectifs d’artistes soutiennent la loi pour protéger leur image. Le faux consensus est contredit."]
        ],
        association: [
          ["Selon un juriste, la loi permettrait d’emprisonner les humoristes.", "Liberté Numérique, « selon un juriste »", "autorite", "Le texte autorise les parodies signalées. Le juriste n’est pas nommé."],
          ["Selon des juristes, la loi permettrait de supprimer n’importe quelle vidéo jugée gênante.","Appel de Liberté Numérique","autorite emotion","La loi vise les deepfakes trompeurs, pas les publications ordinaires, et les juristes ne sont pas nommés. La peur sert la mobilisation."],
          ["Tous les pays libres ont refusé ce type de loi.", "Communiqué de Liberté Numérique", "consensus", "Europa prépare la même règle et d’autres pays l’appliquent déjà. Le faux consensus est démenti."]
        ],
        etranger: [
          ["Selon des experts, la loi servirait à censurer l’opposition.", "Comptes liés à Kord", "autorite polarisation", "La loi vise les contenus trompeurs créés par IA, pas les opinions. L’accusation vise à diviser."],
          ["Bientôt, l’État décidera ce qui est vrai ou faux pour vous.", "Comptes liés à Kord", "emotion", "C’est un juge qui décide en cas de délit, pas le gouvernement. La peur décourage la régulation."],
          ["Soit la liberté totale, soit la dictature numérique.", "Comptes liés à Kord", "dilemme", "Une règle d’étiquetage n’est pas une dictature. Le faux dilemme caricature."]
        ],
        politique: [
          ["Selon nos calculs, la loi arriverait trop tard pour le prochain deepfake.", "Claire Vasseur", "autorite", "Le calcul n’est pas publié. L’argument sert à critiquer le gouvernement."],
          ["Le gouvernement voudrait faire voter la loi en procédure accélérée pour éviter le débat.","Discours de Claire Vasseur","polarisation","Le texte suit la procédure normale, avec débat dans les deux chambres. L’accusation sert l’opposition."],
          ["L’opposition a écrit toute la loi, le gouvernement n’a rien fait.", "Message de Claire Vasseur", "consensus", "Le texte est porté par le gouvernement, avec des amendements de tous les groupes. L’opposition s’attribue le mérite."]
        ]
      },
      trues: [
        ["b", "La loi obligerait les outils d’IA à marquer leurs vidéos.", "Projet de loi"],
        ["b", "Les réseaux devraient afficher « contenu généré par IA ».", "Projet de loi"],
        ["b", "Les parodies signalées resteraient autorisées.", "Projet de loi"],
        ["b", "Europa prépare un texte similaire.", "Commission d’Europa"],
        ["s", "Faire un deepfake pour tromper le public deviendrait un délit.", "Projet de loi"],
        ["s", "Plusieurs collectifs d’artistes soutiennent la loi pour protéger leur image.", "Collectifs d’artistes"],
        ["s", "Les sondages montrent une majorité favorable à la loi.", "Commission des sondages"],
        ["i", "Un député a lu son discours avec une voix d’IA… pour montrer qu’on ne voyait pas la différence.", "Assemblée nationale"],
        ["i", "Le texte a reçu plus de 1 200 amendements.", "Assemblée nationale"]
      ]
    },
    {
      title: "Mois 4 · L’atelier", scene: "ecole:ATELIER ANTI-DEEPFAKE",
      headline: "Loi adoptée. Un nouveau deepfake est repéré en vingt minutes.",
      brief: [
        "La loi est adoptée. Les écoles organisent des ateliers pour apprendre à repérer les deepfakes.",
        "Un nouveau deepfake, montrant cette fois la présidente, est repéré et étiqueté en vingt minutes. Il ne provoque aucune panique.",
        "Synthia ajoute une marque invisible à ses vidéos. Le ministre Marceau reste en poste."
      ],
      fakes: {
        media: [
          ["Selon un expert, la loi n’aurait servi à rien : le nouveau deepfake a trompé tout le monde.", "Le Réveil, « un expert »", "autorite", "Le deepfake a été repéré en vingt minutes. Le titre contredit les faits pour faire des clics."],
          ["Le nouveau deepfake aurait de nouveau provoqué des retraits massifs dans plusieurs villes.","Titre du Réveil","emotion","Le deepfake a été repéré en vingt minutes et aucune panique n’a eu lieu. Le titre contredit les faits pour faire de l’audience."],
          ["Tout le monde se moque des ateliers dans les écoles.", "Le Réveil", "consensus", "Les parents et les enseignants les jugent utiles, selon une enquête. Le faux consensus est démenti."]
        ],
        reseaux: [
          ["Selon mes tests, les ateliers des écoles ne marchent pas.", "Vidéo de @NeoTech", "autorite", "Ses « tests » ne sont pas publiés. Il dénigre la concurrence gratuite de sa formation payante."],
          ["Les outils gratuits de détection se trompent une fois sur deux, d’après mes tests.","Vidéo de @NeoTech","autorite","Ses tests ne sont pas publiés, et le deepfake a été repéré en vingt minutes. Il dénigre les outils gratuits pour vendre sa formation."],
          ["Tous les profs utilisent en secret ma méthode.", "Vidéo de @NeoTech", "consensus", "Les ateliers suivent un programme officiel. Le faux consensus gonfle son importance."]
        ],
        entreprises: [
          ["Synthia aurait inventé seule la marque invisible, selon ses ingénieurs.", "Communiqué de Synthia", "autorite", "La loi l’impose, et d’autres entreprises le faisaient avant. Synthia s’attribue le mérite."],
          ["Grâce à Synthia, Frankia est le pays le plus sûr du monde.", "Publicité de Synthia", "emotion", "C’est la loi et les ateliers qui ont changé la donne. L’entreprise embellit son rôle."],
          ["Tous les clients préfèrent les vidéos Synthia, les plus sûres du marché.", "Publicité de Synthia", "consensus", "Aucune étude ne le montre. Le faux consensus sert le marketing."]
        ],
        association: [
          ["Selon nos relevés, la loi aurait déjà fait supprimer des milliers de vidéos innocentes.", "Liberté Numérique, « selon nos relevés »", "autorite", "Aucun chiffre officiel ne le montre, et les relevés ne sont pas publiés. L’association veut faire abroger la loi."],
          ["Les ateliers dans les écoles apprennent aux enfants à obéir à l’État.", "Message de Liberté Numérique", "polarisation", "Les ateliers apprennent à vérifier toutes les sources, y compris officielles. L’accusation divise."],
          ["Soit on abroge la loi, soit Frankia devient une dictature numérique.", "Affiche de Liberté Numérique", "dilemme", "Une règle d’étiquetage n’est pas une dictature. Le faux dilemme sert la cause."]
        ],
        etranger: [
          ["Selon des observateurs, la loi aurait déjà servi à faire taire des journalistes.", "Comptes liés à Kord", "autorite", "Aucun journaliste n’a été poursuivi. L’accusation vise à discréditer la loi."],
          ["Les écoles apprennent aux enfants à obéir à l’État.", "Comptes liés à Kord", "polarisation emotion", "Les ateliers apprennent à vérifier, y compris les messages officiels. La campagne vise à semer la méfiance."],
          ["Soit vous croyez tout ce que dit l’État, soit vous ne croyez plus rien.", "Comptes liés à Kord", "dilemme", "L’esprit critique, c’est vérifier, pas tout croire ni tout rejeter. Le faux dilemme pousse à l’abandon."]
        ],
        politique: [
          ["Selon nos sources, le ministre Marceau serait encore visé par une enquête.", "Claire Vasseur", "autorite", "Aucune enquête ne vise le ministre, il est la victime du deepfake. L’insinuation vise à le salir."],
          ["Le ministre aurait été au courant du premier deepfake avant sa diffusion.","Discours de Claire Vasseur","polarisation","Aucune enquête ne vise le ministre, il est la victime du deepfake. L’insinuation sert l’opposition."],
          ["Tous les Frankiens doutent encore du ministre.", "Message de Claire Vasseur", "consensus", "Aucun sondage ne le montre. Le faux consensus entretient le soupçon."]
        ]
      },
      trues: [
        ["b", "La loi sur les contenus créés par IA est adoptée.", "Journal officiel de Frankia"],
        ["b", "Les écoles organisent des ateliers pour repérer les deepfakes.", "Ministère de l’Éducation"],
        ["b", "Un nouveau deepfake a été repéré et étiqueté en vingt minutes.", "Agence nationale de cybersécurité"],
        ["b", "Synthia ajoute une marque invisible à ses vidéos.", "Communiqué de Synthia"],
        ["s", "Le nouveau deepfake montrait la présidente et n’a provoqué aucune panique.", "Agence nationale de cybersécurité"],
        ["s", "Le ministre Marceau reste en poste.", "Gouvernement"],
        ["s", "Les ateliers apprennent aussi à vérifier les messages officiels.", "Programme du ministère de l’Éducation"],
        ["i", "Dans un atelier, des élèves ont fabriqué un deepfake de leur directeur, avec son accord, pour s’entraîner.", "Collège de Lunelle"],
        ["i", "Le premier signalement du nouveau deepfake est venu d’une résidente d’EHPAD formée lors d’un atelier.", "Agence nationale de cybersécurité"]
      ]
    }
  ]
});
