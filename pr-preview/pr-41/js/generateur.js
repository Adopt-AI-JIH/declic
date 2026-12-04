/* ============================================================================
   Déclic · Générateur de scénarios aléatoires (bouton « Scénario aléatoire »)
   Spec : specs/02-poles-scenarios-generateur.md

   Aucune IA ni serveur : le générateur assemble une affaire fictive à partir de
   trames de 5 manches, de noms, de chiffres et de cartes rédigées à l’avance.
   La graine (identifiant « gen-<module>-<graine> ») rend le résultat reproductible.
   Le scénario produit a exactement le format des fichiers de scenarios/
   et passe checkScenarios().
   ========================================================================== */
(function () {
  "use strict";

  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let a = seed || 1;
    return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const low = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
  const fmt = n => Number(n).toLocaleString("fr-FR");
  /* Remplace {cle} par sa valeur ; {Cle} met une majuscule, {CLE} met tout en capitales. */
  /* Contractions et élisions : « de le » → « du », « à le » → « au », « de Électra » → « d’Électra ». */
  const typo = s => s
    .replace(/(^|[^\p{L}])([Dd])e le /gu, (m, a, d) => `${a}${d}u `)
    .replace(/(^|[^\p{L}])([Dd])e les /gu, (m, a, d) => `${a}${d}es `)
    .replace(/(^|[^\p{L}])à le /gu, (m, a) => `${a}au `)
    .replace(/(^|[^\p{L}])([Dd])e (?=[AEIOUYHÉÈÊÂÎÔÛaeiouyhéèêâîôû])/gu, (m, a, d) => `${a}${d}’`)
    .replace(/(^|[^\p{L}])([Qq])ue (?=[AEIOUÉaeiouéè])/gu, (m, a, q) => `${a}${q}u’`);
  function fill(str, v) {
    let out = String(str);
    for (let pass = 0; pass < 3 && /\{\w+\}/.test(out); pass++) {
      out = out.replace(/\{(\w+)\}/g, (m, k) => {
        if (v[k] !== undefined) return String(v[k]);
        const lk = low(k);
        if (k === k.toUpperCase()) { const kk = Object.keys(v).find(x => x.toLowerCase() === k.toLowerCase()); if (kk) return String(v[kk]).toUpperCase(); }
        if (v[lk] !== undefined) return cap(String(v[lk]));
        return m;
      });
    }
    return typo(out);
  }

  /* ------------------------------------------------------------- Noms fictifs */
  const P = {
    villes: ["Brévallon", "Castelrive", "Pontmarais", "Lunebrie", "Valmorin", "Hautcastel", "Beaurivage", "Morlenne", "Sainte-Ardelle", "Bourg-Varenne", "Saint-Aubrelle", "Corvenay"],
    rivieres: ["Lise", "Vaurelle", "Morinne", "Cendre", "Brune"],
    forets: ["Haut-Bois", "Vercelle", "Grand Fau", "Sombreval"],
    detroits: ["Varn", "Morlaix-Nord", "Kessel"],
    pays: ["Gazovie", "Borévie", "Tarvanie"],
    prenomsF: ["Claire", "Sophie", "Nadia", "Hélène", "Marion", "Yasmine", "Isabelle", "Lucie", "Fatou", "Camille"],
    prenomsM: ["Paul", "Karim", "Julien", "Marc", "Thomas", "Antoine", "Bruno", "Samuel", "Hugo", "Malik"],
    noms: ["Morin", "Delcourt", "Benali", "Roussel", "Garnier", "Lambert", "Fabre", "Mercier", "Chevalier", "Bertin", "Ndiaye", "Le Goff", "Moreau", "Perrin", "Vasseur"],
    medias: ["La Gazette de {ville}", "L’Écho de {ville}", "Le Courrier de {ville}", "Radio {ville}", "TV {ville}"],
    mediasNat: ["Frankia Matin", "Canal Info 24", "Le Grand Journal", "Info Express"],
    reseaux: ["@{villeTag}Insider", "@{villeTag}SansFiltre", "@VeriteCachee", "@LeDecodeur", "@ZoomActu"],
    reseauxNat: ["@VeriteCachee", "@LeDecodeur", "@ZoomActu", "@InfoCashFR", "@GeoExpert"],
    fonds: ["Altamira", "Velkor Capital", "Orinvest", "Sarbec"]
  };

  /* ----------------------------------------------------- Fausses infos par pôle
     Pour chaque pôle : 3 listes (crédible, douteuse, invraisemblable) de [texte, source, techniques, pourquoi].
     {but} = l’intérêt du pôle ; {le} = le sujet de l’affaire ; {lieu} = la ville ou Frankia. */
  const FAKES = {
    media: [
      [
        ["Selon nos informations, l’affaire cacherait des problèmes bien plus graves qu’annoncé.", "{media}, « selon nos informations »", "autorite", "Aucune source n’est nommée et rien ne le confirme. Le scoop sert à {but}."],
        ["Selon un expert, l’affaire coûterait bien plus cher que ce qu’annoncent les autorités.", "{media}, « selon un expert »", "autorite", "L’expert n’est pas nommé et ne montre aucun calcul. Le scoop sert à {but}."],
        ["Un document confidentiel prouverait que les responsables savaient tout depuis des mois.", "{media}, « document confidentiel »", "autorite", "Le document n’est jamais montré. Une preuve invérifiable sert à {but}."],
        ["Selon nos sources, une démission serait imminente.", "{media}, « selon nos sources »", "autorite", "Aucune démission n’est annoncée et les sources ne sont pas nommées. Le scoop sert à {but}."],
        ["D’après un témoin, la dernière réunion aurait tourné à la dispute générale.", "{media}, « d’après un témoin »", "autorite emotion", "Le compte rendu officiel ne mentionne aucune dispute, et le témoin n’est pas nommé. L’exagération sert à {but}."],
        ["Selon un spécialiste, les chiffres officiels seraient tous faux.", "{media}, « selon un spécialiste »", "autorite", "Le spécialiste n’est pas nommé et ne montre aucun calcul. Le doute sert à {but}."]
      ],
      [
        ["{Le} : la catastrophe annoncée ! Tout ce qu’on vous cache, à lire d’urgence.", "Titre de {media}", "urgence emotion", "Rien ne montre une catastrophe. Le titre alarmant sert à {but}."],
        ["Restez avec nous : la situation peut basculer d’une minute à l’autre !", "Bandeau de {media}", "urgence", "Rien n’indique un basculement imminent. L’urgence retient le public pour {but}."],
        ["Les habitants de {lieu} vivent dans la peur depuis le début de l’affaire.", "Une de {media}", "emotion", "Les habitants sont inquiets ou partagés, pas terrorisés. L’émotion sert à {but}."],
        ["Soit on arrête tout immédiatement, soit le pire est à venir.", "Éditorial de {media}", "dilemme", "D’autres options existent et sont discutées. Le faux dilemme dramatise pour {but}."],
        ["Les responsables se moquent des habitants : notre enquête choc.", "Une de {media}", "polarisation emotion", "L’article ne montre aucune preuve de mépris. Opposer responsables et habitants sert à {but}."],
        ["Scandale : vos impôts partent en fumée dans cette affaire !", "Titre de {media}", "emotion", "Les dépenses sont publiques et contrôlées. Le titre choc sert à {but}."]
      ],
      [
        ["Tout le monde le dit : l’affaire va faire tomber tous les responsables.", "{media}", "consensus", "Personne ne peut le savoir, et aucun avis n’est cité. Le faux consensus sert à {but}."],
        ["100 % de nos lecteurs exigent l’arrêt immédiat de tout.", "Sondage de {media} auprès de ses lecteurs", "consensus", "Un sondage auprès de ses propres lecteurs n’est pas représentatif. Le chiffre sert à {but}."],
        ["Toute la région a tranché : plus personne ne croit la version officielle.", "Éditorial de {media}", "consensus", "Aucune enquête d’opinion ne le montre. Le faux consensus sert à {but}."],
        ["Tous les experts sont d’accord : rien ne sera plus jamais comme avant à {lieu}.", "{media}", "consensus emotion", "Aucun expert n’est cité. La phrase choc sert à {but}."],
        ["L’affaire fait la une des journaux du monde entier.", "{media}", "consensus", "Seuls quelques médias en parlent. L’exagération sert à {but}."],
        ["Tous les spécialistes reconnaissent que notre enquête avait raison.", "{media}", "consensus", "Aucun spécialiste ne l’a dit publiquement. Le faux consensus sert à {but}."]
      ]
    ],
    reseaux: [
      [
        ["Un ami qui travaille sur le dossier m’a dit que tout était truqué.", "Story de {reseaux}, « d’après un ami »", "autorite", "L’ami n’est pas nommé et aucune preuve n’est montrée. La rumeur sert à {but}."],
        ["D’après un insider, les vrais chiffres seraient dix fois pires.", "Vidéo de {reseaux}", "autorite", "Aucun chiffre ni aucune source ne sont donnés. Le mystère sert à {but}."],
        ["Cette vidéo prouve que les responsables ont menti, regardez bien.", "Vidéo de {reseaux}", "autorite emotion", "La vidéo est coupée et sortie de son contexte. L’image choc sert à {but}."],
        ["Mon cousin dit que la police a été appelée en secret cette nuit.", "Story de {reseaux}", "autorite", "Aucune intervention n’a été signalée. La rumeur anonyme sert à {but}."],
        ["Un employé m’a envoyé une photo qui va tout changer.", "Story de {reseaux}", "autorite", "La photo n’est jamais montrée en entier et vient d’une autre affaire. Le suspense sert à {but}."],
        ["Un médecin m’a confié que tout le monde va tomber malade.", "Vidéo de {reseaux}", "autorite emotion", "Le médecin n’est pas nommé et aucune autorité de santé ne le dit. La peur sert à {but}."]
      ],
      [
        ["URGENT : partagez avant que ce soit supprimé !", "Vidéo de {reseaux}", "urgence", "Rien n’est supprimé et l’information est fausse. « Avant que ce soit supprimé » pousse à partager sans vérifier."],
        ["Ce soir, tout va basculer, restez connectés !", "Story de {reseaux}", "urgence", "Rien ne l’annonce. L’urgence sert à {but}."],
        ["Ils veulent me faire taire, mais je vais tout vous révéler en direct !", "Live de {reseaux}", "emotion polarisation", "Personne ne menace ce compte. Se présenter en victime attire l’attention pour {but}."],
        ["Vos enfants sont en danger, et personne ne dit rien !", "Vidéo de {reseaux}", "emotion", "Aucun danger particulier pour les enfants n’est signalé. L’émotion sert à {but}."],
        ["Soit vous partagez, soit vous êtes complices.", "Story de {reseaux}", "dilemme", "Ne pas partager une rumeur n’est pas être complice. Le faux dilemme sert à {but}."],
        ["Ce que les journalistes ne vous diront jamais : regardez vite !", "Vidéo de {reseaux}", "urgence polarisation", "Les journalistes couvrent l’affaire. Opposer « eux » et « nous » sert à {but}."]
      ],
      [
        ["Tout le monde est au courant, sauf vous !", "Vidéo de {reseaux}", "consensus", "Rien ne le montre. Le faux consensus sert à {but}."],
        ["100 % des gens qui commentent sont d’accord avec moi.", "Sondage dans les commentaires de {reseaux}", "consensus", "Les commentaires d’un compte ne représentent personne. Le chiffre sert à {but}."],
        ["Toutes les célébrités du pays parlent de l’affaire.", "Montage publié par {reseaux}", "consensus autorite", "Aucune célébrité ne s’est exprimée. Le montage sert à {but}."],
        ["Tout le monde a vu un responsable pleurer en direct.", "Story de {reseaux}", "consensus emotion", "Aucune image ne le montre. « Tout le monde a vu » remplace la preuve."],
        ["Des millions de personnes ont déjà signé la pétition.", "Story de {reseaux}", "consensus", "La pétition compte quelques milliers de signatures. Le chiffre gonflé sert à {but}."],
        ["Tout Internet ne parle que de ça depuis ce matin.", "Vidéo de {reseaux}", "consensus", "L’affaire est surtout suivie localement. L’exagération sert à {but}."]
      ]
    ],
    entreprises: [
      [
        ["Selon un expert indépendant, nous n’avons pris aucun risque dans cette affaire.", "Communiqué de {entreprise}", "autorite", "L’expert a été payé par {entreprise}. Il n’est pas indépendant."],
        ["Selon nos ingénieurs, tous les problèmes sont déjà réglés.", "Communiqué de {entreprise}", "autorite", "Les contrôles officiels ne sont pas terminés. Les ingénieurs de l’entreprise ne sont pas neutres."],
        ["Une étude prouve que nous avons fait mieux que prévu.", "Étude financée par {entreprise}", "autorite", "L’étude est payée par l’entreprise elle-même. Elle n’est pas neutre."],
        ["Selon nos avocats, {entreprise} n’a rien à se reprocher.", "Communiqué de {entreprise}", "autorite", "C’est à l’enquête et à la justice de le dire. Les avocats défendent leur client."],
        ["Selon un audit, {entreprise} serait l’entreprise la plus sûre de la région.", "Publicité de {entreprise}", "autorite", "L’audit cité est interne. Il n’est pas indépendant."],
        ["Selon nos économistes, sans nous, le pays perdrait des milliards.", "Communiqué de {entreprise}", "autorite", "Les économistes de l’entreprise ne publient pas leurs calculs. Le chiffre sert à {but}."]
      ],
      [
        ["Sans {entreprise}, des centaines de familles seraient au chômage.", "Publicité de {entreprise}", "emotion", "L’entreprise exagère son rôle : d’autres employeurs et d’autres solutions existent."],
        ["Ceux qui nous critiquent veulent détruire l’emploi.", "Directeur de {entreprise}", "polarisation", "Poser des questions n’est pas attaquer l’emploi. L’accusation détourne le débat."],
        ["Décidez vite en notre faveur, avant qu’il soit trop tard !", "Lettre de {entreprise} aux élus", "urgence", "Aucune échéance ne l’impose. L’urgence sert à {but}."],
        ["Soit on nous fait confiance, soit plus rien ne se fera jamais.", "Lettre de {entreprise} aux élus", "dilemme", "D’autres choix existent. Le faux dilemme sert à {but}."],
        ["{Entreprise} a toujours été irréprochable, depuis sa création.", "Publicité de {entreprise}", "emotion", "Le passé ne prouve rien sur l’affaire en cours. La publicité soigne son image."],
        ["Les vrais coupables sont ailleurs, pas chez nous.", "Directeur de {entreprise}", "polarisation", "L’enquête n’a pas conclu. Désigner d’autres coupables détourne l’attention."]
      ],
      [
        ["Tous les habitants soutiennent {entreprise}.", "Communiqué de {entreprise}", "consensus", "Rien ne le montre, et beaucoup d’habitants posent des questions. Le faux consensus protège l’image."],
        ["Tous les experts reconnaissent que nous avons raison.", "Communiqué de {entreprise}", "consensus", "Aucun expert indépendant n’est cité. Le faux consensus sert à {but}."],
        ["100 % de nos clients sont satisfaits, c’est prouvé.", "Sondage de {entreprise}", "consensus", "Un sondage fait par l’entreprise n’est pas neutre. Le chiffre soigne l’image."],
        ["Partout dans le monde, des entreprises comme la nôtre font l’unanimité.", "Publicité de {entreprise}", "consensus", "Ces entreprises font souvent débat. Le faux consensus sert à {but}."],
        ["Toute la région nous remercie.", "Publicité de {entreprise}", "consensus", "Aucune enquête ne le montre. Le faux consensus soigne l’image."],
        ["Plus personne ne doute de notre sérieux.", "Communiqué de {entreprise}", "consensus", "Beaucoup s’interrogent encore. Le faux consensus sert à {but}."]
      ]
    ],
    association: [
      [
        ["Selon nos experts, les dégâts seraient dix fois plus graves qu’annoncé.", "{association}, « selon nos experts »", "autorite", "Les experts ne sont pas nommés et les chiffres officiels disent autre chose. L’association exagère pour {but}."],
        ["Selon un médecin, l’inquiétude causée par l’affaire rendrait malade un habitant sur deux.", "{association}, « selon un médecin »", "autorite emotion", "Le médecin n’est pas nommé et aucune étude ne le montre. La peur sert à {but}."],
        ["D’après nos adhérents, la situation serait déjà hors de contrôle.", "{association}, « d’après nos adhérents »", "autorite", "Des témoignages d’adhérents ne sont pas une étude. L’association dramatise pour {but}."],
        ["Selon nos calculs, chaque famille perdrait des milliers d’euros.", "{association}, « selon nos calculs »", "autorite", "Les calculs ne sont pas publiés. Le chiffre sert à {but}."],
        ["Un rapport caché prouverait que tout était prévu depuis le début.", "{association}, « un rapport caché »", "autorite", "Le rapport n’est jamais montré. L’accusation sert à {but}."],
        ["Selon un ancien responsable, les autorités auraient tout étouffé.", "{association}, « selon un ancien responsable »", "autorite", "Le responsable n’est pas nommé et rien ne le confirme. L’accusation sert à {but}."]
      ],
      [
        ["Signez la pétition avant ce soir, il sera bientôt trop tard !", "Pétition de {association}", "urgence", "Aucune échéance n’existe ce soir. L’urgence sert à remplir la pétition."],
        ["Ceux qui ne nous soutiennent pas sont complices.", "Message de {association}", "polarisation", "On peut avoir un autre avis sans être complice. L’accusation divise."],
        ["Pensez à vos enfants : ils paieront toute leur vie les erreurs d’aujourd’hui !", "Tract de {association}", "emotion", "Aucun fait ne le montre. L’émotion sert à {but}."],
        ["Soit vous nous rejoignez, soit tout est perdu.", "Affiche de {association}", "dilemme", "D’autres choix existent. Le faux dilemme sert à {but}."],
        ["Les décideurs vivent loin d’ici et se moquent de nous.", "Banderole de {association}", "polarisation", "Les décideurs consultent les habitants. Opposer « eux » et « nous » divise."],
        ["Chaque jour sans réaction rapproche la catastrophe !", "Appel de {association}", "urgence emotion", "Rien n’annonce de catastrophe. L’urgence sert à {but}."]
      ],
      [
        ["Tous les scientifiques nous donnent raison.", "Tract de {association}", "consensus", "Les scientifiques ont des avis variés. Le faux consensus sert à {but}."],
        ["Tous les habitants ont signé notre pétition.", "Communiqué de {association}", "consensus", "La pétition compte une partie des habitants seulement. Le faux consensus gonfle l’association."],
        ["Partout ailleurs, on a déjà interdit ce qui se passe ici.", "Tract de {association}", "consensus", "Ce n’est pas le cas partout. Le faux consensus sert à {but}."],
        ["Tout le monde sait que les autorités mentent.", "Message de {association}", "consensus polarisation", "« Tout le monde sait » remplace la preuve. Le message divise."],
        ["Grâce à nous, tout le pays a enfin ouvert les yeux.", "Communiqué de {association}", "consensus emotion", "L’association exagère son rôle pour attirer des adhérents."],
        ["Plus personne ne croit les chiffres officiels.", "Tract de {association}", "consensus", "Aucune enquête ne le montre. Le faux consensus sert à {but}."]
      ]
    ],
    politique: [
      [
        ["Selon nos informations, {incumbent} savait tout depuis des mois.", "Équipe de {opposant}, « selon nos informations »", "autorite", "Aucune preuve n’est montrée. L’accusation sert à {but}."],
        ["Un document prouverait que {incumbent} a menti.", "Équipe de {opposant}, « un document »", "autorite", "Le document n’est jamais montré. L’accusation invérifiable sert à {but}."],
        ["Selon un juriste, la dernière décision serait illégale.", "{opposant}, « selon un juriste »", "autorite", "Le juriste n’est pas nommé et aucune décision de justice ne le dit. L’argument sert à {but}."],
        ["Selon nos calculs, l’affaire coûterait une fortune aux habitants.", "Équipe de {opposant}, « nos calculs »", "autorite", "Les calculs ne sont pas publiés. Le chiffre sert à {but}."],
        ["Une source anonyme affirme que {incumbent} prépare un mauvais coup.", "Équipe de {opposant}", "autorite", "La source n’est pas nommée et rien ne le confirme. La rumeur sert à {but}."],
        ["Selon un proche du dossier, des preuves auraient été détruites.", "Équipe de {opposant}, « un proche du dossier »", "autorite", "Aucune enquête ne parle de preuves détruites. L’accusation sert à {but}."]
      ],
      [
        ["Il faut agir cette nuit, avant qu’il soit trop tard !", "Discours de {opposant}", "urgence", "Rien n’impose d’agir cette nuit. L’urgence sert à {but}."],
        ["{Incumbent} méprise les gens d’ici.", "Discours de {opposant}", "polarisation", "Aucun fait ne montre ce mépris. L’accusation divise pour {but}."],
        ["Soit {opposant}, soit le chaos.", "Affiche de {opposant}", "dilemme", "D’autres choix existent. Le faux dilemme réduit tout à un vote."],
        ["Avec {incumbent}, vos enfants n’auront plus d’avenir ici !", "Tract de {opposant}", "emotion", "Rien ne le montre. La peur sert à {but}."],
        ["Ceux qui ne sont pas avec nous protègent les coupables.", "Tract de {opposant}", "polarisation dilemme", "On peut attendre les faits sans protéger personne. Le faux dilemme divise."],
        ["Le pays s’effondre, et {incumbent} regarde ailleurs !", "Discours de {opposant}", "emotion", "Des mesures sont prises et publiées. L’exagération sert à {but}."]
      ],
      [
        ["Tous les habitants soutiennent {opposant}.", "Page de {opposant}", "consensus", "Aucun sondage ne le montre. Le faux consensus crée un effet d’entraînement."],
        ["9 personnes sur 10 réclament la démission {de_incumbent}.", "Sondage en ligne sur la page de {opposant}", "consensus", "Un sondage auprès de ses propres soutiens n’est pas représentatif. Le chiffre sert à {but}."],
        ["Tout le monde a compris que {opposant} avait raison depuis le début.", "Page de {opposant}", "consensus", "Rien ne le montre. Le faux consensus sert à {but}."],
        ["Même les alliés {de_incumbent} réclament un changement.", "Page de {opposant}", "consensus", "Aucun allié ne l’a dit publiquement. Le faux consensus sert à {but}."],
        ["Toute la presse reconnaît la victoire de {opposant}.", "Page de {opposant}", "consensus", "Les médias ont des avis variés. Le faux consensus sert à {but}."],
        ["Tous les experts disent que le plan de {opposant} est le seul sérieux.", "Tract de {opposant}", "consensus autorite", "Aucun expert n’est cité. Le faux consensus sert à {but}."]
      ]
    ],
    etranger: [
      [
        ["Selon un institut international, {lieu} serait l’un des endroits les plus mal gérés d’Europa.", "Rapport diffusé par {etranger}", "autorite", "L’« institut » est lié à {etranger} et ne publie pas sa méthode. Le message vise à {but}."],
        ["Selon des experts étrangers, les autorités de Frankia auraient totalement échoué face à {le}.", "Télévision d’État de {pays}", "autorite", "Aucun expert n’est nommé. Le message vise à {but}."],
        ["Un rapport confidentiel montrerait que les autorités de Frankia cachent la vérité.", "Comptes liés à {pays}", "autorite", "Le rapport n’est jamais montré. Le soupçon vise à {but}."],
        ["Selon une agence internationale, Frankia aurait perdu la confiance de ses voisins.", "Télévision d’État de {pays}", "autorite", "Aucune agence ne l’a dit. Le message vise à {but}."],
        ["Des observateurs indépendants confirment que tout va empirer.", "Médias d’État de {pays}", "autorite", "Les « observateurs » ne sont pas nommés. Le message vise à {but}."],
        ["Selon un classement mondial, Frankia serait le pays le moins bien préparé.", "Télévision d’État de {pays}", "autorite", "Ce classement n’existe pas. Le message vise à {but}."]
      ],
      [
        ["Les élites de Frankia s’enrichissent pendant que le peuple paie.", "Comptes liés à {pays}, partagés en masse", "polarisation", "Rien ne le montre. Opposer élites et peuple divise, et des comptes qui partagent en masse signalent une campagne organisée."],
        ["Les habitants de {lieu} sont abandonnés par leurs dirigeants.", "Comptes liés à {pays}", "emotion polarisation", "Des mesures sont prises. Le message vise à semer la colère."],
        ["Il faut tout arrêter maintenant, avant la catastrophe !", "Comptes créés il y a une semaine", "urgence", "Rien n’annonce de catastrophe. Des comptes tout neufs qui poussent à la panique signalent une campagne organisée."],
        ["Soit Frankia change de dirigeants, soit elle s’effondrera.", "Télévision d’État de {pays}", "dilemme", "Le faux dilemme vise à affaiblir les institutions de Frankia."],
        ["Les gens des villes méprisent ceux des campagnes, et cette affaire le prouve.", "Comptes liés à {pays}", "polarisation", "L’affaire ne montre rien de tel. Opposer villes et campagnes divise le pays."],
        ["Vos dirigeants vous mentent depuis le premier jour !", "Comptes liés à {pays}", "emotion polarisation", "Les informations officielles sont publiées et vérifiables. Le message vise à {but}."]
      ],
      [
        ["Tout le monde le sait : Frankia est un pays qui ment.", "Télévision d’État de {pays}", "consensus", "« Tout le monde le sait » remplace la preuve. Le message vise à {but}."],
        ["Tous les pays voisins se moquent de Frankia après cette affaire.", "Médias d’État de {pays}", "consensus", "Rien ne le montre. Le message vise à humilier pour {but}."],
        ["Le monde entier a compris que {pays} avait raison.", "Télévision d’État de {pays}", "consensus", "Aucun pays ne l’a dit. Le faux consensus sert la propagande."],
        ["Partout en Europa, les citoyens ne croient plus leurs gouvernements.", "Comptes liés à {pays}", "consensus", "Les enquêtes d’opinion sont bien plus nuancées. Le message vise à décourager."],
        ["Tous les experts sérieux disent que Frankia ne s’en remettra pas.", "Médias d’État de {pays}", "consensus emotion", "Aucun expert n’est cité. Le message vise à {but}."],
        ["Tous les investisseurs fuient déjà Frankia.", "Comptes liés à {pays}", "consensus", "Rien ne le montre. Le faux consensus vise à {but}."]
      ]
    ]
  };

  /* --------------------------------------------- Vraies infos génériques (complément) */
  const GEN_TRUES = {
    b: [
      ["Les documents officiels sur l’affaire sont publiés en ligne.", "Site officiel"],
      ["Une réunion d’information est prévue la semaine prochaine.", "{source}"],
      ["Les journalistes ont pu poser leurs questions lors d’une conférence de presse.", "Communiqué officiel"],
      ["Un numéro d’information gratuit a été ouvert pour les habitants.", "{source}"],
      ["Le compte rendu de la dernière réunion est disponible en ligne.", "{source}"],
      ["Les chiffres officiels sont mis à jour chaque semaine.", "Site officiel"],
      ["Plusieurs experts indépendants ont été consultés.", "{source}"],
      ["Les habitants peuvent donner leur avis sur un registre en ligne.", "{source}"],
      ["Les médias régionaux couvrent l’affaire chaque jour.", "Observatoire des médias"],
      ["Les décisions prises seront rendues publiques.", "{source}"]
    ],
    s: [
      ["{Media} a gagné de nombreux abonnés depuis le début de l’affaire.", "{media}"],
      ["{reseaux} a gagné des milliers d’abonnés grâce à ses vidéos sur l’affaire.", "Statistiques publiques du compte"],
      ["{Entreprise} a dépensé plus de {pub} € en publicité depuis le début de l’affaire.", "Commission de transparence"],
      ["{Association} a vu ses adhérents doubler en quelques semaines.", "{association}"],
      ["Une partie des comptes qui relaient l’affaire ont été créés il y a moins d’un mois.", "Agence nationale de cybersécurité"],
      ["Les médias d’État de {pays} ont consacré {reportages} reportages à l’affaire.", "Observatoire des médias"],
      ["{Opposant} a fait de l’affaire le premier sujet de sa campagne.", "Programme de {opposant}"],
      ["Les sondages montrent des habitants partagés sur l’affaire.", "Institut régional de sondage"],
      ["Une vidéo sur l’affaire, sortie de son contexte, a été vue des centaines de milliers de fois.", "Observatoire des médias"],
      ["Plusieurs fausses informations sur l’affaire ont déjà été démenties par des vérificateurs.", "Collectif de vérification des faits"]
    ],
    i: [
      ["Une classe de CM2 a repéré une erreur dans un chiffre officiel, qui a été corrigée.", "Ministère de l’Éducation"],
      ["Le dossier officiel fait plus de 600 pages, et un retraité l’a lu en entier sur sa chaîne vidéo.", "Statistiques publiques de la chaîne"],
      ["Une réunion a été interrompue par un chien qui s’était glissé dans la salle.", "Compte rendu officiel"],
      ["Un habitant a envoyé 42 lettres manuscrites aux autorités, et a reçu 42 réponses.", "Courrier officiel"],
      ["La première alerte sur l’affaire a été donnée par une adolescente de 15 ans.", "Compte rendu officiel"],
      ["Les deux camps se sont retrouvés par hasard dans le même restaurant, et ont partagé un dessert.", "Presse régionale"],
      ["Une chorale a écrit une chanson sur l’affaire, chantée lors d’une réunion publique.", "Presse régionale"],
      ["Un expert a présenté ses résultats en utilisant des légumes comme graphiques.", "Compte rendu officiel"],
      ["Le plus âgé des témoins entendus dans l’affaire a 101 ans.", "Compte rendu officiel"],
      ["Une maquette de l’affaire, en briques de jeu, a été exposée à la bibliothèque.", "Bibliothèque municipale"]
    ]
  };

  /* ------------------------------------------------------------------ Trames
     Chaque trame : module, thème, variantes, acteurs propres (entreprises, association, puissance étrangère),
     titres, et 5 manches (titre, scène, annonce, 3 phrases de contexte, 3 vraies infos). */
  const FRAMES = [
    /* ---------- Démocratie · Affaires publiques locales : un grand projet contesté */
    {
      module: "democratie", theme: "affaires",
      variants: [
        { court: "le centre aquatique", le: "le projet de centre aquatique", sign: "CENTRE AQUATIQUE" },
        { court: "le data center", le: "le projet de data center", sign: "DATA CENTER" },
        { court: "le centre commercial", le: "le projet de centre commercial", sign: "CENTRE COMMERCIAL" },
        { court: "le nouveau stade", le: "le projet de nouveau stade", sign: "NOUVEAU STADE" },
        { court: "le parc de loisirs", le: "le projet de parc de loisirs", sign: "PARC DE LOISIRS" }
      ],
      actors: R => ({
        entreprise: R.pick(["Batimax", "Constructa", "Groupe Lerat", "Novabat", "Bâtir Ouest"]), entrepriseRole: "groupe chargé du projet", entrepriseBut: "Décrocher le chantier et défendre le projet",
        association: R.pick(["Terres de {ville}", "Collectif Bocage Vivant", "Les Amis des champs"]), associationRole: "association de riverains et d’agriculteurs", associationBut: "Faire abandonner le projet pour protéger les terres agricoles",
        etranger: R.pick(P.fonds), etrangerRole: "fonds d’investissement de {pays}", etrangerBut: "Faire perdre confiance dans les élus pour placer ses propres sociétés"
      }),
      titles: ["{Court} de {ville}", "L’affaire {du_court} de {ville}"],
      resume: "{Le} divise {ville} : emplois promis contre terres agricoles.",
      pitch: "À {ville}, {le} promet des emplois, mais coûte cher et prend des terres agricoles. Pendant un an et demi, chacun défend son camp, et tous les coups sont permis.",
      end: "mairie:{SIGN}",
      beats: [
        { t: "Mois 1 · L’annonce", sc: "mairie:MAIRIE DE {VILLE}", h: "{Ville} annonce {le} : {cout} millions d’euros et {emplois} emplois promis.",
          b: ["La mairie de {ville}, une ville de {pop} habitants, présente {le}. Le chantier coûterait {cout} millions d’euros.", "{Entreprise} serait chargé des travaux. Le projet promet {emplois} emplois, mais il prendrait {surface} hectares de terres agricoles.", "{LaMaire}, {maire}, veut lancer les travaux avant la fin de son mandat. Les élections municipales ont lieu dans un an."],
          v: [["b", "{Le} coûterait {cout} millions d’euros.", "Dossier du projet"], ["b", "Le projet promet {emplois} emplois.", "Dossier du projet"], ["s", "Le projet occuperait {surface} hectares de terres agricoles.", "Chambre d’agriculture"]] },
        { t: "Mois 2 · La réunion publique", sc: "reunion:RÉUNION PUBLIQUE · {SIGN}", h: "Réunion publique tendue sur {le} : {public} personnes présentes.",
          b: ["{Public} habitants assistent à la réunion publique. Les commerçants défendent le projet, des riverains s’inquiètent du bruit et de la circulation.", "{Association} présente une pétition contre le projet.", "La mairie promet une étude indépendante sur l’impact du projet."],
          v: [["b", "{Public} personnes ont assisté à la réunion publique.", "Mairie de {ville}"], ["b", "{Association} a déposé une pétition.", "Mairie de {ville}"], ["s", "La mairie a commandé une étude indépendante.", "Mairie de {ville}"]] },
        { t: "Mois 5 · L’étude", sc: "champs:TERRAINS DU PROJET", h: "L’étude indépendante sur {le} est publiée : des avantages et des risques.",
          b: ["L’étude confirme {emplois2} emplois durables. Les {emplois} emplois annoncés au départ comptaient aussi ceux du chantier.", "Elle recommande de réduire la surface du projet et de protéger une zone humide.", "{Entreprise} conteste certains chiffres. {Association} demande l’abandon du projet."],
          v: [["b", "L’étude prévoit {emplois2} emplois durables.", "Étude indépendante"], ["s", "L’étude recommande de protéger une zone humide.", "Étude indépendante"], ["s", "Les {emplois} emplois annoncés au départ comptaient aussi ceux du chantier.", "Étude indépendante"]] },
        { t: "Mois 9 · Le vote", sc: "campagne:POUR:Des emplois !:CONTRE:Nos terres !", h: "Le conseil municipal de {ville} vote un projet réduit.",
          b: ["Le conseil municipal adopte une version réduite : {surface2} hectares au lieu de {surface}, et un budget de {cout2} millions.", "L’opposition, menée par {opposant}, vote contre et demande un référendum.", "{Association} annonce un recours devant le tribunal."],
          v: [["b", "Le projet réduit occupe {surface2} hectares.", "Délibération du conseil municipal"], ["b", "{Opposant} a voté contre le projet.", "Délibération du conseil municipal"], ["s", "Le budget passe à {cout2} millions d’euros.", "Délibération du conseil municipal"]] },
        { t: "Mois 18 · Le dénouement", sc: "mairie:{SIGN}", h: "Le tribunal valide le projet réduit, sous conditions.",
          b: ["Le tribunal rejette le recours, mais impose un suivi de la zone humide.", "Les travaux commencent. {Entreprise} doit embaucher en priorité des habitants de la région.", "Aux municipales, {maire} a été réélu{e} de justesse face à {opposant}."],
          v: [["b", "Le tribunal a rejeté le recours.", "Tribunal administratif"], ["b", "Les travaux ont commencé.", "Mairie de {ville}"], ["s", "{Maire} a été réélu{e} avec {score} % des voix.", "Préfecture"]] }
      ]
    },
    /* ---------- Démocratie · Politique locale : la fermeture d’un service public */
    {
      module: "democratie", theme: "politique",
      variants: [
        { court: "la maternité", du_court: "de la maternité", sign: "MATERNITÉ", f: "e" },
        { court: "la gare", du_court: "de la gare", sign: "GARE", f: "e" },
        { court: "le bureau de poste", du_court: "du bureau de poste", sign: "BUREAU DE POSTE", f: "" },
        { court: "le collège", du_court: "du collège", sign: "COLLÈGE", f: "" },
        { court: "le tribunal", du_court: "du tribunal", sign: "TRIBUNAL", f: "" }
      ],
      actors: R => ({
        entreprise: R.pick(["ServiPlus", "Proxima Services", "Groupe Valence", "Néo Services"]), entrepriseRole: "entreprise privée qui propose de remplacer le service", entrepriseBut: "Remplacer le service public par une offre payante",
        association: "Comité de défense {du_court} de {ville}", associationRole: "comité d’habitants", associationBut: "Garder le service ouvert tel quel, sans aucun compromis",
        etranger: R.pick(P.fonds), etrangerRole: "fonds d’investissement de {pays}", etrangerBut: "Faire perdre confiance dans les services publics pour vendre ses propres services"
      }),
      titles: ["{Court} de {ville}", "La bataille {du_court} de {ville}"],
      resume: "L’État veut fermer {court} de {ville} : la ville se mobilise avant les élections.",
      pitch: "L’État annonce la fermeture {du_court} de {ville}. Les habitants se mobilisent, une entreprise flaire l’affaire, et les élections approchent : chacun raconte sa version.",
      end: "mairie:{SIGN} DE {VILLE}",
      beats: [
        { t: "Mois 1 · L’annonce", sc: "mairie:{SIGN} DE {VILLE}", h: "L’État annonce la fermeture {du_court} de {ville}.",
          b: ["{Court} de {ville}, une ville de {pop} habitants, devrait fermer dans un an. L’État explique qu’il manque de personnel et que le service est peu utilisé.", "Les habitants devraient se rendre à {villeVoisine}, à {km} km.", "{LaMaire}, {maire}, dénonce une décision « injuste ». Les élections municipales ont lieu dans un an."],
          v: [["b", "{Court} de {ville} doit fermer dans un an.", "Ministère"], ["b", "Le service le plus proche serait à {villeVoisine}, à {km} km.", "Ministère"], ["s", "Le service a perdu {baisse} % de ses usagers en dix ans.", "Ministère"]] },
        { t: "Mois 2 · La mobilisation", sc: "reunion:MOBILISATION À {VILLE}", h: "{Manif} personnes manifestent contre la fermeture {du_court}.",
          b: ["{Manif} personnes défilent dans les rues de {ville}. Une pétition réunit {petition} signatures.", "{Association} demande le maintien total du service.", "{Entreprise} propose de reprendre une partie du service, en version privée et payante."],
          v: [["b", "{Manif} personnes ont manifesté à {ville}.", "Préfecture"], ["b", "La pétition a recueilli {petition} signatures.", "{association}"], ["s", "{Entreprise} propose une offre privée pour remplacer le service.", "Communiqué de {entreprise}"]] },
        { t: "Mois 4 · Le compromis", sc: "mairie:NÉGOCIATION À LA PRÉFECTURE", h: "L’État propose un compromis pour {court} de {ville}.",
          b: ["L’État propose de garder un service réduit, ouvert trois jours par semaine.", "Un rapport indépendant montre que le service est surtout utilisé par des personnes âgées et des familles sans voiture.", "{Association} refuse tout compromis. {Opposant}, de l’opposition, demande un référendum."],
          v: [["b", "L’État propose d’ouvrir le service trois jours par semaine.", "Ministère"], ["s", "Le service est surtout utilisé par des personnes âgées et des familles sans voiture.", "Rapport indépendant"], ["s", "{Opposant} demande un référendum local.", "Communiqué de {opposant}"]] },
        { t: "Mois 10 · Les municipales", sc: "campagne:{MAIRENOM}:On se bat !:{OPPOSANTNOM}:Changeons tout !", h: "Municipales à {ville} : la fermeture {du_court} au cœur de la campagne.",
          b: ["Les élections municipales ont lieu dimanche. {Maire} défend le compromis obtenu, {opposant} promet de « tout rouvrir ».", "La carte des services publics est décidée par l’État, pas par le maire.", "Les sondages donnent les deux candidats au coude à coude."],
          v: [["b", "Les élections municipales ont lieu dimanche.", "Préfecture"], ["b", "La carte des services publics est décidée par l’État.", "Ministère"], ["s", "Les sondages donnent les deux candidats au coude à coude.", "Institut régional de sondage"]] },
        { t: "Mois 12 · La décision", sc: "mairie:{SIGN} DE {VILLE}", h: "Un service réduit est maintenu à {ville}.",
          b: ["L’État confirme le compromis : {court} reste ouvert{f} trois jours par semaine, avec une navette gratuite vers {villeVoisine} les autres jours.", "{Maire} a été réélu{e} avec {score} % des voix.", "{Association} annonce qu’elle restera mobilisée."],
          v: [["b", "Un service réduit est maintenu trois jours par semaine.", "Ministère"], ["b", "Une navette gratuite relie {ville} à {villeVoisine} les autres jours.", "Région"], ["s", "{Maire} a été réélu{e} avec {score} % des voix.", "Préfecture"]] }
      ]
    },
    /* ---------- Démocratie · Entreprises locales : un plan social */
    {
      module: "democratie", theme: "entreprises",
      variants: [
        { court: "la papeterie Duval", du_court: "de la papeterie Duval", sign: "PAPETERIE DUVAL", produit: "du papier" },
        { court: "la verrerie Arnal", du_court: "de la verrerie Arnal", sign: "VERRERIE ARNAL", produit: "des bouteilles en verre" },
        { court: "le chantier naval Kervella", du_court: "du chantier naval Kervella", sign: "CHANTIER KERVELLA", produit: "des bateaux de pêche" },
        { court: "la conserverie Belmar", du_court: "de la conserverie Belmar", sign: "CONSERVERIE BELMAR", produit: "des conserves de poisson" },
        { court: "la fromagerie des Monts", du_court: "de la fromagerie des Monts", sign: "FROMAGERIE DES MONTS", produit: "du fromage" }
      ],
      actors: R => ({
        entreprise: "{Court}", entrepriseRole: "premier employeur de {ville}", entrepriseBut: "Faire accepter le plan social sans abîmer son image",
        association: "Solidarité Salariés {ville}", associationRole: "association de défense des salariés", associationBut: "Obtenir zéro licenciement, sans aucun compromis",
        etranger: R.pick(["Groupe Velkor", "Kastrav Industries", "Tarvex"]), etrangerRole: "groupe industriel de {pays}", etrangerBut: "Racheter l’usine à bas prix et déplacer la production"
      }),
      titles: ["Le plan social {du_court}", "{Court} en sursis"],
      resume: "{Court} annonce des licenciements dans une ville qui en dépend.",
      pitch: "À {ville}, {court} fait vivre des centaines de familles. Le jour où l’entreprise annonce un plan social, les rumeurs s’enflamment et chacun défend ses intérêts.",
      end: "usine:{SIGN}",
      beats: [
        { t: "Février · L’annonce", sc: "usine:{SIGN}", h: "{Court} annonce {licencies} suppressions de postes sur {effectif}.",
          b: ["{Court} fabrique {produit} à {ville} depuis {annees} ans. Ses ventes ont baissé de {baisse} % en deux ans.", "La direction annonce un plan social : {licencies} postes supprimés sur {effectif}.", "C’est le premier employeur de la ville. Les syndicats appellent à la grève."],
          v: [["b", "{Court} emploie {effectif} personnes.", "Registre des entreprises"], ["b", "Le plan social prévoit {licencies} suppressions de postes.", "Direction de l’entreprise"], ["s", "Les ventes ont baissé de {baisse} % en deux ans.", "Comptes publiés"]] },
        { t: "Mars · La grève", sc: "reunion:ASSEMBLÉE DES SALARIÉS", h: "Grève : l’usine à l’arrêt depuis une semaine.",
          b: ["Les salariés votent la grève à {pctgreve} %. Ils demandent moins de suppressions et des formations.", "La production est arrêtée. Des habitants apportent des repas aux grévistes.", "La direction dit chercher un repreneur."],
          v: [["b", "Les salariés ont voté la grève à {pctgreve} %.", "Syndicats"], ["b", "La production est à l’arrêt.", "Direction de l’entreprise"], ["s", "Des habitants apportent des repas aux grévistes.", "Mairie de {ville}"]] },
        { t: "Mai · Les repreneurs", sc: "carte:FRANKIA:{PAYS}", h: "Deux offres pour reprendre {court}.",
          b: ["{Etranger}, un groupe de {pays}, propose le prix le plus élevé, mais déplacerait une partie de la production à l’étranger.", "Une coopérative de salariés, aidée par la région, propose de garder plus d’emplois pour un prix plus bas.", "Le tribunal de commerce doit choisir dans deux mois."],
          v: [["b", "Deux offres de reprise ont été déposées.", "Tribunal de commerce"], ["s", "L’offre de {etranger} déplacerait une partie de la production à l’étranger.", "Offre publique"], ["s", "La région soutient l’offre d’une coopérative de salariés.", "Conseil régional"]] },
        { t: "Juillet · La décision", sc: "mairie:TRIBUNAL DE COMMERCE", h: "Le tribunal confie {court} à la coopérative des salariés.",
          b: ["Le tribunal choisit l’offre de la coopérative : {garde} emplois sont gardés sur {effectif}.", "La région prête {pret} millions d’euros. {Etranger} dénonce une décision « politique ».", "Les salariés deviennent copropriétaires de leur usine."],
          v: [["b", "La coopérative des salariés reprend l’usine.", "Tribunal de commerce"], ["b", "{Garde} emplois sont gardés.", "Tribunal de commerce"], ["s", "La région prête {pret} millions d’euros.", "Conseil régional"]] },
        { t: "Décembre · Le redémarrage", sc: "usine:{SIGN}", h: "Un an après, {court} repart sous forme de coopérative.",
          b: ["L’usine a redémarré. Les commandes reprennent doucement, et {embauches} salariés ont été réembauchés.", "{Etranger} a ouvert une usine concurrente en {pays}.", "{LaMaire}, {maire}, parle d’un « nouveau départ » pour {ville}."],
          v: [["b", "L’usine a redémarré.", "Coopérative"], ["b", "{Embauches} salariés ont été réembauchés.", "Coopérative"], ["s", "{Etranger} a ouvert une usine concurrente en {pays}.", "Presse économique"]] }
      ]
    },
    /* ---------- Démocratie · Faits divers : un accident */
    {
      module: "democratie", theme: "faitsdivers",
      variants: [
        { court: "l’effondrement du pont", le: "l’effondrement du pont de la {riviere}", sc1: "riviere:PONT DE LA {RIVIERE}", sc5: "riviere:PONT PROVISOIRE",
          h1: "Le pont de la {riviere} s’effondre en pleine nuit à {ville}.", b1: "Vers 2 h du matin, une partie du pont de la {riviere} s’effondre. Une voiture tombe dans la rivière ; son conducteur parvient à sortir seul.",
          mesure: "La circulation est coupée, et un détour de {km} km est mis en place.", mesure2: "Des bateaux font la navette entre les deux rives pour les piétons.",
          t1: "Une partie du pont de la {riviere} s’est effondrée.", t2: "Le pont avait été construit en {annee}.", t3: "Des bateaux transportent les piétons d’une rive à l’autre.",
          cause: "des câbles rouillés jamais remplacés", meteo: "une crue exceptionnelle de la rivière", ent: ["Routes & Ouvrages", "Viasud", "Ponts de l’Ouest"], entRole: "société chargée de l’entretien du pont",
          h5: "Un pont provisoire ouvre à {ville}.", b5: "Un pont provisoire ouvre six mois après l’accident ; le nouveau pont sera prêt dans trois ans.", t5: "Un pont provisoire a ouvert." },
        { court: "la pollution de l’eau", le: "la pollution de l’eau du robinet", sc1: "mairie:SERVICE DES EAUX", sc5: "mairie:SERVICE DES EAUX",
          h1: "L’eau du robinet interdite à la consommation à {ville}.", b1: "Des analyses détectent une bactérie dans l’eau du robinet de {ville}. Plusieurs habitants ont eu des maux de ventre.",
          mesure: "L’eau du robinet est interdite à la boisson ; des bouteilles sont distribuées gratuitement.", mesure2: "Le réseau est désinfecté, quartier par quartier.",
          t1: "L’eau du robinet est interdite à la consommation.", t2: "{Bouteilles} bouteilles d’eau ont été distribuées le premier jour.", t3: "Le réseau est désinfecté quartier par quartier.",
          cause: "une canalisation fissurée", meteo: "des pluies très fortes qui ont fait déborder un bassin", ent: ["Eaux du Val", "Hydrapur", "Aquaréseau"], entRole: "société qui gère l’eau de la ville",
          h5: "L’eau du robinet redevient potable à {ville}.", b5: "Après dix jours, l’eau redevient potable ; la canalisation fissurée a été remplacée.", t5: "L’eau du robinet est de nouveau potable." },
        { court: "l’incendie de forêt", le: "l’incendie de la forêt de {foret}", sc1: "champs:FORÊT DE {FORET}", sc5: "champs:FORÊT DE {FORET}",
          h1: "Un incendie de forêt menace {ville}.", b1: "Un incendie détruit {ha} hectares de la forêt de {foret}, près de {ville}. Des renforts arrivent de toute la région.",
          mesure: "Un quartier proche de la forêt est évacué pour la nuit.", mesure2: "Les habitants évacués peuvent rentrer chez eux ; la forêt est interdite d’accès.",
          t1: "L’incendie a détruit {ha} hectares de forêt.", t2: "Des pompiers sont venus de six départements.", t3: "La forêt de {foret} est interdite d’accès.",
          cause: "une ligne électrique mal entretenue", meteo: "une sécheresse et un vent très fort", ent: ["Électra Réseaux", "Voltéa", "Réseaux du Sud"], entRole: "société chargée des lignes électriques",
          h5: "Six mois après l’incendie, la forêt de {foret} commence à repousser.", b5: "Des habitants et des écoles ont replanté {arbres} arbres ; la ligne électrique a été enterrée.", t5: "{Arbres} arbres ont été replantés." },
        { court: "l’inondation", le: "l’inondation de {ville}", sc1: "riviere:CRUE DE LA {RIVIERE}", sc5: "riviere:DIGUE DE {VILLE}",
          h1: "Inondation à {ville} : la {riviere} sort de son lit.", b1: "En une nuit, la {riviere} monte de trois mètres et inonde le centre de {ville}. {Sinistres} maisons sont touchées.",
          mesure: "Des habitants sont évacués en bateau par les pompiers.", mesure2: "L’état de catastrophe naturelle est demandé pour indemniser les habitants.",
          t1: "{Sinistres} maisons ont été inondées.", t2: "La {riviere} est montée de trois mètres en une nuit.", t3: "L’état de catastrophe naturelle est demandé.",
          cause: "une digue mal entretenue", meteo: "des pluies record", ent: ["Digues & Rivières", "Hydrosol", "Aquavia"], entRole: "société chargée de l’entretien de la digue",
          h5: "Six mois après l’inondation, la digue de {ville} est reconstruite.", b5: "La digue est reconstruite et rehaussée d’un mètre ; les habitants ont été indemnisés.", t5: "La digue a été reconstruite." }
      ],
      actors: (R, v) => ({
        entreprise: R.pick(v.ent), entrepriseRole: v.entRole, entrepriseBut: "Prouver qu’elle n’est pas responsable",
        association: R.pick(["Collectif des sinistrés de {ville}", "{Ville} Solidaire", "Association des victimes de {ville}"]), associationRole: "association de sinistrés", associationBut: "Obtenir un maximum d’indemnités pour ses adhérents",
        etranger: "{pays}", etrangerRole: "via ses médias d’État", etrangerBut: "Faire croire que l’État de Frankia ne protège pas ses habitants"
      }),
      titles: ["{Court} de {ville}", "La nuit où tout a basculé à {ville}"],
      resume: "{Le} : un accident, une enquête, et des rumeurs qui vont plus vite que les faits.",
      pitch: "Une nuit, {le} bouleverse {ville}. Pendant que les secours et les enquêteurs travaillent, les fausses infos se répandent, et chacun cherche son coupable.",
      end: "{sc5}",
      beats: [
        { t: "Nuit · L’accident", sc: "{sc1}", h: "{h1}",
          b: ["{b1}", "{mesure}", "Il n’y a aucun blessé grave. {LaMaire}, {maire}, se rend sur place dans la nuit."],
          v: [["b", "{t1}", "Préfecture"], ["b", "Il n’y a aucun blessé grave.", "Préfecture"], ["s", "{t2}", "Archives départementales"]] },
        { t: "Jour 2 · Les premières mesures", sc: "mairie:PRÉFECTURE · POINT PRESSE", h: "{Le} : la préfecture fait le point.",
          b: ["La préfecture publie un premier bilan et ouvre une cellule d’aide pour les habitants.", "{mesure2}", "Une enquête est ouverte pour comprendre les causes."],
          v: [["b", "Une cellule d’aide est ouverte pour les habitants.", "Préfecture"], ["b", "Une enquête est ouverte.", "Parquet"], ["s", "{t3}", "Mairie de {ville}"]] },
        { t: "Semaine 2 · L’enquête", sc: "tv:ENQUÊTE À {VILLE}", h: "L’enquête désigne deux causes à {court}.",
          b: ["L’enquête montre deux causes : {cause}, et {meteo}.", "{Entreprise}, chargée de l’entretien, reconnaît « des retards ».", "Le parquet ouvre une enquête pour mise en danger."],
          v: [["b", "L’enquête désigne deux causes.", "Rapport d’enquête"], ["s", "{Entreprise} reconnaît des retards d’entretien.", "Communiqué de {entreprise}"], ["b", "Le parquet ouvre une enquête pour mise en danger.", "Parquet"]] },
        { t: "Mois 2 · Le débat", sc: "reunion:RÉUNION D’INFORMATION", h: "Réunion d’information tendue à {ville}.",
          b: ["{Public} habitants assistent à la réunion d’information.", "{Association} réclame des contrôles indépendants partout dans la région.", "{Opposant}, de l’opposition, accuse la mairie d’avoir négligé l’entretien."],
          v: [["b", "{Public} habitants ont assisté à la réunion.", "Mairie de {ville}"], ["s", "{Association} réclame des contrôles indépendants.", "Communiqué de {association}"], ["s", "La mairie publie tous les rapports d’entretien en ligne.", "Mairie de {ville}"]] },
        { t: "Mois 6 · La réparation", sc: "{sc5}", h: "{h5}",
          b: ["{b5}", "{Entreprise} est condamnée à une amende de {amende} €.", "Un plan de contrôle est mis en place pour tous les ouvrages de la région."],
          v: [["b", "{t5}", "Préfecture"], ["b", "{Entreprise} est condamnée à une amende de {amende} €.", "Tribunal"], ["s", "Un plan de contrôle concerne tous les ouvrages de la région.", "Préfecture"]] }
      ]
    },
    /* ---------- Souveraineté · Géopolitique : crise avec un voisin */
    {
      module: "souverainete", theme: "geopolitique",
      variants: [
        { court: "la crise du détroit", le: "la crise du détroit de {detroit}", h1: "Un navire de {pays} percute un bateau de pêche de Frankia.",
          b1: "Dans le détroit de {detroit}, un navire garde-côte de {pays} heurte un chalutier de Frankia. Deux marins sont légèrement blessés.",
          asso: "Pêcheurs du Détroit", assoRole: "association de pêcheurs", assoBut: "Obtenir l’accès exclusif au détroit pour ses pêcheurs" },
        { court: "l’affaire du drone", le: "l’affaire du drone de {pays}", h1: "Un drone militaire de {pays} abattu au-dessus de Frankia.",
          b1: "Un drone militaire de {pays} survole une base de Frankia et est abattu. {Pays} parle d’un « appareil météo égaré ».",
          asso: "Paix Maintenant", assoRole: "association pacifiste", assoBut: "Obtenir le désarmement de Frankia" },
        { court: "l’affaire du journaliste", le: "l’affaire du journaliste arrêté en {pays}", h1: "Un journaliste de Frankia arrêté en {pays}.",
          b1: "Un journaliste de Frankia est arrêté en {pays}, accusé d’espionnage. Frankia dénonce une arrestation arbitraire.",
          asso: "Reporters Libres", assoRole: "association de défense des journalistes", assoBut: "Obtenir la libération du journaliste à n’importe quel prix" }
      ],
      actors: (R, v) => ({
        entreprise: R.pick(["Thermigaz", "Agrifert", "Énergia"]), entrepriseRole: "importateur de {ressource}", entrepriseBut: "Profiter de la crise pour vendre plus cher",
        association: v.asso, associationRole: v.assoRole, associationBut: v.assoBut,
        etranger: "{pays}", etrangerRole: "via ses médias d’État", etrangerBut: "Faire céder Frankia en lui faisant peur"
      }),
      titles: ["{Court}", "Frankia face à {pays}"],
      resume: "{Le} tourne à la crise diplomatique, et les prix s’envolent.",
      pitch: "{Le} met Frankia et {pays} au bord de la rupture. Menaces, sanctions, médiation : pendant que les diplomates négocient, les fausses infos font monter la tension.",
      end: "carte:FRANKIA:{PAYS}",
      beats: [
        { t: "Semaine 1 · L’incident", sc: "carte:FRANKIA:{PAYS}", h: "{h1}",
          b: ["{b1}", "Chacun des deux pays accuse l’autre. Frankia demande des explications.", "Frankia importe {dep} % de son {ressource} depuis {pays}."],
          v: [["b", "Frankia demande des explications à {pays}.", "Ministère des Affaires étrangères"], ["s", "Frankia importe {dep} % de son {ressource} depuis {pays}.", "Douanes de Frankia"], ["b", "{Pays} dément toute faute.", "Ministère des Affaires étrangères de {pays}"]] },
        { t: "Semaine 3 · Les ambassadeurs", sc: "mairie:MINISTÈRE DES AFFAIRES ÉTRANGÈRES", h: "Frankia rappelle son ambassadeur en {pays}.",
          b: ["Frankia rappelle son ambassadeur et demande une enquête internationale.", "{Pays} menace de réduire ses livraisons de {ressource}.", "Les prix du {ressource} augmentent de {hausse} %."],
          v: [["b", "Frankia a rappelé son ambassadeur en {pays}.", "Ministère des Affaires étrangères"], ["b", "Les prix du {ressource} ont augmenté de {hausse} %.", "Bourse des matières premières"], ["s", "Frankia a des stocks de {ressource} pour plusieurs mois.", "Ministère de l’Économie"]] },
        { t: "Mois 2 · La pression", sc: "tv:FLASH SPÉCIAL", h: "{Pays} réduit ses livraisons de {ressource} de {reduc} %.",
          b: ["{Pays} réduit ses livraisons de {ressource} de {reduc} %. Frankia puise dans ses réserves.", "Le gouvernement annonce des aides pour les ménages et les entreprises touchés.", "D’autres fournisseurs sont contactés."],
          v: [["b", "{Pays} a réduit ses livraisons de {reduc} %.", "Ministère de l’Économie"], ["b", "Le gouvernement annonce des aides pour les ménages.", "Ministère de l’Économie"], ["s", "Trois autres pays proposent de vendre du {ressource} à Frankia.", "Ministère de l’Économie"]] },
        { t: "Mois 3 · La médiation", sc: "parlement:EUROPA · MÉDIATION", h: "Europa organise une médiation entre Frankia et {pays}.",
          b: ["Europa propose une médiation. Les deux pays acceptent de se parler.", "Une enquête internationale sur l’incident est acceptée.", "{Opposant}, député d’opposition, réclame « la fermeté » et refuse toute négociation."],
          v: [["b", "Europa organise une médiation.", "Commission d’Europa"], ["b", "Une enquête internationale est acceptée par les deux pays.", "Commission d’Europa"], ["s", "Les discussions de médiation sont confidentielles.", "Commission d’Europa"]] },
        { t: "Mois 4 · L’accord", sc: "carte:FRANKIA:{PAYS}", h: "Accord entre Frankia et {pays} : les livraisons reprennent.",
          b: ["L’enquête établit les faits, et {pays} reconnaît « une erreur ».", "Un accord est signé : les livraisons de {ressource} reprennent, et une ligne de communication directe est créée.", "Frankia garde ses nouveaux fournisseurs pour moins dépendre de {pays}."],
          v: [["b", "Un accord a été signé entre Frankia et {pays}.", "Commission d’Europa"], ["b", "Les livraisons de {ressource} reprennent.", "Ministère de l’Économie"], ["s", "La part de {pays} dans les importations de {ressource} passe de {dep} % à {dep2} %.", "Douanes de Frankia"]] }
      ]
    },
    /* ---------- Souveraineté · Guerre économique : un rachat stratégique */
    {
      module: "souverainete", theme: "gueco",
      variants: [
        { court: "Novadrone", secteur: "des drones de secours", sign: "NOVADRONE" },
        { court: "Quantix", secteur: "des puces pour ordinateurs", sign: "QUANTIX" },
        { court: "Biovance", secteur: "des vaccins pour animaux", sign: "BIOVANCE" },
        { court: "Cartograph", secteur: "des logiciels de cartes pour les secours", sign: "CARTOGRAPH" }
      ],
      actors: R => ({
        entreprise: "{Court}", entrepriseRole: "l’entreprise et ses fondateurs", entrepriseBut: "Vendre l’entreprise au prix le plus élevé",
        association: "Souveraineté Industrie", associationRole: "association de défense de l’industrie nationale", associationBut: "Faire interdire toute vente d’entreprise à l’étranger",
        etranger: R.pick(["Orifund", "Tarvest", "Borecap"]), etrangerRole: "fonds d’État de {pays}", etrangerBut: "Racheter {court} pour récupérer sa technologie"
      }),
      titles: ["L’affaire {court}", "Qui veut racheter {court} ?"],
      resume: "Un fonds d’État de {pays} veut racheter {court}, une pépite de Frankia.",
      pitch: "{Court} fabrique {secteur} pour tout le pays. Quand un fonds d’État étranger veut la racheter, la bataille économique commence, et l’information devient une arme.",
      end: "usine:{SIGN}",
      beats: [
        { t: "Mars · L’offre", sc: "usine:{SIGN}", h: "Le fonds d’État de {pays} veut racheter {court}.",
          b: ["{Court}, une entreprise de {effectif} salariés installée à {ville}, fabrique {secteur}. Ses produits sont utilisés par l’État de Frankia.", "{Etranger}, le fonds d’investissement de l’État de {pays}, propose {prix} millions d’euros, le double de sa valeur estimée.", "Les fondateurs se disent tentés."],
          v: [["b", "{Court} emploie {effectif} personnes.", "Registre des entreprises"], ["b", "{Etranger} propose {prix} millions d’euros.", "Offre publique"], ["s", "{Etranger} appartient à l’État de {pays}.", "Statuts du fonds"]] },
        { t: "Avril · L’examen", sc: "mairie:MINISTÈRE DE L’ÉCONOMIE", h: "L’État lance un examen de 45 jours sur le rachat de {court}.",
          b: ["Une loi permet à l’État de bloquer le rachat d’une entreprise stratégique par un investisseur étranger.", "Les services de renseignement rappellent que {pays} a déjà déplacé la production d’entreprises rachetées ailleurs.", "{Pays} parle de « protectionnisme »."],
          v: [["b", "L’État lance un examen de 45 jours.", "Ministère de l’Économie"], ["b", "Une loi permet de bloquer un rachat étranger dans un secteur stratégique.", "Code monétaire et financier"], ["s", "L’État autorise la grande majorité des rachats étrangers qu’il examine.", "Rapport du ministère de l’Économie"]] },
        { t: "Mai · La contre-offre", sc: "carte:FRANKIA:{PAYS}", h: "Une contre-offre pour garder {court} en Frankia.",
          b: ["Un groupe de Frankia, aidé par un fonds public, propose {prix2} millions et promet de garder la production à {ville}.", "Les salariés signent une pétition pour que l’entreprise reste en Frankia.", "{Etranger} augmente son offre."],
          v: [["b", "Une contre-offre de {prix2} millions a été déposée.", "Offre publique"], ["s", "La majorité des salariés a signé une pétition pour rester en Frankia.", "Inspection du travail"], ["b", "{Etranger} a augmenté son offre.", "Offre publique"]] },
        { t: "Juin · Les représailles", sc: "tv:FLASH SPÉCIAL", h: "{Pays} menace de suspendre ses exportations de {ressource}.",
          b: ["{Pays} annonce « examiner » ses exportations de {ressource} vers Frankia.", "Frankia importe {dep} % de ses {ressource} depuis {pays}. Les industriels ont trois mois de stock.", "La décision sur {court} est attendue dans deux semaines."],
          v: [["b", "{Pays} dit examiner ses exportations de {ressource}.", "Ministère du Commerce de {pays}"], ["s", "Frankia importe {dep} % de ses {ressource} depuis {pays}.", "Douanes de Frankia"], ["s", "Les industriels de Frankia ont environ trois mois de stock.", "Ministère de l’Industrie"]] },
        { t: "Juillet · La décision", sc: "usine:{SIGN}", h: "L’État bloque la vente : {court} reste en Frankia.",
          b: ["L’État bloque le rachat par {etranger}. Le groupe de Frankia rachète {court}.", "{Pays} porte plainte devant l’Organisation mondiale du commerce, mais ne coupe pas ses exportations.", "{Court} annonce des embauches à {ville}."],
          v: [["b", "L’État a bloqué le rachat par {etranger}.", "Ministère de l’Économie"], ["b", "{Pays} a porté plainte devant l’Organisation mondiale du commerce.", "Organisation mondiale du commerce"], ["s", "{Court} annonce {embauches} embauches.", "Communiqué de {court}"]] }
      ]
    },
    /* ---------- Souveraineté · Numérique : cyberattaque, fausse vidéo ou faux comptes */
    {
      module: "souverainete", theme: "cyber",
      variants: [
        { theme: "cyber", court: "la cyberattaque des trains", sc1: "alerte:TRAINS BLOQUÉS", h1: "Cyberattaque : les trains de Frankia paralysés.",
          b1: "Un logiciel pirate bloque le système de réservation et de signalisation des trains. Le trafic est arrêté dans tout le pays.",
          mesure: "Les trains reprennent peu à peu, avec des systèmes de secours.", faille: "Les pirates sont entrés grâce à un faux e-mail ouvert par un employé.", cible: "les réseaux de transport",
          ent: "Railsoft", entRole: "fournisseur du logiciel des trains" },
        { theme: "ia", court: "la fausse vidéo de la présidente", sc1: "tv:FLASH SPÉCIAL", h1: "Une fausse vidéo de la présidente, créée par IA, devient virale.",
          b1: "Une vidéo montre la présidente annoncer la fin des retraites. Elle est fausse, créée par une IA, mais elle est vue {vues} millions de fois en quelques heures.",
          mesure: "La présidente dément en direct, et les réseaux ajoutent une étiquette « contenu généré par IA ».", faille: "La vidéo a été fabriquée avec un outil d’IA en vente libre, sans marque indiquant qu’elle est artificielle.", cible: "le public contre les fausses vidéos",
          ent: "Synthéo", entRole: "start-up qui vend un outil de création de vidéos par IA" },
        { theme: "ingerence", court: "la campagne de faux comptes", sc1: "ecrans:#ÉLECTIONS", h1: "Un réseau de faux comptes inonde les réseaux avant les élections.",
          b1: "L’agence de cybersécurité repère {comptes} faux comptes qui publient tous aux mêmes heures, avec les mêmes fautes, pour attiser la colère.",
          mesure: "Les réseaux sociaux suppriment une partie des comptes repérés.", faille: "Les faux comptes ont été créés en masse avec de fausses photos de profil.", cible: "les élections",
          ent: "Bzzt", entRole: "réseau social le plus utilisé du pays" },
        { theme: "cyber", court: "la fuite des données des impôts", sc1: "alerte:DONNÉES VOLÉES", h1: "Fuite de données : les informations de {millions} millions de contribuables piratées.",
          b1: "Des pirates ont volé les noms, adresses et numéros fiscaux de {millions} millions de contribuables.",
          mesure: "Les contribuables concernés sont prévenus par courrier ; l’administration ne demande jamais de coordonnées bancaires par téléphone.", faille: "Les pirates sont passés par un prestataire informatique mal protégé.", cible: "les données des citoyens",
          ent: "Datavia", entRole: "prestataire informatique de l’administration" }
      ],
      actors: (R, v) => ({
        entreprise: v.ent, entrepriseRole: v.entRole, entrepriseBut: "Éviter une loi qui l’obligerait à payer plus de sécurité",
        association: "Liberté Numérique", associationRole: "association de défense des libertés en ligne", associationBut: "Empêcher toute loi qui encadre Internet",
        etranger: "{pays}", etrangerRole: "via un groupe de pirates", etrangerBut: "Faire perdre confiance dans l’État de Frankia"
      }),
      titles: ["{Court}", "L’affaire numérique de l’année"],
      resume: "{Court} : le pays découvre sa fragilité face aux attaques numériques.",
      pitch: "{Court} secoue Frankia. Pendant que les experts enquêtent, les rumeurs et les arnaques se multiplient, et chacun en profite à sa manière.",
      end: "ecole:ATELIER NUMÉRIQUE",
      beats: [
        { t: "Jour 1 · L’alerte", sc: "{sc1}", h: "{h1}",
          b: ["{b1}", "L’Agence nationale de cybersécurité (ANCF) prend l’affaire en main.", "Le gouvernement appelle à ne pas relayer les rumeurs."],
          v: [["b", "L’ANCF a ouvert une enquête.", "Agence nationale de cybersécurité"], ["b", "Le gouvernement appelle à ne pas relayer les rumeurs.", "Gouvernement"], ["s", "Les attaques numériques contre l’État ont doublé en deux ans.", "Rapport de l’ANCF"]] },
        { t: "Jour 3 · Les premières mesures", sc: "mairie:AGENCE DE CYBERSÉCURITÉ", h: "L’ANCF publie ses premières constatations sur {court}.",
          b: ["{mesure}", "{faille}", "Des escrocs profitent de l’affaire pour piéger des habitants par téléphone et par message."],
          v: [["b", "{Mesure}", "Gouvernement"], ["s", "{Faille}", "Agence nationale de cybersécurité"], ["b", "Des tentatives d’arnaque profitent de l’affaire.", "Police nationale"]] },
        { t: "Semaine 2 · L’enquête", sc: "ecrans:#ENQUÊTE", h: "L’ANCF relie {court} à un groupe lié à {pays}.",
          b: ["L’enquête relie l’attaque à un groupe proche de l’État de {pays}. {Pays} dément.", "Les traces techniques sont publiées pour que des experts indépendants puissent les vérifier.", "{Entreprise} reconnaît des failles de sécurité."],
          v: [["b", "L’ANCF relie l’affaire à un groupe proche de {pays}.", "Agence nationale de cybersécurité"], ["b", "{Pays} dément toute implication.", "Ministère des Affaires étrangères de {pays}"], ["s", "Les preuves techniques sont publiées.", "Agence nationale de cybersécurité"]] },
        { t: "Mois 2 · La loi", sc: "parlement:ASSEMBLÉE NATIONALE", h: "Les députés débattent d’une loi pour protéger {cible}.",
          b: ["Le gouvernement propose une loi pour mieux protéger {cible}.", "{Entreprise} s’oppose à certaines obligations, jugées trop chères.", "{Association} craint des atteintes aux libertés."],
          v: [["b", "Une loi est proposée pour protéger {cible}.", "Assemblée nationale"], ["s", "Le texte a reçu plus de {amendements} amendements.", "Assemblée nationale"], ["s", "Europa prépare des règles semblables.", "Commission d’Europa"]] },
        { t: "Mois 4 · Les leçons", sc: "ecole:ATELIER NUMÉRIQUE", h: "Après {court}, une loi adoptée et des ateliers dans les écoles.",
          b: ["La loi est adoptée, modifiée par les députés.", "Deux membres du groupe de pirates ont été arrêtés dans un pays d’Europa.", "Les écoles et les maisons de retraite organisent des ateliers pour repérer les arnaques et les faux."],
          v: [["b", "La loi a été adoptée.", "Journal officiel"], ["b", "Deux pirates ont été arrêtés dans un pays d’Europa.", "Police d’Europa"], ["s", "Des ateliers sont organisés dans les écoles et les maisons de retraite.", "Ministère de l’Éducation"]] }
      ]
    },
    /* ---------- Souveraineté · Europa : une réforme contestée */
    {
      module: "souverainete", theme: "europa",
      variants: [
        { court: "la directive sur la pêche", h1: "Europa veut réduire de 30 % la pêche de certains poissons.", b1: "La Commission d’Europa propose de réduire de 30 % la pêche de certains poissons, pour protéger les stocks.",
          secteur: "les pêcheurs", sc2: "reunion:COLÈRE DES PÊCHEURS", ent: "Armement Atlantique", entRole: "grand groupe de pêche industrielle", asso: "Océans Vivants", assoBut: "Obtenir l’interdiction totale de la pêche industrielle" },
        { court: "la fin des voitures à essence", h1: "Europa propose d’interdire la vente de voitures neuves à essence en 2040.", b1: "La Commission d’Europa propose d’interdire la vente de voitures neuves à essence et au diesel à partir de 2040.",
          secteur: "les garagistes et les automobilistes", sc2: "reunion:COLÈRE DES AUTOMOBILISTES", ent: "Motorix", entRole: "constructeur automobile", asso: "Air Pur Europa", assoBut: "Obtenir l’interdiction dès 2030" },
        { court: "la note santé des aliments", h1: "Europa veut une note de santé obligatoire sur tous les aliments.", b1: "La Commission d’Europa propose d’afficher une note de santé, de A à E, sur tous les aliments vendus.",
          secteur: "les fabricants d’aliments", sc2: "reunion:COLÈRE DES PRODUCTEURS", ent: "Agrovia Frankia", entRole: "géant de l’agroalimentaire", asso: "Mangeurs Avertis", assoBut: "Obtenir l’interdiction des aliments notés E" }
      ],
      actors: (R, v) => ({
        entreprise: v.ent, entrepriseRole: v.entRole, entrepriseBut: "Faire annuler la règle qui lui coûte cher",
        association: v.asso, associationRole: "association de citoyens", associationBut: v.assoBut,
        etranger: "{pays}", etrangerRole: "voisin hostile à Europa", etrangerBut: "Pousser Frankia à se fâcher avec Europa"
      }),
      titles: ["{Court}", "Europa et {court}"],
      resume: "Europa propose {court} : colère, lobbys et fausses infos s’en mêlent.",
      pitch: "Europa, l’union dont fait partie Frankia, propose {court}. Certains applaudissent, d’autres manifestent, et tout le monde parle au nom des citoyens.",
      end: "parlement:EUROPA",
      beats: [
        { t: "Janvier · La proposition", sc: "parlement:EUROPA", h: "{h1}",
          b: ["{b1}", "Un fonds d’aide de {fonds} milliards est prévu pour accompagner {secteur}.", "Le texte doit encore être voté par le Parlement d’Europa et par les États."],
          v: [["b", "Europa propose {court}.", "Commission d’Europa"], ["b", "Un fonds d’aide de {fonds} milliards est prévu.", "Commission d’Europa"], ["s", "Le texte doit encore être voté par le Parlement d’Europa.", "Commission d’Europa"]] },
        { t: "Février · La colère", sc: "{sc2}", h: "{Manif} personnes manifestent contre {court}.",
          b: ["{Manif} personnes manifestent dans la capitale. Elles demandent plus de temps et plus d’aides.", "Le gouvernement de Frankia promet de défendre leurs demandes à Europa.", "Dans la foule, des pancartes demandent la sortie d’Europa, mais les organisateurs s’en démarquent."],
          v: [["b", "{Manif} personnes ont manifesté.", "Préfecture de police"], ["b", "Le gouvernement promet de défendre les demandes à Europa.", "Gouvernement"], ["s", "Les organisateurs se démarquent des appels à quitter Europa.", "Communiqué des organisateurs"]] },
        { t: "Mars · Le vote", sc: "parlement:VOTE À EUROPA", h: "Le Parlement d’Europa vote une version modifiée.",
          b: ["Le Parlement d’Europa vote le texte après l’avoir modifié : plus de délais et plus d’aides.", "Les députés européens de Frankia se sont divisés : {pour} pour, {contre} contre.", "Les organisateurs des manifestations parlent d’une « victoire partielle »."],
          v: [["b", "Le Parlement d’Europa a voté une version modifiée.", "Parlement d’Europa"], ["s", "Les députés européens de Frankia ont voté {pour} pour et {contre} contre.", "Parlement d’Europa"], ["s", "{Entreprise} a dépensé {lobby} millions en lobbying à Europa cette année.", "Registre de transparence d’Europa"]] },
        { t: "Mai · L’application", sc: "tv:FLASH SPÉCIAL", h: "Premiers effets de {court} en Frankia.",
          b: ["Les premières aides d’Europa sont versées.", "Une étude montre des effets plus faibles que ce que craignaient les opposants, mais réels pour certains métiers.", "{Opposant}, chef du parti Souverain, propose un référendum sur Europa."],
          v: [["b", "Les premières aides d’Europa sont versées.", "Ministère de l’Économie"], ["s", "Les effets sont plus faibles que prévu, mais réels pour certains métiers.", "Institut statistique de Frankia"], ["s", "{Opposant} propose un référendum sur Europa.", "Parti Souverain"]] },
        { t: "Octobre · Le bilan", sc: "parlement:EUROPA", h: "Un an après, le bilan de {court}.",
          b: ["Un an après le vote, les situations restent inégales selon les métiers.", "Les sondages montrent {maintien} % de Frankiens favorables au maintien dans Europa.", "{Entreprise} annonce de nouveaux produits adaptés à la règle."],
          v: [["b", "Les situations restent inégales selon les métiers.", "Ministère de l’Économie"], ["s", "{Maintien} % des Frankiens sont favorables au maintien dans Europa.", "Commission des sondages"], ["s", "{Entreprise} lance de nouveaux produits adaptés à la règle.", "Communiqué de {entreprise}"]] }
      ]
    }
  ];

  /* --------------------------------------------------------------- Génération */
  function generate(id) {
    const m = /^gen-([a-z]+)-/.exec(String(id));
    const module = m && m[1] === "souverainete" ? "souverainete" : "democratie";
    const rnd = rng(hash(String(id)));
    const R = {
      pick: arr => arr[Math.floor(rnd() * arr.length)],
      int: (a, b) => a + Math.floor(rnd() * (b - a + 1)),
      shuffle: arr => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
    };
    const fr = R.pick(FRAMES.filter(f => f.module === module));
    const variant = R.pick(fr.variants);
    const villes = R.shuffle(P.villes);
    const femMaire = rnd() < .5;
    const maire = `${R.pick(femMaire ? P.prenomsF : P.prenomsM)} ${R.pick(P.noms)}`;
    const femOpp = rnd() < .5;
    const opposant = `${R.pick(femOpp ? P.prenomsF : P.prenomsM)} ${R.pick(P.noms.filter(n => !maire.endsWith(n)))}`;
    const v = Object.assign({
      ville: villes[0], villeVoisine: villes[1], villeTag: villes[0].replace(/[^A-Za-z]/g, ""),
      riviere: R.pick(P.rivieres), foret: R.pick(P.forets), detroit: R.pick(P.detroits), pays: R.pick(P.pays),
      maire, laMaire: femMaire ? "la maire" : "le maire", e: femMaire ? "e" : "", opposant,
      maireNom: maire.split(" ").slice(1).join(" "), opposantNom: opposant.split(" ").slice(1).join(" "),
      pop: fmt(R.int(8, 95) * 1000), km: R.int(12, 45), cout: R.int(15, 180), surface: R.int(12, 60), emplois: R.int(120, 600),
      public: R.int(250, 900), manif: fmt(R.int(15, 60) * 100), petition: fmt(R.int(30, 140) * 100), baisse: R.int(15, 40), score: (50 + R.int(5, 45) / 10).toFixed(1).replace(".", ","),
      effectif: R.int(180, 650), annees: R.int(40, 120), pctgreve: R.int(62, 88), pret: R.int(4, 15), annee: R.int(1952, 1985),
      ha: R.int(180, 1400), arbres: fmt(R.int(5, 30) * 1000), sinistres: R.int(120, 900), bouteilles: fmt(R.int(20, 90) * 1000), amende: fmt(R.int(5, 40) * 10000),
      dep: R.int(30, 65), hausse: R.int(8, 25), reduc: R.int(15, 35), prix: R.int(300, 1200), vues: R.int(2, 9), comptes: fmt(R.int(3, 12) * 1000), millions: R.int(2, 9),
      amendements: R.int(400, 1500), fonds: R.int(3, 9), pour: R.int(36, 46), contre: R.int(28, 38), lobby: R.int(2, 6), maintien: R.int(61, 72),
      pub: fmt(R.int(3, 40) * 10000), reportages: R.int(8, 30),
      ressource: R.pick(fr.theme === "gueco" ? ["terres rares", "composants électroniques", "métaux rares"] : ["gaz", "engrais", "blé"]),
      du_court: "", f: ""
    }, variant);
    v.emplois2 = Math.round(v.emplois * .4); v.surface2 = Math.round(v.surface * .6); v.cout2 = Math.round(v.cout * .75);
    v.garde = Math.round(v.effectif * .7); v.licencies = Math.round(v.effectif * .35); v.embauches = R.int(15, 60); v.prix2 = Math.round(v.prix * .75); v.dep2 = Math.round(v.dep * .55);
    if (!variant.du_court && variant.court) v.du_court = /^le /.test(variant.court) ? "du " + variant.court.slice(3) : /^l’/.test(variant.court) ? "de " + variant.court : "de " + variant.court;
    if (!v.le) v.le = v.court;
    const a = fr.actors(R, variant);
    v.entreprise = fill(a.entreprise, v); v.association = fill(a.association, v); v.etranger = fill(a.etranger, v);
    v.media = fill(R.pick(module === "democratie" ? P.medias : P.mediasNat), v);
    v.reseaux = fill(R.pick(module === "democratie" ? P.reseaux : P.reseauxNat), v);
    v.lieu = module === "democratie" ? v.ville : "Frankia";
    v.source = module === "democratie" ? `Mairie de ${v.ville}` : "Gouvernement";
    v.incumbent = module === "democratie" ? `${v.laMaire} ${v.maire}` : "le gouvernement";
    v.de_incumbent = module === "democratie" ? (femMaire ? `de la maire ${v.maire}` : `du maire ${v.maire}`) : "du gouvernement";
    const actors = {
      media: module === "democratie" ? `${v.media}, média local` : `${v.media}, média national`,
      reseaux: `${v.reseaux}, compte viral`,
      entreprises: `${v.entreprise}, ${fill(a.entrepriseRole, v)}`,
      association: `${v.association}, ${fill(a.associationRole, v)}`,
      politique: module === "democratie" ? `${v.opposant}, ${femOpp ? "opposante" : "opposant"} municipal${femOpp ? "e" : ""}` : `${v.opposant}, ${femOpp ? "députée" : "député"} d’opposition`,
      etranger: `${v.etranger}, ${fill(a.etrangerRole, v)}`
    };
    const interests = {
      media: "Faire de l’audience avec des scoops",
      reseaux: "Faire le buzz et gagner des abonnés",
      entreprises: fill(a.entrepriseBut, v),
      association: fill(a.associationBut, v),
      politique: module === "democratie" ? `Prendre la mairie à ${v.maire}` : "Se faire élire en attaquant le gouvernement",
      etranger: fill(a.etrangerBut, v)
    };
    /* Fausses infos : pour chaque pôle et chaque niveau, un ordre tiré au sort, sans répétition d’une manche à l’autre. */
    const orders = {};
    Object.keys(FAKES).forEach(p => { orders[p] = FAKES[p].map(list => R.shuffle(list)); });
    const gen = { b: R.shuffle(GEN_TRUES.b), s: R.shuffle(GEN_TRUES.s), i: R.shuffle(GEN_TRUES.i) };
    const rounds = fr.beats.map((beat, k) => {
      const fakes = {};
      Object.keys(FAKES).forEach(p => {
        const vv = Object.assign({}, v, { but: low(interests[p]) });
        fakes[p] = [0, 1, 2].map(c => { const tpl = orders[p][c][k % orders[p][c].length]; return [fill(tpl[0], vv), fill(tpl[1], vv), tpl[2], fill(tpl[3], vv)]; });
      });
      const trues = beat.v.map(([lv, t, s]) => [lv, fill(t, v), fill(s, v)])
        .concat([0, 1].map(j => { const x = gen.b[(k * 2 + j) % gen.b.length]; return ["b", fill(x[0], v), fill(x[1], v)]; }))
        .concat([0, 1].map(j => { const x = gen.s[(k * 2 + j) % gen.s.length]; return ["s", fill(x[0], v), fill(x[1], v)]; }))
        .concat([0, 1].map(j => { const x = gen.i[(k * 2 + j) % gen.i.length]; return ["i", fill(x[0], v), fill(x[1], v)]; }));
      return { title: fill(beat.t, v), scene: fill(beat.sc, v), headline: fill(beat.h, v), brief: beat.b.map(x => fill(x, v)), fakes, trues };
    });
    return {
      id, module, theme: variant.theme || fr.theme, generated: true,
      title: fill(R.pick(fr.titles), v), resume: fill(fr.resume, v), pitch: fill(fr.pitch, v),
      actors, interests, end: fill(fr.end, v), rounds
    };
  }

  window.DECLIC_GENERATE = generate;
})();
