/* Module Démocratie nationale · Entreprises locales
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "cantine-ravel", module: "democratie", theme: "entreprises",
  title: "La cantine de Ravel",
  resume: "62 enfants malades après un repas de cantine : parents, entreprise et élus s’affrontent.",
  pitch: "Un lundi matin, des dizaines d’enfants de Ravel tombent malades après un repas de la cantine. Les parents sont inquiets, l’entreprise qui cuisine les repas est sur la sellette, et chacun cherche un coupable.",
  actors: {
    media: "Le Journal de Ravel, quotidien régional",
    reseaux: "@ChefKevin, influenceur cuisine qui vend des paniers repas",
    entreprises: "Restaurel, cuisine centrale qui livre les cantines",
    association: "Bien Manger à Ravel, association de parents",
    politique: "Arnaud Vidal, opposant au maire Paul Guérin",
    etranger: "Agrovia, géant de l’agroalimentaire d’Oriana"
  },
  interests: {
    media: "Vendre plus de journaux avec des titres chocs",
    reseaux: "Faire le buzz et vendre ses paniers repas",
    entreprises: "Garder le contrat des cantines de Ravel",
    association: "Faire passer les cantines au 100 % bio et local",
    politique: "Prendre la mairie au maire Paul Guérin",
    etranger: "Décrocher le marché des cantines de Frankia"
  },
  end: "ecole:CANTINE DE RAVEL",
  refs: [
    ["Bulletin de l’agence régionale de santé","Les 62 malades ont tous mangé à la cantine jeudi. Les neuf enfants hospitalisés sont sortis. Les résultats d’analyse sont publiés le jour même."],
    ["Fiche : les salmonelles","Les salmonelles donnent fièvre et vomissements. Elles viennent surtout d’œufs contaminés et se multiplient quand le froid n’est pas respecté. Une cuisson complète les détruit. Le bio ou le local n’en protègent pas."],
    ["Étude de la mairie sur les cantines","Une cuisine municipale coûterait 1,20 € de plus par repas, soit 1,2 million d’euros par an. Restaurel emploie 80 personnes et livre 5 000 repas par jour."],
    ["Histoire de la cuisine centrale","Restaurel a été créée en 1998 par deux cuisiniers de Ravel."],
    ["Le jumelage de Ravel","Ravel est jumelée avec une ville d’Oriana depuis 1987."]
  ],
  rounds: [
    {
      title: "Lundi · Les enfants malades", scene: "ecole:GROUPE SCOLAIRE JEAN-ROSTAND",
      headline: "62 enfants malades après un repas de cantine à Ravel.",
      brief: [
        "Depuis vendredi, 62 enfants de trois écoles de Ravel souffrent de vomissements et de fièvre. Neuf ont été hospitalisés, tous sont sortis depuis. La mairie a prévenu les familles dès vendredi.",
        "Tous avaient mangé jeudi à la cantine : carottes râpées, poisson pané, riz et gâteau aux œufs. Les repas des 12 écoles sont préparés par Restaurel, une cuisine centrale de 80 salariés qui en livre 5 000 par jour.",
        "L’agence régionale de santé ouvre une enquête. Les échantillons du repas de jeudi, gardés comme chaque jour, sont envoyés au laboratoire."
      ],
      fakes: {
        media: [
          ["Selon l’hôpital de Ravel, trois enfants sont toujours hospitalisés.","Le Journal de Ravel","autorite emotion","L’hôpital indique que les neuf enfants hospitalisés sont tous sortis. Prêter un faux chiffre à l’hôpital rend l’alerte crédible et fait vendre."],
          ["L’intoxication touche désormais cinq écoles de Ravel.","Une du Journal de Ravel","urgence emotion","Les 62 malades viennent de trois écoles, tous après le repas de jeudi. Grossir l’affaire fait vendre."],
          ["Des enfants de Ravel ont été évacués en hélicoptère vers la capitale.","Le Journal de Ravel","emotion","Aucun transfert de ce type n’a eu lieu, et tous les enfants sont sortis de l’hôpital."]
        ],
        reseaux: [
          ["Le repas de jeudi contenait du poulet, déjà rappelé dans une autre région le mois dernier.","Vidéo de @ChefKevin","autorite","Le menu de jeudi, publié par la mairie, ne contenait pas de poulet, et aucun rappel ne concerne Restaurel. Le détail précis rend la rumeur crédible et pousse vers les paniers de @ChefKevin."],
          ["Selon un employé de Restaurel, la viande servie dans les écoles avait trois semaines.","Story de @ChefKevin, « un employé m’a confié »","autorite emotion","Le repas de jeudi ne contenait pas de viande, et l’employé n’est pas nommé. La rumeur sert à vendre des paniers repas."],
          ["Les cuisines centrales ajoutent des conservateurs interdits pour que les repas tiennent une semaine.","Vidéo de @ChefKevin","emotion","Les repas sont livrés le jour même et ces produits sont contrôlés. La peur sert à vendre des paniers repas."]
        ],
        entreprises: [
          ["Une partie des enfants malades n’avait pas mangé à la cantine jeudi, selon un relevé des écoles.","Communiqué de Restaurel","autorite","Selon l’agence de santé, les 62 enfants avaient tous mangé à la cantine jeudi. Restaurel cherche à se dédouaner."],
          ["Une épidémie de gastro touche la région cette semaine : les cas de Ravel en font sans doute partie.","Directeur de Restaurel","consensus","Les malades ont tous mangé le même repas, ce qui oriente vers une cause alimentaire. L’épidémie sert d’excuse."],
          ["Restaurel a été élue meilleure cuisine centrale de Frankia trois années de suite.","Publicité de Restaurel","autorite","Aucun prix de ce type n’existe. L’entreprise soigne son image en pleine crise."]
        ],
        association: [
          ["Restaurel prépare 8 000 repas par jour avec seulement douze cuisiniers.","Pétition de Bien Manger à Ravel","emotion","Restaurel livre 5 000 repas par jour et emploie 80 personnes. Les chiffres déformés servent à réclamer une cuisine bio et locale."],
          ["C’est la troisième intoxication en deux ans dans les cantines de Ravel.","Pétition de Bien Manger à Ravel","emotion","Aucune autre intoxication n’a été recensée à Ravel. Le chiffre inventé sert la pétition."],
          ["Selon une nutritionniste, un repas industriel sur dix rend malade.","Bien Manger à Ravel, « selon une nutritionniste »","autorite","Aucune étude ne donne ce chiffre, et la nutritionniste n’est pas nommée."]
        ],
        politique: [
          ["Le maire a attendu trois jours avant de prévenir les parents.","Message d’Arnaud Vidal","polarisation","La mairie a prévenu toutes les familles dès vendredi, le lendemain du repas. L’accusation sert l’opposant."],
          ["Selon Arnaud Vidal, le maire a refusé l’an dernier un contrôle sanitaire supplémentaire de la cuisine centrale.","Message d’Arnaud Vidal","autorite polarisation","Aucune demande de contrôle n’a été refusée : les contrôles suivent le calendrier officiel. L’opposant accuse sans preuve."],
          ["Le maire a fait retirer les échantillons du repas de jeudi pour protéger Restaurel.","Tract d’Arnaud Vidal","polarisation emotion","Les échantillons sont au laboratoire de l’agence de santé. L’accusation est fausse."]
        ],
        etranger: [
          ["En Frankia, les intoxications dans les cantines ont doublé en cinq ans.","Étude diffusée par le groupe Agrovia","autorite","Les chiffres de l’agence de sécurité alimentaire montrent une baisse. L’étude financée par Agrovia prépare son offre."],
          ["Les villes d’Europa qui ont confié leurs cantines à un groupe international n’ont plus eu d’intoxication.","Publicité ciblée payée par Agrovia","consensus autorite","Aucune donnée ne le montre. Le message sert Agrovia."],
          ["Les élus de Frankia nourrissent mal vos enfants pour faire des économies.","Comptes liés au groupe Agrovia","polarisation emotion","Le budget par repas n’a pas baissé. Opposer parents et élus sert Agrovia."]
        ]
      },
      trues: [
        ["b","62 enfants de trois écoles sont tombés malades après le repas de jeudi.","Agence régionale de santé"],
        ["b","Selon l’hôpital de Ravel, neuf enfants ont été hospitalisés, tous sont sortis.","Hôpital de Ravel"],
        ["b","Restaurel prépare 5 000 repas par jour pour les 12 écoles de la ville.","Mairie de Ravel"],
        ["b","La mairie a prévenu toutes les familles par message dès vendredi.","Mairie de Ravel"],
        ["s","Menu de jeudi : carottes râpées, poisson pané, riz et gâteau aux œufs.","Mairie de Ravel"],
        ["s","Selon le règlement sanitaire, les cantines gardent un échantillon de chaque plat pendant cinq jours, pour les enquêtes.","Règlement sanitaire"],
        ["s","La fréquentation des cantines a baissé de 15 % ce lundi.","Mairie de Ravel"],
        ["i","@ChefKevin a vendu 400 paniers repas depuis vendredi.","Statistiques publiques de sa boutique"],
        ["i","Selon la mairie de Ravel, le menu de jeudi avait été choisi par les élèves eux-mêmes lors d’un vote.","Mairie de Ravel"]
      ]
    },
    {
      title: "Mercredi · Les analyses", scene: "hopital:LABORATOIRE DE RAVEL",
      headline: "Les analyses trouvent des salmonelles dans le gâteau aux œufs du repas de jeudi.",
      brief: [
        "Le laboratoire trouve des salmonelles dans le gâteau aux œufs servi jeudi. Les autres plats sont sains. L’agence de santé publie les résultats le jour même.",
        "La mairie suspend les desserts aux œufs, et seulement eux. Restaurel continue de livrer les repas, sous contrôle renforcé.",
        "L’enquête doit encore dire d’où vient la bactérie : des œufs eux-mêmes, ou de la cuisine. Une cuisson complète détruit les salmonelles."
      ],
      fakes: {
        media: [
          ["Des salmonelles ont aussi été trouvées dans le riz servi jeudi.","Le Journal de Ravel","emotion","Le laboratoire n’en a trouvé que dans le gâteau aux œufs ; les autres plats sont sains. Ajouter un plat grossit l’affaire."],
          ["Selon un biologiste, la souche trouvée à Ravel résiste aux antibiotiques.","Une du Journal de Ravel","autorite emotion","Le laboratoire n’a rien publié de tel, et le biologiste n’est pas nommé. Tous les enfants sont guéris."],
          ["Ravel ferme toutes ses cantines jusqu’à nouvel ordre.","Une du Journal de Ravel","urgence","Seuls les desserts aux œufs sont suspendus ; les repas continuent sous contrôle renforcé."]
        ],
        reseaux: [
          ["La mairie a interdit les œufs dans tous les repas des écoles.","Story de @ChefKevin","urgence","Seuls les desserts aux œufs sont suspendus. L’exagération fait douter de toute la cantine, au profit des paniers de @ChefKevin."],
          ["Les œufs contaminés viennent d’un élevage qui livre aussi les supermarchés de la région.","Story de @ChefKevin","urgence emotion","Le lot contaminé a été livré à la cuisine centrale et retiré. L’alerte pousse à la panique, et vers les paniers repas."],
          ["Un laborantin m’a dit que les résultats officiels sont trafiqués.","Vidéo de @ChefKevin","autorite","Les résultats sont publiés par l’agence de santé, et le laborantin n’est pas nommé. La rumeur sert à vendre."]
        ],
        entreprises: [
          ["Les analyses prouvent que la bactérie vient des œufs, pas de la cuisine de Restaurel.","Communiqué de Restaurel","autorite","L’enquête doit encore dire si la bactérie vient des œufs ou de la cuisine ; elle montrera que les deux ont joué. Restaurel conclut trop tôt pour se dédouaner."],
          ["Les salmonelles résistent à la cuisson : aucune cuisine ne peut s’en protéger.","Directeur de Restaurel","autorite","Une cuisson complète détruit les salmonelles. L’entreprise fait croire que rien n’était évitable."],
          ["Tous les parents nous ont envoyé des messages de soutien.","Communiqué de Restaurel","consensus","Les parents sont divisés. Le faux consensus sert l’image de l’entreprise."]
        ],
        association: [
          ["Le gâteau en cause était fait avec des œufs en poudre importés.","Communiqué de Bien Manger à Ravel","emotion","Les œufs venaient d’un élevage de la région, selon l’enquête. L’association veut faire croire que le problème vient des produits non locaux."],
          ["La cuisine centrale utilise des œufs vieux de deux mois, selon un ancien livreur.","Bien Manger à Ravel, « selon nos informations »","autorite","Aucune preuve n’est apportée. L’association veut faire changer de fournisseur."],
          ["Ceux qui défendent Restaurel préfèrent l’argent à la santé des enfants.","Message de Bien Manger à Ravel","polarisation","On peut défendre l’entreprise sans mépriser les enfants. Caricaturer l’autre camp divise."]
        ],
        politique: [
          ["Le maire a gardé les résultats des analyses deux jours avant de les publier.","Message d’Arnaud Vidal","polarisation","Les résultats ont été publiés le jour même par l’agence de santé. L’accusation sert l’opposant."],
          ["La préfecture a demandé au maire de fermer les cantines, et il a refusé.","Discours d’Arnaud Vidal","autorite emotion","La préfecture n’a rien demandé de tel ; un contrôle renforcé est en place. L’opposant invente un refus."],
          ["Tous les parents d’élèves soutiennent Arnaud Vidal.","Page d’Arnaud Vidal","consensus","Les parents sont partagés. Le faux consensus sert la campagne."]
        ],
        etranger: [
          ["Selon des experts, les œufs de Frankia sont les plus contaminés d’Europa.","Article relayé par des comptes liés à Agrovia","autorite","Aucune étude ne le montre et les élevages sont contrôlés. Le message prépare l’offre d’Agrovia."],
          ["Les produits pasteurisés des grands groupes ne peuvent pas contenir de salmonelles.","Publicité ciblée payée par Agrovia","autorite","Aucun produit n’est à l’abri : c’est le froid et la cuisson qui protègent. Le message sert Agrovia."],
          ["Vos enfants paient la négligence de vos élus.","Comptes liés au groupe Agrovia","polarisation emotion","L’enquête vise un lot d’œufs et une cuisine, pas les élus. Le message attise la colère au profit d’Agrovia."]
        ]
      },
      trues: [
        ["b","Des salmonelles ont été trouvées dans le gâteau aux œufs du repas de jeudi.","Laboratoire départemental"],
        ["b","Selon le laboratoire départemental, les autres plats du repas de jeudi sont sains.","Laboratoire départemental"],
        ["b","Selon la mairie de Ravel, la mairie suspend les desserts aux œufs dans les cantines.","Mairie de Ravel"],
        ["b","Restaurel continue de livrer les repas, sous contrôle renforcé.","Agence régionale de santé"],
        ["s","Selon l’Agence régionale de santé, les résultats d’analyse ont été publiés le jour même par l’agence de santé.","Agence régionale de santé"],
        ["s","Les salmonelles sont détruites par une cuisson complète.","Agence de sécurité alimentaire"],
        ["s","Restaurel livre aussi trois maisons de retraite, où aucun cas n’a été signalé.","Agence régionale de santé"],
        ["i","Les enquêteurs sanitaires ont analysé jusqu’à l’eau de vaisselle de la cuisine.","Agence régionale de santé"],
        ["i","Le gâteau en cause, « le moelleux du jeudi », était le dessert préféré des élèves.","Mairie de Ravel"]
      ]
    },
    {
      title: "Semaine 2 · L’enquête", scene: "usine:CUISINE CENTRALE RESTAUREL",
      headline: "L’enquête désigne deux causes : un lot d’œufs contaminé et un frigo en panne.",
      brief: [
        "L’enquête conclut à deux causes. Les œufs venaient d’un élevage de la région, 12 000 poules en plein air, où un lot était contaminé. Et chez Restaurel, un frigo est resté en panne six heures, ce qui a laissé la bactérie se multiplier.",
        "Restaurel reconnaît avoir signalé la panne trop tard. L’élevage, contrôlé régulièrement, a été vérifié et le lot retiré.",
        "La mairie doit décider de garder ou non Restaurel : le contrat se termine dans un an. Le groupe Agrovia, qui fournit des cantines dans quatre pays d’Europa, a écrit à la mairie."
      ],
      fakes: {
        media: [
          ["Le frigo de Restaurel est resté en panne pendant deux jours.","Le Journal de Ravel","emotion","Le frigo est resté en panne six heures, selon le rapport d’enquête. Grossir la durée fait vendre."],
          ["Restaurel connaissait la panne du frigo deux jours avant le repas, selon des documents internes.","Une du Journal de Ravel","autorite emotion","La panne a été signalée trop tard, mais rien ne prouve qu’elle était connue avant. Les « documents » ne sont pas montrés."],
          ["Restaurel est visée par une enquête pour homicide involontaire.","Une du Journal de Ravel","emotion","Aucun enfant n’est mort et aucune enquête de ce type n’existe. Le mot choc fait vendre."]
        ],
        reseaux: [
          ["L’élevage d’où venaient les œufs n’avait jamais été contrôlé.","Vidéo de @ChefKevin","emotion","L’élevage était contrôlé et avait même reçu un prix de qualité l’an dernier. La rumeur fait douter de toute la filière, au profit des paniers de @ChefKevin."],
          ["Restaurel a déjà été sanctionnée pour hygiène il y a cinq ans, sans que l’affaire soit rendue publique.","Story de @ChefKevin","emotion","Les contrôles de Restaurel étaient bons jusqu’ici et aucune sanction n’existe. Le secret « étouffé » rend la rumeur invérifiable."],
          ["Tous les grands chefs du pays boycottent les cuisines centrales.","Vidéo de @ChefKevin","consensus","Aucun boycott de ce type n’existe. Le faux consensus sert à vendre."]
        ],
        entreprises: [
          ["La panne du frigo a duré moins d’une heure, sans effet sur les repas.","Communiqué de Restaurel","autorite","Le rapport d’enquête parle de six heures, ce qui a laissé la bactérie se multiplier. Restaurel minimise sa part."],
          ["Les éleveurs mal contrôlés sont les seuls coupables.","Directeur de Restaurel","polarisation","L’enquête désigne deux causes : le lot d’œufs et la panne du frigo. Accuser les éleveurs détourne l’attention."],
          ["Soit on garde Restaurel, soit 80 salariés perdent leur emploi.","Lettre de Restaurel aux élus","dilemme emotion","D’autres options existent, et un nouveau prestataire reprendrait une partie du personnel. Le faux dilemme met la pression."]
        ],
        association: [
          ["L’élevage en cause est une ferme-usine de 200 000 poules.","Communiqué de Bien Manger à Ravel","emotion","L’élevage compte 12 000 poules élevées en plein air, selon la chambre d’agriculture. L’association veut faire accuser l’élevage industriel."],
          ["Le frigo en panne n’a pas été remplacé : les repas de cette semaine sont préparés dans les mêmes conditions.","Tract de Bien Manger à Ravel","emotion urgence","La cuisine est sous contrôle renforcé et l’agence de santé a vérifié le froid. La peur sert la cause."],
          ["Tous les parents exigent une cuisine 100 % bio dès la rentrée.","Communiqué de Bien Manger à Ravel","consensus","Les parents sont divisés, notamment sur le prix. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Le contrat de Restaurel a été renouvelé pour dix ans l’an dernier, sans appel d’offres.","Discours d’Arnaud Vidal","polarisation","Le contrat se termine dans un an, selon la mairie. L’accusation sert l’opposant."],
          ["Selon un juriste, le maire pourrait être poursuivi pour mise en danger des enfants.","Arnaud Vidal, « selon un juriste »","autorite","Aucune poursuite n’est engagée contre le maire, et le juriste n’est pas nommé."],
          ["Le maire protège ses amis de Restaurel.","Discours d’Arnaud Vidal","polarisation","Aucun lien n’est prouvé. L’accusation sert la campagne."]
        ],
        etranger: [
          ["Quatre pays d’Europa ont choisi Agrovia après des intoxications comme celle de Ravel.","Lettre d’Agrovia à la mairie","autorite","Agrovia fournit bien des cantines dans quatre pays, mais aucun ne l’a choisie après une intoxication. Le lien est inventé."],
          ["Selon un cabinet international, les cuisines centrales étrangères sont dix fois plus sûres.","Étude financée par le groupe Agrovia","autorite","L’étude est payée par Agrovia, candidat au marché. Elle n’est pas neutre."],
          ["Les petites entreprises de Frankia ne savent pas nourrir vos enfants.","Comptes liés au groupe Agrovia","polarisation","Une affaire ne dit rien de toutes les entreprises. Le message sert Agrovia."]
        ]
      },
      trues: [
        ["b","Les œufs venaient d’un élevage où un lot était contaminé.","Agence régionale de santé"],
        ["b","Selon le rapport d’enquête sanitaire, un frigo de Restaurel est resté en panne six heures.","Rapport d’enquête sanitaire"],
        ["b","Selon l’Agence régionale de santé, le lot d’œufs contaminé a été retiré de la vente.","Agence régionale de santé"],
        ["b","Le contrat de Restaurel se termine dans un an.","Mairie de Ravel"],
        ["s","Restaurel reconnaît avoir signalé la panne trop tard.","Communiqué de Restaurel"],
        ["s","Restaurel emploie 80 personnes.","Registre des entreprises"],
        ["s","L’élevage concerné compte 12 000 poules élevées en plein air.","Chambre d’agriculture"],
        ["i","L’élevage en cause avait reçu un prix de qualité l’année précédente.","Chambre d’agriculture"],
        ["i","Selon le rapport d’enquête sanitaire, le frigo en panne était surnommé « Grand-Père » par les cuisiniers, à cause de son âge.","Rapport d’enquête sanitaire"]
      ]
    },
    {
      title: "Mois 1 · Le conseil municipal", scene: "reunion:CONSEIL MUNICIPAL · CANTINES",
      headline: "Cantines : le conseil municipal débat de l’avenir des repas des écoles.",
      brief: [
        "Le conseil municipal étudie trois options : garder Restaurel avec des contrôles renforcés, confier les repas à une cuisine municipale, ou lancer un nouvel appel d’offres.",
        "Selon l’étude de la mairie, une cuisine municipale coûterait 1,20 € de plus par repas, soit 1,2 million d’euros par an. Les recommandations nationales prévoient au moins 20 % de bio à la cantine.",
        "La fréquentation des cantines est revenue à la normale. Les élections municipales ont lieu dans six mois, et l’opposition fait des cantines son sujet principal."
      ],
      fakes: {
        media: [
          ["Une cuisine municipale coûterait 1,2 million d’euros de plus par mois, selon l’étude de la mairie.","Le Journal de Ravel","emotion","L’étude de la mairie parle de 1,2 million par an, pas par mois. Confondre mois et année multiplie le coût par douze."],
          ["Le maire a déjà choisi en secret de garder Restaurel, selon un conseiller municipal.","Le Journal de Ravel, « selon nos informations »","autorite","Le conseil n’a pas encore voté et aucune source n’est citée. Le scoop fait vendre."],
          ["Tous les parents veulent revenir aux repas faits à la maison.","Le Journal de Ravel","consensus","La fréquentation de la cantine est revenue à la normale. Le faux consensus dramatise."]
        ],
        reseaux: [
          ["Seuls 20 % des parents mettent encore leurs enfants à la cantine.","Vidéo de @ChefKevin","consensus","La fréquentation est revenue à la normale, selon la mairie. Le faux mouvement de foule sert à vendre des paniers repas."],
          ["Le conseil a voté en cachette la veille de la séance.","Story de @ChefKevin","emotion","La séance était publique et retransmise en direct. La rumeur crée la méfiance."],
          ["Les cantines municipales servent des plats surgelés de l’an dernier.","Vidéo de @ChefKevin","emotion","Aucune donnée ne le montre. La caricature sert à vendre des paniers repas."]
        ],
        entreprises: [
          ["Selon une étude du secteur, une cuisine municipale coûterait 3 € de plus par repas.","Lettre de Restaurel aux élus","autorite","L’étude de la mairie chiffre le surcoût à 1,20 € par repas. Restaurel gonfle le coût de l’option qui l’écarterait."],
          ["Selon un audit, Restaurel est désormais la cuisine la plus sûre de la région.","Communiqué de Restaurel","autorite","L’audit a été commandé par Restaurel. Il n’est pas indépendant."],
          ["Soit Restaurel, soit le chaos à la rentrée.","Lettre de Restaurel aux élus","dilemme","Trois options sont étudiées, avec des délais prévus. Le faux dilemme met la pression."]
        ],
        association: [
          ["La loi impose déjà 50 % de bio à la cantine, et Ravel ne la respecte pas.","Tract de Bien Manger à Ravel","autorite","Les recommandations nationales prévoient au moins 20 % de produits bio. L’association gonfle l’obligation pour faire pression."],
          ["Selon une étude, les cantines bio rendent les élèves plus attentifs en classe.","Bien Manger à Ravel, « selon une étude »","autorite","L’étude n’est pas citée, et aucune étude sérieuse ne le montre. L’argument sert la cause."],
          ["Les élus qui refusent le bio méprisent les enfants de Ravel.","Message de Bien Manger à Ravel","polarisation","On peut hésiter sur le prix sans mépriser personne. Caricaturer les élus divise."]
        ],
        politique: [
          ["Une cuisine municipale ne coûterait que 20 centimes de plus par repas, selon un élu.","Équipe d’Arnaud Vidal","autorite","L’étude de la mairie parle de 1,20 € par repas. L’opposant minimise le coût de sa promesse."],
          ["Restaurel a financé la dernière campagne du maire.","Tract d’Arnaud Vidal","polarisation","Les comptes de campagne sont publics et ne montrent aucun financement de ce type."],
          ["Soit Vidal, soit Restaurel pour toujours.","Affiche d’Arnaud Vidal","dilemme","Un nouvel appel d’offres est possible quel que soit le maire. Le faux dilemme sert la campagne."]
        ],
        etranger: [
          ["Agrovia livre déjà les cantines de douze pays d’Europa, sans aucun incident.","Lettre d’Agrovia aux élus","autorite","Agrovia fournit des cantines dans quatre pays, selon son propre rapport annuel. Le chiffre gonflé sert son offre."],
          ["Selon un classement international, Agrovia est le fournisseur de cantines le plus sûr du monde.","Publicité ciblée payée par Agrovia","autorite","Le classement est publié par un organisme financé par Agrovia. Il n’est pas neutre."],
          ["Choisissez Agrovia vite, avant que d’autres villes prennent toutes les places.","Lettre d’Agrovia aux élus","urgence","Aucune limite de places n’existe. L’urgence pousse à décider sans comparer."]
        ]
      },
      trues: [
        ["b","Le conseil municipal étudie trois options pour les cantines.","Mairie de Ravel"],
        ["b","Selon l’étude de la mairie, une cuisine municipale coûterait 1,20 € de plus par repas, soit 1,2 million d’euros par an.","Étude de la mairie"],
        ["b","Selon la préfecture, les élections municipales ont lieu dans six mois.","Préfecture"],
        ["b","La fréquentation des cantines est revenue à la normale.","Mairie de Ravel"],
        ["s","Selon le ministère de l’Agriculture, les recommandations nationales prévoient au moins 20 % de produits bio à la cantine.","Ministère de l’Agriculture"],
        ["s","Agrovia fournit déjà des cantines dans quatre pays d’Europa.","Rapport annuel d’Agrovia"],
        ["s","Le budget annuel de la ville est de 90 millions d’euros.","Budget municipal"],
        ["i","Un élève de CM2 a présenté au conseil un menu imaginé par sa classe.","Compte rendu du conseil"],
        ["i","La séance a été retransmise en direct, et 3 000 personnes l’ont suivie en ligne.","Mairie de Ravel"]
      ]
    },
    {
      title: "Mois 3 · La nouvelle cantine", scene: "ecole:CANTINE DE RAVEL",
      headline: "Cantines de Ravel : Restaurel garde le contrat un an, sous haute surveillance.",
      brief: [
        "Le conseil a voté : Restaurel garde le contrat un an, avec des contrôles chaque semaine et 40 % de produits locaux. Un nouvel appel d’offres sera lancé ensuite.",
        "Restaurel a reçu une amende de 50 000 € pour la panne signalée trop tard. Aucun nouveau cas n’a été signalé.",
        "Un comité de parents goûte désormais les repas une fois par mois."
      ],
      fakes: {
        media: [
          ["Restaurel garde le contrat trois ans de plus, malgré l’intoxication.","Une du Journal de Ravel","emotion","Restaurel garde le contrat un an, puis un nouvel appel d’offres sera lancé. Allonger la durée fait vendre l’indignation."],
          ["De nouveaux cas suspects ont été signalés dans une école la semaine dernière.","Une du Journal de Ravel","emotion","Aucun nouveau cas n’a été signalé à l’agence de santé. Le conditionnel fait peur pour vendre."],
          ["Restaurel a payé des élus pour garder le contrat, selon une source proche du dossier.","Le Journal de Ravel, « selon nos sources »","autorite","Aucune preuve, et le vote a été public. Le scoop invérifiable fait vendre."]
        ],
        reseaux: [
          ["Restaurel n’a payé qu’une amende symbolique de 5 000 €.","Story de @ChefKevin","emotion","L’amende est de 50 000 €, selon l’agence de santé. Le chiffre réduit fait croire à une impunité."],
          ["La ville a gardé Restaurel parce qu’elle n’a pas les moyens d’en changer avant six ans.","Vidéo de @ChefKevin","dilemme","Un nouvel appel d’offres est prévu dans un an. La rumeur pousse les parents vers les paniers repas."],
          ["Tous les enfants détestent la nouvelle cantine.","Vidéo de @ChefKevin","consensus","Aucune enquête ne le montre, et le comité de parents goûte les repas. Le faux consensus sert à vendre."]
        ],
        entreprises: [
          ["Les repas de Restaurel comptent désormais 60 % de produits locaux.","Publicité de Restaurel","autorite","La délibération impose 40 % de produits locaux. Restaurel embellit son bilan avant le prochain appel d’offres."],
          ["Sans Restaurel, 5 000 enfants auraient eu faim cette année.","Publicité de Restaurel","emotion","D’autres solutions existaient. L’entreprise se présente comme indispensable."],
          ["Tous les parents du comité de goût nous félicitent.","Communiqué de Restaurel","consensus","Les avis du comité ne sont pas publiés. Le faux consensus embellit l’image."]
        ],
        association: [
          ["Les contrôles « chaque semaine » n’ont en réalité lieu qu’une fois par mois.","Bien Manger à Ravel","autorite","Les contrôles ont lieu chaque semaine ; c’est le comité de parents qui goûte une fois par mois. L’association confond les deux pour entretenir la méfiance."],
          ["Les cantines 100 % bio n’ont connu aucune intoxication en Frankia depuis dix ans.","Appel de Bien Manger à Ravel","autorite","Aucune statistique ne le montre, et le bio ne protège pas des salmonelles. La fausse donnée sert la cause."],
          ["Soit le 100 % bio, soit les enfants resteront en danger.","Affiche de Bien Manger à Ravel","dilemme","La sécurité dépend des contrôles et du froid, pas du bio. Le faux dilemme sert la cause."]
        ],
        politique: [
          ["Le maire a supprimé l’appel d’offres prévu pour l’an prochain.","Tract d’Arnaud Vidal","polarisation","La délibération prévoit un nouvel appel d’offres dans un an. L’accusation sert la campagne."],
          ["Selon un expert, le compromis du maire est illégal.","Arnaud Vidal, « selon un expert »","autorite","La préfecture a validé la délibération, et l’expert n’est pas nommé."],
          ["Tous les parents voteront Vidal aux municipales.","Page d’Arnaud Vidal","consensus","Le vote est secret et les parents sont partagés. Le faux consensus sert la campagne."]
        ],
        etranger: [
          ["Ravel paiera ses repas 30 % plus cher que si elle avait choisi Agrovia.","Rapport diffusé par le groupe Agrovia","autorite","Aucune offre d’Agrovia n’a été chiffrée publiquement. La comparaison est invérifiable et sert le groupe."],
          ["Frankia préfère protéger ses petites entreprises que ses enfants.","Comptes liés au groupe Agrovia","polarisation emotion","La décision combine contrôles, amende et appel d’offres. Le message oppose protection et sécurité pour servir Agrovia."],
          ["Soit Frankia ouvre ses cantines aux groupes étrangers, soit ses enfants mangeront mal.","Publicité ciblée payée par Agrovia","dilemme","La qualité dépend des contrôles, pas de la nationalité du fournisseur. Le faux dilemme sert Agrovia."]
        ]
      },
      trues: [
        ["b","Restaurel garde le contrat pendant un an.","Délibération du conseil municipal"],
        ["b","Selon la mairie de Ravel, les repas sont contrôlés chaque semaine.","Mairie de Ravel"],
        ["b","Selon la mairie de Ravel, les repas comptent désormais 40 % de produits locaux.","Mairie de Ravel"],
        ["b","Restaurel a reçu une amende de 50 000 €.","Agence régionale de santé"],
        ["s","Selon l’Agence régionale de santé, aucun nouveau cas n’a été signalé depuis trois mois.","Agence régionale de santé"],
        ["s","Un comité de parents goûte les repas une fois par mois.","Mairie de Ravel"],
        ["s","Un nouvel appel d’offres sera lancé dans un an.","Délibération du conseil municipal"],
        ["i","Le « moelleux du jeudi » est revenu au menu, cuit plus longtemps, à la demande des élèves.","Mairie de Ravel"],
        ["i","Le vieux frigo « Grand-Père » a été remplacé, puis exposé dans le hall de la cuisine.","Restaurel"]
      ]
    }
  ]
});
