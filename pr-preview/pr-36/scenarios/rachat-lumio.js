/* Module Souveraineté nationale · Guerre économique
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "rachat-lumio", module: "souverainete", theme: "gueco",
  title: "L’affaire Lumio",
  resume: "Un fonds d’État étranger veut racheter une pépite technologique du pays.",
  pitch: "Lumio, une petite entreprise de Frankia, fabrique des puces qui équipent les satellites du pays. Quand un fonds d’État étranger veut la racheter, la bataille économique commence, et l’information devient une arme.",
  actors: {
    media: "L’Économiste de Frankia, magazine de la banque Castel",
    reseaux: "@StartupMaster, influenceur business",
    entreprises: "Lumio et ses fondateurs",
    association: "Souveraineté Tech, association de défense de l’industrie nationale",
    etranger: "Oriana, via son fonds d’État Orifund",
    politique: "Inès Garnier, sénatrice qui vise la présidence du Sénat"
  },
  interests: {
    media: "Faire réussir la vente, qui rapporte une commission à la banque Castel",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Vendre l’entreprise au prix le plus élevé",
    association: "Faire bloquer toute vente d’entreprise à l’étranger",
    etranger: "Racheter Lumio pour récupérer sa technologie",
    politique: "Se faire un nom en défendant la souveraineté"
  },
  end: "usine:LUMIO RESTE EN FRANKIA",
  refs: [
    ["Le contrôle des investissements étrangers","La loi permet à l’État d’examiner pendant 45 jours le rachat d’une entreprise stratégique par un investisseur étranger, et de le bloquer. Pendant l’examen, aucune donnée n’est transmise."],
    ["Statuts d’Orifund","Orifund est un fonds qui appartient à l’État d’Oriana."],
    ["Stocks de terres rares","Les industriels de Frankia ont environ trois mois de stock de terres rares. D’autres pays en produisent aussi."],
    ["Lumio en bref","Lumio a été fondée en 2011 par deux ingénieurs. Son siège est à Grenelle, près de la capitale."],
    ["Qu’est-ce qu’une puce ?","Une puce électronique est un petit circuit gravé sur du silicium. Un smartphone en contient plusieurs dizaines."]
  ],
  rounds: [
    {
      title: "Mars · L’offre", scene: "usine:LUMIO",
      headline: "Le fonds d’État d’Oriana propose 900 millions pour racheter Lumio.",
      brief: [
        "Lumio emploie 120 personnes près de Lunelle. Ses puces de vision équipent les caméras des satellites de Frankia, y compris ceux de l’armée.",
        "Orifund, le fonds d’investissement de l’État d’Oriana, propose 900 millions d’euros, deux fois la valeur estimée de l’entreprise.",
        "Les fondateurs se disent « tentés ». La banque Castel conseille la vente."
      ],
      fakes: {
        media: [
          ["Sans cette vente, Lumio ferait faillite d’ici un an, selon des analystes.", "L’Économiste de Frankia, « selon des analystes »", "autorite", "Lumio est rentable, ses comptes le montrent. Le magazine appartient à la banque Castel, qui touchera une commission sur la vente."],
          ["Une offre pareille ne se refuse pas : il faut signer avant qu’Orifund change d’avis !", "Éditorial de L’Économiste de Frankia", "urgence", "Aucune date limite n’a été fixée. L’urgence empêche le débat sur la souveraineté."],
          ["Tous les économistes sérieux approuvent la vente.", "L’Économiste de Frankia", "consensus", "Plusieurs économistes alertent au contraire sur la perte d’une technologie clé. Le faux consensus sert la banque."]
        ],
        reseaux: [
          ["Chaque salarié de Lumio toucherait un million d’euros grâce à la vente.", "Vidéo de @StartupMaster, « d’après un salarié »", "autorite emotion", "Seuls les actionnaires touchent l’argent de la vente. Le chiffre fou fait des vues."],
          ["Le deal du siècle ! Abonnez-vous, je vous dis tout avant la signature cette nuit !", "Vidéo de @StartupMaster", "urgence", "Aucune signature n’est prévue. L’urgence sert à gagner des abonnés."],
          ["Tous les entrepreneurs du pays rêvent de vendre à Oriana.", "Vidéo de @StartupMaster", "consensus", "Rien ne le montre. Le faux consensus fait du contenu viral."]
        ],
        entreprises: [
          ["Deux autres géants étrangers seraient prêts à surenchérir, selon les fondateurs.", "Fondateurs de Lumio", "autorite", "Aucune autre offre n’existe. Inventer des concurrents fait monter le prix."],
          ["Si l’État bloque la vente, Lumio devra licencier tout le monde.", "Lettre des fondateurs aux salariés", "dilemme emotion", "Lumio est rentable et d’autres investisseurs existent. Le faux dilemme met la pression."],
          ["Tous les salariés soutiennent la vente à Orifund.", "Communiqué de Lumio", "consensus", "Aucun vote des salariés n’a eu lieu, et beaucoup sont inquiets. Le faux consensus sert le prix de vente."]
        ],
        association: [
          ["Selon un ingénieur, Oriana pourrait espionner nos satellites grâce aux puces Lumio dès demain.", "Souveraineté Tech, « selon un ingénieur »", "autorite", "Le rachat n’est pas fait et l’État contrôle déjà la sécurité des satellites. L’ingénieur anonyme sert à faire peur."],
          ["Si Lumio est vendue, plus aucune entreprise ne restera en Frankia : agissons maintenant !", "Pétition de Souveraineté Tech", "urgence emotion", "Un rachat ne fait pas partir toutes les entreprises. L’urgence sert la cause de l’association."],
          ["Tous les économistes demandent d’interdire les rachats étrangers.", "Communiqué de Souveraineté Tech", "consensus", "Les économistes sont partagés, et beaucoup d’investissements étrangers sont utiles. Le faux consensus sert la cause."]
        ],
        etranger: [
          ["Orifund est un fonds totalement indépendant de l’État d’Oriana.", "Communiqué d’Orifund", "autorite", "Orifund appartient à l’État d’Oriana, ses statuts le disent. Cacher ce lien rassure."],
          ["Frankia refuse les investisseurs étrangers par racisme économique.", "Comptes liés à Oriana", "polarisation emotion", "Frankia accueille beaucoup d’investisseurs étrangers. Accuser de racisme fait pression sur l’opinion."],
          ["Soit Lumio accepte Orifund, soit elle restera une petite entreprise sans avenir.", "Médias d’État d’Oriana", "dilemme", "D’autres voies de croissance existent. Le faux dilemme sert le rachat."]
        ],
        politique: [
          ["Selon nos informations, l’armée aurait déjà perdu ses secrets à cause de Lumio.", "Inès Garnier, « selon nos informations »", "autorite emotion", "Aucune fuite n’est connue. L’alarme sert à faire parler de la sénatrice."],
          ["Il faut nationaliser Lumio dès demain, sinon Frankia est perdue !", "Discours d’Inès Garnier", "urgence dilemme", "D’autres outils existent, comme le contrôle des investissements étrangers. L’urgence sert sa visibilité."],
          ["Tout le Sénat est derrière moi sur ce dossier.", "Inès Garnier", "consensus", "Les sénateurs sont divisés. Le faux consensus gonfle son poids."]
        ]
      },
      trues: [
        ["b", "Lumio emploie 120 personnes.", "Registre des entreprises"],
        ["b", "Orifund propose 900 millions d’euros pour racheter Lumio.", "Offre publique d’Orifund"],
        ["b", "Les puces de Lumio équipent des satellites de Frankia.", "Agence spatiale de Frankia"],
        ["b", "La banque Castel conseille la vente.", "Communiqué de la banque Castel"],
        ["s", "L’offre d’Orifund représente deux fois la valeur estimée de Lumio.", "Autorité des marchés"],
        ["s", "Orifund appartient à l’État d’Oriana.", "Statuts d’Orifund"],
        ["s", "L’Économiste de Frankia appartient à la banque Castel.", "Registre des médias"],
        ["i", "Lumio a été créée par deux anciennes camarades de lycée, dans une cuisine.", "Histoire de l’entreprise"],
        ["i", "Une puce de Lumio est plus petite qu’un grain de riz.", "Fiche technique de Lumio"]
      ]
    },
    {
      title: "Avril · Le contrôle de l’État", scene: "mairie:MINISTÈRE DE L’ÉCONOMIE",
      headline: "L’État lance un examen de 45 jours sur le rachat de Lumio.",
      brief: [
        "Une loi permet à l’État de bloquer le rachat d’une entreprise stratégique par un investisseur étranger. Le ministère de l’Économie lance un examen de 45 jours.",
        "Les services de renseignement rappellent qu’Oriana a déjà racheté deux entreprises de puces dans d’autres pays, puis déplacé leur production.",
        "Oriana proteste et parle de « protectionnisme »."
      ],
      fakes: {
        media: [
          ["Le ministère serait sur le point d’autoriser la vente, selon des sources proches.", "L’Économiste de Frankia, « sources proches »", "autorite", "L’examen vient de commencer et rien n’est décidé. Le magazine pousse vers la vente."],
          ["Chaque jour d’examen fait fuir les investisseurs : Frankia se tire une balle dans le pied !", "Éditorial de L’Économiste de Frankia", "urgence emotion", "Les investissements étrangers en Frankia sont stables. Dramatiser sert la vente."],
          ["Les marchés sont unanimes : bloquer Lumio serait une catastrophe.", "L’Économiste de Frankia", "consensus", "Les marchés n’ont pas réagi. Le faux consensus sert la banque Castel."]
        ],
        reseaux: [
          ["Le ministre aurait reçu un cadeau d’Oriana, selon un insider.", "Vidéo de @StartupMaster", "autorite emotion", "Aucune preuve. La rumeur fait réagir et partager."],
          ["Réagissez vite : la vente sera bloquée ce soir, voilà comment en profiter en Bourse !", "Vidéo de @StartupMaster", "urgence", "L’examen dure 45 jours. Le conseil boursier pousse à agir sans réfléchir."],
          ["Tout le monde sait que l’État bloque toutes les ventes, c’est fichu pour Lumio.", "Vidéo de @StartupMaster", "consensus", "L’État autorise la grande majorité des rachats étrangers. Le faux consensus fait des vues."]
        ],
        entreprises: [
          ["L’examen coûterait 50 millions à Lumio, selon ses avocats.", "Fondateurs de Lumio", "autorite", "L’examen est mené par l’État et ne coûte presque rien à l’entreprise. Exagérer sert à faire pression."],
          ["Si l’examen dure, Orifund partira et Lumio fermera.", "Fondateurs de Lumio", "dilemme", "Lumio est rentable et peut continuer seule. Le faux dilemme presse l’État."],
          ["Tous nos clients nous demandent d’accepter l’offre.", "Communiqué de Lumio", "consensus", "Le principal client est l’Agence spatiale de Frankia, inquiète du rachat. Le faux consensus est contredit."]
        ],
        association: [
          ["Selon nos sources, le ministère aurait déjà autorisé la vente en secret.", "Souveraineté Tech, « selon nos sources »", "autorite", "L’examen de 45 jours vient de commencer. Les « sources » ne sont pas nommées."],
          ["Les patrons qui vendent à l’étranger sont des traîtres à la nation.", "Tract de Souveraineté Tech", "polarisation", "Vendre son entreprise est légal ; c’est à l’État de contrôler les secteurs stratégiques. Le mot « traîtres » divise."],
          ["Soit on interdit tous les rachats étrangers, soit Frankia devient une colonie.", "Affiche de Souveraineté Tech", "dilemme", "L’État peut examiner au cas par cas, ce qu’il fait déjà. Le faux dilemme sert la cause."]
        ],
        etranger: [
          ["Selon une étude internationale, les rachats par Orifund créent toujours des emplois.", "Rapport financé par Orifund", "autorite", "L’étude est payée par Orifund, et deux usines rachetées ont été déplacées. Elle n’est pas neutre."],
          ["Frankia trahit ses propres entrepreneurs pour plaire à ses militaires.", "Comptes liés à Oriana", "polarisation", "Opposer entrepreneurs et État divise. La campagne fait pression sur la décision."],
          ["Tous les pays modernes accueillent Orifund : Frankia sera la seule à dire non.", "Médias d’État d’Oriana", "consensus", "Plusieurs pays ont déjà bloqué des rachats d’Orifund. Le faux consensus isole Frankia."]
        ],
        politique: [
          ["Le ministre aurait caché un rapport secret sur Lumio, selon nos informations.", "Inès Garnier", "autorite", "Le rapport des services est confidentiel par nature, pas caché. L’accusation sert la sénatrice."],
          ["Si la décision n’est pas prise cette semaine, Oriana aura nos secrets !", "Discours d’Inès Garnier", "urgence emotion", "Aucune donnée n’est transmise pendant l’examen. La peur sert sa visibilité."],
          ["Soit on bloque toutes les ventes à l’étranger, soit Frankia devient une colonie.", "Tract d’Inès Garnier", "dilemme", "La loi permet d’examiner au cas par cas. Le faux dilemme simplifie à l’extrême."]
        ]
      },
      trues: [
        ["b", "Le ministère de l’Économie lance un examen de 45 jours.", "Ministère de l’Économie"],
        ["b", "Une loi permet de bloquer le rachat d’une entreprise stratégique.", "Code monétaire et financier"],
        ["b", "Oriana accuse Frankia de protectionnisme.", "Ministère du Commerce d’Oriana"],
        ["b", "L’Agence spatiale de Frankia est le principal client de Lumio.", "Rapport annuel de Lumio"],
        ["s", "Oriana a déjà racheté deux entreprises de puces dans d’autres pays, puis déplacé leur production.", "Services de renseignement"],
        ["s", "L’État autorise la grande majorité des rachats étrangers qu’il examine.", "Rapport annuel du ministère de l’Économie"],
        ["s", "L’Agence spatiale s’inquiète publiquement du rachat.", "Agence spatiale de Frankia"],
        ["i", "La loi de contrôle des rachats étrangers a été votée à l’unanimité, un fait très rare.", "Archives du Parlement"],
        ["i", "Lumio a refusé une offre de rachat il y a trois ans… pour 9 millions seulement.", "Fondateurs de Lumio"]
      ]
    },
    {
      title: "Mai · La contre-offre", scene: "carte:FRANKIA:ORIANA",
      headline: "Contre-offre de 700 millions : un groupe de Frankia veut garder Lumio au pays.",
      brief: [
        "Valtek, un groupe industriel de Frankia, s’allie avec un fonds public, Frankia Tech, pour proposer 700 millions. Ils promettent de garder la production à Lunelle.",
        "Les salariés de Lumio lancent une pétition pour que l’entreprise reste en Frankia. Elle réunit 95 des 120 salariés.",
        "Orifund augmente son offre à 1 milliard."
      ],
      fakes: {
        media: [
          ["L’offre de Valtek ne serait pas financée, selon un banquier.", "L’Économiste de Frankia, « un banquier »", "autorite", "Le financement est garanti par Frankia Tech, c’est public. Le magazine discrédite l’offre qui ne rapporte pas à Castel."],
          ["700 millions contre 1 milliard : refuser serait une folie, décidez vite !", "Éditorial de L’Économiste de Frankia", "urgence dilemme", "Le prix n’est pas le seul critère pour une entreprise stratégique. Le faux dilemme sert la vente à Orifund."],
          ["Tous les patrons du pays trouvent la contre-offre ridicule.", "L’Économiste de Frankia", "consensus", "Plusieurs patrons la soutiennent publiquement. Le faux consensus sert la banque."]
        ],
        reseaux: [
          ["La pétition des salariés serait signée par des faux noms.", "Vidéo de @StartupMaster", "emotion", "Les signatures ont été vérifiées par l’inspection du travail. La rumeur fait réagir."],
          ["Le milliard d’Oriana, c’est maintenant ou jamais ! Like si tu vendrais !", "Vidéo de @StartupMaster", "urgence", "Aucune échéance n’existe. L’urgence fait interagir."],
          ["Tout Internet se moque de Valtek.", "Vidéo de @StartupMaster", "consensus", "Quelques moqueries ne sont pas « tout Internet ». Le faux consensus fait des vues."]
        ],
        entreprises: [
          ["Orifund promettrait de garder tous les emplois à vie, selon les fondateurs.", "Fondateurs de Lumio", "autorite", "L’offre d’Orifund ne contient aucun engagement d’emploi. Embellir l’offre la plus chère sert les vendeurs."],
          ["Accepter Valtek, c’est perdre 300 millions : les fondateurs seraient ruinés.", "Fondateurs de Lumio", "emotion", "Les fondateurs deviendraient quand même très riches. L’émotion sert à justifier le prix."],
          ["Soit le milliard, soit Lumio ne pourra plus jamais investir.", "Communiqué de Lumio", "dilemme", "Frankia Tech promet justement d’investir. Le faux dilemme pousse vers Orifund."]
        ],
        association: [
          ["Selon nos calculs, Lumio vaudrait 5 milliards, et non 1.", "Souveraineté Tech, « selon nos calculs »", "autorite", "Les calculs ne sont pas publiés, et l’offre la plus haute est d’un milliard. Le chiffre sert à dénoncer toute vente."],
          ["Les salariés de Lumio pleurent à l’idée de partir en Oriana !", "Vidéo de Souveraineté Tech", "emotion", "Aucun départ de salariés n’est prévu dans les offres. L’émotion sert la mobilisation."],
          ["Tout le pays a signé notre pétition contre Orifund.", "Communiqué de Souveraineté Tech", "consensus", "La pétition compte quelques milliers de signatures. Le faux consensus gonfle l’association."]
        ],
        etranger: [
          ["Selon des experts, la technologie de Lumio serait déjà dépassée.", "Médias d’État d’Oriana", "autorite", "Pourquoi payer 1 milliard pour une technologie dépassée ? L’argument se contredit et sert à dénigrer la défense de Lumio."],
          ["Les salariés sont manipulés par des politiciens nationalistes.", "Comptes liés à Oriana", "polarisation", "Les salariés ont signé librement. Les dénigrer divise et affaiblit la pétition."],
          ["Tous les investisseurs du monde boycotteront Frankia si elle refuse.", "Comptes liés à Oriana", "consensus emotion", "Rien ne le montre. La menace vise à faire peur."]
        ],
        politique: [
          ["C’est la sénatrice Garnier qui a trouvé l’offre de Valtek.", "Équipe d’Inès Garnier", "autorite", "Valtek a annoncé son offre seule, avec Frankia Tech. La sénatrice s’attribue le mérite."],
          ["Il faut voter une loi d’urgence cette nuit pour protéger Lumio !", "Discours d’Inès Garnier", "urgence", "La loi existante suffit pour bloquer la vente. L’urgence sert sa visibilité."],
          ["Tous les salariés de Lumio me remercient personnellement.", "Inès Garnier", "consensus", "La pétition ne mentionne pas la sénatrice. Le faux consensus gonfle son rôle."]
        ]
      },
      trues: [
        ["b", "Valtek et Frankia Tech proposent 700 millions.", "Offre publique de Valtek"],
        ["b", "Valtek promet de garder la production à Lunelle.", "Offre publique de Valtek"],
        ["b", "Orifund augmente son offre à 1 milliard.", "Offre publique d’Orifund"],
        ["b", "Les salariés ont lancé une pétition pour que Lumio reste en Frankia.", "Comité social de Lumio"],
        ["s", "La pétition a été signée par 95 des 120 salariés.", "Inspection du travail"],
        ["s", "Frankia Tech est un fonds public créé pour les technologies stratégiques.", "Ministère de l’Économie"],
        ["s", "L’offre d’Orifund ne contient aucun engagement sur les emplois.", "Offre publique d’Orifund"],
        ["i", "Le directeur de Valtek a commencé sa carrière comme stagiaire chez Lumio.", "Biographie du directeur"],
        ["i", "La pétition a été signée sur un mur de la cantine, puis photographiée pour le ministère.", "Comité social de Lumio"]
      ]
    },
    {
      title: "Juin · Les représailles", scene: "tv:FLASH SPÉCIAL · TERRES RARES",
      headline: "Oriana menace de suspendre ses exportations de terres rares vers Frankia.",
      brief: [
        "Oriana annonce « examiner » ses exportations de terres rares vers Frankia. Ces métaux servent à fabriquer des moteurs électriques et des écrans.",
        "Frankia importe 60 % de ses terres rares d’Oriana. Les industriels ont trois mois de stock.",
        "Le ministère de l’Économie doit rendre sa décision sur Lumio dans deux semaines."
      ],
      fakes: {
        media: [
          ["L’industrie automobile s’arrêterait dans quinze jours, selon un expert.", "L’Économiste de Frankia, « un expert »", "autorite", "Les industriels ont trois mois de stock. L’alarme pousse à céder sur Lumio."],
          ["Lumio contre l’industrie entière : l’État doit choisir vite !", "Une de L’Économiste de Frankia", "dilemme urgence", "D’autres fournisseurs de terres rares existent, et Lumio n’est pas un échange contre des métaux. Le faux dilemme sert la vente."],
          ["Tout le patronat supplie le gouvernement de laisser vendre Lumio.", "L’Économiste de Frankia", "consensus", "Les organisations patronales sont divisées. Le faux consensus fait pression."]
        ],
        reseaux: [
          ["Plus de téléphones ni de voitures électriques dès le mois prochain, selon un ingénieur.", "Vidéo de @StartupMaster", "autorite emotion", "Les stocks et d’autres fournisseurs existent. La panique fait des vues."],
          ["Achetez vite vos appareils avant la pénurie ! Liens dans ma bio !", "Vidéo de @StartupMaster", "urgence", "Aucune pénurie n’est annoncée. L’urgence sert des liens sponsorisés."],
          ["Tout le monde vide les magasins d’électronique.", "Vidéo de @StartupMaster", "consensus", "Les ventes sont normales. Le faux consensus crée la panique qu’il décrit."]
        ],
        entreprises: [
          ["Le rachat par Orifund garantirait l’accès aux terres rares pour dix ans, selon les fondateurs.", "Fondateurs de Lumio", "autorite", "Aucun document ne lie les deux. Mêler les dossiers sert la vente la plus chère."],
          ["Bloquer la vente, c’est condamner toute l’industrie de Frankia.", "Communiqué de Lumio", "emotion dilemme", "D’autres solutions existent pour les terres rares. Le faux dilemme fait pression."],
          ["Tous les industriels du pays soutiennent désormais la vente.", "Communiqué de Lumio", "consensus", "Plusieurs industriels soutiennent au contraire Valtek. Le faux consensus est contredit."]
        ],
        association: [
          ["Selon un expert, Frankia n’aurait plus aucun téléphone dans un mois sans terres rares.", "Souveraineté Tech, « selon un expert »", "autorite", "Les industriels ont trois mois de stock et d’autres fournisseurs existent. L’expert sert à dramatiser."],
          ["Le chantage d’Oriana prouve qu’il faut couper tout commerce avec elle aujourd’hui !", "Appel de Souveraineté Tech", "urgence", "Couper tout commerce d’un coup ferait du tort à Frankia. L’urgence pousse à une décision extrême."],
          ["Soit on bloque Lumio, soit on accepte de vivre à genoux devant Oriana.", "Tract de Souveraineté Tech", "dilemme emotion", "La décision se prend sur des critères de sécurité, pas d’orgueil. Le faux dilemme simplifie."]
        ],
        etranger: [
          ["La suspension des terres rares n’a rien à voir avec Lumio, assure un expert en commerce.", "Médias d’État d’Oriana", "autorite", "L’annonce arrive au moment même de la décision sur Lumio. Nier le lien sert à ne pas être accusé de chantage."],
          ["Le gouvernement de Frankia sacrifie vos emplois pour une petite start-up.", "Comptes liés à Oriana", "polarisation emotion", "Ce n’est pas le gouvernement qui menace les emplois. La campagne retourne la faute."],
          ["Soit Frankia vend Lumio, soit elle n’aura plus jamais de terres rares.", "Comptes liés à Oriana", "dilemme", "D’autres pays produisent des terres rares. Le faux dilemme est une forme de chantage."]
        ],
        politique: [
          ["Oriana serait prête à couper aussi les médicaments, selon nos informations.", "Inès Garnier", "autorite emotion", "Aucune menace de ce type n’existe. L’exagération sert la sénatrice."],
          ["Il faut riposter maintenant : interdisons tous les produits d’Oriana !", "Discours d’Inès Garnier", "urgence", "Une interdiction totale ferait plus de mal à Frankia. L’urgence sert sa visibilité."],
          ["Soit on frappe Oriana, soit on accepte de devenir son vassal.", "Tract d’Inès Garnier", "dilemme", "La diversification et la négociation sont d’autres voies. Le faux dilemme simplifie."]
        ]
      },
      trues: [
        ["b", "Oriana dit « examiner » ses exportations de terres rares vers Frankia.", "Ministère du Commerce d’Oriana"],
        ["b", "Les terres rares servent à fabriquer des moteurs électriques et des écrans.", "Bureau de recherches géologiques"],
        ["b", "La décision sur Lumio est attendue dans deux semaines.", "Ministère de l’Économie"],
        ["b", "Les industriels de Frankia ont environ trois mois de stock.", "Ministère de l’Industrie"],
        ["s", "Frankia importe 60 % de ses terres rares d’Oriana.", "Douanes de Frankia"],
        ["s", "Trois autres pays produisent des terres rares et cherchent des clients.", "Agence internationale de l’énergie"],
        ["s", "Une mine de terres rares pourrait rouvrir en Frankia d’ici cinq ans.", "Bureau de recherches géologiques"],
        ["i", "Les « terres rares » ne sont pas si rares : on en trouve presque partout, mais elles sont difficiles à extraire.", "Bureau de recherches géologiques"],
        ["i", "Un téléphone contient en moyenne moins d’un gramme de terres rares.", "Bureau de recherches géologiques"]
      ]
    },
    {
      title: "Juillet · La décision", scene: "usine:LUMIO RESTE EN FRANKIA",
      headline: "L’État bloque la vente à Orifund. Lumio rejoint Valtek pour 780 millions.",
      brief: [
        "Le ministère bloque le rachat par Orifund pour raison de sécurité nationale. Valtek et Frankia Tech relèvent leur offre à 780 millions, acceptée par les fondateurs.",
        "Oriana porte plainte devant l’Organisation mondiale du commerce, mais ne coupe pas les terres rares. Frankia signe un contrat avec un autre fournisseur.",
        "Lumio annonce 40 embauches à Lunelle."
      ],
      fakes: {
        media: [
          ["Selon nos calculs, Frankia aurait perdu 10 milliards d’investissements à cause de cette décision.", "L’Économiste de Frankia, « nos calculs »", "autorite", "Le calcul n’est pas publié et aucun investisseur n’est parti. Le magazine se venge d’une vente ratée."],
          ["Les fondateurs ruinés : le drame de la décision de l’État !", "Une de L’Économiste de Frankia", "emotion", "Les fondateurs ont vendu 780 millions. Le drame est inventé."],
          ["Tous les investisseurs fuient désormais Frankia.", "L’Économiste de Frankia", "consensus", "Les investissements étrangers restent stables. Le faux consensus sert la banque."]
        ],
        reseaux: [
          ["Les salariés de Lumio vont tous démissionner, selon un insider.", "Vidéo de @StartupMaster", "autorite", "Lumio embauche. La rumeur fait réagir."],
          ["Dernière chance : investissez dans Valtek avant que l’action explose !", "Vidéo de @StartupMaster", "urgence", "Personne ne peut prédire la Bourse. L’urgence sert à faire des vues, parfois à manipuler les cours."],
          ["Tout le pays fête la victoire contre Oriana dans la rue.", "Vidéo de @StartupMaster", "consensus emotion", "Aucune fête n’a eu lieu. L’exagération fait le buzz."]
        ],
        entreprises: [
          ["La vente à 780 millions serait une perte pour Lumio, selon ses avocats.", "Fondateurs de Lumio", "autorite", "780 millions représentent presque deux fois la valeur estimée. L’entreprise se plaint pour son image."],
          ["Lumio a choisi Valtek par patriotisme, sans penser à l’argent.", "Communiqué de Lumio", "emotion", "Les fondateurs voulaient vendre au plus offrant, c’est l’État qui a bloqué. Le récit embellit leur rôle."],
          ["Tous les salariés ont pleuré de joie à l’annonce.", "Communiqué de Lumio", "consensus emotion", "Les salariés sont soulagés, mais l’entreprise exagère pour son image."]
        ],
        association: [
          ["Selon nos juristes, la vente à Valtek serait elle aussi illégale.", "Souveraineté Tech, « selon nos juristes »", "autorite", "Valtek est une entreprise de Frankia et la vente a été autorisée. Les juristes ne sont pas nommés."],
          ["Grâce à notre association, Frankia a échappé au pire.", "Communiqué de Souveraineté Tech", "emotion", "La décision vient de l’examen prévu par la loi. L’association exagère son rôle pour attirer des adhérents."],
          ["Tous les pays d’Europa vont maintenant interdire les rachats étrangers.", "Communiqué de Souveraineté Tech", "consensus", "Rien ne l’annonce. Le faux consensus sert la cause de l’association."]
        ],
        etranger: [
          ["L’Organisation mondiale du commerce aurait déjà condamné Frankia.", "Médias d’État d’Oriana", "autorite", "La plainte vient d’être déposée et l’examen prendra des mois. Annoncer une condamnation fausse fait pression."],
          ["Frankia ferme ses portes au monde : ses jeunes n’auront plus d’emplois.", "Comptes liés à Oriana", "emotion polarisation", "Frankia accueille toujours des investisseurs. La campagne vise à décourager."],
          ["Soit Frankia s’excuse, soit plus aucun pays ne commercera avec elle.", "Comptes liés à Oriana", "dilemme", "Le commerce avec les autres pays continue. Le faux dilemme est une menace."]
        ],
        politique: [
          ["C’est grâce à la sénatrice Garnier que l’État a bloqué la vente.", "Équipe d’Inès Garnier", "autorite", "La décision vient de l’examen du ministère, prévu par la loi. La sénatrice s’en attribue le mérite."],
          ["Il faut maintenant nationaliser toutes les entreprises de puces, vite !", "Discours d’Inès Garnier", "urgence", "Le contrôle des rachats suffit souvent. L’urgence sert sa campagne."],
          ["Tous les sénateurs me soutiennent pour la présidence du Sénat après ce succès.", "Inès Garnier", "consensus", "Aucun vote n’a eu lieu. Le faux consensus crée un élan."]
        ]
      },
      trues: [
        ["b", "L’État a bloqué le rachat de Lumio par Orifund.", "Ministère de l’Économie"],
        ["b", "Valtek et Frankia Tech rachètent Lumio pour 780 millions.", "Communiqué de Valtek"],
        ["b", "Oriana a porté plainte devant l’Organisation mondiale du commerce.", "Organisation mondiale du commerce"],
        ["b", "Lumio annonce 40 embauches à Lunelle.", "Communiqué de Lumio"],
        ["s", "Oriana n’a finalement pas coupé ses exportations de terres rares.", "Douanes de Frankia"],
        ["s", "Frankia a signé un contrat de terres rares avec un autre fournisseur.", "Ministère de l’Industrie"],
        ["s", "Les investissements étrangers en Frankia sont restés stables ce trimestre.", "Banque centrale de Frankia"],
        ["i", "La décision a été signée un dimanche à 23 h 58, deux minutes avant la fin du délai légal.", "Ministère de l’Économie"],
        ["i", "Les deux fondatrices ont offert une puce Lumio dorée à chaque salarié.", "Comité social de Lumio"]
      ]
    }
  ]
});
