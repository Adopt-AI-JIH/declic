/* Module Souveraineté nationale · Europa
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "directive-europa", module: "souverainete", theme: "europa",
  title: "La directive des champs",
  resume: "Europa veut réduire les pesticides de moitié : les tracteurs montent à la capitale.",
  pitch: "Europa, l’union dont fait partie Frankia, veut réduire de moitié les pesticides dans les champs. Les agriculteurs s’inquiètent, les tracteurs montent à la capitale, et tout le monde parle au nom des paysans.",
  actors: {
    media: "Hebdo Frankia, magazine du milliardaire anti-Europa Paul Duroc",
    reseaux: "@PaysanEnColère, compte agricole viral",
    entreprises: "Agrichem, fabricant de pesticides",
    association: "Terres Vivantes, association écologiste",
    etranger: "Gazovie, voisine hostile à Europa",
    politique: "Gilles Barre, chef du parti Souverain"
  },
  interests: {
    media: "Faire monter le rejet d’Europa, combat de son propriétaire",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Faire annuler la directive qui réduit ses ventes",
    association: "Obtenir l’interdiction totale des pesticides",
    etranger: "Pousser Frankia à se fâcher avec Europa",
    politique: "Gagner des voix en accusant Europa de tous les maux"
  },
  end: "champs:RÉCOLTE",
  rounds: [
    {
      title: "Janvier · La proposition", scene: "parlement:EUROPA",
      headline: "Europa propose de réduire de moitié l’usage des pesticides d’ici 2035.",
      brief: [
        "La Commission d’Europa propose une directive : réduire de 50 % l’usage des pesticides d’ici 2035, pour protéger la santé, l’eau et les abeilles.",
        "Un fonds de 4 milliards est prévu pour aider les agriculteurs à changer de méthodes. Le texte doit encore être voté par le Parlement d’Europa et les États.",
        "Les syndicats agricoles de Frankia s’inquiètent des rendements et de la concurrence des pays hors d’Europa."
      ],
      fakes: {
        media: [
          ["La directive interdirait tous les pesticides dès l’an prochain, selon un document interne.", "Hebdo Frankia, « document interne »", "autorite", "Le texte prévoit une baisse de 50 % d’ici 2035, pas une interdiction totale. Le magazine anti-Europa exagère."],
          ["Selon une étude, la directive ferait disparaître une ferme sur quatre en Frankia d’ici dix ans.","Une d’Hebdo Frankia","autorite emotion","Aucune étude reconnue ne donne ce chiffre, et le texte prévoit un fonds d’aide. La peur alimente le rejet d’Europa."],
          ["Tous les agriculteurs exigent que Frankia quitte Europa.", "Hebdo Frankia", "consensus", "Les syndicats agricoles critiquent le texte mais ne demandent pas la sortie d’Europa. Le faux consensus sert le propriétaire."]
        ],
        reseaux: [
          ["Un fonctionnaire d’Europa aurait dit que « les paysans, on s’en passera ».", "@PaysanEnColère, « d’après un ami »", "autorite emotion", "La citation n’a aucune source vérifiable. Une phrase choquante fait réagir."],
          ["Europa recruterait 5 000 contrôleurs pour inspecter les fermes dès cette année.","@PaysanEnColère","urgence","Le texte n’est même pas voté, et aucun recrutement de ce type n’est prévu. L’alerte fait partager."],
          ["Toutes les fermes de Frankia vont fermer à cause d’Europa.", "@PaysanEnColère", "consensus emotion", "Rien ne le prévoit. Le catastrophisme fait le buzz."]
        ],
        entreprises: [
          ["Sans pesticides, les rendements chuteraient de 80 %, selon une étude.", "Étude financée par Agrichem", "autorite", "L’étude est payée par Agrichem, et les essais publics montrent des baisses bien plus faibles. Elle n’est pas neutre."],
          ["Soit on garde les pesticides, soit Frankia ne pourra plus se nourrir.", "Publicité d’Agrichem", "dilemme", "La directive réduit, elle n’interdit pas, et d’autres méthodes existent. Le faux dilemme défend les ventes d’Agrichem."],
          ["Tous les scientifiques jugent la directive irréaliste.", "Communiqué d’Agrichem", "consensus", "Beaucoup de scientifiques la soutiennent. Le faux consensus sert l’entreprise."]
        ],
        association: [
          ["Selon un médecin, les pesticides causeraient la moitié des maladies du pays.", "Terres Vivantes, « selon un médecin »", "autorite emotion", "Aucune étude ne donne ce chiffre et le médecin n’est pas nommé. L’association dramatise pour obtenir une interdiction totale."],
          ["Les enfants des zones agricoles auraient deux fois plus de maladies, selon un rapport médical.","Pétition de Terres Vivantes","autorite emotion","Aucun rapport reconnu ne donne ce chiffre. L’urgence sanitaire inventée sert à réclamer une interdiction immédiate."],
          ["Tous les scientifiques réclament l’interdiction totale des pesticides.", "Communiqué de Terres Vivantes", "consensus", "Beaucoup de scientifiques demandent une baisse, pas tous une interdiction totale. Le faux consensus sert la cause."]
        ],
        etranger: [
          ["Selon des économistes, Europa coûterait 10 000 € par an à chaque Frankien.", "Télévision d’État de Gazovie", "autorite", "Le chiffre ne repose sur rien, et Frankia reçoit aussi des fonds d’Europa. La fausse autorité vise à fâcher Frankia avec Europa."],
          ["Les bureaucrates d’Europa méprisent les gens de la terre.", "Comptes liés à Gazovie", "polarisation", "Opposer « bureaucrates » et « gens de la terre » divise. La campagne vise à affaiblir Europa."],
          ["Soit Frankia obéit à Europa, soit elle retrouve sa liberté.", "Comptes liés à Gazovie", "dilemme", "Frankia vote les décisions d’Europa avec les autres membres. Le faux dilemme pousse au rejet."]
        ],
        politique: [
          ["Selon nos informations, Europa obligerait à manger des insectes.", "Gilles Barre, « selon nos informations »", "autorite emotion", "Aucun texte ne l’oblige. L’absurdité marque les esprits et sert la campagne."],
          ["Selon un sondage, une majorité de Frankiens veut un référendum sur Europa.","Discours de Gilles Barre","consensus","Aucun institut n’a publié ce sondage ; les instituts reconnus montrent une majorité pour le maintien. Le faux consensus sert le parti."],
          ["Tous les Frankiens en ont assez d’Europa.", "Tract du parti Souverain", "consensus", "Les sondages montrent une majorité attachée à Europa. Le faux consensus gonfle le parti."]
        ]
      },
      trues: [
        ["b", "Europa propose de réduire de 50 % l’usage des pesticides d’ici 2035.", "Commission d’Europa"],
        ["b", "Un fonds de 4 milliards est prévu pour aider les agriculteurs.", "Commission d’Europa"],
        ["b", "Le texte doit encore être voté par le Parlement d’Europa et les États.", "Commission d’Europa"],
        ["b", "Les syndicats agricoles de Frankia s’inquiètent des rendements.", "Fédération agricole"],
        ["s", "Hebdo Frankia appartient au milliardaire Paul Duroc, qui milite contre Europa.", "Registre des médias"],
        ["s", "Frankia reçoit chaque année 9 milliards d’Europa pour son agriculture.", "Ministère de l’Agriculture"],
        ["s", "Agrichem réalise 70 % de ses ventes en Europa.", "Rapport annuel d’Agrichem"],
        ["i", "Une abeille visite jusqu’à 700 fleurs par jour.", "Office de la biodiversité"],
        ["i", "La Commission d’Europa a fait goûter des fruits sans pesticides aux députés : ils n’ont pas su les reconnaître.", "Parlement d’Europa"]
      ]
    },
    {
      title: "Février · Les tracteurs", scene: "champs:MANIFESTATION AGRICOLE",
      headline: "2 000 tracteurs dans la capitale contre la directive.",
      brief: [
        "2 000 tracteurs défilent dans la capitale. Les agriculteurs demandent plus de temps, plus d’aides, et que les produits importés respectent les mêmes règles.",
        "Le gouvernement de Frankia reçoit les syndicats et promet de défendre leurs demandes à Europa.",
        "Dans la foule, des pancartes demandent la sortie d’Europa, mais les syndicats s’en démarquent."
      ],
      fakes: {
        media: [
          ["Selon la police, 50 000 tracteurs auraient défilé.", "Hebdo Frankia, « selon la police »", "autorite", "La police a compté 2 000 tracteurs. Multiplier les chiffres gonfle le rejet d’Europa."],
          ["Les agriculteurs réclameraient désormais la sortie de Frankia d’Europa.","Une d’Hebdo Frankia","polarisation","Les agriculteurs demandent des aménagements et des aides, pas la sortie. Le journal déforme leurs demandes."],
          ["Tous les manifestants réclamaient la sortie d’Europa.", "Hebdo Frankia", "consensus", "Les syndicats s’en sont démarqués. Le magazine prête aux paysans les idées de son propriétaire."]
        ],
        reseaux: [
          ["Un CRS aurait renversé un tracteur avec un enfant dedans.", "@PaysanEnColère", "emotion", "Aucun incident de ce type n’a eu lieu. L’image horrible fait partager."],
          ["Des tracteurs auraient été saisis par la police pendant la nuit.","@PaysanEnColère","emotion","La manifestation s’est déroulée dans le calme, sans saisie. La rumeur fait le buzz."],
          ["Des millions de citadins ont rejoint les tracteurs.", "@PaysanEnColère", "consensus", "Le cortège était surtout composé d’agriculteurs. L’exagération fait réagir."]
        ],
        entreprises: [
          ["La directive coûterait 20 000 emplois, selon nos économistes.", "Communiqué d’Agrichem", "autorite", "Les économistes d’Agrichem ne sont pas neutres, et le fonds d’aide n’est pas pris en compte. Le chiffre défend ses ventes."],
          ["Les agriculteurs ont tous manifesté pour défendre nos produits.", "Communiqué d’Agrichem", "consensus", "Les agriculteurs défendaient leurs revenus, pas Agrichem. L’entreprise détourne leur combat."],
          ["Soit la directive est retirée, soit l’agriculture de Frankia disparaît.", "Publicité d’Agrichem", "dilemme", "Des aménagements sont possibles. Le faux dilemme vise le retrait complet."]
        ],
        association: [
          ["Selon nos informations, les tracteurs auraient été payés par Agrichem.", "Terres Vivantes, « selon nos informations »", "autorite polarisation", "Aucune preuve : les agriculteurs défendent leurs revenus. L’accusation discrédite le mouvement."],
          ["Les agriculteurs qui manifestent veulent continuer à empoisonner vos assiettes.", "Message de Terres Vivantes", "polarisation emotion", "Les agriculteurs demandent du temps et des aides, pas d’empoisonner qui que ce soit. Caricaturer divise."],
          ["Soit on interdit tout, soit on accepte de manger du poison.", "Affiche de Terres Vivantes", "dilemme", "Réduire progressivement est une autre voie, celle de la directive. Le faux dilemme sert la cause."]
        ],
        etranger: [
          ["Selon des observateurs, la police de Frankia aurait été extrêmement violente.", "Télévision d’État de Gazovie", "autorite emotion", "La manifestation s’est déroulée dans le calme. Gazovie fabrique une image de chaos."],
          ["Europa protège les riches citadins contre les paysans pauvres.", "Comptes liés à Gazovie", "polarisation", "La directive prévoit des aides pour les agriculteurs. Opposer ville et campagne divise."],
          ["Toute Europa s’effondre : les tracteurs défilent partout.", "Comptes liés à Gazovie", "consensus emotion", "Il y a des manifestations dans quelques pays, pas un effondrement. L’exagération affaiblit l’image d’Europa."]
        ],
        politique: [
          ["Le gouvernement aurait promis en secret d’appliquer la directive sans rien changer.", "Gilles Barre, « une source »", "autorite", "Le gouvernement a annoncé publiquement qu’il défendrait les demandes des agriculteurs. La source anonyme sert l’opposant."],
          ["Sans Europa, les agriculteurs de Frankia gagneraient 20 % de plus, selon les calculs du parti.","Discours de Gilles Barre","autorite dilemme","Quitter Europa priverait aussi les agriculteurs de 9 milliards d’aides, et ces calculs ne sont pas publiés. Le chiffre sert le parti."],
          ["Soit le parti Souverain, soit la fin des paysans.", "Tract du parti Souverain", "dilemme", "Les syndicats négocient eux-mêmes. Le faux dilemme récupère leur combat."]
        ]
      },
      trues: [
        ["b", "2 000 tracteurs ont défilé dans la capitale.", "Préfecture de police"],
        ["b", "Les agriculteurs demandent plus de temps et plus d’aides.", "Fédération agricole"],
        ["b", "Le gouvernement a reçu les syndicats agricoles.", "Ministère de l’Agriculture"],
        ["b", "Les syndicats se sont démarqués des pancartes appelant à quitter Europa.", "Fédération agricole"],
        ["s", "Les agriculteurs demandent que les produits importés respectent les mêmes règles.", "Fédération agricole"],
        ["s", "Des manifestations agricoles ont aussi eu lieu dans trois autres pays d’Europa.", "Agences de presse"],
        ["s", "Le revenu moyen d’un agriculteur a baissé de 8 % en cinq ans.", "Institut statistique de Frankia"],
        ["i", "Un tracteur de 1958 a fait tout le trajet, à 25 km/h.", "Fédération agricole"],
        ["i", "Des agriculteurs ont distribué 3 tonnes de pommes aux passants.", "Préfecture de police"]
      ]
    },
    {
      title: "Mars · Le vote à Europa", scene: "parlement:VOTE À EUROPA",
      headline: "Le Parlement d’Europa vote une directive modifiée : 2040 au lieu de 2035, et plus d’aides.",
      brief: [
        "Le Parlement d’Europa vote la directive après l’avoir modifiée : l’objectif est repoussé à 2040, le fonds passe à 6 milliards, et les produits importés devront respecter les mêmes règles.",
        "Les députés européens de Frankia se sont divisés : 41 pour, 33 contre.",
        "Les syndicats agricoles parlent d’une « victoire partielle »."
      ],
      fakes: {
        media: [
          ["Selon nos sources, le vote aurait été truqué par des lobbies.", "Hebdo Frankia, « nos sources »", "autorite", "Le vote est public, chaque député vote nominativement. L’accusation sans preuve alimente le rejet d’Europa."],
          ["Le texte aurait été voté sans tenir compte d’aucune demande des agriculteurs.","Une d’Hebdo Frankia","emotion","Le texte a été repoussé à 2040 et prévoit plus d’aides, comme le demandaient les agriculteurs. Le titre efface ces changements."],
          ["Tous les députés de Frankia ont voté contre, Europa les a ignorés.", "Hebdo Frankia", "consensus", "41 députés de Frankia ont voté pour. Le faux consensus est démenti par les chiffres."]
        ],
        reseaux: [
          ["Les députés auraient voté sans lire le texte, selon un assistant.", "@PaysanEnColère", "autorite", "L’accusation est anonyme et invérifiable. Elle fait réagir."],
          ["La directive s’appliquerait dès le mois prochain dans les grandes exploitations.","@PaysanEnColère","urgence","L’objectif est fixé à 2040, avec une mise en place progressive. L’alerte fait partager."],
          ["Tout le monde dit que c’est la pire loi de l’histoire.", "@PaysanEnColère", "consensus", "Les syndicats parlent eux-mêmes de victoire partielle. Le faux consensus fait le buzz."]
        ],
        entreprises: [
          ["La version votée serait encore plus dure que la première, selon nos juristes.", "Communiqué d’Agrichem", "autorite", "Le texte voté est plus souple : 2040 et plus d’aides. Agrichem cherche à faire annuler."],
          ["Plusieurs États s’apprêteraient à bloquer le texte au Conseil d’Europa.","Lettre d’Agrichem aux ministres","consensus","Aucun État n’a annoncé de blocage. Agrichem fait croire à un mouvement pour pousser son lobbying."],
          ["Soit les États refusent la directive, soit des milliers de fermes feront faillite.", "Publicité d’Agrichem", "dilemme emotion", "Le fonds de 6 milliards accompagne la transition. Le faux dilemme fait peur."]
        ],
        association: [
          ["Selon nos experts, la directive modifiée ne réduirait les pesticides que de 2 %.", "Terres Vivantes, « selon nos experts »", "autorite", "Le texte vise 50 % d’ici 2040. Les experts de l’association ne publient pas leur calcul."],
          ["Avec le report à 2040, les pesticides vont augmenter en Frankia ces cinq prochaines années.","Vidéo de Terres Vivantes","emotion","Le texte garde l’objectif de baisse, avec un calendrier plus long. L’émotion sert à mobiliser."],
          ["Tous les citoyens d’Europa voulaient l’interdiction totale.", "Communiqué de Terres Vivantes", "consensus", "Les citoyens sont partagés. Le faux consensus sert la cause."]
        ],
        etranger: [
          ["Selon des juristes, Frankia ne pourrait plus jamais décider de rien chez elle.", "Télévision d’État de Gazovie", "autorite", "Frankia a voté la directive avec les autres membres et garde ses propres lois. La fausse autorité vise à affaiblir Europa."],
          ["Europa obéit aux grandes villes et oublie les campagnes.", "Comptes liés à Gazovie", "polarisation", "Le texte a été modifié pour les agriculteurs. Opposer ville et campagne divise."],
          ["Les pays libres hors d’Europa vivent tous mieux.", "Comptes liés à Gazovie", "consensus", "Rien ne le montre. Le faux consensus pousse au rejet."]
        ],
        politique: [
          ["Selon nos calculs, la directive coûterait 1 000 € par mois à chaque ferme.", "Gilles Barre", "autorite", "Le calcul n’est pas publié et ignore les aides. Le chiffre choc sert le parti."],
          ["Avec cette directive, Frankia perdrait le droit de fixer ses propres règles agricoles.","Discours de Gilles Barre","polarisation","Frankia a voté la directive et garde ses propres lois agricoles. L’argument sert le parti."],
          ["Soit on est avec les paysans, soit on est avec Europa.", "Tract du parti Souverain", "dilemme polarisation", "On peut être les deux : le texte a été modifié avec les syndicats. Le faux dilemme divise."]
        ]
      },
      trues: [
        ["b", "Le Parlement d’Europa a voté la directive modifiée.", "Parlement d’Europa"],
        ["b", "L’objectif est repoussé à 2040.", "Parlement d’Europa"],
        ["b", "Le fonds d’aide passe à 6 milliards.", "Parlement d’Europa"],
        ["b", "Les syndicats parlent d’une victoire partielle.", "Fédération agricole"],
        ["s", "Les députés européens de Frankia ont voté 41 pour et 33 contre.", "Parlement d’Europa"],
        ["s", "Les produits importés devront respecter les mêmes règles.", "Parlement d’Europa"],
        ["s", "Agrichem a dépensé 3 millions en lobbying à Europa cette année.", "Registre de transparence d’Europa"],
        ["i", "Le vote a été retardé de 20 minutes parce qu’une abeille était entrée dans l’hémicycle.", "Parlement d’Europa"],
        ["i", "Le plus jeune député européen de Frankia est fils d’agriculteurs et a voté pour.", "Parlement d’Europa"]
      ]
    },
    {
      title: "Mai · Les fermes pilotes", scene: "champs:FERME PILOTE",
      headline: "Premiers résultats des fermes pilotes : rendements en légère baisse, coûts en baisse.",
      brief: [
        "Cent fermes pilotes testent les nouvelles méthodes depuis deux ans. Leurs rendements baissent de 5 % en moyenne, mais leurs coûts baissent de 15 %.",
        "Certaines cultures, comme la betterave, s’en sortent moins bien. Les aides d’Europa commencent à être versées.",
        "Agrichem lance une nouvelle gamme de produits naturels."
      ],
      fakes: {
        media: [
          ["Les fermes pilotes seraient truquées et choisies parmi les plus riches, selon un agronome.", "Hebdo Frankia, « un agronome »", "autorite", "Les fermes ont été tirées au sort parmi des volontaires. L’accusation vise à discréditer Europa."],
          ["Les fermes pilotes auraient perdu un tiers de leur récolte.","Une d’Hebdo Frankia","emotion","Les rendements baissent d’environ 5 %. Le titre dramatise."],
          ["Tous les agriculteurs pilotes regrettent d’avoir participé.", "Hebdo Frankia", "consensus", "La plupart souhaitent continuer, selon l’enquête du ministère. Le faux consensus est contredit."]
        ],
        reseaux: [
          ["Une ferme pilote aurait perdu toute sa récolte.", "@PaysanEnColère", "emotion", "Aucune ferme pilote n’a perdu sa récolte. L’info inventée fait réagir."],
          ["Les fermes pilotes recevraient en secret des aides dix fois plus élevées que les autres.","@PaysanEnColère","polarisation","Les aides des fermes pilotes sont publiques et proches des autres. L’accusation fait réagir."],
          ["Tout le monde sait que les légumes sans pesticides rendent malade.", "@PaysanEnColère", "consensus", "Rien ne le montre. Le faux consensus crée la peur."]
        ],
        entreprises: [
          ["Selon nos tests, les rendements baisseraient de 40 % sans nos produits.", "Communiqué d’Agrichem", "autorite", "Les tests publics montrent 5 %. Les tests de l’entreprise ne sont pas neutres."],
          ["Notre gamme naturelle est la seule solution approuvée par les agriculteurs.", "Publicité d’Agrichem", "consensus", "D’autres solutions existent, comme la rotation des cultures. Le faux consensus sert la nouvelle gamme."],
          ["Soit vous achetez Agrichem Nature, soit vous perdez votre récolte.", "Publicité d’Agrichem", "dilemme", "D’autres méthodes existent, parfois gratuites. Le faux dilemme vend des produits."]
        ],
        association: [
          ["Selon un agronome, les fermes pilotes prouveraient qu’on peut tout interdire sans perte.", "Terres Vivantes, « selon un agronome »", "autorite", "Les fermes pilotes montrent une baisse de rendement de 5 % et des difficultés sur certaines cultures. L’agronome n’est pas nommé."],
          ["Selon nos relevés, les abeilles auraient disparu des champs qui utilisent encore des pesticides.","Tract de Terres Vivantes","autorite emotion","Les relevés de l’association ne sont pas publiés, et aucun chiffre ne le montre. L’émotion sert la cause."],
          ["Tous les agriculteurs pilotes demandent l’interdiction totale.", "Communiqué de Terres Vivantes", "consensus", "La plupart veulent continuer l’essai, pas forcément tout interdire. Le faux consensus sert la cause."]
        ],
        etranger: [
          ["Selon une étude internationale, les fermes pilotes de Frankia seraient un échec total.", "Télévision d’État de Gazovie", "autorite", "Les résultats publiés sont contrastés, pas un échec. La fausse autorité vise Europa."],
          ["Les aides d’Europa ne vont qu’aux grosses fermes, pas aux petits paysans.", "Comptes liés à Gazovie", "polarisation", "Les aides sont plafonnées pour favoriser les petites fermes. Diviser les agriculteurs affaiblit Europa."],
          ["Soit Frankia renonce à la directive, soit ses agriculteurs partiront tous.", "Comptes liés à Gazovie", "dilemme", "Rien ne le montre. Le faux dilemme vise à faire peur."]
        ],
        politique: [
          ["Selon nos informations, les aides d’Europa n’arriveront jamais.", "Gilles Barre", "autorite", "Les premières aides sont déjà versées. L’affirmation est contredite par les faits."],
          ["Les fermes pilotes coûteraient 2 milliards aux contribuables.","Discours de Gilles Barre","emotion","Le coût réel est bien plus faible, et les fermes sont volontaires. Le chiffre choc sert le parti."],
          ["Tous les maires ruraux soutiennent le parti Souverain.", "Tract du parti Souverain", "consensus", "L’association des maires ruraux n’a soutenu aucun parti. Le faux consensus gonfle son poids."]
        ]
      },
      trues: [
        ["b", "Cent fermes pilotes testent les nouvelles méthodes.", "Ministère de l’Agriculture"],
        ["b", "Les rendements des fermes pilotes baissent de 5 % en moyenne.", "Institut de recherche agronomique"],
        ["b", "Les coûts des fermes pilotes baissent de 15 %.", "Institut de recherche agronomique"],
        ["b", "Les premières aides d’Europa sont versées.", "Ministère de l’Agriculture"],
        ["s", "La betterave s’en sort moins bien que les autres cultures.", "Institut de recherche agronomique"],
        ["s", "Les fermes pilotes ont été tirées au sort parmi des volontaires.", "Ministère de l’Agriculture"],
        ["s", "Agrichem lance une gamme de produits naturels.", "Communiqué d’Agrichem"],
        ["i", "Une ferme pilote utilise des canards pour manger les insectes de ses rizières.", "Institut de recherche agronomique"],
        ["i", "Le nombre d’abeilles a doublé autour de certaines fermes pilotes en deux ans.", "Office de la biodiversité"]
      ]
    },
    {
      title: "Octobre · La récolte", scene: "champs:RÉCOLTE",
      headline: "Première récolte sous la directive : revenus des agriculteurs stables.",
      brief: [
        "Un an après le vote, les revenus moyens des agriculteurs sont stables grâce aux aides et à la baisse des coûts. Les situations restent très inégales selon les cultures.",
        "Le parti Souverain propose un référendum sur Europa. Les sondages montrent 68 % des Frankiens favorables au maintien dans Europa.",
        "Agrichem annonce que sa gamme naturelle représente déjà 20 % de ses ventes."
      ],
      fakes: {
        media: [
          ["Selon un sondage, la majorité des Frankiens voudraient quitter Europa.", "Hebdo Frankia, « un sondage »", "autorite", "Les instituts reconnus donnent 68 % pour le maintien. Le sondage cité n’a pas de méthode publiée."],
          ["Un sondage montre qu’une majorité de Frankiens voterait pour quitter Europa.","Une d’Hebdo Frankia","consensus","Les instituts reconnus donnent 68 % pour le maintien. Le sondage cité n’a pas de méthode publiée."],
          ["Tous les agriculteurs sont ruinés par la directive.", "Hebdo Frankia", "consensus emotion", "Les revenus moyens sont stables. Le faux consensus est contredit par les chiffres."]
        ],
        reseaux: [
          ["La récolte aurait été la pire depuis cent ans, selon un vieux paysan.", "@PaysanEnColère", "autorite emotion", "Les chiffres officiels montrent une récolte moyenne. Un témoignage isolé fait réagir."],
          ["Europa préparerait un texte pour interdire tout référendum sur le sujet.","@PaysanEnColère","emotion","Aucun texte de ce type n’existe, et aucun référendum n’est organisé. L’info fait le buzz."],
          ["Tout le pays veut quitter Europa, c’est évident.", "@PaysanEnColère", "consensus", "Les sondages disent le contraire. Le faux consensus fait réagir."]
        ],
        entreprises: [
          ["La directive aurait fait perdre 50 % de ses ventes à Agrichem, selon ses dirigeants.", "Communiqué d’Agrichem", "autorite emotion", "La gamme naturelle compense une partie de la baisse. L’entreprise dramatise pour obtenir des aides."],
          ["Sans Agrichem Nature, la directive aurait échoué.", "Publicité d’Agrichem", "emotion", "Les fermes ont surtout changé de méthodes. L’entreprise exagère son rôle."],
          ["Tous les agriculteurs utilisent désormais nos produits naturels.", "Publicité d’Agrichem", "consensus", "La gamme représente 20 % des ventes d’Agrichem, pas tous les agriculteurs. Le faux consensus sert le marketing."]
        ],
        association: [
          ["Selon nos relevés, l’usage des pesticides aurait augmenté cette année.", "Terres Vivantes, « selon nos relevés »", "autorite", "Le ministère constate une baisse de 12 % des achats. Les relevés de l’association ne sont pas publiés."],
          ["La moitié des agriculteurs de Frankia demanderaient désormais l’interdiction totale des pesticides.","Appel de Terres Vivantes","consensus","Aucune enquête ne le montre. Le faux consensus sert la cause de l’association."],
          ["Soit on interdit tout, soit cette récolte sera la dernière récolte saine.", "Affiche de Terres Vivantes", "dilemme emotion", "Les analyses ne montrent rien de tel. Le faux dilemme dramatise."]
        ],
        etranger: [
          ["Selon des experts, Europa s’effondrera d’ici cinq ans.", "Télévision d’État de Gazovie", "autorite", "Aucun expert reconnu ne le dit. La prédiction vise à décourager."],
          ["Les élites d’Europa s’enrichissent sur le dos des paysans.", "Comptes liés à Gazovie", "polarisation", "Les aides vont aux agriculteurs. Opposer élites et paysans divise."],
          ["Soit Frankia quitte Europa, soit elle disparaîtra comme nation.", "Comptes liés à Gazovie", "dilemme", "Frankia garde sa langue, ses lois et son gouvernement. Le faux dilemme vise à faire peur."]
        ],
        politique: [
          ["Selon nos informations, Europa préparerait déjà une directive contre les vaches.", "Gilles Barre", "autorite emotion", "Aucun texte de ce type n’existe. L’info absurde marque les esprits."],
          ["Les revenus des agriculteurs auraient chuté de 15 % cette année à cause de la directive.","Discours de Gilles Barre","emotion","La première récolte montre des revenus stables. Le chiffre inventé sert le parti."],
          ["Soit le référendum, soit vous acceptez de ne plus être libres.", "Tract du parti Souverain", "dilemme", "La liberté ne se réduit pas à un référendum. Le faux dilemme divise."]
        ]
      },
      trues: [
        ["b", "Les revenus moyens des agriculteurs sont stables cette année.", "Institut statistique de Frankia"],
        ["b", "Le parti Souverain propose un référendum sur Europa.", "Parti Souverain"],
        ["b", "Les situations restent très inégales selon les cultures.", "Ministère de l’Agriculture"],
        ["b", "Les sondages donnent 68 % de Frankiens favorables au maintien dans Europa.", "Commission des sondages"],
        ["s", "La gamme naturelle représente déjà 20 % des ventes d’Agrichem.", "Résultats d’Agrichem"],
        ["s", "Les aides d’Europa sont plafonnées pour favoriser les petites fermes.", "Commission d’Europa"],
        ["s", "Les achats de pesticides ont baissé de 12 % en Frankia en un an.", "Ministère de l’Agriculture"],
        ["i", "Un agriculteur pilote a reçu un prix pour une pomme de 1,2 kg cultivée sans pesticide.", "Concours agricole national"],
        ["i", "La fête de la récolte a réuni dans le même village des tracteurs de la manifestation et des députés d’Europa.", "Mairie du village"]
      ]
    }
  ]
});
