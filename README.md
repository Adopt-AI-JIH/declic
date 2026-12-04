# Déclic · Ministère de la Vérité

Serious game contre la désinformation. Projet AdoptAI 2026, défi « Disinformation & Democratic Sovereignty » : un kit pour la population, du lycée à l'EHPAD.

**▶ Jouer :** https://adopt-ai-jih.github.io/declic/

## Le principe

En République de Frankia, ORACLE, l'IA officielle d'information, publie les nouvelles sur la Table de flux. Elle se dit neutre. Mais à chaque manche, l'un des six pôles d'influence (Média, Réseaux sociaux, Entreprises, Association, Politique, Puissance étrangère) lui glisse en secret une fausse information qui sert son intérêt.

Les joueurs délibèrent, puis votent : quelle info est fausse, quelle technique de manipulation elle utilise, et quel pôle l'a injectée.

> Face à chaque info : suis-je manipulé ? Si oui, pourquoi ?

**Objectif pédagogique :** reconnaître les mécanismes de la désinformation, et comprendre qu'une IA n'est pas neutre : elle peut être nourrie par des lobbies.

## Deux formats, deux modules

- **Jeu virtuel :** la version web, jouable contre des bots.
- **Jeu physique :** un kit PDF à imprimer (à venir).

Le joueur choisit un module, puis un des 8 scénarios du module (un bouton avec titre et court descriptif), ou le bouton **« Scénario aléatoire »**, qui invente une affaire inédite à chaque partie (`js/generateur.js`, sans IA ni serveur).

| Module | Thématiques |
| --- | --- |
| Démocratie nationale (le quotidien, la proximité) | Affaires publiques locales, politique locale, entreprises locales, faits divers |
| Souveraineté nationale (Frankia face au monde) | Ingérence étrangère, géopolitique, guerre économique, guerre, Europa, IA, cyberattaque |

Scénarios prédéfinis (8 par module, 16 au total) :

| Module | Thématique | Scénario | Fichier |
| --- | --- | --- | --- |
| Démocratie nationale | Affaires publiques locales | L'affaire des Hautes-Brumes (parc éolien) | `scenarios/hautes-brumes.js` |
| Démocratie nationale | Affaires publiques locales | Les comptes de Belcourt | `scenarios/comptes-belcourt.js` |
| Démocratie nationale | Politique locale | L'école de Valbrune | `scenarios/ecole-valbrune.js` |
| Démocratie nationale | Politique locale | La rocade de Montclair | `scenarios/rocade-montclair.js` |
| Démocratie nationale | Entreprises locales | Le plan social de Méridia | `scenarios/usine-meridia.js` |
| Démocratie nationale | Entreprises locales | La cantine de Ravel | `scenarios/cantine-ravel.js` |
| Démocratie nationale | Faits divers | Les poissons de l'Orsanne | `scenarios/riviere-orsanne.js` |
| Démocratie nationale | Faits divers | L'incendie de Port-Sablé | `scenarios/incendie-port-sable.js` |
| Souveraineté nationale | Ingérence étrangère | Les 4 000 faux comptes | `scenarios/faux-comptes.js` |
| Souveraineté nationale | Géopolitique | La crise du détroit de Varn | `scenarios/crise-gazovie.js` |
| Souveraineté nationale | Guerre économique | L'affaire Lumio | `scenarios/rachat-lumio.js` |
| Souveraineté nationale | Guerre économique | La pénurie de Fébrilex | `scenarios/penurie-febrilex.js` |
| Souveraineté nationale | Guerre | La guerre de Varnie | `scenarios/crise-varnie.js` |
| Souveraineté nationale | Europa | La directive des champs | `scenarios/directive-europa.js` |
| Souveraineté nationale | IA | Le deepfake du ministre | `scenarios/deepfake-ministre.js` |
| Souveraineté nationale | Cyberattaque | Le CHU en otage | `scenarios/hopitaux-rancon.js` |

## Règles en bref

