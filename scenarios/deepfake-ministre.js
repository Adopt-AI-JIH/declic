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
    politique: "Claire Vasseur, cheffe de l’opposition",
    etranger: "Kord, via un groupe de pirates informatiques"
  },
  interests: {
    media: "Faire des clics pour vendre de la publicité",
    reseaux: "Vendre sa formation payante « détecter les deepfakes »",
    entreprises: "Éviter une loi qui encadrerait ses outils",
    association: "Empêcher toute loi qui encadre Internet",
    politique: "Faire tomber le ministre des Finances",
    etranger: "Faire perdre confiance dans les banques et l’État de Frankia"
  },
  end: "ecole:ATELIER ANTI-DEEPFAKE",
  refs: [
    ["Communiqué de la banque centrale","Les banques de Frankia sont solides. Aucun blocage des comptes n’existe ni n’est prévu, et aucune aide d’urgence n’a été versée aux banques."],
    ["Fiche de l’ANCF : repérer un deepfake","Indices visibles à l’œil nu : yeux qui clignent peu, lèvres décalées avec le son, détails qui changent (vêtements, bijoux). Le plus sûr reste de vérifier sur les comptes officiels."],
    ["Ce que prévoit la loi sur l’IA","Les outils d’IA doivent marquer leurs vidéos, et les réseaux afficher « contenu généré par IA ». Fabriquer un deepfake pour tromper le public devient un délit. Les parodies signalées restent autorisées."],
    ["L’ANCF en bref","L’Agence nationale de cybersécurité de Frankia a été créée en 2009 et compte 600 agents."],
    ["Histoire du ministère des Finances","Le ministère des Finances est installé dans le même bâtiment depuis 1989."]
  ],
  rounds: [
    {
      title: "Lundi 7 h · La vidéo", scene: "tv:FLASH SPÉCIAL",
      headline: "Une vidéo du ministre des Finances annonce le blocage des comptes bancaires.",
      brief: [
        "Une vidéo circule : le ministre des Finances, Julien Marceau, annonce que les comptes de plus de 10 000 € seront bloqués dès mardi. Elle est vue 2 millions de fois en deux heures.",
        "Des files se forment devant certains distributeurs. Le ministère ne réagit pas encore : le ministre est en avion jusqu’à 11 h.",
        "Certains remarquent que le ministre ne cligne presque pas des yeux. Synthia, une start-up de Frankia, vend un outil qui fabrique ce genre de vidéo à partir de quelques photos."
      ],
      fakes: {
        media: [
          ["La vidéo annonce le blocage de tous les comptes bancaires dès ce soir.","Titre du Réveil","urgence","La vidéo parle des comptes de plus de 10 000 €, à partir de mardi. Le titre déforme même la fausse vidéo pour affoler et faire cliquer."],
          ["Plusieurs banques ont déjà limité les retraits ce matin, selon un employé de banque.","Le Réveil, « selon nos informations »","autorite urgence","Aucune banque ne le confirme ; la fédération des banques parle seulement de files devant certains distributeurs."],
          ["La vidéo a été tournée en secret dans le bureau du ministre la veille au soir.","Le Réveil","emotion","La vidéo est fabriquée par IA, et le ministre n’a rien tourné. L’histoire inventée fait des clics."]
        ],
        reseaux: [
          ["Le ministre cligne normalement des yeux dans la vidéo, ce qui montre qu’elle n’est pas truquée.","Vidéo de @NeoTech","autorite","L’ANCF relève qu’il ne cligne presque pas des yeux, un signe classique de trucage. Se tromper avec assurance sert à se poser en expert."],
          ["Une analyse image par image montre que la vidéo du ministre est authentique.","Vidéo de @NeoTech","autorite","Aucune analyse vérifiable n’est montrée, et la vidéo est un faux fabriqué par IA. Se poser en expert sert à vendre sa formation."],
          ["Toutes les vidéos du gouvernement sont faites par IA depuis un an.","Vidéo de @NeoTech","autorite","Aucune preuve. L’affirmation invérifiable sert à vendre sa formation."]
        ],
        entreprises: [
          ["Aucun outil grand public ne peut fabriquer une vidéo aussi réaliste en moins d’une semaine.","Communiqué de Synthia","autorite","Synthia vend elle-même un outil qui crée une vidéo à partir de quelques photos et d’un texte. L’entreprise nie ce que son propre site vend."],
          ["Selon des ingénieurs, la vidéo a forcément été truquée à la main par un professionnel.","Directeur de Synthia","autorite","L’enquête montrera qu’elle a été faite avec un outil d’IA à 20 € par mois. Synthia détourne l’attention de ses outils."],
          ["Interdire les IA de création renverrait Frankia au Moyen Âge.","Directeur de Synthia","emotion dilemme","Personne ne propose d’interdire l’IA. L’exagération sert à refuser toute règle."]
        ],
        association: [
          ["La vidéo n’a été vue que par quelques milliers de personnes avant d’être signalée.","Message de Liberté Numérique","emotion","Elle a été vue 2 millions de fois en deux heures. Minimiser l’impact sert à refuser toute nouvelle règle."],
          ["Le gouvernement prépare un décret pour couper certains réseaux sociaux en cas de nouvelle vidéo.","Message de Liberté Numérique","emotion","Aucune mesure de ce type n’est prévue. La peur sert à mobiliser contre une future loi."],
          ["Les deepfakes ne trompent que ceux qui veulent bien être trompés.","Communiqué de Liberté Numérique","polarisation","Des millions de personnes ont été trompées ce matin, dont des journalistes. Le mépris sert à dire qu’il n’y a rien à changer."]
        ],
        politique: [
          ["Le ministre se cache : il ne répond plus depuis la diffusion de la vidéo.","Message de Claire Vasseur","polarisation emotion","Le ministre est en avion au moment de la diffusion. L’accusation transforme un fait banal en fuite."],
          ["D’après un proche du ministère, la mesure annoncée dans la vidéo était bien à l’étude.","Message de Claire Vasseur","autorite","Aucune mesure de blocage n’existe ni n’est prévue. L’insinuation sert l’opposition."],
          ["Le gouvernement a lui-même diffusé la vidéo pour tester la réaction des Frankiens.","Tract de l’opposition","polarisation","Aucune preuve. La théorie du complot sert l’opposition."]
        ],
        etranger: [
          ["Plusieurs grandes banques de Frankia ont suspendu les virements ce matin.","Comptes liés à Kord","urgence","Aucune banque n’a suspendu ses virements. L’info vise à transformer des files d’attente en panique bancaire."],
          ["Les riches ont été prévenus la veille, vous non.","Comptes liés à Kord","polarisation emotion","Aucun blocage n’existe, donc personne n’a été prévenu. Opposer riches et pauvres attise la panique."],
          ["Soit vous retirez tout maintenant, soit vous perdez tout demain.","Comptes liés à Kord","dilemme urgence","Aucun blocage n’est prévu. Le faux dilemme pousse à la ruée sur les banques."]
        ]
      },
      trues: [
        ["b","La vidéo a été vue 2 millions de fois en deux heures.","Agence nationale de cybersécurité"],
        ["b","Selon l’analyse de l’ANCF, la vidéo annonce le blocage des comptes de plus de 10 000 € à partir de mardi.","Analyse de l’ANCF"],
        ["b","Selon la Fédération des banques, des files se sont formées devant certains distributeurs.","Fédération des banques"],
        ["b","Le ministre était en avion au moment de la diffusion.","Ministère des Finances"],
        ["s","Selon l’analyse de l’ANCF, dans la vidéo, le ministre ne cligne presque pas des yeux.","Analyse de l’ANCF"],
        ["s","Le Réveil tire 95 % de ses revenus de la publicité.","Registre des médias"],
        ["s","Synthia vend un outil qui crée une vidéo à partir de quelques photos et d’un texte.","Site de Synthia"],
        ["i","Dans la vidéo, la cravate du ministre change de couleur pendant une seconde.","Analyse de l’ANCF"],
        ["i","Il y a plus de 30 ans, un faux discours d’un dirigeant, monté sans IA, avait déjà semé la panique.","Archives de la télévision"]
      ]
    },
    {
      title: "Lundi 11 h · Le démenti", scene: "mairie:MINISTÈRE DES FINANCES",
      headline: "Le ministre dément : « Cette vidéo est un faux fabriqué par une IA. »",
      brief: [
        "À 11 h, dès son atterrissage, le ministre dément en direct : aucun compte ne sera bloqué. La banque centrale confirme que les banques sont solides et qu’aucune aide d’urgence n’a été nécessaire.",
        "Des experts montrent les signes du trucage : yeux qui ne clignent pas, lèvres décalées, cravate qui change de couleur.",
        "Les retraits du matin ont été trois fois plus élevés qu’un lundi normal, puis reviennent à la normale dans l’après-midi. L’ANCF ouvre une enquête."
      ],
      fakes: {
        media: [
          ["Le ministre n’a démenti qu’en fin de journée, après la fermeture des banques.","Le Réveil","polarisation","Il a démenti en direct dès son atterrissage, à 11 h, et les retraits sont revenus à la normale l’après-midi. Retarder le démenti fait croire à un pouvoir dépassé."],
          ["Selon des spécialistes, le démenti du ministre a lui-même été généré par IA.","Titre du Réveil","autorite","Le ministre a parlé en direct devant des dizaines de journalistes. Entretenir le doute fait cliquer."],
          ["Personne ne croit le démenti du ministre.","Le Réveil","consensus","Les retraits sont revenus à la normale dès l’après-midi. Le faux consensus entretient le doute."]
        ],
        reseaux: [
          ["Les retraits de lundi matin ont été dix fois plus élevés qu’un lundi normal.","Fil de @NeoTech","emotion","Ils ont été trois fois plus élevés, selon la fédération des banques. L’exagération fait réagir."],
          ["Un deuxième deepfake, visant un autre ministre, doit sortir cette semaine.","Vidéo de @NeoTech","urgence autorite","Aucune source n’est donnée, et rien ne l’annonce. L’urgence sert à vendre sa formation."],
          ["@NeoTech a repéré le faux dès les premières minutes.","Vidéo de @NeoTech","autorite","Le matin même, il affirmait que la vidéo était réelle. Il réécrit l’histoire pour vendre sa formation."]
        ],
        entreprises: [
          ["Selon des tests techniques, la vidéo n’a pas pu être faite avec un outil vendu en Frankia.","Communiqué de Synthia","autorite","Les tests sont faits par Synthia elle-même, et l’enquête montrera que c’est son outil. Synthia se protège avant les conclusions."],
          ["Si on encadre l’IA, Frankia prendra dix ans de retard sur le monde.","Directeur de Synthia","emotion","Europa et d’autres pays préparent des règles semblables. Le catastrophisme sert à éviter toute règle."],
          ["Soit l’IA reste libre, soit on retourne à l’âge de pierre.","Directeur de Synthia","dilemme","Encadrer n’est pas interdire. Le faux dilemme sert à refuser toute règle."]
        ],
        association: [
          ["Les retraits de lundi n’étaient pas dus à la vidéo, mais au jour de la paie.","Message de Liberté Numérique","autorite","Les retraits ont été trois fois plus élevés qu’un lundi normal et sont retombés après le démenti. Minimiser l’effet de la vidéo sert à refuser toute règle."],
          ["Ceux qui veulent encadrer l’IA veulent surtout faire taire les citoyens.","Message de Liberté Numérique","polarisation","On peut vouloir protéger le public sans vouloir censurer. Caricaturer l’autre camp divise."],
          ["Soit Internet reste totalement libre, soit c’est la censure.","Affiche de Liberté Numérique","dilemme","Des règles ciblées existent entre les deux. Le faux dilemme sert la mobilisation."]
        ],
        politique: [
          ["Le ministère a mis plus de six heures à réagir à la vidéo.","Message de Claire Vasseur","polarisation","La vidéo est sortie à 7 h et le démenti est arrivé à 11 h, dès l’atterrissage du ministre. Gonfler le délai sert l’opposition."],
          ["Selon un sondage, deux Frankiens sur trois ne croient pas au démenti du ministre.","Discours de Claire Vasseur","consensus","Aucun institut n’a publié ce sondage. Le faux consensus sert l’opposition."],
          ["Soit le ministre démissionne, soit le pays restera sans défense.","Message de Claire Vasseur","dilemme","Le ministre est la victime du deepfake. Le faux dilemme sert l’opposition."]
        ],
        etranger: [
          ["La banque centrale a injecté en urgence 30 milliards pour éviter la faillite de deux banques.","Comptes liés à Kord","autorite","La banque centrale confirme que les banques sont solides et n’a versé aucune aide d’urgence. Le chiffre précis rend la rumeur crédible."],
          ["L’État ment toujours : s’il dément, c’est que c’est vrai.","Comptes liés à Kord","polarisation","Un démenti n’est pas un aveu. Le message vise à rendre toute parole officielle suspecte."],
          ["Tout le monde sait que les banques bloqueront les comptes un jour.","Comptes liés à Kord","consensus","Rien ne le montre. Le faux consensus entretient la peur."]
        ]
      },
      trues: [
        ["b","Le ministre a démenti en direct, à 11 h, dès son atterrissage.","Ministère des Finances"],
        ["b","Selon la Banque centrale de Frankia, la banque centrale affirme que les banques sont solides.","Banque centrale de Frankia"],
        ["b","L’ANCF a ouvert une enquête.","Agence nationale de cybersécurité"],
        ["b","Les retraits sont revenus à la normale dans l’après-midi.","Fédération des banques"],
        ["s","Selon l’analyse de l’ANCF, dans la vidéo, les lèvres du ministre sont légèrement décalées avec le son.","Analyse de l’ANCF"],
        ["s","Selon les archives de la vidéo de @NeoTech, le matin, @NeoTech avait affirmé que la vidéo était réelle.","Archives de la vidéo de @NeoTech"],
        ["s","Les retraits du lundi matin ont été trois fois plus élevés qu’un lundi normal.","Fédération des banques"],
        ["i","Pendant son démenti, le ministre a cligné des yeux exprès devant les caméras.","Images du direct"],
        ["i","Un enfant de 10 ans a remarqué la cravate qui change de couleur et l’a signalé à sa mère, journaliste.","Témoignage publié"]
      ]
    },
    {
      title: "Semaine 2 · L’enquête", scene: "ecrans:#DEEPFAKE",
      headline: "L’ANCF remonte le deepfake jusqu’à un groupe de pirates lié à Kord.",
      brief: [
        "L’enquête montre que la vidéo a été fabriquée avec un outil de Synthia, accessible à tous pour 20 € par mois. L’outil n’ajoute aucune marque invisible indiquant que c’est de l’IA, alors que d’autres entreprises le font déjà.",
        "La vidéo a d’abord été diffusée par 300 comptes que l’ANCF relie, preuves techniques publiées à l’appui, à un groupe de pirates proche de l’État de Kord. Kord dément.",
        "Il a suffi de 12 photos et d’un discours public du ministre. Synthia reconnaît que son outil a été utilisé, mais refuse toute responsabilité."
      ],
      fakes: {
        media: [
          ["La vidéo a été fabriquée avec un logiciel militaire, introuvable dans le commerce.","Le Réveil","emotion","Elle a été faite avec un outil de Synthia, vendu 20 € par mois. Le mystère inventé fait cliquer."],
          ["Une simple photo de profil suffit désormais à fabriquer un deepfake de n’importe qui.","Titre du Réveil","emotion","Les pirates ont eu besoin de 12 photos et d’un discours public du ministre. Le risque existe, mais l’exagération fait cliquer."],
          ["D’autres deepfakes de membres du gouvernement sont prêts à sortir, selon une source proche de l’enquête.","Le Réveil, « selon nos informations »","autorite","Aucune preuve n’est apportée. La menace fait des clics."]
        ],
        reseaux: [
          ["La vidéo a été lancée par 3 000 comptes en même temps.","Fil de @NeoTech","emotion","L’ANCF a compté 300 comptes. Le zéro ajouté grossit l’attaque."],
          ["Les pirates ont aussi volé les photos de milliers de comptes de Frankia.","Vidéo de @NeoTech","emotion urgence","L’ANCF n’a signalé aucun vol de ce type. La peur vend sa méthode de protection."],
          ["L’ANCF utilise elle-même les outils de Synthia pour ses vidéos.","Vidéo de @NeoTech","autorite","Aucune preuve. L’info inventée fait réagir et vendre."]
        ],
        entreprises: [
          ["Ajouter une marque invisible aux vidéos est techniquement impossible aujourd’hui.","Communiqué de Synthia","autorite","D’autres entreprises le font déjà, selon l’ANCF. Synthia refuse une contrainte qui lui coûterait."],
          ["Ce n’est pas l’outil qui est coupable, c’est l’utilisateur : comme pour un couteau.","Directeur de Synthia","dilemme","Les deux comptent : l’outil peut rendre l’abus plus difficile. La comparaison sert à refuser toute responsabilité."],
          ["Les clients de Synthia sont tous des studios et des artistes.","Communiqué de Synthia","consensus","L’enquête montre que des pirates ont utilisé l’outil. Le faux consensus embellit l’image."]
        ],
        association: [
          ["L’ANCF n’a publié aucune preuve technique de ses accusations.","Message de Liberté Numérique","polarisation","L’ANCF a publié ses preuves techniques sur les 300 comptes. L’association fait douter de l’enquête pour éviter une loi."],
          ["La future loi obligerait chacun à faire vérifier ses photos avant de les publier.","Vidéo de Liberté Numérique","emotion","Aucun projet ne prévoit cela : le texte vise les contenus trompeurs créés par IA. L’exagération sert à mobiliser."],
          ["Tous les informaticiens refusent qu’on touche aux outils d’IA.","Communiqué de Liberté Numérique","consensus","Beaucoup d’informaticiens demandent des marques invisibles. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Le gouvernement a autorisé Synthia à vendre son outil l’an dernier, sans aucun contrôle.","Discours de Claire Vasseur","polarisation","Aucune autorisation n’était nécessaire pour vendre ce type d’outil : c’est justement ce que la future loi veut changer. L’accusation détourne le débat."],
          ["L’ANCF avait été prévenue d’une attaque une semaine avant la vidéo.","Discours de Claire Vasseur","polarisation","Rien ne le montre, et l’ANCF a remonté la piste en deux semaines. L’accusation sert l’opposition."],
          ["Tous les Frankiens réclament la démission du gouvernement.","Message de Claire Vasseur","consensus","Aucun sondage ne le montre. Le faux consensus sert l’opposition."]
        ],
        etranger: [
          ["Les comptes qui ont lancé la vidéo sont situés en Frankia : Kord n’y est pour rien.","Ministère de l’Information de Kord","autorite","Des comptes peuvent être pilotés de l’étranger, et l’ANCF les relie à un groupe de pirates proche de Kord. Kord détourne l’attention."],
          ["Votre gouvernement accuse les étrangers pour cacher son incompétence.","Comptes liés à Kord","polarisation","L’ANCF a publié ses preuves techniques. Le message sème la défiance envers l’enquête."],
          ["Selon des experts internationaux, Frankia a fabriqué le deepfake elle-même.","Télévision d’État de Kord","autorite","Les traces techniques mènent à des comptes liés à Kord. L’accusation retournée sème la confusion."]
        ]
      },
      trues: [
        ["b","La vidéo a été fabriquée avec un outil de Synthia, vendu 20 € par mois.","Agence nationale de cybersécurité"],
        ["b","Selon l’Agence nationale de cybersécurité, la vidéo a d’abord été diffusée par 300 comptes coordonnés.","Agence nationale de cybersécurité"],
        ["b","L’ANCF a publié ses preuves techniques sur ces 300 comptes.","Agence nationale de cybersécurité"],
        ["b","Kord dément toute implication.","Ministère des Affaires étrangères de Kord"],
        ["s","Selon l’Agence nationale de cybersécurité, les 300 comptes sont liés à un groupe de pirates proche de l’État de Kord.","Agence nationale de cybersécurité"],
        ["s","L’outil de Synthia n’ajoute aucune marque invisible indiquant qu’une vidéo vient de l’IA.","Agence nationale de cybersécurité"],
        ["s","D’autres entreprises ajoutent déjà ce type de marque à leurs vidéos.","Rapport de l’ANCF"],
        ["i","Pour fabriquer la vidéo, les pirates ont utilisé seulement 12 photos et un discours public du ministre.","Agence nationale de cybersécurité"],
        ["i","Synthia avait créé son outil pour doubler des dessins animés.","Histoire de l’entreprise"]
      ]
    },
    {
      title: "Mois 2 · La loi", scene: "parlement:ASSEMBLÉE NATIONALE",
      headline: "Les députés débattent d’une loi pour étiqueter les contenus créés par IA.",
      brief: [
        "Le projet de loi obligerait les outils d’IA à ajouter une marque invisible à leurs vidéos, et les réseaux à afficher « contenu généré par IA ».",
        "Faire un deepfake pour tromper le public deviendrait un délit. Les créations artistiques et humoristiques resteraient autorisées si elles sont signalées.",
        "Le texte suit la procédure normale et a reçu plus de 1 200 amendements. Synthia mène une campagne contre la loi. Europa prépare un texte similaire."
      ],
      fakes: {
        media: [
          ["La loi interdirait les parodies et les montages humoristiques.","Titre du Réveil","emotion","Les créations humoristiques restent autorisées si elles sont signalées. Le titre trompeur fait des clics."],
          ["Selon un juriste, partager un deepfake sans le savoir deviendrait un délit.","Le Réveil, « un juriste »","autorite emotion","Le délit vise celui qui fabrique un deepfake pour tromper, pas le partage de bonne foi. Le juriste n’est pas nommé."],
          ["Tout le monde trouve cette loi liberticide.","Le Réveil","consensus","Les sondages montrent une majorité favorable à la loi. Le faux consensus fait cliquer."]
        ],
        reseaux: [
          ["Avec la loi, chaque vidéo publiée devra être accompagnée d’un certificat payant.","Vidéo de @NeoTech","urgence","La loi demande aux outils d’IA de marquer leurs vidéos, sans frais pour l’utilisateur. L’info fausse prépare la vente de sa formation."],
          ["Selon un député, la loi obligera chacun à acheter un détecteur de deepfakes.","Vidéo de @NeoTech","autorite","Aucun article ne prévoit cela, et le député n’est pas nommé. L’info fausse prépare la vente de sa formation."],
          ["Tous les créateurs vont quitter Frankia à cause de la loi.","Vidéo de @NeoTech","consensus","Plusieurs collectifs d’artistes soutiennent la loi. Le faux consensus fait des vues."]
        ],
        entreprises: [
          ["Frankia est le seul pays à préparer une marque obligatoire sur les vidéos d’IA.","Campagne de Synthia","emotion","Europa prépare un texte similaire. Faire croire à un isolement de Frankia sert la campagne contre la loi."],
          ["Selon une étude, la loi détruirait 50 000 emplois.","Étude financée par Synthia","autorite","L’étude est payée par Synthia, et le chiffre n’est pas vérifiable."],
          ["Tous les créateurs soutiennent Synthia contre la loi.","Campagne de Synthia","consensus","Plusieurs collectifs d’artistes soutiennent la loi pour protéger leur image. Le faux consensus sert la campagne."]
        ],
        association: [
          ["Avec la loi, il faudra donner son identité à l’État pour publier une vidéo.","Appel de Liberté Numérique","emotion","La loi ne demande aucune identité : elle impose une marque aux outils et un étiquetage aux réseaux. La peur sert la mobilisation."],
          ["Selon des juristes, la loi permettrait de supprimer n’importe quelle vidéo jugée gênante.","Appel de Liberté Numérique","autorite emotion","La loi vise les deepfakes trompeurs, pas les publications ordinaires, et les juristes ne sont pas nommés."],
          ["Tous les pays libres ont refusé ce type de loi.","Communiqué de Liberté Numérique","consensus","Europa prépare un texte similaire. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Le gouvernement fait voter la loi en procédure accélérée pour éviter le débat.","Discours de Claire Vasseur","polarisation","Le texte suit la procédure normale et a reçu plus de 1 200 amendements. L’accusation sert l’opposition."],
          ["La loi n’entrera en vigueur que dans cinq ans, selon une analyse parlementaire.","Claire Vasseur","autorite","Le calcul n’est pas publié, et le texte prévoit une application rapide. L’argument sert à critiquer le gouvernement."],
          ["L’opposition a écrit toute la loi, le gouvernement n’a rien fait.","Message de Claire Vasseur","consensus","Le texte est un projet du gouvernement, amendé par tous les groupes. L’opposition s’attribue le mérite."]
        ],
        etranger: [
          ["Avec cette loi, le gouvernement pourra qualifier de « deepfake » toute vidéo qui le critique.","Comptes liés à Kord","polarisation","La loi vise les contenus fabriqués par IA pour tromper, et c’est un juge qui tranche. Kord discrédite une loi qui gêne ses opérations."],
          ["Bientôt, l’État décidera pour vous ce qui est vrai ou faux.","Comptes liés à Kord","emotion","La loi impose un étiquetage, pas une vérité officielle. Le message vise à discréditer la loi."],
          ["Soit la liberté totale, soit la dictature numérique.","Comptes liés à Kord","dilemme","Des règles ciblées existent entre les deux. Le faux dilemme vise à diviser."]
        ]
      },
      trues: [
        ["b","La loi obligerait les outils d’IA à marquer leurs vidéos.","Projet de loi"],
        ["b","Selon le projet de loi, les réseaux devraient afficher « contenu généré par IA ».","Projet de loi"],
        ["b","Selon le projet de loi, les parodies signalées resteraient autorisées.","Projet de loi"],
        ["b","Europa prépare un texte similaire.","Commission d’Europa"],
        ["s","Fabriquer un deepfake pour tromper le public deviendrait un délit.","Projet de loi"],
        ["s","Plusieurs collectifs d’artistes soutiennent la loi pour protéger leur image.","Collectifs d’artistes"],
        ["s","Les sondages montrent une majorité favorable à la loi.","Commission des sondages"],
        ["i","Selon l’Assemblée nationale, un député a lu son discours avec une voix d’IA, pour montrer qu’on ne voyait pas la différence.","Assemblée nationale"],
        ["i","Le texte a reçu plus de 1 200 amendements.","Assemblée nationale"]
      ]
    },
    {
      title: "Mois 4 · L’atelier", scene: "ecole:ATELIER ANTI-DEEPFAKE",
      headline: "Loi adoptée. Un nouveau deepfake est repéré en vingt minutes.",
      brief: [
        "La loi est adoptée. Les écoles organisent des ateliers pour apprendre à repérer les deepfakes, y compris à vérifier les messages officiels.",
        "Un nouveau deepfake, montrant cette fois la présidente, est repéré et étiqueté en vingt minutes. Il ne provoque aucune panique.",
        "Synthia ajoute une marque invisible à ses vidéos, comme la loi l’impose. Le ministre Marceau reste en poste."
      ],
      fakes: {
        media: [
          ["Le nouveau deepfake du ministre Marceau a été repéré en vingt minutes.","Le Réveil","autorite","Le nouveau deepfake montrait la présidente, pas le ministre Marceau. Mélanger les deux affaires entretient le soupçon et fait cliquer."],
          ["Le nouveau deepfake a de nouveau provoqué des retraits massifs dans plusieurs villes.","Titre du Réveil","emotion","Le deepfake a été repéré en vingt minutes et n’a provoqué aucune panique. Le titre contredit les faits pour faire de l’audience."],
          ["Selon un expert, la loi n’a servi à rien : le nouveau deepfake a trompé des millions de personnes.","Le Réveil, « un expert »","autorite","Le deepfake a été repéré en vingt minutes, et l’expert n’est pas nommé."]
        ],
        reseaux: [
          ["Le nouveau deepfake a mis deux jours à être repéré.","Fil de @NeoTech","emotion","Il a été repéré et étiqueté en vingt minutes. Dénigrer la réaction officielle sert à vendre sa formation."],
          ["D’après des tests indépendants, les outils gratuits de détection se trompent une fois sur deux.","Vidéo de @NeoTech","autorite","Ses tests ne sont pas publiés, et le deepfake a été repéré en vingt minutes. Il dénigre les outils gratuits pour vendre sa formation."],
          ["Tous les profs utilisent en secret ma méthode.","Vidéo de @NeoTech","consensus","Les ateliers suivent le programme du ministère. Le faux consensus sert à vendre."]
        ],
        entreprises: [
          ["Synthia a été la première entreprise de Frankia à marquer ses vidéos.","Publicité de Synthia","autorite","D’autres entreprises le faisaient déjà avant la loi ; Synthia l’a fait parce que la loi l’impose."],
          ["Grâce à Synthia, Frankia est le pays le mieux protégé contre les deepfakes.","Publicité de Synthia","emotion","C’est la loi, l’ANCF et les ateliers qui ont permis de repérer vite le nouveau deepfake. Synthia s’attribue le mérite."],
          ["Tous les clients préfèrent les vidéos Synthia, les plus sûres du marché.","Publicité de Synthia","consensus","Aucune enquête ne le montre. Le faux consensus sert la publicité."]
        ],
        association: [
          ["La loi a déjà fait supprimer des milliers de vidéos humoristiques, selon des créateurs.","Liberté Numérique, « selon nos relevés »","autorite","Aucun chiffre officiel ne le montre, et les parodies signalées sont autorisées. Les relevés ne sont pas publiés."],
          ["Les ateliers dans les écoles apprennent aux enfants à obéir à l’État.","Message de Liberté Numérique","polarisation","Les ateliers apprennent à vérifier, y compris les messages officiels. L’accusation déforme leur but."],
          ["Soit on abroge la loi, soit Frankia devient une dictature numérique.","Affiche de Liberté Numérique","dilemme","La loi encadre les deepfakes trompeurs. Le faux dilemme sert la mobilisation."]
        ],
        politique: [
          ["Le ministre Marceau a dû quitter le gouvernement après l’affaire.","Message de Claire Vasseur","polarisation","Le ministre Marceau reste en poste. L’opposition présente comme acquis ce qu’elle réclame."],
          ["Le ministre est encore visé par une enquête, selon une source judiciaire.","Claire Vasseur, « nos sources »","autorite","Aucune enquête ne vise le ministre : il est la victime du deepfake. L’insinuation sert l’opposition."],
          ["Le ministre était au courant du premier deepfake avant sa diffusion.","Discours de Claire Vasseur","polarisation","Il était en avion et l’a découvert à l’atterrissage. L’insinuation sert l’opposition."]
        ],
        etranger: [
          ["Depuis la loi, deux journalistes ont été condamnés pour avoir publié des montages.","Comptes liés à Kord","autorite","Aucun journaliste n’a été poursuivi. L’info fausse vise à discréditer la loi."],
          ["Les écoles apprennent aux enfants à croire l’État sans réfléchir.","Comptes liés à Kord","polarisation emotion","Les ateliers apprennent aussi à vérifier les messages officiels. Le message vise à semer la défiance."],
          ["Soit vous croyez tout ce que dit l’État, soit vous ne croyez plus rien.","Comptes liés à Kord","dilemme","On peut vérifier chaque information, d’où qu’elle vienne. Le faux dilemme pousse à ne plus croire personne."]
        ]
      },
      trues: [
        ["b","La loi sur les contenus créés par IA est adoptée.","Journal officiel de Frankia"],
        ["b","Selon le ministère de l’Éducation, les écoles organisent des ateliers pour repérer les deepfakes.","Ministère de l’Éducation"],
        ["b","Selon l’Agence nationale de cybersécurité, un nouveau deepfake a été repéré et étiqueté en vingt minutes.","Agence nationale de cybersécurité"],
        ["b","Synthia ajoute une marque invisible à ses vidéos.","Communiqué de Synthia"],
        ["s","Selon l’Agence nationale de cybersécurité, le nouveau deepfake montrait la présidente et n’a provoqué aucune panique.","Agence nationale de cybersécurité"],
        ["s","Le ministre Marceau reste en poste.","Gouvernement"],
        ["s","Les ateliers apprennent aussi à vérifier les messages officiels.","Programme du ministère de l’Éducation"],
        ["i","Dans un atelier, des élèves ont fabriqué un deepfake de leur directeur, avec son accord, pour s’entraîner.","Collège de Lunelle"],
        ["i","Le premier signalement du nouveau deepfake est venu d’une résidente d’EHPAD formée lors d’un atelier.","Agence nationale de cybersécurité"]
      ]
    }
  ]
});
