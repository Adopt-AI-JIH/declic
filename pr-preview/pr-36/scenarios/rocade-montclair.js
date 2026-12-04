/* Module Démocratie nationale · Politique locale
   Format : fausses infos [texte, source, "techniques", pourquoi c'est faux] × 3 (crédible, douteuse, invraisemblable)
            vraies infos [niveau b|s|i (banale, surprenante, invraisemblable), texte, source] × 9 */
window.DECLIC_SCENARIOS.push({
  id: "rocade-montclair", module: "democratie", theme: "politique",
  title: "La rocade de Montclair",
  resume: "Un référendum local sur une route qui soulagerait la ville mais couperait une forêt.",
  pitch: "Chaque jour, 6 000 camions traversent Montclair. Une rocade les ferait passer ailleurs, mais à travers la forêt de la Brière. La maire organise un référendum, et la ville se divise.",
  actors: {
    media: "Radio Montclair, radio locale financée par la chambre de commerce",
    reseaux: "@MontclairMood, influenceuse locale",
    entreprises: "Routex, groupe de travaux publics candidat au chantier",
    association: "Sauvons la Brière, association de défense de la forêt",
    politique: "Julien Prost, conseiller municipal d’opposition",
    etranger: "Groupe Ostrav, transporteur routier de Kord"
  },
  interests: {
    media: "Faire passer la rocade, voulue par les commerçants qui la financent",
    reseaux: "Faire le buzz et gagner des abonnés",
    entreprises: "Décrocher le chantier de la rocade",
    association: "Faire rejeter la rocade pour protéger la forêt",
    politique: "Se faire élire maire en s’opposant à Martine Laroche",
    etranger: "Obtenir un itinéraire rapide pour ses camions à travers Frankia"
  },
  end: "champs:FORÊT DE LA BRIÈRE",
  refs: [
    ["Le projet en chiffres","La rocade traverserait 40 hectares de la forêt de la Brière, qui en compte 600. Le tracé alternatif, plus long, coûterait 15 millions de plus, payés surtout par l’État et la région."],
    ["Règles du référendum","Le référendum a lieu le 18 mai. Les bulletins sont identiques et contrôlés par la préfecture. Le dépouillement est public."],
    ["L’étude indépendante","L’étude a été commandée par la préfecture à un bureau indépendant. Elle est en ligne en entier sur le site de la préfecture."],
    ["Montclair en bref","Montclair compte 42 000 habitants. Son beffroi date du XVe siècle."],
    ["La forêt de la Brière","La forêt de la Brière est surtout plantée de chênes et de hêtres. On y organise une course à pied chaque automne."]
  ],
  rounds: [
    {
      title: "Janvier · L’annonce", scene: "mairie:MAIRIE DE MONTCLAIR",
      headline: "La maire de Montclair organise un référendum local sur la rocade.",
      brief: [
        "Chaque jour, 6 000 camions traversent le centre de Montclair, une ville de 48 000 habitants. Bruit, bouchons, pollution : le sujet empoisonne la vie locale depuis vingt ans.",
        "Le projet de rocade ferait le tour de la ville sur 7 km, pour 85 millions d’euros. Mais il traverserait 40 hectares de la forêt de la Brière.",
        "La maire, Martine Laroche, annonce un référendum local en mai : les habitants diront oui ou non."
      ],
      fakes: {
        media: [
          ["Selon un expert, le centre de Montclair serait la zone la plus polluée du pays.", "Radio Montclair, « selon un expert »", "autorite", "L’expert n’est pas nommé et ce classement n’existe pas. La radio est financée par la chambre de commerce, qui veut la rocade."],
          ["Sans rocade, tous les commerces du centre fermeront d’ici un an !", "Éditorial de Radio Montclair", "urgence emotion", "Aucune étude ne le prévoit. La peur sert le camp que soutiennent les financeurs de la radio."],
          ["Tout Montclair attend la rocade depuis vingt ans.", "Radio Montclair", "consensus", "Les habitants sont partagés, d’où le référendum. Le faux consensus prépare le oui."]
        ],
        reseaux: [
          ["La maire aurait déjà signé avec une entreprise : le référendum serait bidon.", "Story de @MontclairMood, « d’après un ami à la mairie »", "autorite", "Aucun contrat n’est signé : l’appel d’offres n’a pas eu lieu. La rumeur fait réagir."],
          ["Ils vont raser la forêt la semaine prochaine ! Partagez vite !", "Vidéo de @MontclairMood", "urgence emotion", "Rien ne peut commencer avant le référendum et les autorisations. L’urgence fait des vues."],
          ["Tout le monde à Montclair dit non à la rocade.", "Sondage dans les commentaires de @MontclairMood", "consensus", "Un sondage dans ses commentaires ne représente pas la ville. Le faux consensus fait réagir."]
        ],
        entreprises: [
          ["Selon nos ingénieurs, la rocade réduira le trafic du centre de 90 %.", "Brochure de Routex", "autorite", "L’étude officielle prévoit environ 60 %. Les ingénieurs de l’entreprise candidate ne sont pas neutres."],
          ["Tous les habitants du centre réclament la rocade.", "Communiqué de Routex", "consensus", "Rien ne le montre. Le faux consensus sert l’entreprise qui veut le chantier."],
          ["Soit la rocade, soit un camion écrasera un jour un enfant devant l’école.", "Publicité de Routex", "dilemme emotion", "D’autres solutions existent, comme interdire les camions aux heures d’école. Le faux dilemme joue sur la peur."]
        ],
        association: [
          ["Selon un biologiste, la rocade ferait disparaître toutes les espèces de la forêt.", "Sauvons la Brière, « selon un biologiste »", "autorite", "La rocade traverse 40 hectares sur 600, et le biologiste n’est pas nommé. L’exagération sert la cause."],
          ["Dans un an, il n’y aura plus un seul arbre dans la Brière !", "Pétition de Sauvons la Brière", "emotion urgence", "Le projet touche une partie de la forêt, pas toute la forêt. La peur sert la pétition."],
          ["Tous les scientifiques s’opposent aux rocades.", "Tract de Sauvons la Brière", "consensus", "Les scientifiques n’ont pas d’avis unique sur les rocades. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Selon un document interne, la maire aurait des parts dans Routex.", "Équipe de Julien Prost, « un document interne »", "autorite", "Le document n’est pas montré, et la déclaration d’intérêts de la maire ne mentionne pas Routex. L’accusation sert l’opposant."],
          ["Ce référendum est un piège : votez non avant qu’il soit trop tard !", "Tract de Julien Prost", "urgence", "Le vote a lieu en mai, et chacun a le temps de s’informer. L’urgence pousse au rejet sans débat."],
          ["Soit vous votez Prost, soit vous votez pour le béton.", "Affiche de Julien Prost", "dilemme polarisation", "Le référendum et l’élection municipale sont deux votes différents. Le faux dilemme mélange tout."]
        ],
        etranger: [
          ["Selon un institut international, une rocade rapporterait 10 000 emplois à la région.", "Étude diffusée par le groupe Ostrav", "autorite", "L’étude est payée par un transporteur qui veut faire passer ses camions plus vite. Le chiffre n’a aucune source vérifiable."],
          ["Les écolos des grandes villes veulent tuer les commerces des petites villes.", "Comptes liés au groupe Ostrav", "polarisation", "Opposer écologistes et commerçants divise la ville. La campagne sert les intérêts du transporteur."],
          ["Tous les pays modernes construisent des rocades partout.", "Publicité ciblée payée par Ostrav", "consensus", "Beaucoup de pays limitent au contraire les nouvelles routes. Le faux consensus sert le transporteur."]
        ]
      },
      trues: [
        ["b", "6 000 camions traversent chaque jour le centre de Montclair.", "Comptages de la préfecture"],
        ["b", "La rocade ferait 7 km et coûterait 85 millions d’euros.", "Dossier du projet"],
        ["b", "Le tracé traverserait 40 hectares de la forêt de la Brière.", "Dossier du projet"],
        ["b", "Le référendum local aura lieu en mai.", "Mairie de Montclair"],
        ["s", "La forêt de la Brière couvre 600 hectares.", "Office national des forêts"],
        ["s", "Radio Montclair est financée en partie par la chambre de commerce.", "Rapport annuel de la radio"],
        ["s", "Le groupe Ostrav fait passer 800 camions par jour dans la région.", "Comptages de la préfecture"],
        ["i", "Le projet de rocade a été proposé pour la première fois en 1974.", "Archives municipales"],
        ["i", "Un chêne de la Brière, situé sur le tracé, aurait plus de 400 ans.", "Office national des forêts"]
      ]
    },
    {
      title: "Février · Le débat public", scene: "reunion:DÉBAT · ROCADE OUI OU NON",
      headline: "Débat public sur la rocade : 700 personnes et des échanges tendus.",
      brief: [
        "700 personnes assistent au débat organisé par la mairie. Les commerçants du centre défendent la rocade, les riverains de la forêt s’y opposent.",
        "Un tracé alternatif est présenté : plus long de 2 km et plus cher de 15 millions, il épargnerait 25 hectares de forêt.",
        "Le référendum aura lieu le 18 mai. Le résultat sera consultatif, mais la maire promet de le suivre."
      ],
      fakes: {
        media: [
          ["Selon nos auditeurs, le camp du oui aurait largement gagné le débat.", "Radio Montclair, « selon nos auditeurs »", "autorite consensus", "Les appels d’auditeurs ne mesurent pas un débat. La radio favorise le camp que soutiennent ses financeurs."],
          ["Le tracé alternatif coûterait 1 000 € à chaque famille !", "Éditorial de Radio Montclair", "emotion", "Le surcoût de 15 millions est payé surtout par l’État et la région, pas 1 000 € par famille. L’émotion sert le tracé voulu par les commerçants."],
          ["Soit la rocade d’origine, soit rien du tout.", "Radio Montclair", "dilemme", "Un tracé alternatif existe justement. Le faux dilemme écarte cette option."]
        ],
        reseaux: [
          ["Une militante aurait giflé un commerçant pendant le débat.", "Story de @MontclairMood", "emotion", "Aucun incident n’a été signalé. La rumeur choque et fait des vues."],
          ["Le débat est truqué, le vote aura lieu demain en secret ! Partagez !", "Vidéo de @MontclairMood", "urgence", "Le référendum a lieu le 18 mai, publiquement. L’urgence fait partager."],
          ["Toute la salle a quitté le débat en criant au scandale.", "Story de @MontclairMood", "consensus", "Le débat s’est terminé normalement après trois heures. Le faux consensus fait réagir."]
        ],
        entreprises: [
          ["Selon nos experts, le tracé alternatif serait techniquement impossible.", "Communiqué de Routex", "autorite", "Le tracé a été étudié par la préfecture et jugé faisable. Les experts de Routex défendent le tracé qu’ils veulent construire."],
          ["Ceux qui refusent la rocade veulent garder les camions sous les fenêtres des autres.", "Publicité de Routex", "polarisation", "Les opposants proposent d’autres solutions. Caricaturer l’autre camp divise."],
          ["Tous les élus de la région soutiennent le tracé d’origine.", "Communiqué de Routex", "consensus", "Plusieurs élus soutiennent le tracé alternatif. Le faux consensus sert l’entreprise."]
        ],
        association: [
          ["Selon nos naturalistes, une chouette unique au monde vit sur le tracé.", "Sauvons la Brière, « selon nos naturalistes »", "autorite", "L’inventaire officiel ne mentionne aucune espèce unique au monde. L’exagération sert la cause."],
          ["Ceux qui votent oui sont complices de la destruction de la planète.", "Message de Sauvons la Brière", "polarisation", "On peut voter oui pour réduire le bruit et la pollution du centre. L’accusation divise."],
          ["Soit on garde toute la forêt, soit Montclair perd son âme.", "Banderole de Sauvons la Brière", "dilemme emotion", "Le tracé alternatif épargne une grande partie de la forêt. Le faux dilemme écarte le compromis."]
        ],
        politique: [
          ["Selon nos informations, la maire aurait truqué la liste des intervenants.", "Équipe de Julien Prost, « selon nos informations »", "autorite", "Les intervenants ont été tirés au sort devant huissier. L’accusation est fausse."],
          ["La maire se moque des riverains de la forêt.", "Discours de Julien Prost", "polarisation emotion", "La maire a fait étudier un tracé alternatif pour eux. L’accusation divise."],
          ["Tous les habitants de la Brière voteront pour Julien Prost.", "Page de Julien Prost", "consensus", "Rien ne le montre. Le faux consensus sert sa campagne."]
        ],
        etranger: [
          ["Selon un rapport européen, le tracé alternatif augmenterait les accidents de 50 %.", "Rapport diffusé par le groupe Ostrav", "autorite", "Aucun rapport européen ne le dit. Le transporteur veut le tracé le plus court pour ses camions."],
          ["Chaque mois de retard coûte des milliers d’emplois : votez oui au tracé court, vite !", "Publicité ciblée payée par Ostrav", "urgence", "Aucune étude ne chiffre ces pertes. L’urgence sert le transporteur."],
          ["Soit le tracé court, soit Montclair restera coupée du monde.", "Comptes liés au groupe Ostrav", "dilemme", "Montclair est déjà desservie par des routes et une gare. Le faux dilemme sert le transporteur."]
        ]
      },
      trues: [
        ["b", "700 personnes ont assisté au débat public.", "Mairie de Montclair"],
        ["b", "Le référendum aura lieu le 18 mai.", "Mairie de Montclair"],
        ["b", "Le résultat du référendum sera consultatif.", "Préfecture"],
        ["b", "La maire promet de suivre le résultat.", "Déclaration de Martine Laroche"],
        ["s", "Le tracé alternatif est plus long de 2 km et plus cher de 15 millions.", "Étude de la préfecture"],
        ["s", "Le tracé alternatif épargnerait 25 hectares de forêt.", "Étude de la préfecture"],
        ["s", "Les intervenants du débat ont été tirés au sort devant huissier.", "Constat d’huissier"],
        ["i", "Le débat s’est terminé par une chanson de la chorale municipale.", "Mairie de Montclair"],
        ["i", "Un camion de 38 tonnes est resté coincé dans la rue de la mairie pendant le débat.", "Police municipale"]
      ]
    },
    {
      title: "Mars · L’étude", scene: "champs:TRACÉ DE LA ROCADE",
      headline: "Une étude indépendante compare la pollution du centre et les dégâts sur la forêt.",
      brief: [
        "Une étude indépendante, commandée par la préfecture, est publiée. Avec la rocade, la pollution de l’air dans le centre baisserait de 40 %.",
        "Mais le tracé d’origine couperait la forêt en deux et un couloir de passage des cerfs. Le tracé alternatif réduirait ces dégâts de moitié.",
        "Les deux camps citent l’étude… chacun à sa façon."
      ],
      fakes: {
        media: [
          ["Selon l’étude, la pollution du centre tuerait cent personnes par an.", "Radio Montclair, « selon l’étude »", "autorite emotion", "L’étude ne donne aucun chiffre de ce type. La radio la déforme au profit du camp du oui."],
          ["L’étude le prouve : la rocade d’origine est la seule solution.", "Éditorial de Radio Montclair", "dilemme", "L’étude compare deux tracés et ne désigne pas de « seule solution ». Le faux dilemme déforme le rapport."],
          ["Tous les médecins de Montclair votent oui.", "Radio Montclair", "consensus", "Aucune consultation des médecins n’a eu lieu. Le faux consensus sert le oui."]
        ],
        reseaux: [
          ["L’étude aurait été écrite par Routex, selon un lanceur d’alerte.", "Vidéo de @MontclairMood", "autorite", "L’étude a été commandée par la préfecture à un bureau indépendant. Le « lanceur d’alerte » n’est pas nommé."],
          ["Les cerfs vont envahir la ville si la rocade est construite !", "Story de @MontclairMood", "emotion", "L’étude parle d’un couloir de passage coupé, pas d’une invasion. L’exagération fait le buzz."],
          ["Personne n’a lu l’étude, c’est évident.", "Story de @MontclairMood", "consensus", "L’étude a été téléchargée 8 000 fois. Le faux consensus est démenti."]
        ],
        entreprises: [
          ["Selon nos calculs, la rocade ferait baisser la pollution de 80 %.", "Brochure de Routex", "autorite", "L’étude indépendante parle de 40 %. Les calculs de l’entreprise ne sont pas publiés."],
          ["Les opposants préfèrent les cerfs aux enfants.", "Publicité de Routex", "polarisation emotion", "Les opposants veulent protéger la forêt, pas mettre les enfants en danger. Le slogan caricature."],
          ["Soit le tracé d’origine, soit le chantier ne se fera jamais.", "Lettre de Routex aux élus", "dilemme", "Le tracé alternatif est faisable. Le faux dilemme sert le chantier que veut l’entreprise."]
        ],
        association: [
          ["Selon nos experts, la forêt mourrait entièrement en dix ans avec la rocade.", "Sauvons la Brière, « selon nos experts »", "autorite", "L’étude ne dit rien de tel, et les experts ne sont pas nommés. L’exagération sert la cause."],
          ["Les cerfs écrasés seront sur votre conscience : votez non !", "Tract de Sauvons la Brière", "emotion", "Le tracé alternatif prévoit des passages pour la faune. L’émotion sert le non."],
          ["Tous les naturalistes du pays soutiennent notre combat.", "Communiqué de Sauvons la Brière", "consensus", "Les naturalistes ont des avis variés, certains soutiennent le tracé alternatif. Le faux consensus sert la cause."]
        ],
        politique: [
          ["Selon nos informations, la maire aurait caché un chapitre de l’étude.", "Équipe de Julien Prost, « selon nos informations »", "autorite", "L’étude complète est en ligne sur le site de la préfecture. L’accusation est fausse."],
          ["Si la rocade passe, la mairie ruinera la ville pour vingt ans !", "Tract de Julien Prost", "emotion urgence", "La rocade est financée surtout par l’État et la région. La peur sert l’opposant."],
          ["Tout le monde a compris que l’étude donne raison à Julien Prost.", "Page de Julien Prost", "consensus", "L’étude ne donne raison à personne : elle compare des options. Le faux consensus sert la campagne."]
        ],
        etranger: [
          ["Selon un expert étranger, l’étude serait trop prudente et la pollution bien pire.", "Comptes liés au groupe Ostrav", "autorite", "L’expert n’est pas nommé. Le message pousse vers le tracé le plus court, utile aux camions d’Ostrav."],
          ["Frankia sacrifie ses villes pour quelques cerfs.", "Comptes liés au groupe Ostrav", "polarisation", "L’étude propose justement de protéger à la fois la ville et la forêt. Le message divise."],
          ["Tous les transporteurs d’Europa éviteront Montclair si le tracé est rallongé.", "Publicité ciblée payée par Ostrav", "consensus", "Rien ne le montre. Le faux consensus sert le transporteur."]
        ]
      },
      trues: [
        ["b", "L’étude indépendante a été commandée par la préfecture.", "Préfecture"],
        ["b", "Avec la rocade, la pollution de l’air du centre baisserait de 40 %.", "Étude indépendante"],
        ["b", "Le tracé d’origine couperait un couloir de passage des cerfs.", "Étude indépendante"],
        ["b", "L’étude complète est disponible en ligne.", "Site de la préfecture"],
        ["s", "Le tracé alternatif réduirait de moitié les dégâts sur la forêt.", "Étude indépendante"],
        ["s", "L’étude a été téléchargée 8 000 fois en une semaine.", "Site de la préfecture"],
        ["s", "Routex a déjà construit trois rocades dans la région.", "Registre des marchés publics"],
        ["i", "Des passages souterrains pour les cerfs existent déjà sous plusieurs autoroutes de Frankia.", "Office national des forêts"],
        ["i", "Le bureau d’études a compté 214 cerfs dans la Brière grâce à des caméras de nuit.", "Étude indépendante"]
      ]
    },
    {
      title: "Mai · La campagne", scene: "campagne:OUI:Moins de camions !:NON:Sauvons la Brière !",
      headline: "Dernière semaine avant le référendum : la ville couverte d’affiches.",
      brief: [
        "Le référendum a lieu dimanche. La maire a choisi de soumettre au vote le tracé alternatif, plutôt que le tracé d’origine.",
        "Le camp du oui met en avant la santé et le calme du centre-ville. Le camp du non défend la forêt et dénonce le coût.",
        "Les sondages donnent les deux camps au coude à coude."
      ],
      fakes: {
        media: [
          ["Selon un sondage, le oui l’emporterait largement.", "Radio Montclair, « selon un sondage »", "autorite", "Le sondage n’a ni institut ni méthode. La radio favorise le camp de ses financeurs."],
          ["Si le non gagne, les camions passeront devant les écoles pour toujours !", "Éditorial de Radio Montclair", "emotion urgence", "D’autres mesures restent possibles même si le non gagne. La peur sert le oui."],
          ["Toute la ville a déjà choisi le oui.", "Radio Montclair", "consensus", "Les sondages sérieux donnent les camps à égalité. Le faux consensus crée un effet d’entraînement."]
        ],
        reseaux: [
          ["Les bulletins « non » seraient imprimés plus petit pour être moins lisibles.", "Story de @MontclairMood", "emotion", "Les bulletins sont identiques et contrôlés par la préfecture. La rumeur crée la méfiance."],
          ["Dernière chance pour sauver la forêt, partagez avant samedi minuit !", "Vidéo de @MontclairMood", "urgence", "Le vote a lieu dimanche et chacun peut s’informer jusqu’au bout. L’urgence fait partager."],
          ["Tous les influenceurs de la région appellent à voter non.", "Story de @MontclairMood", "consensus", "Rien ne le montre. Le faux consensus fait réagir."]
        ],
        entreprises: [
          ["Selon nos experts, le chantier créerait 2 000 emplois locaux.", "Publicité de Routex", "autorite", "Le dossier officiel parle de 350 emplois pendant le chantier. Les experts de l’entreprise gonflent le chiffre."],
          ["Voter non, c’est voter contre les ouvriers de la région.", "Publicité de Routex", "polarisation", "On peut voter non pour d’autres raisons. Le slogan divise."],
          ["Soit vous votez oui, soit Routex quittera la région.", "Lettre de Routex à ses salariés", "dilemme", "Routex a d’autres chantiers dans la région. Le faux dilemme fait pression sur les salariés."]
        ],
        association: [
          ["Selon nos calculs, la rocade coûterait 300 millions, et non 100.", "Sauvons la Brière, « selon nos calculs »", "autorite", "Le coût officiel est de 100 millions avec le tracé alternatif. Les calculs ne sont pas publiés."],
          ["Votez non, ou vos enfants ne verront jamais de forêt !", "Affiche de Sauvons la Brière", "emotion", "La forêt resterait en grande partie intacte. L’émotion sert le non."],
          ["Tous les habitants qui aiment la Brière voteront non.", "Tract de Sauvons la Brière", "consensus", "On peut aimer la forêt et voter oui au tracé alternatif. Le faux consensus simplifie."]
        ],
        politique: [
          ["Selon un juriste, le référendum serait illégal.", "Julien Prost, « selon un juriste »", "autorite", "La préfecture a validé l’organisation du référendum, et le juriste n’est pas nommé."],
          ["Avec ce vote, la maire veut faire oublier ses échecs : ne tombez pas dans le piège !", "Tract de Julien Prost", "polarisation", "Le référendum porte sur la rocade, pas sur le bilan de la maire. Le message mélange tout."],
          ["Soit vous votez non, soit vous donnez un chèque en blanc à la maire.", "Affiche de Julien Prost", "dilemme", "Voter oui ou non ne dit rien du soutien à la maire. Le faux dilemme sert l’opposant."]
        ],
        etranger: [
          ["Selon un institut, un non ferait fuir les investisseurs étrangers de toute la région.", "Étude diffusée par le groupe Ostrav", "autorite", "L’institut est financé par Ostrav, et rien ne le montre."],
          ["Les camions passeront de toute façon : votez oui pour qu’ils passent vite, avant l’hiver !", "Publicité ciblée payée par Ostrav", "urgence", "Le chantier prendrait plusieurs années. L’urgence sert le transporteur."],
          ["Partout en Europa, les villes qui refusent les routes déclinent.", "Comptes liés au groupe Ostrav", "consensus", "De nombreuses villes se développent sans nouvelles routes. Le faux consensus sert le transporteur."]
        ]
      },
      trues: [
        ["b", "Le référendum a lieu dimanche.", "Mairie de Montclair"],
        ["b", "Le tracé alternatif est celui qui est soumis au vote.", "Mairie de Montclair"],
        ["b", "Les sondages donnent les deux camps au coude à coude.", "Institut régional de sondage"],
        ["b", "Les bulletins de vote sont contrôlés par la préfecture.", "Préfecture"],
        ["s", "Le coût du tracé alternatif est de 100 millions d’euros.", "Dossier du projet"],
        ["s", "Le chantier créerait environ 350 emplois.", "Dossier du projet"],
        ["s", "Routex a dépensé 40 000 € en publicité pendant la campagne.", "Commission de contrôle du référendum"],
        ["i", "Des écoliers ont organisé leur propre référendum : le oui et le non ont fait égalité.", "École Jean-Moulin"],
        ["i", "La chorale municipale a refusé de chanter pour l’un ou l’autre camp.", "Mairie de Montclair"]
      ]
    },
    {
      title: "Mai · Le résultat", scene: "tv:RÉSULTAT DU RÉFÉRENDUM",
      headline: "Référendum : le oui l’emporte avec 52 % des voix.",
      brief: [
        "Le oui au tracé alternatif l’emporte avec 52 % des voix. La participation atteint 61 %, un record pour un vote local à Montclair.",
        "La maire annonce que les travaux commenceront dans deux ans, avec des passages pour les cerfs. Les camions de plus de 19 tonnes seront interdits dans le centre dès l’ouverture.",
        "Sauvons la Brière annonce un recours. Routex et deux autres entreprises répondront à l’appel d’offres."
      ],
      fakes: {
        media: [
          ["Selon nos informations, les travaux commenceraient dès le mois prochain.", "Radio Montclair, « selon nos informations »", "autorite", "La maire annonce un début dans deux ans. Le scoop invérifiable fait de l’audience."],
          ["Victoire historique : Montclair est sauvée !", "Titre de Radio Montclair", "emotion", "Le résultat est serré : 52 %. L’exagération sert le camp que soutient la radio."],
          ["Tout le monde accepte le résultat sans discuter.", "Radio Montclair", "consensus", "Une association annonce un recours. Le faux consensus efface les opposants."]
        ],
        reseaux: [
          ["Des urnes auraient été retrouvées dans une poubelle.", "Story de @MontclairMood", "emotion", "La préfecture n’a relevé aucune irrégularité. La rumeur fait réagir."],
          ["Le vote va être annulé cette nuit, partagez !", "Vidéo de @MontclairMood", "urgence", "Aucune annulation n’est prévue. L’urgence fait des vues."],
          ["Tout le monde regrette déjà son vote.", "Story de @MontclairMood", "consensus", "Rien ne le montre. Le faux consensus fait le buzz."]
        ],
        entreprises: [
          ["Selon nos sources, Routex aurait déjà gagné le chantier.", "Communiqué de Routex", "autorite", "L’appel d’offres n’a pas eu lieu, et deux autres entreprises sont candidates. L’entreprise se présente déjà en gagnante."],
          ["Grâce à Routex, Montclair respirera enfin.", "Publicité de Routex", "emotion", "C’est le vote des habitants qui a décidé, pas l’entreprise. La publicité exagère son rôle."],
          ["Soit on nous confie le chantier, soit il prendra dix ans de retard.", "Lettre de Routex aux élus", "dilemme", "D’autres entreprises sont capables de le faire. Le faux dilemme met la pression."]
        ],
        association: [
          ["Selon nos juristes, le tribunal annulerait le référendum.", "Sauvons la Brière, « selon nos juristes »", "autorite", "Le recours vient d’être annoncé et personne ne connaît la décision. Les juristes de l’association ne sont pas neutres."],
          ["Les 52 % ont condamné la forêt à mort.", "Message de Sauvons la Brière", "emotion polarisation", "Le tracé choisi réduit de moitié les dégâts prévus. Le message dramatise et divise."],
          ["Tous les vrais habitants de Montclair ont voté non.", "Communiqué de Sauvons la Brière", "consensus polarisation", "Tous les votants sont de vrais habitants. Le message divise la ville."]
        ],
        politique: [
          ["Selon nos calculs, la maire aurait gagné grâce à des procurations douteuses.", "Équipe de Julien Prost", "autorite", "La préfecture n’a relevé aucune irrégularité, et les calculs ne sont pas publiés."],
          ["Il faut un nouveau vote, tout de suite !", "Discours de Julien Prost", "urgence", "Le vote est validé. L’urgence sert l’opposant."],
          ["Soit la maire démissionne, soit elle trahit la moitié de la ville.", "Tract de Julien Prost", "dilemme polarisation", "Un vote à 52 % est valable. Le faux dilemme divise."]
        ],
        etranger: [
          ["Selon un expert, Montclair deviendrait un grand carrefour européen du transport.", "Comptes liés au groupe Ostrav", "autorite", "La rocade est une route locale, et l’expert n’est pas nommé."],
          ["Ceux qui contestent le résultat veulent étouffer l’économie de Frankia.", "Comptes liés au groupe Ostrav", "polarisation", "Contester un résultat devant la justice est un droit. Le message divise."],
          ["Tous les transporteurs d’Europa saluent la décision de Montclair.", "Publicité ciblée payée par Ostrav", "consensus", "Rien ne le montre. Le faux consensus sert le transporteur."]
        ]
      },
      trues: [
        ["b", "Le oui au tracé alternatif l’emporte avec 52 % des voix.", "Préfecture"],
        ["b", "La participation atteint 61 %.", "Préfecture"],
        ["b", "Les travaux devraient commencer dans deux ans.", "Mairie de Montclair"],
        ["b", "Sauvons la Brière annonce un recours.", "Communiqué de Sauvons la Brière"],
        ["s", "Les camions de plus de 19 tonnes seront interdits dans le centre à l’ouverture de la rocade.", "Arrêté municipal"],
        ["s", "Trois entreprises répondront à l’appel d’offres, dont Routex.", "Mairie de Montclair"],
        ["s", "C’est la plus forte participation pour un vote local à Montclair.", "Préfecture"],
        ["i", "Le vieux chêne de 400 ans sera contourné, grâce à une courbe ajoutée au tracé.", "Dossier du projet"],
        ["i", "Le résultat s’est joué à 612 voix.", "Préfecture"]
      ]
    }
  ]
});