- 6 pôles : Média, Réseaux sociaux, Entreprises, Association, Politique, Puissance étrangère. Chaque pôle commence avec 10 Confiance et 0 Intérêt.
- Le désinformateur change à chaque manche et reste secret (avec 6 pôles et 5 manches, un pôle ne l'est pas de la partie). Il a 3 fausses infos (crédible +3, douteuse +5, invraisemblable +8) et 2 vraies (+1). Il ne vote pas.
- Les autres pôles ont 5 vraies infos (+1 ou +2).
- Bien démasquer la fausse info et son auteur rapporte de la Confiance. Accuser à tort en coûte. On peut aussi déclarer « toutes vraies ».
- Cartes de référence : chaque scénario a 5 faits vérifiés, face cachée. Sur toute la partie, on en retourne 3 au plus, choisies d’après leur titre. Aucune n’est fausse, mais certaines ne servent à rien.
- À 0 Confiance, un pôle est discrédité et ne joue plus. Après 5 manches, le pôle encore en jeu avec le plus d'Intérêt gagne.

## Contribuer

Le moteur du jeu tient dans `index.html` (HTML, CSS et JavaScript, sans dépendance ni étape de build). Les scénarios sont dans `scenarios/`, un fichier par affaire.

**Méthode de travail de l'équipe (SDD + Pull Requests + Previews) :**
- **Signaler un bug, proposer une idée ou un scénario (sans coder) :** ouvrez une [Issue](https://github.com/Adopt-AI-JIH/declic/issues/new/choose) grâce aux formulaires guidés.
- **Modifier le jeu ou ajouter un scénario :** travaillez sur une branche dédiée, vérifiez vos changements avec `node scripts/validate.mjs`, puis ouvrez une **Pull Request**. Un lien de **preview (staging)** est généré automatiquement dans les commentaires de la PR pour tester avant le merge sur `main`.
- **Travailler avec une IA (Claude, Mistral, ChatGPT, Gemini…) :** les règles complètes sont dans [`AGENTS.md`](AGENTS.md) et [`specs/00-invariants.md`](specs/00-invariants.md).

Dans le code :

- `MODULES` liste les modules, les thématiques et les idées de scénarios.
- `DELIB_SECONDS` est la durée de délibération : 180 s (3 minutes). Contre l'IA, le joueur peut voter avant la fin : son vote clôt la manche (spec 05). `CHAT_SECONDS` règle la durée pendant laquelle les bots débattent (60 s).
- Les images de contexte sont des images comics sans texte, une par type de scène, dans `assets/scenes/<type>.webp`. Tant qu'une image manque, `js/illustrations.js` dessine à la place la scène SVG (style dessin de presse). Règles du style et prompt type : [docs/direction-artistique.md](docs/direction-artistique.md).

### Écrire un nouveau scénario

1. Créez une branche (`git checkout -b scenario/mon-scenario`).
2. Copiez un fichier de `scenarios/` et renommez-le.
3. Changez `id`, `module`, `theme` (un identifiant de `MODULES`), le titre, le court descriptif `resume` (affiché sur le bouton), le pitch, les 6 acteurs et leurs 6 intérêts.
4. Pour chacune des 5 manches, écrivez :
   - un titre, une scène (`"usine:TEXTE DU PANNEAU"`), un titre d'annonce et 3 paragraphes de contexte ;
   - pour chaque pôle, 3 fausses infos qui servent son intérêt, de la plus crédible à la moins crédible : `[texte, source, "techniques", pourquoi c'est faux]` ;
   - 9 vraies infos : `[niveau, texte, source]`, avec le niveau `b` (banale), `s` (surprenante) ou `i` (invraisemblable mais vraie).
5. Écrivez 5 cartes de référence `refs: [[titre, fait vérifié], …]` (spec 07) : des faits vrais du scénario, dont certains aident à démasquer les fausses infos et d’autres ne servent à rien. Le titre doit donner envie sans dire si la carte est utile.
6. Ajoutez une ligne `<script src="scenarios/mon-fichier.js"></script>` dans `index.html`, à côté des autres.
7. Lancez `node scripts/validate.mjs` (qui exécute automatiquement `checkScenarios()` et les smoke tests) et vérifiez que tout est `✅`.
7. Ouvrez une Pull Request et testez le lien de preview généré automatiquement.

Les techniques possibles sont `emotion`, `urgence`, `autorite`, `consensus`, `polarisation` et `dilemme`.

## Documentation

- [Guide d'équipe](docs/guide-equipe.md) : mode d'emploi pour les membres non-techniques, les vibecoders multi-LLM et l'automatisation GitHub.
- [Règles agents IA (`AGENTS.md`)](AGENTS.md) : harness lu par Claude, Mistral, ChatGPT et Gemini.
- [Invariants du projet (`specs/00-invariants.md`)](specs/00-invariants.md) : règles produit, pédagogiques et techniques intouchables.
- [Fiche synthèse](docs/fiche-synthese.md) : le concept, les rôles, le déroulement d'une manche, le barème et les points à trancher en groupe.
