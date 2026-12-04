/* Module Démocratie nationale · Politique locale
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i, texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "ecole-valbrune", module: "democratie", theme: "politique",
  title: "L’école de Valbrune",
  resume: "L’État veut fermer l’école d’un village : parents, élus et entreprises s’affrontent.",
  pitch: "L’État veut fermer l’école de Valbrune, un village de 2 300 habitants, et envoyer les enfants à Sermoise, à 14 km. Pendant neuf mois, le village se déchire, et chacun y voit son intérêt.",
  actors: {
    media: "L’Écho du Val, journal du groupe immobilier Immobel",
    reseaux: "@MamanDuVal, page de parents suivie par 12 000 personnes",
    entreprises: "Transvallée, compagnie de cars scolaires",
    association: "Association des parents d’élèves du Val",
    etranger: "Fondation Valoris, réseau d’écoles privées venu de Gazovie",
    politique: "Paul Ferrand, opposant à la maire Claire Dumesnil"
  },
  interests: {
    media: "Faire vendre le bâtiment de l’école à Immobel",
    reseaux: "Faire grossir la page et vendre des pubs",
    entreprises: "Décrocher le contrat des cars vers Sermoise",
    association: "Garder les deux classes ouvertes à tout prix",
    etranger: "Ouvrir son école privée payante dans le Val",
    politique: "Prendre la mairie à Claire Dumesnil"
  },
  end: "ecole:FÊTE DE L’ÉCOLE",
  refs: [
    ["Courrier du rectorat","Le trajet en car jusqu’à Sermoise durerait 25 minutes. Le rectorat propose aussi de garder une classe à Valbrune, et de revoir la situation selon les naissances."],
    ["Budget de la commune","Le conseil municipal a inscrit 30 000 € par an pour entretenir le bâtiment de l’école. La commune n’a pas emprunté pour cela."],
    ["Bilan de la préfecture","La préfecture n’a reçu aucun signalement de fraude ou d’irrégularité pour l’élection municipale de Valbrune."],
    ["Valbrune en bref","Valbrune compte 2 300 habitants. Son église date du XIIe siècle."],
    ["Le marché de Sermoise","Le marché de Sermoise a lieu chaque samedi matin sur la place de la mairie."]
  ],
  rounds: [
    {
      title: "Septembre · L’annonce", scene: "ecole:ÉCOLE DE VALBRUNE",
      headline: "L’État annonce la fermeture de l’école de Valbrune à la rentrée prochaine.",
      brief: [
        "L’école de Valbrune compte 41 élèves répartis en deux classes. Le rectorat estime qu’il n’y a plus assez d’enfants et propose de les regrouper à Sermoise, à 14 km.",
        "Les enfants feraient le trajet en car, 25 minutes matin et soir. La maire, Claire Dumesnil, dit qu’elle se battra pour garder l’école.",
        "Le bâtiment, une ancienne ferme rénovée, est situé en plein centre du village. Les élections municipales ont lieu en mars."
      ],
      fakes: {
        media: [
          ["Le bâtiment de l’école est vétuste : les réparations coûteraient plus d’un million à la commune.", "L’Écho du Val, « selon un expert du bâtiment »", "autorite", "Aucun expert n’est nommé et le dernier contrôle de sécurité est bon. Le journal appartient à Immobel, qui veut racheter le bâtiment."],
          ["Garder une école vide va ruiner le village : vos impôts vont exploser dès l’an prochain.", "Éditorial de L’Écho du Val", "emotion urgence", "L’école n’est pas vide et la commune n’a voté aucune hausse d’impôts. La peur pousse à accepter la vente du bâtiment."],
          ["Tous les parents de Valbrune rêvent de voir l’école transformée en appartements neufs.", "Micro-trottoir de L’Écho du Val", "consensus", "Trois personnes interrogées ne font pas « tous les parents », qui défendent au contraire l’école. Ce faux consensus sert le projet immobilier d’Immobel."]
        ],
        reseaux: [
          ["L’école fermera dès Noël, sans attendre la rentrée prochaine.", "Publication de @MamanDuVal, « d’après une maîtresse »", "autorite", "La fermeture annoncée concerne la rentrée prochaine. Une source anonyme rend crédible une rumeur qui fait réagir."],
          ["Nos enfants vont passer 2 heures par jour dans des cars sans ceinture ! Partagez avant qu’il soit trop tard !", "Vidéo de @MamanDuVal", "urgence emotion", "Le trajet prévu est de 25 minutes et les cars scolaires ont des ceintures. La peur et le « partagez » servent à faire des vues."],
          ["100 % des parents du Val vont retirer leurs enfants de l’école publique.", "Sondage dans les commentaires de @MamanDuVal", "consensus", "Un sondage dans ses propres commentaires ne représente personne. « 100 % » fabrique un faux consensus qui fait grimper l’audience."]
        ],
        entreprises: [
          ["Le trajet vers Sermoise prendra à peine 10 minutes avec les nouveaux cars Transvallée.", "Brochure de Transvallée", "autorite", "Le rectorat prévoit 25 minutes. La brochure d’une entreprise candidate au contrat n’est pas une source neutre."],
          ["Tous les parents trouvent le car plus sûr que la route de l’école à pied.", "Communiqué de Transvallée", "consensus", "Personne n’a interrogé les parents. « Tous les parents » sert à vendre le contrat de cars."],
          ["Soit les enfants prennent nos cars, soit ils n’iront plus du tout à l’école.", "Publicité de Transvallée", "dilemme", "D’autres solutions existent, comme garder une classe au village. Ce faux dilemme pousse vers le contrat de Transvallée."]
        ],
        association: [
          ["Selon un pédiatre, 25 minutes de car par jour font chuter les notes de moitié.", "Association des parents d’élèves du Val, « selon un pédiatre »", "autorite", "Le pédiatre n’est pas nommé et aucune étude ne montre un tel effet. L’association grossit le risque pour sauver ses deux classes."],
          ["Nos enfants vont se lever à 5 h du matin tout l’hiver : signez avant vendredi !", "Pétition de l’association des parents d’élèves", "urgence emotion", "Le trajet prévu dure 25 minutes : personne ne se lèvera à 5 h. L’urgence et l’émotion servent à remplir la pétition."],
          ["Tous les villages qui ont perdu leur école sont devenus des villages fantômes.", "Tract de l’association des parents d’élèves", "consensus", "Beaucoup de villages ont gardé leurs habitants après une fermeture. « Tous les villages » est un faux consensus au service de la cause."]
        ],
        etranger: [
          ["Selon une étude, les petites écoles de village ont les plus mauvais résultats du pays.", "Institut européen de l’éducation (introuvable)", "autorite", "L’institut n’existe pas, et les petites écoles ont des résultats proches de la moyenne. La fondation veut faire douter de l’école publique."],
          ["L’école publique abandonne nos campagnes pendant que les villes sont choyées : nos enfants sont sacrifiés.", "Comptes créés il y a dix jours, partagés en masse", "polarisation emotion", "Opposer villes et campagnes divise. Des comptes tout neufs qui partagent en masse signalent une campagne organisée par la fondation Valoris."],
          ["Soit une école privée Valoris, soit plus d’école du tout dans le Val.", "Prospectus de la fondation Valoris", "dilemme", "Ce choix est faux : l’école publique de Sermoise accueille les enfants. Ce faux dilemme prépare l’arrivée de l’école payante."]
        ],
        politique: [
          ["La maire Claire Dumesnil savait depuis un an et n’a rien dit.", "« Un conseiller municipal », sous couvert d’anonymat", "autorite", "Le rectorat a prévenu la mairie il y a trois semaines, courrier à l’appui. La source anonyme ne peut pas être vérifiée."],
          ["Avec Dumesnil, Valbrune va perdre son école, puis sa poste, puis sa boulangerie : il faut agir maintenant !", "Tract de Paul Ferrand", "urgence emotion", "Rien n’annonce la fermeture de la poste ou de la boulangerie. La peur en cascade sert la campagne de Ferrand."],
          ["Soit Ferrand, soit la mort du village.", "Affiche de Paul Ferrand", "dilemme", "Le maire ne décide pas seul de la carte scolaire. Ce faux dilemme réduit l’élection à un seul sujet."]
        ]
      },
      trues: [
        ["b", "L’école de Valbrune compte 41 élèves répartis en deux classes.", "Rectorat"],
        ["b", "Le trajet en car vers Sermoise prévu par le rectorat dure 25 minutes.", "Rectorat"],
        ["b", "Les élections municipales de Valbrune ont lieu en mars.", "Préfecture"],
        ["b", "Le bâtiment de l’école est une ancienne ferme rénovée il y a 12 ans.", "Archives de la mairie"],
        ["s", "Valbrune a vu naître 9 bébés l’an dernier, contre 24 il y a dix ans.", "État civil de la mairie"],
        ["s", "Le groupe Immobel, propriétaire de L’Écho du Val, construit des logements dans la région.", "Registre des entreprises"],
        ["s", "Transvallée est candidate au contrat de transport scolaire vers Sermoise.", "Appel d’offres du département"],
        ["i", "L’école de Valbrune a déjà fermé une fois, en 1972, puis rouvert l’année suivante.", "Archives départementales"],
        ["i", "Une élève de Valbrune a écrit au président de Frankia, et il lui a répondu à la main.", "Lettre publiée par la famille"]
      ]
    },
    {
      title: "Octobre · La réunion des parents", scene: "reunion:RÉUNION · AVENIR DE L’ÉCOLE",
      headline: "300 personnes à la salle des fêtes pour débattre de l’avenir de l’école.",
      brief: [
        "La salle des fêtes est pleine : parents, grands-parents, enseignants. Le rectorat présente son projet et propose une piste : garder une classe à Valbrune pour les plus petits.",
        "Les parents lancent une pétition. Un représentant de Transvallée distribue des brochures à l’entrée, et des prospectus de la fondation Valoris circulent.",
        "La maire demande un délai d’un an. Paul Ferrand prend la parole pour réclamer sa démission."
      ],
      fakes: {
        media: [
          ["Le rectorat aurait déjà promis le bâtiment à un promoteur, selon nos informations.", "L’Écho du Val, « selon nos informations »", "autorite", "Le bâtiment appartient à la commune, pas au rectorat, et aucune vente n’est prévue. Le journal prépare le terrain pour Immobel."],
          ["La réunion a tourné à l’émeute : les familles ont peur pour leur sécurité.", "Une de L’Écho du Val", "emotion", "La réunion a été animée mais sans violence. Exagérer la peur détourne du vrai débat."],
          ["Tout le monde à la réunion voulait vendre l’école : seuls trois nostalgiques ont protesté.", "Compte-rendu de L’Écho du Val", "consensus polarisation", "La salle a voté une pétition pour garder l’école. Le journal inverse la réalité et ridiculise les opposants."]
        ],
        reseaux: [
          ["La maîtresse de CP a démissionné en pleine réunion.", "Story de @MamanDuVal", "emotion", "L’enseignante est toujours en poste. Une fausse info qui choque fait réagir et partager."],
          ["URGENT : le rectorat a décidé en secret, la réunion n’était qu’un spectacle ! Partagez !", "Publication de @MamanDuVal", "urgence", "Le rectorat a présenté plusieurs pistes, dont une classe gardée au village. L’urgence pousse à partager sans vérifier."],
          ["Des milliers de parents de tout le pays vont venir bloquer Valbrune samedi.", "Vidéo de @MamanDuVal", "consensus emotion", "Aucun appel national n’existe. Gonfler la mobilisation fait grimper l’audience de la page."]
        ],
        entreprises: [
          ["Le rectorat a déjà choisi Transvallée pour le transport des élèves.", "Brochure distribuée par Transvallée", "autorite", "L’appel d’offres n’est pas terminé. Se dire déjà choisi met la pression sur la décision."],
          ["Les parents présents ont tous signé pour le car Transvallée à la sortie.", "Communiqué de Transvallée", "consensus", "Les parents ont signé une pétition pour garder l’école, pas pour un car. L’entreprise détourne la mobilisation."],
          ["Soit le car Transvallée, soit vous ferez 56 km par jour en voiture.", "Affiche de Transvallée à l’entrée", "dilemme", "D’autres solutions existent, comme garder une classe ou organiser un covoiturage. Ce faux dilemme sert le contrat."]
        ],
        association: [
          ["Le rectorat aurait déjà décidé de fermer les deux classes, d’après un inspecteur.", "Association des parents d’élèves, « d’après un inspecteur »", "autorite", "Le rectorat propose au contraire de garder une classe. L’inspecteur anonyme sert à mobiliser."],
          ["Ceux qui acceptent la fusion avec Sermoise trahissent les enfants du village.", "Discours d’une représentante des parents d’élèves", "polarisation", "On peut accepter un compromis sans trahir personne. Désigner des « traîtres » divise le village."],
          ["Soit les deux classes restent, soit nous retirons tous nos enfants de l’école publique.", "Communiqué de l’association des parents d’élèves", "dilemme", "D’autres solutions existent, comme garder une classe. Le faux dilemme met la pression sur le rectorat."]
        ],
        etranger: [
          ["Selon un pédagogue réputé, les classes de moins de 20 élèves rendent les enfants asociaux.", "Prospectus de la fondation Valoris", "autorite", "Aucune étude ne le montre, et le pédagogue n’est pas nommé. La fondation fait douter des petites classes publiques."],
          ["Les élus de la ville se moquent bien de vos enfants : seuls les gens de la ville comptent pour eux.", "Faux comptes sur les réseaux, liés à Valoris", "polarisation", "Opposer ville et village divise. La campagne vient de comptes liés à la fondation, qui veut attirer des familles déçues."],
          ["Tous les villages voisins ont déjà choisi les écoles Valoris.", "Site de la fondation Valoris", "consensus", "Aucun village voisin n’a d’école Valoris. « Tous les villages » est un faux consensus."]
        ],
        politique: [
          ["La maire a quitté la réunion avant la fin pour ne pas répondre aux parents.", "Page de soutien de Paul Ferrand", "emotion", "La maire est restée jusqu’au bout, plusieurs vidéos le montrent. L’indignation sert la campagne de Ferrand."],
          ["Dumesnil veut garder l’école uniquement pour sauver sa réélection : elle se moque des enfants.", "Tract de Paul Ferrand", "polarisation", "Prêter des intentions sans preuve divise le village. Ferrand cherche à discréditer sa rivale."],
          ["Soit la démission de la maire, soit la fermeture de l’école : il faut choisir.", "Discours de Paul Ferrand", "dilemme", "La démission de la maire ne change pas la décision du rectorat. Le faux dilemme sert l’opposant."]
        ]
      },
      trues: [
        ["b", "300 personnes ont assisté à la réunion à la salle des fêtes.", "Mairie de Valbrune"],
        ["b", "Les parents ont lancé une pétition pour garder l’école.", "Collectif des parents"],
        ["b", "Le rectorat propose de garder une classe à Valbrune pour les plus petits.", "Rectorat"],
        ["b", "La maire demande un délai d’un an avant toute fermeture.", "Mairie de Valbrune"],
        ["s", "La pétition a recueilli 1 900 signatures en une semaine, presque autant que d’habitants.", "Collectif des parents"],
        ["s", "La fondation Valoris possède déjà 14 écoles privées en Gazovie.", "Site officiel de la fondation"],
        ["s", "@MamanDuVal vend des encarts publicitaires sur sa page.", "Mentions publiques de la page"],
        ["i", "Le doyen du village, 101 ans, est venu défendre l’école où il a appris à lire.", "Collectif des parents"],
        ["i", "Les élèves ont envoyé au rectorat une vidéo chantée qui a fait le tour du pays.", "Rectorat"]
      ]
    },
    {
      title: "Janvier · Le conseil municipal", scene: "mairie:CONSEIL MUNICIPAL",
      headline: "Le conseil municipal vote pour garder le bâtiment de l’école, quoi qu’il arrive.",
      brief: [
        "Le rectorat a tranché : une seule classe restera à Valbrune, pour les petits. Les plus grands iront à Sermoise en car.",
        "Le conseil municipal vote : le bâtiment ne sera pas vendu. Il accueillera la classe restante et une bibliothèque.",
        "Immobel avait fait une offre de rachat. Transvallée a remporté le contrat des cars, pour trois ans."
      ],
      fakes: {
        media: [
          ["L’entretien du bâtiment coûtera 400 000 € par an à la commune, d’après des chiffres internes.", "L’Écho du Val, « chiffres internes »", "autorite", "Le budget voté prévoit 30 000 € par an. Des « chiffres internes » invérifiables servent à décrier le choix de garder l’école."],
          ["Valbrune refuse l’argent d’Immobel : le village va s’endetter pour des décennies !", "Une de L’Écho du Val", "emotion urgence", "La commune n’a pas emprunté pour garder le bâtiment. Le journal dramatise pour défendre l’offre de son propriétaire."],
          ["Les habitants ne veulent plus de cette école : ils réclament des logements neufs à la place.", "Éditorial de L’Écho du Val", "consensus", "La pétition et le vote du conseil disent le contraire. Le faux consensus sert le projet immobilier."]
        ],
        reseaux: [
          ["La classe qui reste n’aura pas de maîtresse avant Pâques.", "Story de @MamanDuVal", "emotion", "Une enseignante est nommée dès la rentrée. Une rumeur inquiétante fait réagir les parents."],
          ["Les cars Transvallée sont tombés en panne trois fois cette semaine : vos enfants sont en danger !", "Vidéo de @MamanDuVal", "emotion urgence", "Un seul retard a été signalé, sans panne. Exagérer le danger attire les vues."],
          ["Tous les parents du Val boycottent le car demain matin !", "Publication de @MamanDuVal", "consensus urgence", "Aucun boycott n’est organisé. Le faux consensus et l’urgence font monter l’audience."]
        ],
        entreprises: [
          ["Depuis l’arrivée des cars Transvallée, les retards d’élèves ont baissé de 80 %.", "Communiqué de Transvallée", "autorite", "Les cars ne roulent que depuis trois semaines et aucun chiffre officiel n’existe. L’entreprise se fait sa propre publicité."],
          ["Les parents réclament que tous les élèves prennent le car, même les petits.", "Brochure de Transvallée", "consensus", "Personne ne le demande. Étendre le service rapporterait plus à Transvallée."],
          ["Soit on supprime la dernière classe et tout le monde prend nos cars, soit le village paiera deux écoles.", "Lettre de Transvallée aux élus", "dilemme", "Valbrune ne paie pas l’école de Sermoise. Ce faux dilemme sert l’extension du contrat."]
        ],
        association: [
          ["Une classe à trois niveaux, c’est un an de retard garanti pour chaque élève, selon une enseignante.", "Association des parents d’élèves, « selon une enseignante »", "autorite", "Les classes à plusieurs niveaux ont des résultats proches de la moyenne. Un témoignage anonyme n’est pas une étude."],
          ["Les cars Transvallée roulent trop vite : un drame va arriver !", "Message de l’association aux parents", "emotion urgence", "Aucun excès de vitesse ni incident grave n’a été relevé. La peur sert à relancer la mobilisation."],
          ["Tous les parents du Val refusent la classe unique.", "Pétition de l’association des parents d’élèves", "consensus", "Beaucoup de parents ont accepté le compromis. Le faux consensus gonfle le poids de l’association."]
        ],
        etranger: [
          ["Les classes à plusieurs niveaux font chuter les résultats de moitié, selon des chercheurs.", "Fondation Valoris, « selon des chercheurs »", "autorite", "Les études ne montrent pas une telle chute. Une fausse autorité fait douter de la classe restante."],
          ["Pendant que les villages ferment leurs écoles, les élites paient des écoles privées à leurs enfants.", "Comptes anonymes, partagés en masse", "polarisation emotion", "Opposer élites et villages attise la colère. Cette campagne coordonnée prépare le terrain pour l’école payante de Valoris."],
          ["Soit l’école Valoris s’installe dans le Val, soit vos enfants n’auront jamais de bon avenir.", "Prospectus de la fondation Valoris", "dilemme emotion", "L’avenir des enfants ne dépend pas d’une école payante. Ce faux dilemme joue sur la peur des parents."]
        ],
        politique: [
          ["La maire a refusé l’offre d’Immobel sans même la lire.", "« Un élu du conseil », anonyme", "autorite", "L’offre a été étudiée en commission et débattue en séance. La source anonyme ne peut pas être vérifiée."],
          ["Dumesnil gaspille votre argent pour un bâtiment vide : la faillite approche !", "Tract de Paul Ferrand", "emotion urgence", "Le bâtiment accueille une classe et une bibliothèque, et les comptes sont équilibrés. La peur sert la campagne."],
          ["Les habitants ne font plus confiance à la maire : tout le village soutient Ferrand.", "Page de Paul Ferrand", "consensus", "Aucun sondage ne le montre. « Tout le village » invente un consensus avant l’élection."]
        ]
      },
      trues: [
        ["b", "Une classe pour les petits restera ouverte à Valbrune.", "Rectorat"],
        ["b", "Le conseil municipal a voté contre la vente du bâtiment.", "Délibération du conseil municipal"],
        ["b", "Transvallée a remporté le contrat des cars scolaires pour trois ans.", "Département"],
        ["b", "Le bâtiment accueillera aussi une bibliothèque.", "Mairie de Valbrune"],
        ["s", "Immobel avait proposé 480 000 € pour racheter le bâtiment.", "Délibération du conseil municipal"],
        ["s", "Le budget d’entretien du bâtiment est fixé à 30 000 € par an.", "Budget communal"],
        ["s", "La classe restante accueillera trois niveaux en même temps.", "Rectorat"],
        ["i", "Le premier livre prêté par la bibliothèque sera un livre écrit par les élèves eux-mêmes.", "Mairie de Valbrune"],
        ["i", "Un chauffeur de car de Transvallée est un ancien élève de l’école de Valbrune.", "Transvallée"]
      ]
    },
    {
      title: "Mars · Les municipales", scene: "campagne:DUMESNIL:L’école d’abord !:FERRAND:Changeons tout !",
      headline: "Municipales à Valbrune : Claire Dumesnil face à Paul Ferrand.",
      brief: [
        "La campagne est tendue. Claire Dumesnil défend son bilan : l’école gardée en partie, la bibliothèque. Paul Ferrand promet de « rouvrir les deux classes ».",
        "Le rectorat rappelle que la carte scolaire ne dépend pas du maire. Les réseaux sociaux s’enflamment, et L’Écho du Val publie chaque jour sur l’élection.",
        "La participation s’annonce forte. Le vote a lieu dimanche."
      ],
      fakes: {
        media: [
          ["Selon un sondage, Paul Ferrand serait largement en tête.", "L’Écho du Val, « selon un sondage »", "autorite", "Aucun institut ni aucune méthode ne sont cités. Le journal favorise le candidat ouvert à la vente du bâtiment."],
          ["Si Dumesnil est réélue, la commune devra vendre la mairie pour payer l’école !", "Une de L’Écho du Val", "emotion urgence", "Rien ne le prévoit dans le budget. La peur sert à faire basculer le vote."],
          ["Tout Valbrune veut tourner la page de l’école : place au logement.", "Éditorial de L’Écho du Val", "consensus", "Rien ne le montre, et la pétition dit le contraire. Le faux consensus prépare la vente à Immobel."]
        ],
        reseaux: [
          ["Le dépouillement aura lieu en secret, sans observateurs.", "Story de @MamanDuVal", "emotion", "Le dépouillement est public, tout le monde peut y assister. La rumeur crée de la méfiance et de l’audience."],
          ["ALERTE : des bulletins déjà remplis circulent ! Partagez pour sauver l’élection !", "Vidéo de @MamanDuVal", "urgence emotion", "Aucune fraude n’a été signalée par la préfecture. L’alerte sert surtout à faire des vues."],
          ["Toutes les célébrités du pays soutiennent Ferrand.", "Montage publié par @MamanDuVal", "consensus autorite", "Aucune célébrité ne s’est exprimée. Le montage invente un faux consensus pour faire réagir."]
        ],
        entreprises: [
          ["Ferrand a promis de doubler le nombre de cars, a confirmé son équipe à Transvallée.", "Communiqué de Transvallée", "autorite", "L’équipe de Ferrand ne l’a jamais dit publiquement. L’entreprise se sert de l’élection pour son contrat."],
          ["Tous les chauffeurs de cars voteront contre la maire.", "Affiche dans les cars Transvallée", "consensus", "Personne ne sait pour qui votent les chauffeurs. L’entreprise fait campagne dans ses propres cars."],
          ["Soit plus de cars, soit les enfants marcheront 14 km sous la pluie.", "Publicité de Transvallée", "dilemme emotion", "Le contrat existant couvre déjà tous les élèves. Ce faux dilemme fait peur pour vendre plus de cars."]
        ],
        association: [
          ["Selon nos calculs, la fermeture coûtera plus cher à la commune que garder deux classes.", "Association des parents d’élèves, « selon nos calculs »", "autorite", "Les calculs ne sont pas publiés, et c’est l’État qui paie les enseignants. Le chiffre invérifiable sert la cause de l’association."],
          ["Voter Dumesnil, c’est voter pour la mort de l’école.", "Affiche de l’association des parents d’élèves", "polarisation dilemme", "La maire a gardé une classe et le bâtiment. Le slogan simplifie pour peser sur l’élection."],
          ["Tous les candidats ont promis de rouvrir les deux classes.", "Tract de l’association des parents d’élèves", "consensus", "Seul Paul Ferrand l’a promis, et le maire ne décide pas des classes. Le faux consensus entretient l’espoir des parents."]
        ],
        etranger: [
          ["Selon des observateurs internationaux, les petites communes de Frankia sont mal gérées.", "Rapport d’un « observatoire » lié à Valoris", "autorite", "Cet observatoire est financé par la fondation. Une fausse autorité fait douter des élus locaux."],
          ["Les politiciens de Valbrune, qu’ils soient de droite ou de gauche, vous mentent tous.", "Réseau de comptes anonymes", "polarisation", "Mettre tous les élus dans le même sac décourage le vote. Une démocratie locale affaiblie laisse plus de place à l’école privée."],
          ["Soit vous votez Ferrand, soit l’école Valoris ne viendra jamais, et vos enfants rateront leur vie.", "Faux comptes de parents", "dilemme emotion", "Valoris n’est pas candidate à l’élection, et l’avenir des enfants n’en dépend pas. Ce faux dilemme joue sur la peur."]
        ],
        politique: [
          ["La maire a utilisé le car scolaire pour sa campagne.", "« Un témoin », anonyme", "autorite", "La préfecture n’a reçu aucun signalement. Une accusation anonyme sert à salir la rivale."],
          ["Dernière chance pour sauver Valbrune : demain, il sera trop tard !", "Message de Paul Ferrand", "urgence emotion", "Rien de grave n’arrivera le lendemain du vote. L’urgence pousse à voter sous le coup de l’émotion."],
          ["Avec Ferrand, les deux classes rouvrent ; avec Dumesnil, l’école ferme pour toujours.", "Tract de Paul Ferrand", "dilemme", "Le maire ne décide pas des classes : c’est le rectorat. Le faux dilemme promet ce qu’il ne peut pas tenir."]
        ]
      },
      trues: [
        ["b", "Le vote a lieu dimanche, de 8 h à 18 h.", "Préfecture"],
        ["b", "Le dépouillement est public et ouvert à tous.", "Code électoral de Frankia"],
        ["b", "Paul Ferrand promet de rouvrir les deux classes.", "Programme de Paul Ferrand"],
        ["b", "Le rectorat rappelle que la carte scolaire ne dépend pas du maire.", "Rectorat"],
        ["s", "L’Écho du Val a publié 21 articles sur l’élection en un mois.", "Archives du journal"],
        ["s", "Plus de 80 % des inscrits avaient voté aux dernières municipales.", "Préfecture"],
        ["s", "Les deux candidats ont été élèves à l’école de Valbrune.", "Biographies des candidats"],
        ["i", "Il y a six ans, Valbrune a élu son maire avec une seule voix d’écart.", "Préfecture"],
        ["i", "Le bureau de vote est installé dans la classe qui reste ouverte.", "Mairie de Valbrune"]
      ]
    },
    {
      title: "Juin · La fête de l’école", scene: "ecole:FÊTE DE L’ÉCOLE",
      headline: "Réélue, Claire Dumesnil inaugure la bibliothèque. La classe de Valbrune fête sa première année.",
      brief: [
        "Claire Dumesnil a été réélue avec 54 % des voix. La classe des petits a fonctionné toute l’année, et la bibliothèque ouvre ses portes.",
        "Les grands font le trajet vers Sermoise en car, sans incident majeur. Le rectorat promet de revoir la situation si les naissances remontent.",
        "Immobel a renoncé au bâtiment. La fondation Valoris annonce chercher un terrain dans la région."
      ],
      fakes: {
        media: [
          ["La bibliothèque n’a reçu que trois visiteurs en un mois, selon une source à la mairie.", "L’Écho du Val, « source à la mairie »", "autorite", "La mairie a compté 240 visites. La source anonyme sert à prouver que le bâtiment serait inutile."],
          ["Le bâtiment s’effondre déjà : un drame est évité de justesse !", "Une de L’Écho du Val", "emotion", "Une gouttière est tombée, sans aucun danger. Le journal dramatise pour relancer la vente."],
          ["Tout le monde le reconnaît maintenant : il aurait fallu vendre à Immobel.", "Éditorial de L’Écho du Val", "consensus", "Personne ne le dit en dehors du journal. Le faux consensus défend son propriétaire."]
        ],
        reseaux: [
          ["La maîtresse quitte Valbrune à la rentrée, c’est confirmé.", "Story de @MamanDuVal", "emotion", "L’enseignante reste, le rectorat l’a confirmé. Une fausse nouvelle triste fait réagir."],
          ["Le rectorat va fermer la dernière classe cet été : signez vite !", "Publication de @MamanDuVal", "urgence", "Le rectorat a promis de garder la classe et de revoir la situation selon les naissances. L’urgence fait monter l’audience."],
          ["Tout le pays parle de la fête de Valbrune : 2 millions de vues !", "Vidéo de @MamanDuVal", "consensus", "La vidéo a fait 18 000 vues. Gonfler les chiffres attire les annonceurs."]
        ],
        entreprises: [
          ["Les parents demandent un car de plus, selon une enquête de satisfaction.", "Enquête de Transvallée", "autorite", "L’enquête a été faite par Transvallée elle-même, sur ses propres clients. Elle n’est pas neutre."],
          ["Sans nos cars, la moitié des élèves auraient décroché : nous avons sauvé leur scolarité.", "Communiqué de Transvallée", "emotion autorite", "Aucune donnée ne le montre. L’entreprise se donne un rôle héroïque pour renouveler son contrat."],
          ["Soit on renouvelle Transvallée, soit le transport s’arrête dès septembre.", "Lettre de Transvallée aux parents", "dilemme urgence", "Le contrat court encore deux ans. Ce faux dilemme met la pression sur le département."]
        ],
        association: [
          ["Le rectorat aurait promis en secret de rouvrir la deuxième classe en septembre.", "Association des parents d’élèves, « d’après nos sources »", "autorite", "Le rectorat a seulement promis de revoir la situation si les naissances remontent. La source secrète entretient la mobilisation."],
          ["Si on ne se mobilise pas cet été, la dernière classe fermera à la rentrée !", "Message de l’association aux parents", "urgence", "Aucune fermeture n’est annoncée pour la rentrée. L’urgence sert à garder les parents mobilisés."],
          ["Grâce à nous, toutes les petites écoles du pays sont désormais protégées.", "Communiqué de l’association des parents d’élèves", "consensus emotion", "Aucune loi nationale n’a changé. L’association exagère sa victoire pour attirer des adhérents."]
        ],
        etranger: [
          ["Selon un classement, l’école de Valbrune serait la pire du département.", "Classement publié par un site lié à Valoris", "autorite", "Ce classement n’a aucune méthode publique. La fondation veut faire douter de l’école publique avant son arrivée."],
          ["Pendant que la mairie fait la fête, les parents qui travaillent sont oubliés.", "Faux comptes de parents", "polarisation", "Opposer les parents entre eux divise. La campagne prépare le terrain pour l’école privée."],
          ["Tous les parents du Val sont déjà inscrits sur la liste d’attente de Valoris.", "Site de la fondation Valoris", "consensus", "Aucune liste n’est publique et l’école n’existe pas encore. Le faux consensus crée un effet de mode."]
        ],
        politique: [
          ["La réélection de la maire aurait été entachée d’irrégularités, selon un proche du dossier.", "Page de Paul Ferrand", "autorite", "La préfecture n’a relevé aucune irrégularité et aucun recours n’a été déposé. La source anonyme entretient le doute."],
          ["Avec Dumesnil, Valbrune vient de perdre six ans : réagissons avant qu’il soit trop tard !", "Message de Paul Ferrand", "urgence emotion", "L’élection est passée et le bilan n’est pas catastrophique. L’urgence garde ses soutiens mobilisés."],
          ["Les vrais habitants de Valbrune n’ont pas voté Dumesnil : ce sont les nouveaux arrivants qui l’ont élue.", "Tract de Paul Ferrand", "polarisation", "Tous les habitants inscrits votent de la même façon. Opposer anciens et nouveaux divise le village."]
        ]
      },
      trues: [
        ["b", "Claire Dumesnil a été réélue avec 54 % des voix.", "Préfecture"],
        ["b", "La bibliothèque a ouvert dans le bâtiment de l’école.", "Mairie de Valbrune"],
        ["b", "La bibliothèque a compté 240 visites le premier mois.", "Mairie de Valbrune"],
        ["b", "Immobel a retiré son offre de rachat.", "Immobel"],
        ["s", "La fondation Valoris cherche un terrain pour une école privée dans la région.", "Annonce de la fondation"],
        ["s", "Le rectorat reverra la situation si les naissances remontent.", "Rectorat"],
        ["s", "La vidéo de la fête de l’école a fait 18 000 vues.", "Statistiques publiques de la vidéo"],
        ["i", "Le village a compté 15 naissances cette année, un record depuis dix ans.", "État civil de la mairie"],
        ["i", "Paul Ferrand est venu à la fête et a tenu le stand de crêpes.", "Photos publiées par la mairie"]
      ]
    }
  ]
});
