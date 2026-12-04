/* Module Démocratie nationale · Affaires publiques locales
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "comptes-belcourt", module: "democratie", theme: "affaires",
  title: "Les comptes de Belcourt",
  resume: "Des factures douteuses sur la piscine municipale : un élu est soupçonné de détournement.",
  pitch: "À Belcourt, la rénovation de la piscine municipale coûte bien plus cher que prévu. Un rapport révèle des factures douteuses, et toute la ville s’embrase. Qui dit vrai, et qui profite du scandale ?",
  actors: {
    media: "Belcourt Infos, site d’information local payant",
    reseaux: "@BelcourtSansFiltre, compte anonyme de rumeurs locales",
    entreprises: "BTP Moreau, entreprise qui a construit la piscine",
    association: "Belcourt Transparence, association de contribuables",
    politique: "Nadia Ferhat, cheffe de l’opposition municipale",
    etranger: "Altamira, fonds d’investissement de Kord"
  },
  interests: {
    media: "Gagner des abonnés avec des scoops",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Protéger son image et ses futurs contrats publics",
    association: "Faire baisser les impôts locaux en dénonçant chaque dépense",
    politique: "Prendre la mairie à Sylvie Arnoux",
    etranger: "Faire confier les services de la ville à des sociétés qu’il contrôle"
  },
  end: "mairie:MAIRIE DE BELCOURT",
  rounds: [
    {
      title: "Mars · Le rapport", scene: "mairie:MAIRIE DE BELCOURT",
      headline: "Un rapport pointe 1,4 million d’euros de dépenses mal justifiées sur la piscine de Belcourt.",
      brief: [
        "La chambre régionale des comptes a examiné la rénovation de la piscine municipale de Belcourt, une ville de 30 000 habitants. Le coût est passé de 9 à 12 millions d’euros.",
        "Le rapport relève 1,4 million d’euros de factures mal justifiées. Les travaux étaient suivis par l’adjoint au maire Olivier Ravant.",
        "La maire, Sylvie Arnoux, annonce un audit indépendant. Les élections municipales ont lieu dans un an."
      ],
      fakes: {
        media: [
          ["Selon nos informations, la maire aurait elle-même signé toutes les factures suspectes.", "Belcourt Infos, « selon nos informations »", "autorite", "Le rapport ne cite que l’adjoint Olivier Ravant, chargé des travaux. Le scoop invérifiable sert à vendre des abonnements."],
          ["Une partie des 1,4 million aurait servi à payer des voyages d’élus, selon nos informations.","Titre de Belcourt Infos","emotion autorite","Le rapport parle de factures mal justifiées sur le chantier, pas de voyages. Le « selon nos informations » invérifiable sert à vendre des abonnements."],
          ["Tous les habitants exigent la démission immédiate de toute l’équipe municipale.", "Belcourt Infos", "consensus", "Aucun sondage ne le montre. Le faux consensus gonfle le scandale."]
        ],
        reseaux: [
          ["L’adjoint Ravant aurait été vu en train de brûler des dossiers dans son jardin.", "Story de @BelcourtSansFiltre, « d’après un voisin »", "autorite emotion", "Aucune preuve, et le voisin n’est pas nommé. La rumeur fait des vues."],
          ["La mairie envisagerait de fermer la piscine pour de bon afin d’enterrer l’affaire.","Publication de @BelcourtSansFiltre","emotion","Aucune fermeture n’est prévue, les travaux continuent. La rumeur fait partager."],
          ["Tout Belcourt sait que la mairie vole depuis vingt ans.", "Publication de @BelcourtSansFiltre", "consensus polarisation", "Le rapport porte sur un seul chantier. « Tout Belcourt sait » remplace la preuve."]
        ],
        entreprises: [
          ["Selon un expert indépendant, toutes nos factures sont parfaitement justifiées.", "Communiqué de BTP Moreau", "autorite", "L’expert a été payé par BTP Moreau, et le rapport public dit le contraire. Il n’est pas indépendant."],
          ["Selon la fédération du bâtiment, les chantiers de piscines dépassent en moyenne leur budget de 40 %.","Directeur de BTP Moreau","consensus autorite","Aucune étude de la fédération ne donne ce chiffre, et un dépassement n’explique pas des factures mal justifiées. BTP Moreau noie l’affaire dans une généralité."],
          ["Soit on nous laisse finir le chantier, soit la piscine ne rouvrira jamais.", "Lettre de BTP Moreau à la mairie", "dilemme", "La mairie peut faire terminer les travaux par une autre entreprise. Le faux dilemme protège le contrat."]
        ],
        association: [
          ["Selon nos calculs, chaque famille de Belcourt aurait perdu 500 € dans l’affaire.", "Belcourt Transparence, « selon nos calculs »", "autorite", "1,4 million réparti sur la ville fait environ 100 € par foyer, et l’argent n’est pas forcément perdu. Le chiffre gonflé sert la cause de l’association."],
          ["Pour combler le trou de la piscine, la mairie prévoit une hausse de 15 % des impôts locaux.","Pétition de Belcourt Transparence","emotion","Aucune hausse n’est votée ni prévue au budget. La peur sert à remplir la pétition."],
          ["Tous les élus sont des voleurs, à Belcourt comme ailleurs.", "Tract de Belcourt Transparence", "polarisation consensus", "Le rapport vise un chantier et un adjoint, pas tous les élus. La généralisation divise."]
        ],
        politique: [
          ["Un document interne prouverait que la maire savait tout depuis deux ans.", "Équipe de Nadia Ferhat, « un document interne »", "autorite", "Le document n’est pas montré, et la chambre des comptes ne met pas en cause la maire."],
          ["Des factures de la piscine auraient disparu des archives de la mairie la semaine dernière.","Discours de Nadia Ferhat","polarisation","Les factures sont entre les mains de la chambre des comptes et de l’audit. L’accusation sert la demande d’élection anticipée."],
          ["Soit Ferhat, soit la corruption.", "Affiche de Nadia Ferhat", "dilemme polarisation", "On peut voter autrement sans soutenir la corruption. Le faux dilemme simplifie le choix."]
        ],
        etranger: [
          ["Selon un cabinet international, les piscines gérées par le privé coûtent deux fois moins cher.", "Rapport diffusé par le fonds Altamira", "autorite", "Le « cabinet » est financé par Altamira, qui veut gérer des services publics. Les comparaisons sérieuses sont bien plus nuancées."],
          ["Les villes qui confient leur piscine au privé paient en moyenne 30 % de moins, selon un comparatif européen.","Publicité ciblée payée par Altamira","autorite consensus","Les comparaisons sérieuses donnent des résultats très variables selon les villes. Le chiffre sert Altamira, qui veut gérer des services publics."],
          ["Partout en Europa, les villes privatisent leurs piscines.", "Comptes liés au fonds Altamira", "consensus", "La plupart des piscines d’Europa restent publiques. Le faux consensus sert le fonds."]
        ]
      },
      trues: [
        ["b", "La rénovation de la piscine est passée de 9 à 12 millions d’euros.", "Chambre régionale des comptes"],
        ["b", "Le rapport relève 1,4 million d’euros de factures mal justifiées.", "Chambre régionale des comptes"],
        ["b", "Les travaux étaient suivis par l’adjoint Olivier Ravant.", "Délibération du conseil municipal"],
        ["b", "La maire annonce un audit indépendant.", "Mairie de Belcourt"],
        ["s", "BTP Moreau a réalisé 80 % des travaux publics de Belcourt en dix ans.", "Registre des marchés publics"],
        ["s", "Belcourt Infos a gagné 2 000 abonnés depuis la publication du rapport.", "Belcourt Infos"],
        ["s", "Le fonds Altamira gère déjà des piscines privées dans trois pays.", "Site du fonds Altamira"],
        ["i", "Le plongeoir de la piscine a été commandé deux fois, et les deux ont été livrés.", "Chambre régionale des comptes"],
        ["i", "La piscine a été inaugurée en 1936 par un champion de natation devenu maire de la ville.", "Archives municipales"]
      ]
    },
    {
      title: "Avril · Le conseil municipal", scene: "reunion:CONSEIL MUNICIPAL EXTRAORDINAIRE",
      headline: "Conseil municipal sous tension : l’adjoint Ravant renonce à ses délégations.",
      brief: [
        "250 habitants assistent au conseil municipal extraordinaire. L’adjoint Olivier Ravant renonce à ses délégations « le temps de l’enquête », tout en affirmant qu’il est innocent.",
        "La maire présente les premiers résultats de l’audit : une partie des factures concerne des travaux bien réalisés mais mal documentés.",
        "Le parquet a reçu le rapport de la chambre des comptes et doit décider s’il ouvre une enquête."
      ],
      fakes: {
        media: [
          ["Selon nos sources, Ravant aurait déjà avoué en privé.", "Belcourt Infos, « selon nos sources »", "autorite", "Ravant affirme publiquement son innocence, et aucune source n’est nommée. Le scoop sert l’audience."],
          ["Selon plusieurs élus présents, la maire aurait quitté la séance en larmes.","Titre de Belcourt Infos","emotion","La séance a été tendue, mais la maire l’a présidée jusqu’au bout. Le détail inventé fait cliquer."],
          ["Ravant renonce, donc il est coupable : toute la ville l’a compris.", "Éditorial de Belcourt Infos", "dilemme consensus", "Renoncer à ses délégations n’est pas un aveu. Le raisonnement saute aux conclusions."]
        ],
        reseaux: [
          ["Une vidéo montrerait la maire en train de déchirer le rapport.", "Vidéo de @BelcourtSansFiltre", "emotion", "La vidéo montre la maire qui range des feuilles. L’image sortie de son contexte fait le buzz."],
          ["D’après un proche du dossier, le parquet s’apprête à placer plusieurs élus en garde à vue.","Publication de @BelcourtSansFiltre","autorite urgence","Le parquet n’a même pas ouvert d’enquête à ce stade. La rumeur fait des vues."],
          ["Toute la salle a hué la maire pendant une heure.", "Publication de @BelcourtSansFiltre", "consensus", "Une partie de la salle a protesté, d’autres ont applaudi. Le faux consensus déforme la séance."]
        ],
        entreprises: [
          ["L’audit prouve que BTP Moreau n’a rien à se reprocher, selon nos avocats.", "Communiqué de BTP Moreau", "autorite", "L’audit dit qu’une partie seulement des factures est justifiée. Les avocats de l’entreprise ne sont pas neutres."],
          ["Ceux qui nous attaquent veulent détruire 120 emplois à Belcourt.", "Directeur de BTP Moreau", "polarisation emotion", "Personne ne s’attaque aux salariés : la question porte sur des factures. Le discours détourne l’attention."],
          ["Tous les élus nous ont toujours félicités pour notre travail.", "Communiqué de BTP Moreau", "consensus", "Plusieurs élus ont critiqué les retards du chantier. Le faux consensus protège l’image."]
        ],
        association: [
          ["Selon un ancien comptable, la mairie cacherait d’autres chantiers truqués.", "Belcourt Transparence, « selon un ancien comptable »", "autorite", "Aucun autre chantier n’est mis en cause, et le comptable n’est pas nommé. L’association grossit l’affaire."],
          ["Ceux qui défendent la maire sont complices.", "Message de Belcourt Transparence", "polarisation", "On peut défendre la présomption d’innocence sans être complice. L’accusation divise."],
          ["Soit on baisse les impôts de 20 %, soit les élus continueront à voler.", "Tract de Belcourt Transparence", "dilemme", "La baisse des impôts et la lutte contre la fraude sont deux sujets différents. Le faux dilemme sert la cause."]
        ],
        politique: [
          ["Selon un juriste, ce conseil municipal serait illégal et devrait être dissous.", "Nadia Ferhat, « selon un juriste »", "autorite", "Le conseil a été convoqué selon les règles, et le juriste n’est pas nommé. L’opposition veut une élection anticipée."],
          ["L’équipe Arnoux méprise les habitants : elle voulait tenir la séance à huis clos.", "Discours de Nadia Ferhat", "polarisation emotion", "La séance était publique, et 250 habitants y assistaient. L’accusation est fausse."],
          ["Tous les habitants présents soutiennent Nadia Ferhat.", "Page de Nadia Ferhat", "consensus", "La salle était partagée. Le faux consensus sert la campagne."]
        ],
        etranger: [
          ["Selon des experts européens, les élus locaux de Frankia seraient les plus corrompus d’Europa.", "Article relayé par des comptes liés à Altamira", "autorite", "Aucun classement de ce type n’existe. Discréditer les élus prépare la privatisation des services."],
          ["Les élus s’enrichissent pendant que vos enfants n’ont plus de piscine.", "Comptes liés au fonds Altamira", "polarisation emotion", "La piscine est en travaux, pas supprimée. Opposer élus et familles divise."],
          ["Soit vous confiez la piscine au privé, soit elle restera un gouffre.", "Publicité payée par Altamira", "dilemme", "Une gestion publique mieux contrôlée est une autre option. Le faux dilemme sert le fonds."]
        ]
      },
      trues: [
        ["b", "250 habitants ont assisté au conseil municipal extraordinaire.", "Mairie de Belcourt"],
        ["b", "L’adjoint Olivier Ravant renonce à ses délégations le temps de l’enquête.", "Délibération du conseil municipal"],
        ["b", "Olivier Ravant affirme qu’il est innocent.", "Déclaration publique"],
        ["b", "Le parquet a reçu le rapport de la chambre des comptes.", "Parquet"],
        ["s", "Une partie des factures concerne des travaux réalisés mais mal documentés.", "Audit indépendant"],
        ["s", "BTP Moreau emploie 120 personnes à Belcourt.", "Registre des entreprises"],
        ["s", "La séance du conseil a duré cinq heures.", "Mairie de Belcourt"],
        ["i", "Un conseiller a lu tout le rapport à voix haute, soit 84 pages.", "Compte rendu du conseil"],
        ["i", "La séance a été interrompue par un chat qui s’était glissé dans la salle.", "Compte rendu du conseil"]
      ]
    },
    {
      title: "Juin · L’enquête", scene: "tv:ENQUÊTE À BELCOURT",
      headline: "Le parquet ouvre une enquête : perquisition chez BTP Moreau.",
      brief: [
        "Le parquet ouvre une enquête pour « prise illégale d’intérêts ». Les enquêteurs perquisitionnent les bureaux de BTP Moreau.",
        "Ils s’intéressent à un sous-traitant, Carrelages Delmas, payé 600 000 € pour des travaux en partie jamais réalisés. Son gérant est le beau-frère de l’adjoint Ravant.",
        "La maire n’est pas visée par l’enquête. Les travaux de la piscine reprennent."
      ],
      fakes: {
        media: [
          ["Selon nos informations, la maire serait la prochaine à être perquisitionnée.", "Belcourt Infos, « selon nos informations »", "autorite", "Le parquet indique que la maire n’est pas visée. Le scoop invérifiable fait des abonnés."],
          ["Après la piscine, les enquêteurs s’intéresseraient à d’autres chantiers de la région.","Titre de Belcourt Infos","emotion","L’enquête porte sur un seul chantier. Le conditionnel grossit l’affaire pour l’audience."],
          ["Tous les experts le disent : l’affaire va faire tomber dix élus.", "Belcourt Infos", "consensus", "Aucun expert n’est cité, et l’enquête vise deux personnes. Le faux consensus gonfle l’affaire."]
        ],
        reseaux: [
          ["Le beau-frère de Ravant aurait fui à l’étranger avec l’argent.", "Publication de @BelcourtSansFiltre", "emotion", "Le gérant a été entendu par les enquêteurs et reste à Belcourt. La rumeur fait réagir."],
          ["BTP Moreau aurait été prévenue de la perquisition la veille.","Publication de @BelcourtSansFiltre","polarisation","Une perquisition n’est pas annoncée à l’avance, et rien ne montre une fuite. Le soupçon fait réagir."],
          ["Tout le monde a vu les camions de la mairie emporter des cartons la veille.", "Publication de @BelcourtSansFiltre", "consensus", "Aucun témoin, aucune image. « Tout le monde a vu » remplace la preuve."]
        ],
        entreprises: [
          ["Selon nos avocats, BTP Moreau a été trompée par son sous-traitant.", "Communiqué de BTP Moreau", "autorite", "C’est à l’enquête de le dire. Les avocats de l’entreprise défendent leur client."],
          ["Cette perquisition est un acharnement contre une entreprise d’ici.", "Directeur de BTP Moreau", "polarisation emotion", "Une perquisition est un acte normal d’enquête. Parler d’acharnement détourne l’attention."],
          ["Soit on nous fait confiance, soit plus aucune entreprise ne voudra travailler pour la ville.", "Lettre de BTP Moreau aux élus", "dilemme", "D’autres entreprises répondent aux appels d’offres. Le faux dilemme met la pression."]
        ],
        association: [
          ["Selon nos estimations, le vrai préjudice dépasserait 5 millions.", "Belcourt Transparence, « selon nos estimations »", "autorite", "L’enquête porte sur 600 000 €, et les estimations ne sont pas publiées. Le chiffre gonflé sert la cause."],
          ["Chaque euro volé, c’est un repas de cantine en moins pour vos enfants.", "Tract de Belcourt Transparence", "emotion", "Les budgets de la cantine et de la piscine sont séparés. L’émotion sert la cause."],
          ["Tous les contribuables rejoignent notre plainte.", "Communiqué de Belcourt Transparence", "consensus", "La plainte compte quelques dizaines de signataires. Le faux consensus gonfle l’association."]
        ],
        politique: [
          ["Selon nos sources, la maire aurait été placée sur écoute.", "Équipe de Nadia Ferhat, « selon nos sources »", "autorite", "Le parquet n’a rien annoncé de tel, et la maire n’est pas visée. La rumeur sert l’opposition."],
          ["La maire aurait été entendue six heures par les enquêteurs.","Discours de Nadia Ferhat","emotion","Le parquet indique que la maire n’est pas visée. La rumeur sert la demande d’élection anticipée."],
          ["Soit vous êtes avec nous, soit vous protégez les voleurs.", "Tract de Nadia Ferhat", "dilemme polarisation", "On peut attendre la justice sans protéger personne. Le faux dilemme divise."]
        ],
        etranger: [
          ["Selon un institut, une gestion privée aurait évité toute fraude à Belcourt.", "Institut financé par le fonds Altamira", "autorite", "Le privé n’est pas à l’abri de la fraude : ici, c’est un sous-traitant privé qui est en cause. L’institut n’est pas neutre."],
          ["Un institut international classe Frankia parmi les pays d’Europa les plus touchés par la corruption locale.","Comptes liés au fonds Altamira","autorite polarisation","Aucun classement ne place Frankia ainsi, et une affaire locale ne dit rien de tout le pays. Le message vise à discréditer les services publics."],
          ["Toutes les grandes villes d’Europa sont passées au privé.", "Publicité payée par Altamira", "consensus", "La plupart restent publiques. Le faux consensus sert le fonds."]
        ]
      },
      trues: [
        ["b", "Le parquet a ouvert une enquête pour prise illégale d’intérêts.", "Parquet"],
        ["b", "Les bureaux de BTP Moreau ont été perquisitionnés.", "Parquet"],
        ["b", "La maire Sylvie Arnoux n’est pas visée par l’enquête.", "Parquet"],
        ["b", "Les travaux de la piscine ont repris.", "Mairie de Belcourt"],
        ["s", "Le sous-traitant Carrelages Delmas a été payé 600 000 €.", "Dossier d’enquête"],
        ["s", "Le gérant de Carrelages Delmas est le beau-frère de l’adjoint Ravant.", "Registre des entreprises"],
        ["s", "Une partie des travaux facturés par Carrelages Delmas n’a jamais été réalisée.", "Expertise judiciaire"],
        ["i", "Les enquêteurs ont retrouvé 2 000 carreaux jamais posés, encore emballés, dans un garage.", "Parquet"],
        ["i", "Carrelages Delmas avait carrelé la piscine… de la maison de vacances de l’adjoint.", "Dossier d’enquête"]
      ]
    },
    {
      title: "Septembre · La réouverture", scene: "mairie:PISCINE MUNICIPALE",
      headline: "La piscine de Belcourt rouvre ses portes, avec six mois de retard.",
      brief: [
        "La piscine rénovée rouvre enfin. Le coût final atteint 12,3 millions d’euros.",
        "La mairie a changé ses règles : tous les marchés de plus de 40 000 € sont désormais publiés en ligne, avec leurs factures.",
        "Le procès d’Olivier Ravant et du gérant de Carrelages Delmas est fixé en janvier. La campagne municipale commence."
      ],
      fakes: {
        media: [
          ["Selon un plongeur professionnel, le bassin fuirait déjà.", "Belcourt Infos, « selon un plongeur »", "autorite", "Le contrôle de réception n’a relevé aucune fuite, et le plongeur n’est pas nommé. Le scoop sert l’audience."],
          ["La fréquentation de la piscine aurait chuté de moitié depuis la réouverture.","Titre de Belcourt Infos","consensus","La piscine a accueilli 1 200 personnes dès le premier week-end. Le chiffre inventé sert l’audience."],
          ["Soit la maire part, soit le scandale continuera.", "Éditorial de Belcourt Infos", "dilemme", "La mairie a changé ses règles et la justice suit son cours. Le faux dilemme simplifie."]
        ],
        reseaux: [
          ["Des baigneurs seraient tombés malades à cause de l’eau.", "Publication de @BelcourtSansFiltre", "emotion", "L’agence de santé n’a reçu aucun signalement et l’eau est contrôlée. La rumeur fait peur."],
          ["La piscine pourrait refermer le mois prochain à cause de malfaçons, selon un employé.","Publication de @BelcourtSansFiltre","autorite urgence","La commission de sécurité a donné son accord et aucune fermeture n’est prévue. L’employé n’est pas nommé."],
          ["Tout le monde trouve la piscine moche et ratée.", "Publication de @BelcourtSansFiltre", "consensus", "Les avis sont partagés et la fréquentation est forte. Le faux consensus fait réagir."]
        ],
        entreprises: [
          ["Selon un architecte, notre piscine serait la plus belle de la région.", "Publicité de BTP Moreau", "autorite", "L’architecte n’est pas nommé et aucun classement n’existe. L’entreprise soigne son image avant le procès."],
          ["Sans les équipes de BTP Moreau, la piscine aurait rouvert avec un an de retard, pas six mois.","Publicité de BTP Moreau","emotion","Rien ne le montre : une partie du retard vient du chantier de BTP Moreau lui-même. L’entreprise soigne son image avant le procès."],
          ["Tous les nageurs nous remercient.", "Publicité de BTP Moreau", "consensus", "Aucune enquête ne le montre. Le faux consensus soigne l’image."]
        ],
        association: [
          ["Selon nos calculs, chaque entrée à la piscine coûtera 40 € aux contribuables.", "Belcourt Transparence, « selon nos calculs »", "autorite", "Le calcul n’est pas publié et ignore les recettes et les années d’utilisation. Le chiffre sert la cause."],
          ["Ceux qui vont à la piscine font payer les autres.", "Message de Belcourt Transparence", "polarisation", "Les équipements publics servent à tous. Opposer usagers et non-usagers divise."],
          ["Il faut annuler toutes les dépenses sportives, vite, avant le prochain scandale !", "Appel de Belcourt Transparence", "urgence", "Ces dépenses sont votées au budget et contrôlées. L’urgence sert la cause de l’association."]
        ],
        politique: [
          ["Selon nos informations, la maire a fait ouvrir la piscine trop tôt, au mépris de la sécurité.", "Équipe de Nadia Ferhat", "autorite", "La commission de sécurité a donné son accord. L’accusation invérifiable sert la campagne."],
          ["Les contrôles promis par la mairie n’auraient jamais été mis en place.","Tract de Nadia Ferhat","polarisation","La mairie a renforcé ses contrôles, inscrits au budget. L’accusation sert la campagne."],
          ["Tous les clubs de natation soutiennent Nadia Ferhat.", "Page de Nadia Ferhat", "consensus", "Les clubs n’ont soutenu aucune candidate. Le faux consensus gonfle son poids."]
        ],
        etranger: [
          ["Selon une étude, les piscines privées attirent trois fois plus de nageurs.", "Étude financée par Altamira", "autorite", "L’étude est payée par le fonds. Elle n’est pas neutre."],
          ["Selon une étude, deux piscines municipales sur trois en Frankia fermeront d’ici dix ans, faute d’entretien.","Comptes liés au fonds Altamira","autorite emotion","Aucune étude sérieuse ne le prévoit. Le catastrophisme vise à discréditer le service public au profit d’Altamira."],
          ["Soit Belcourt privatise ses services, soit elle fera faillite.", "Publicité payée par Altamira", "dilemme", "La ville a des comptes équilibrés. Le faux dilemme sert le fonds."]
        ]
      },
      trues: [
        ["b", "La piscine rénovée a rouvert ses portes.", "Mairie de Belcourt"],
        ["b", "Le coût final de la rénovation atteint 12,3 millions d’euros.", "Mairie de Belcourt"],
        ["b", "Le procès d’Olivier Ravant est fixé en janvier.", "Tribunal de Belcourt"],
        ["b", "La commission de sécurité a donné son accord pour la réouverture.", "Préfecture"],
        ["s", "Tous les marchés de plus de 40 000 € sont désormais publiés en ligne.", "Mairie de Belcourt"],
        ["s", "La piscine a accueilli 1 200 personnes le premier week-end.", "Mairie de Belcourt"],
        ["s", "Belcourt Transparence a vu ses adhérents tripler depuis le début de l’affaire.", "Belcourt Transparence"],
        ["i", "Le premier nageur de la nouvelle piscine a 94 ans.", "Mairie de Belcourt"],
        ["i", "Les carreaux retrouvés dans le garage ont finalement été posés dans les vestiaires.", "Mairie de Belcourt"]
      ]
    },
    {
      title: "Janvier · Le verdict", scene: "tv:VERDICT À BELCOURT",
      headline: "L’ancien adjoint Olivier Ravant condamné pour prise illégale d’intérêts.",
      brief: [
        "Le tribunal condamne Olivier Ravant à 18 mois de prison avec sursis et cinq ans d’inéligibilité. Le gérant de Carrelages Delmas doit rembourser 400 000 €.",
        "BTP Moreau reçoit une amende de 80 000 € pour ne pas avoir contrôlé son sous-traitant. La maire n’a jamais été poursuivie.",
        "Les élections municipales ont lieu en mars. Sylvie Arnoux et Nadia Ferhat sont candidates."
      ],
      fakes: {
        media: [
          ["Selon nos informations, Ravant ferait appel pour accuser la maire.", "Belcourt Infos, « selon nos informations »", "autorite", "Ravant n’a fait aucune déclaration de ce type. Le scoop sert l’audience."],
          ["Olivier Ravant échappe à la prison et pourra se représenter aux prochaines élections.","Titre de Belcourt Infos","emotion","Il est condamné avec sursis et déclaré inéligible : il ne peut pas se représenter. Le titre déforme pour indigner."],
          ["Tout le monde trouve la peine ridicule.", "Belcourt Infos", "consensus", "Les avis sont partagés. Le faux consensus nourrit l’indignation."]
        ],
        reseaux: [
          ["Le juge serait un ami d’enfance de la maire.", "Publication de @BelcourtSansFiltre", "emotion polarisation", "Aucun lien n’est connu. L’accusation sans preuve fait réagir."],
          ["La peine de Ravant aurait été allégée grâce à ses relations à la préfecture.","Publication de @BelcourtSansFiltre","polarisation","Aucun lien de ce type n’est connu, et le jugement est public et motivé. L’accusation sans preuve fait réagir."],
          ["Tous les habitants veulent quitter Belcourt après ce scandale.", "Publication de @BelcourtSansFiltre", "consensus", "Rien ne le montre. Le faux consensus dramatise."]
        ],
        entreprises: [
          ["Selon nos avocats, la justice a reconnu que BTP Moreau était une victime.", "Communiqué de BTP Moreau", "autorite", "BTP Moreau a été condamnée à une amende pour défaut de contrôle. Les avocats déforment le jugement."],
          ["BTP Moreau a toujours été irréprochable, depuis 50 ans.", "Publicité de BTP Moreau", "emotion", "L’entreprise vient d’être condamnée. La publicité réécrit l’histoire."],
          ["Soit on nous redonne des chantiers, soit 120 familles seront à la rue.", "Lettre de BTP Moreau aux élus", "dilemme emotion", "L’entreprise a d’autres clients et peut répondre aux appels d’offres. Le faux dilemme met la pression."]
        ],
        association: [
          ["Selon nos calculs, la ville ne récupérera jamais un seul euro.", "Belcourt Transparence, « selon nos calculs »", "autorite", "Le tribunal a ordonné le remboursement de 400 000 €. Le calcul de l’association est faux."],
          ["Selon l’association, huit élus sortants sur dix ont un lien avec l’affaire de la piscine.","Tract de Belcourt Transparence","consensus polarisation","Seul l’ancien adjoint a été condamné. Le chiffre inventé généralise pour diviser."],
          ["Tous les contribuables exigent une baisse d’impôts en dédommagement.", "Communiqué de Belcourt Transparence", "consensus", "Aucune consultation ne le montre. Le faux consensus sert la cause de l’association."]
        ],
        politique: [
          ["Selon un juriste, la maire aurait dû être condamnée elle aussi.", "Nadia Ferhat, « selon un juriste »", "autorite", "La justice n’a jamais poursuivi la maire, et le juriste n’est pas nommé."],
          ["La maire Arnoux aurait signé elle-même les avenants au contrat de BTP Moreau.","Tract de Nadia Ferhat","polarisation","La justice n’a jamais mis en cause la maire ; c’est l’adjoint Ravant qui gérait les travaux. L’accusation sert la campagne."],
          ["Soit Ferhat, soit la honte pour six ans de plus.", "Affiche de Nadia Ferhat", "dilemme", "D’autres choix existent. Le faux dilemme simplifie l’élection."]
        ],
        etranger: [
          ["Selon un rapport international, la justice de Frankia serait trop clémente avec ses élus.", "Rapport relayé par des comptes liés à Altamira", "autorite", "Le rapport n’est pas cité. Discréditer la justice affaiblit la confiance dans les institutions."],
          ["En Frankia, moins d’un élu condamné sur dix rembourse vraiment l’argent, selon un rapport.","Comptes liés au fonds Altamira","autorite polarisation","Le tribunal a ordonné le remboursement de 400 000 €, et ce rapport n’existe pas. Le message vise à saper la confiance dans les institutions."],
          ["Partout ailleurs, ces élus auraient été remplacés par des gestionnaires privés.", "Publicité payée par Altamira", "consensus", "Ce n’est pas le cas ailleurs. Le faux consensus sert le fonds."]
        ]
      },
      trues: [
        ["b", "Olivier Ravant est condamné à 18 mois de prison avec sursis.", "Tribunal de Belcourt"],
        ["b", "Olivier Ravant est inéligible pendant cinq ans.", "Tribunal de Belcourt"],
        ["b", "Le gérant de Carrelages Delmas doit rembourser 400 000 €.", "Tribunal de Belcourt"],
        ["b", "Les élections municipales ont lieu en mars.", "Préfecture"],
        ["s", "BTP Moreau reçoit une amende de 80 000 € pour défaut de contrôle.", "Tribunal de Belcourt"],
        ["s", "La maire Sylvie Arnoux n’a jamais été poursuivie dans l’affaire.", "Parquet"],
        ["s", "Le fonds Altamira a proposé de racheter la gestion de la piscine, sans succès.", "Délibération du conseil municipal"],
        ["i", "Au procès, le plongeoir commandé en double a été présenté comme pièce à conviction.", "Tribunal de Belcourt"],
        ["i", "Une classe de collège a suivi tout le procès pour un cours d’éducation civique.", "Collège de Belcourt"]
      ]
    }
  ]
});
