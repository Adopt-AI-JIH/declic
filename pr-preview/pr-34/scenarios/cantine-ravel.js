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
  rounds: [
    {
      title: "Lundi · Les enfants malades", scene: "ecole:GROUPE SCOLAIRE JEAN-ROSTAND",
      headline: "62 enfants malades après un repas de cantine à Ravel.",
      brief: [
        "Depuis vendredi, 62 enfants de trois écoles de Ravel souffrent de vomissements et de fièvre. Neuf ont été hospitalisés, tous sont sortis depuis.",
        "Tous avaient mangé jeudi à la cantine. Les repas des 12 écoles de la ville sont préparés par Restaurel, une cuisine centrale qui en livre 5 000 par jour.",
        "L’agence régionale de santé ouvre une enquête. Des échantillons du repas de jeudi sont envoyés au laboratoire."
      ],
      fakes: {
        media: [
          ["Selon un médecin de l’hôpital, des enfants seraient encore dans un état grave.", "Le Journal de Ravel, « selon un médecin »", "autorite emotion", "L’hôpital indique que tous les enfants sont sortis. Le médecin n’est pas nommé ; le titre alarmant fait vendre."],
          ["D’autres écoles de Ravel pourraient être touchées dès ce midi, selon une source à la mairie.","Une du Journal de Ravel","urgence autorite","Seules trois écoles sont touchées, toutes après le repas de jeudi. La source anonyme et l’urgence servent à vendre le journal."],
          ["Tous les parents retirent leurs enfants de la cantine.", "Le Journal de Ravel", "consensus", "La fréquentation a baissé de 15 %, pas plus. Le faux consensus dramatise."]
        ],
        reseaux: [
          ["Un employé de Restaurel m’a confié que la viande avait trois semaines.", "Vidéo de @ChefKevin, « un employé m’a confié »", "autorite", "Le repas de jeudi ne contenait pas de viande, et l’employé n’est pas nommé. La rumeur sert à vendre ses paniers repas."],
          ["Tant que l’enquête n’est pas finie, le seul choix sûr est de ne plus mettre ses enfants à la cantine.","Vidéo de @ChefKevin","dilemme urgence","D’autres solutions existent, et l’enquête vise un seul repas. Le faux dilemme pousse vers les paniers repas de @ChefKevin."],
          ["Toutes les cantines du pays empoisonnent les enfants, tout le monde le sait.", "Vidéo de @ChefKevin", "consensus emotion", "Les intoxications de cantine sont rares et surveillées. Le faux consensus fait peur pour vendre."]
        ],
        entreprises: [
          ["Selon nos contrôles internes, aucun de nos repas ne peut être en cause.", "Communiqué de Restaurel", "autorite", "Les analyses du laboratoire ne sont pas encore connues. Les contrôles de l’entreprise ne remplacent pas l’enquête."],
          ["Les médecins de la région voient une épidémie de gastro cette semaine : les cas de Ravel en font sans doute partie.","Directeur de Restaurel","consensus","Les 62 malades ont tous mangé le même repas jeudi, ce qui oriente vers une cause alimentaire. L’entreprise cherche à se dédouaner."],
          ["Soit on garde Restaurel, soit les enfants n’auront plus de cantine du tout.", "Lettre de Restaurel à la mairie", "dilemme", "D’autres fournisseurs existent. Le faux dilemme protège le contrat."]
        ],
        association: [
          ["Selon une nutritionniste, les repas industriels rendraient malades un enfant sur dix.", "Bien Manger à Ravel, « selon une nutritionniste »", "autorite", "Aucune étude ne donne ce chiffre, et la nutritionniste n’est pas nommée. L’association veut des repas bio et locaux."],
          ["C’est la troisième intoxication en deux ans dans les cantines de Ravel.","Pétition de Bien Manger à Ravel","emotion","Aucune autre intoxication n’a été recensée à Ravel, et les contrôles de Restaurel étaient bons. Le chiffre inventé sert la pétition."],
          ["Tous les parents veulent une cantine 100 % bio.", "Tract de Bien Manger à Ravel", "consensus", "Les parents ont des avis variés, notamment sur le prix. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Selon une source à la mairie, le maire savait que Restaurel avait déjà eu des problèmes.", "Équipe d’Arnaud Vidal, « une source à la mairie »", "autorite", "Les contrôles sanitaires de Restaurel étaient bons jusqu’ici. La source anonyme sert l’opposant."],
          ["Selon Arnaud Vidal, le maire a refusé l’an dernier un contrôle sanitaire supplémentaire de la cuisine centrale.","Message d’Arnaud Vidal","autorite polarisation","Aucune demande de contrôle n’a été refusée : les contrôles suivent le calendrier officiel. L’opposant accuse sans preuve pour prendre la mairie."],
          ["Soit Vidal, soit des enfants malades.", "Affiche d’Arnaud Vidal", "dilemme", "La sécurité des repas ne dépend pas d’un seul élu. Le faux dilemme simplifie."]
        ],
        etranger: [
          ["Selon une étude internationale, les cantines de Frankia seraient les moins sûres d’Europa.", "Étude diffusée par le groupe Agrovia", "autorite", "Aucune étude de ce type n’existe. Le groupe veut prendre le marché des cantines de Frankia."],
          ["Les élus de Frankia nourrissent mal vos enfants pour faire des économies.", "Comptes liés au groupe Agrovia", "polarisation emotion", "Le prix des repas est fixé par appel d’offres et les normes sont les mêmes partout. Le message divise."],
          ["Partout dans le monde, les familles font confiance aux repas Agrovia.", "Publicité ciblée payée par Agrovia", "consensus", "Agrovia est une entreprise parmi d’autres. Le faux consensus sert sa publicité."]
        ]
      },
      trues: [
        ["b", "62 enfants de trois écoles sont tombés malades.", "Agence régionale de santé"],
        ["b", "Neuf enfants ont été hospitalisés, tous sont sortis.", "Hôpital de Ravel"],
        ["b", "Restaurel prépare 5 000 repas par jour pour les 12 écoles de la ville.", "Mairie de Ravel"],
        ["b", "Des échantillons du repas de jeudi sont au laboratoire.", "Agence régionale de santé"],
        ["s", "Les cantines gardent chaque jour un échantillon de chaque plat pendant cinq jours.", "Règlement sanitaire"],
        ["s", "La fréquentation des cantines a baissé de 15 % ce lundi.", "Mairie de Ravel"],
        ["s", "@ChefKevin a vendu 400 paniers repas depuis vendredi.", "Statistiques publiques de sa boutique"],
        ["i", "Le menu de jeudi avait été choisi par les élèves eux-mêmes lors d’un vote.", "Mairie de Ravel"],
        ["i", "Un enfant malade a écrit une lettre d’excuses au cuisinier, persuadé d’avoir trop mangé.", "École Jean-Rostand"]
      ]
    },
    {
      title: "Mercredi · Les analyses", scene: "hopital:LABORATOIRE DE RAVEL",
      headline: "Les analyses trouvent des salmonelles dans le gâteau aux œufs du repas de jeudi.",
      brief: [
        "Le laboratoire a trouvé des salmonelles, une bactérie, dans le gâteau aux œufs servi jeudi. Les autres plats sont sains.",
        "La mairie suspend tous les desserts aux œufs. Restaurel continue de livrer les repas, sous contrôle renforcé.",
        "L’enquête doit dire d’où vient la bactérie : des œufs eux-mêmes, ou de la cuisine."
      ],
      fakes: {
        media: [
          ["Selon nos informations, la bactérie aurait été trouvée dans tous les plats.", "Le Journal de Ravel, « selon nos informations »", "autorite", "Le laboratoire ne l’a trouvée que dans le gâteau aux œufs. Le scoop faux fait vendre."],
          ["La souche de salmonelle trouvée à Ravel serait l’une des plus dangereuses connues.","Une du Journal de Ravel","emotion","Le laboratoire n’a rien dit de tel, et tous les enfants sont guéris. Le conditionnel dramatise pour vendre."],
          ["Soit on ferme toutes les cantines, soit d’autres enfants tomberont malades.", "Éditorial du Journal de Ravel", "dilemme", "Supprimer le dessert en cause et renforcer les contrôles sont d’autres options. Le faux dilemme dramatise."]
        ],
        reseaux: [
          ["Un laborantin m’a dit que les résultats étaient pires que ce qu’on vous dit.", "Vidéo de @ChefKevin", "autorite", "Les résultats sont publiés par l’agence de santé, et le laborantin n’est pas nommé. La rumeur sert à vendre."],
          ["Les œufs contaminés viendraient d’un élevage qui livre aussi les supermarchés de la région.","Story de @ChefKevin","urgence emotion","Le lot contaminé a été livré à la seule cuisine centrale. L’alerte pousse à la panique, et vers les paniers de @ChefKevin."],
          ["Tout le monde a été malade cette semaine à Ravel, pas seulement les enfants.", "Vidéo de @ChefKevin", "consensus", "Aucune hausse de cas n’a été signalée chez les adultes. Le faux consensus dramatise."]
        ],
        entreprises: [
          ["Selon notre laboratoire, la bactérie viendrait forcément de l’élevage de poules.", "Communiqué de Restaurel", "autorite", "L’enquête n’a pas encore conclu, et le laboratoire de l’entreprise n’est pas neutre. Restaurel cherche à se dégager."],
          ["Restaurel nourrit les enfants de Ravel depuis vingt ans sans un seul problème.", "Publicité de Restaurel", "emotion", "Le passé ne dit rien de ce qui s’est passé jeudi. L’entreprise mise sur l’émotion pour garder la confiance."],
          ["Tous les parents nous ont envoyé des messages de soutien.", "Communiqué de Restaurel", "consensus", "Rien ne le montre, et beaucoup de parents sont inquiets. Le faux consensus protège l’image."]
        ],
        association: [
          ["Selon nos informations, la cuisine centrale utiliserait des œufs vieux de deux mois.", "Bien Manger à Ravel, « selon nos informations »", "autorite", "Aucune preuve n’est apportée. L’association veut faire changer de fournisseur."],
          ["Ceux qui défendent Restaurel préfèrent l’argent à la santé des enfants.", "Message de Bien Manger à Ravel", "polarisation", "On peut attendre l’enquête sans mépriser la santé des enfants. L’accusation divise."],
          ["Soit le 100 % bio, soit d’autres intoxications.", "Affiche de Bien Manger à Ravel", "dilemme", "Les œufs bio peuvent aussi contenir des salmonelles. Le faux dilemme sert la cause."]
        ],
        politique: [
          ["Selon nos sources, le maire aurait caché les résultats pendant deux jours.", "Équipe d’Arnaud Vidal", "autorite", "Les résultats ont été publiés le jour même par l’agence de santé. L’accusation est fausse."],
          ["La préfecture aurait demandé au maire de fermer les cantines, et il aurait refusé.","Discours d’Arnaud Vidal","autorite emotion","La préfecture n’a rien demandé de tel ; un contrôle renforcé est déjà en place. L’opposant invente un refus pour attaquer le maire."],
          ["Tous les parents d’élèves soutiennent Arnaud Vidal.", "Page d’Arnaud Vidal", "consensus", "Rien ne le montre. Le faux consensus sert la campagne."]
        ],
        etranger: [
          ["Selon des experts, les œufs de Frankia seraient les plus contaminés d’Europa.", "Article relayé par des comptes liés à Agrovia", "autorite", "Aucune donnée ne le montre. Le message vise à faire préférer les produits du groupe."],
          ["Vos enfants paient la négligence de vos élus.", "Comptes liés au groupe Agrovia", "polarisation emotion", "L’enquête n’a pas encore désigné de responsable. Le message divise."],
          ["Soit les cantines achètent des produits contrôlés à l’étranger, soit elles resteront dangereuses.", "Publicité ciblée payée par Agrovia", "dilemme", "Les produits de Frankia sont contrôlés selon les mêmes normes. Le faux dilemme sert le groupe."]
        ]
      },
      trues: [
        ["b", "Des salmonelles ont été trouvées dans le gâteau aux œufs du repas de jeudi.", "Laboratoire départemental"],
        ["b", "Les autres plats du repas de jeudi sont sains.", "Laboratoire départemental"],
        ["b", "La mairie suspend tous les desserts aux œufs.", "Mairie de Ravel"],
        ["b", "Restaurel livre les repas sous contrôle renforcé.", "Agence régionale de santé"],
        ["s", "Les résultats ont été publiés le jour même par l’agence de santé.", "Agence régionale de santé"],
        ["s", "Les salmonelles sont détruites par une cuisson complète.", "Agence de sécurité alimentaire"],
        ["s", "Restaurel livre aussi trois maisons de retraite de la région.", "Rapport annuel de Restaurel"],
        ["i", "Le gâteau en cause s’appelait « le moelleux du jeudi » et était le dessert préféré des élèves.", "Mairie de Ravel"],
        ["i", "Un enquêteur sanitaire a dû goûter… l’eau de vaisselle de la cuisine, pour l’analyser.", "Agence régionale de santé"]
      ]
    },
    {
      title: "Semaine 2 · L’enquête", scene: "usine:CUISINE CENTRALE RESTAUREL",
      headline: "L’enquête désigne deux causes : un lot d’œufs contaminé et un frigo en panne.",
      brief: [
        "L’enquête conclut que les œufs venaient d’un élevage où un lot était contaminé. Mais chez Restaurel, un frigo est aussi resté en panne six heures, ce qui a laissé la bactérie se multiplier.",
        "Restaurel reconnaît la panne et dit l’avoir signalée trop tard. L’élevage a été contrôlé et le lot retiré.",
        "La mairie doit décider de garder ou non Restaurel. Le contrat se termine dans un an."
      ],
      fakes: {
        media: [
          ["Selon un ancien salarié, les frigos de Restaurel tomberaient en panne chaque semaine.", "Le Journal de Ravel, « selon un ancien salarié »", "autorite", "Les contrôles n’ont relevé qu’une seule panne. Le témoin anonyme sert à faire vendre."],
          ["Restaurel connaissait la panne du frigo deux jours avant le repas, selon des documents internes.","Une du Journal de Ravel","autorite emotion","La panne a été signalée trop tard, mais rien ne prouve que Restaurel la connaissait avant le repas. Les « documents » ne sont pas montrés."],
          ["Tout le monde réclame la fermeture de Restaurel.", "Le Journal de Ravel", "consensus", "Les avis sont partagés, notamment chez les salariés. Le faux consensus dramatise."]
        ],
        reseaux: [
          ["Restaurel aurait déjà été condamné dix fois à l’étranger.", "Vidéo de @ChefKevin", "autorite", "Restaurel est une entreprise locale qui n’opère pas à l’étranger. La rumeur sert à vendre."],
          ["Restaurel aurait déjà été sanctionnée pour hygiène il y a cinq ans, mais l’affaire aurait été étouffée.","Story de @ChefKevin","emotion","Les contrôles de Restaurel étaient bons jusqu’ici et aucune sanction n’existe. Le secret « étouffé » rend la rumeur invérifiable."],
          ["Tous les chefs du pays boycottent les cuisines centrales.", "Vidéo de @ChefKevin", "consensus", "Rien ne le montre. Le faux consensus sert son commerce."]
        ],
        entreprises: [
          ["Selon nos experts, la panne de frigo n’a joué aucun rôle.", "Communiqué de Restaurel", "autorite", "L’enquête dit le contraire : la panne a laissé la bactérie se multiplier. Les experts de l’entreprise ne sont pas neutres."],
          ["Les éleveurs mal contrôlés sont les seuls coupables.", "Directeur de Restaurel", "polarisation", "L’enquête désigne deux causes. Accuser seulement l’élevage protège l’entreprise."],
          ["Soit on garde Restaurel, soit 80 salariés perdent leur emploi.", "Lettre de Restaurel aux élus", "dilemme emotion", "Un nouveau fournisseur pourrait reprendre une partie du personnel, et Restaurel a d’autres clients. Le faux dilemme met la pression."]
        ],
        association: [
          ["Selon nos calculs, une cuisine bio sur place coûterait moins cher que Restaurel.", "Bien Manger à Ravel, « selon nos calculs »", "autorite", "Les calculs ne sont pas publiés, et l’étude de la mairie annonce un surcoût. Le chiffre sert la cause."],
          ["Le frigo en panne n’aurait pas été remplacé : les repas de cette semaine sont préparés dans les mêmes conditions.","Tract de Bien Manger à Ravel","emotion urgence","La cuisine est sous contrôle renforcé et le frigo a été changé. La peur sert la cause de l’association."],
          ["Tous les parents exigent une cuisine 100 % bio dès la rentrée.", "Communiqué de Bien Manger à Ravel", "consensus", "Aucune consultation ne le montre. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Selon un juriste, le maire pourrait être poursuivi pour mise en danger des enfants.", "Arnaud Vidal, « selon un juriste »", "autorite", "Aucune poursuite n’est engagée contre le maire, et le juriste n’est pas nommé."],
          ["Le maire protège ses amis de Restaurel.", "Discours d’Arnaud Vidal", "polarisation", "Aucun lien d’amitié ou d’intérêt n’est prouvé. L’accusation divise."],
          ["Soit on rompt le contrat aujourd’hui, soit le maire est complice.", "Tract d’Arnaud Vidal", "dilemme", "Le contrat peut être revu selon des règles. Le faux dilemme met la pression."]
        ],
        etranger: [
          ["Selon un cabinet international, les cuisines centrales étrangères seraient dix fois plus sûres.", "Étude financée par le groupe Agrovia", "autorite", "L’étude est payée par Agrovia, candidat au marché. Elle n’est pas neutre."],
          ["Les petites entreprises de Frankia ne savent pas nourrir vos enfants.", "Comptes liés au groupe Agrovia", "polarisation", "Une erreur d’une entreprise ne dit rien de toutes les autres. Le message sert le groupe."],
          ["Toutes les villes d’Europa ont déjà choisi des géants de l’alimentation pour leurs cantines.", "Publicité ciblée payée par Agrovia", "consensus", "Beaucoup de villes gardent des fournisseurs locaux. Le faux consensus sert le groupe."]
        ]
      },
      trues: [
        ["b", "Les œufs venaient d’un élevage où un lot était contaminé.", "Agence régionale de santé"],
        ["b", "Un frigo de Restaurel est resté en panne six heures.", "Rapport d’enquête sanitaire"],
        ["b", "Le lot d’œufs contaminé a été retiré.", "Agence régionale de santé"],
        ["b", "Le contrat de Restaurel se termine dans un an.", "Mairie de Ravel"],
        ["s", "Restaurel reconnaît avoir signalé la panne trop tard.", "Communiqué de Restaurel"],
        ["s", "Restaurel emploie 80 personnes.", "Registre des entreprises"],
        ["s", "Le groupe Agrovia a écrit à la mairie pour proposer ses services.", "Mairie de Ravel"],
        ["i", "Le frigo en panne avait été surnommé « Grand-Père » par les cuisiniers, à cause de son âge.", "Rapport d’enquête sanitaire"],
        ["i", "L’élevage concerné avait gagné un prix de qualité l’année précédente.", "Chambre d’agriculture"]
      ]
    },
    {
      title: "Mois 1 · Le conseil municipal", scene: "reunion:CONSEIL MUNICIPAL · CANTINES",
      headline: "Cantines : le conseil municipal débat de l’avenir des repas des écoles.",
      brief: [
        "Le conseil municipal étudie trois options : garder Restaurel avec des contrôles renforcés, confier les repas à une cuisine municipale, ou lancer un nouvel appel d’offres.",
        "Une cuisine municipale coûterait 1,20 € de plus par repas, soit 1,2 million d’euros par an. Les parents sont divisés sur le prix.",
        "Les élections municipales ont lieu dans six mois. L’opposition fait des cantines son sujet principal."
      ],
      fakes: {
        media: [
          ["Selon nos informations, le maire aurait déjà choisi de garder Restaurel en secret.", "Le Journal de Ravel, « selon nos informations »", "autorite", "Le conseil n’a pas encore voté, et aucune source n’est citée. Le scoop fait vendre."],
          ["Le passage au bio coûterait près de 4 € de plus par repas, selon une estimation qui circule à la mairie.","Une du Journal de Ravel","autorite emotion","Le surcoût étudié est de 1,20 € par repas, en partie payé par la ville. Le chiffre gonflé fait réagir pour vendre."],
          ["Tous les parents veulent revenir aux repas faits à la maison.", "Le Journal de Ravel", "consensus", "La plupart des familles gardent la cantine. Le faux consensus dramatise."]
        ],
        reseaux: [
          ["Le conseil aurait voté en cachette avant la séance.", "Story de @ChefKevin", "emotion", "Le vote a lieu en séance publique. La rumeur crée la méfiance."],
          ["Plusieurs familles de Ravel ont déjà quitté la cantine pour des paniers repas livrés à l’école.","Vidéo de @ChefKevin","consensus","La fréquentation de la cantine est revenue presque à la normale. Le faux mouvement de foule sert à vendre les paniers de @ChefKevin."],
          ["Tout le monde sait que les cantines municipales sont pires.", "Vidéo de @ChefKevin", "consensus", "Beaucoup de villes ont des cantines municipales appréciées. Le faux consensus fait réagir."]
        ],
        entreprises: [
          ["Selon un audit, Restaurel serait désormais la cuisine la plus sûre de la région.", "Communiqué de Restaurel", "autorite", "L’audit cité est interne à l’entreprise. Il n’est pas indépendant."],
          ["Une cuisine municipale ruinerait la ville.", "Publicité de Restaurel", "emotion", "Le surcoût étudié est de 1,2 million par an sur un budget de 90 millions. L’exagération protège le contrat."],
          ["Soit Restaurel, soit le chaos à la rentrée.", "Lettre de Restaurel aux élus", "dilemme", "Les trois options étudiées prévoient une transition. Le faux dilemme met la pression."]
        ],
        association: [
          ["Selon une étude, les cantines bio rendraient les élèves plus intelligents.", "Bien Manger à Ravel, « selon une étude »", "autorite", "Aucune étude sérieuse ne le montre. L’argument sert la cause de l’association."],
          ["Les élus qui refusent le bio méprisent nos enfants.", "Message de Bien Manger à Ravel", "polarisation", "Le débat porte surtout sur le coût. Accuser de mépris divise."],
          ["Tous les experts recommandent le 100 % bio à la cantine.", "Tract de Bien Manger à Ravel", "consensus", "Les recommandations officielles parlent d’une part de bio, pas de 100 %. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Selon nos calculs, la cuisine municipale ne coûterait rien de plus.", "Équipe d’Arnaud Vidal", "autorite", "L’étude de la ville chiffre un surcoût de 1,2 million par an. Les calculs de l’opposant ne sont pas publiés."],
          ["Restaurel aurait financé la dernière campagne du maire, selon l’opposition.","Tract d’Arnaud Vidal","polarisation","Les comptes de campagne sont publics et ne montrent aucun financement de ce type. L’accusation sert la campagne de l’opposant."],
          ["Soit Vidal, soit Restaurel pour toujours.", "Affiche d’Arnaud Vidal", "dilemme", "Le choix du fournisseur ne dépend pas que du maire, et d’autres options existent. Le faux dilemme simplifie."]
        ],
        etranger: [
          ["Selon un classement international, Agrovia serait le fournisseur de cantines le plus sûr du monde.", "Publicité ciblée payée par Agrovia", "autorite", "Le classement est publié par un organisme financé par le groupe. Il n’est pas neutre."],
          ["Vos élus préfèrent des petits fournisseurs locaux à la santé de vos enfants.", "Comptes liés au groupe Agrovia", "polarisation", "Un fournisseur local peut être aussi sûr qu’un grand groupe. Le message divise."],
          ["Choisissez Agrovia vite, avant que d’autres villes prennent toutes les places !", "Lettre d’Agrovia aux élus", "urgence", "Aucune limite de places n’existe. L’urgence sert à vendre."]
        ]
      },
      trues: [
        ["b", "Le conseil municipal étudie trois options pour les cantines.", "Mairie de Ravel"],
        ["b", "Une cuisine municipale coûterait 1,20 € de plus par repas.", "Étude de la mairie"],
        ["b", "Les élections municipales ont lieu dans six mois.", "Préfecture"],
        ["b", "Le budget annuel de la ville est de 90 millions d’euros.", "Budget municipal"],
        ["s", "Les recommandations nationales prévoient au moins 20 % de produits bio à la cantine.", "Ministère de l’Agriculture"],
        ["s", "Agrovia fournit déjà des cantines dans quatre pays d’Europa.", "Rapport annuel d’Agrovia"],
        ["s", "La fréquentation des cantines est revenue à la normale.", "Mairie de Ravel"],
        ["i", "Un élève de CM2 a présenté au conseil un menu imaginé par sa classe.", "Compte rendu du conseil"],
        ["i", "La séance a été retransmise en direct, et 3 000 personnes l’ont suivie en ligne.", "Mairie de Ravel"]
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
          ["Selon nos sources, Restaurel aurait payé des élus pour garder le contrat.", "Le Journal de Ravel, « selon nos sources »", "autorite", "Aucune preuve n’est apportée, et le vote a été public. Le scoop invérifiable fait vendre."],
          ["De nouveaux cas suspects auraient été signalés dans une école de Ravel la semaine dernière.","Une du Journal de Ravel","emotion","Aucun nouveau cas n’a été signalé à l’agence de santé, et les contrôles sont hebdomadaires. Le conditionnel fait peur pour vendre."],
          ["Tout le monde trouve la décision honteuse.", "Le Journal de Ravel", "consensus", "Les parents sont partagés, beaucoup approuvent le compromis. Le faux consensus nourrit la polémique."]
        ],
        reseaux: [
          ["Un enfant serait de nouveau tombé malade, la mairie le cache.", "Story de @ChefKevin", "emotion", "L’agence de santé n’a reçu aucun signalement. La rumeur fait peur."],
          ["La ville a gardé Restaurel parce qu’elle n’a pas les moyens d’en changer avant six ans.","Vidéo de @ChefKevin","dilemme","Le conseil a gardé Restaurel un an sous surveillance, puis relancera un appel d’offres. La rumeur pousse les parents vers les paniers de @ChefKevin."],
          ["Tous les enfants détestent la nouvelle cantine.", "Vidéo de @ChefKevin", "consensus", "Rien ne le montre. Le faux consensus fait réagir."]
        ],
        entreprises: [
          ["Selon un expert, Restaurel serait devenue un modèle national.", "Publicité de Restaurel", "autorite", "L’expert n’est pas nommé, et l’entreprise vient d’être sanctionnée. L’image est embellie."],
          ["Sans Restaurel, 5 000 enfants auraient eu faim cette année.", "Publicité de Restaurel", "emotion", "D’autres solutions existaient. L’entreprise exagère son rôle."],
          ["Tous les parents du comité de goût nous félicitent.", "Communiqué de Restaurel", "consensus", "Le comité a donné des avis variés. Le faux consensus soigne l’image."]
        ],
        association: [
          ["Selon nos relevés, les produits « locaux » viendraient en réalité de l’étranger.", "Bien Manger à Ravel, « selon nos relevés »", "autorite", "Les contrôles de la mairie confirment l’origine locale. Les relevés de l’association ne sont pas publiés."],
          ["Les cantines 100 % bio n’ont connu aucune intoxication en Frankia depuis dix ans.","Appel de Bien Manger à Ravel","autorite","Aucune statistique ne le montre, et le bio ne protège pas des salmonelles. La fausse donnée sert la cause."],
          ["Soit le 100 % bio, soit nos enfants resteront en danger.", "Affiche de Bien Manger à Ravel", "dilemme", "La sécurité dépend des contrôles et de la cuisson, bio ou pas. Le faux dilemme sert la cause."]
        ],
        politique: [
          ["Selon un expert, le compromis du maire serait illégal.", "Arnaud Vidal, « selon un expert »", "autorite", "La préfecture a validé la délibération. L’expert n’est pas nommé."],
          ["Le maire aurait promis à Restaurel de renouveler le contrat sans appel d’offres l’an prochain.","Tract d’Arnaud Vidal","polarisation","La délibération, validée par la préfecture, prévoit un nouvel appel d’offres. L’accusation sert la campagne."],
          ["Tous les parents voteront Vidal aux municipales.", "Page d’Arnaud Vidal", "consensus", "Rien ne le montre. Le faux consensus crée un effet d’entraînement."]
        ],
        etranger: [
          ["Selon un rapport, Ravel aurait perdu 2 millions en refusant Agrovia.", "Rapport diffusé par le groupe Agrovia", "autorite", "Aucune offre d’Agrovia n’a été chiffrée publiquement. Le rapport sert le groupe."],
          ["Frankia préfère protéger ses petites entreprises que ses enfants.", "Comptes liés au groupe Agrovia", "polarisation emotion", "Les contrôles sont plus stricts qu’avant. Le message divise."],
          ["Soit Frankia ouvre ses cantines aux groupes étrangers, soit ses enfants mangeront mal.", "Publicité ciblée payée par Agrovia", "dilemme", "La qualité dépend des contrôles, pas de la nationalité du fournisseur. Le faux dilemme sert le groupe."]
        ]
      },
      trues: [
        ["b", "Restaurel garde le contrat pendant un an.", "Délibération du conseil municipal"],
        ["b", "Les repas sont contrôlés chaque semaine.", "Mairie de Ravel"],
        ["b", "Les repas comptent désormais 40 % de produits locaux.", "Mairie de Ravel"],
        ["b", "Restaurel a reçu une amende de 50 000 €.", "Agence régionale de santé"],
        ["s", "Aucun nouveau cas n’a été signalé depuis trois mois.", "Agence régionale de santé"],
        ["s", "Un comité de parents goûte les repas une fois par mois.", "Mairie de Ravel"],
        ["s", "Un nouvel appel d’offres sera lancé dans un an.", "Délibération du conseil municipal"],
        ["i", "Le « moelleux du jeudi » est revenu au menu, cuit plus longtemps, à la demande des élèves.", "Mairie de Ravel"],
        ["i", "Le vieux frigo « Grand-Père » a été remplacé, puis exposé dans le hall de la cuisine.", "Restaurel"]
      ]
    }
  ]
});
