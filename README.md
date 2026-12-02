# Déclic · Ministère de la Vérité

Serious game contre la désinformation. Projet AdoptAI 2026, défi « Disinformation & Democratic Sovereignty » : un kit pour la population, du lycée à l'EHPAD.

**▶ Jouer :** https://adopt-ai-jih.github.io/declic/

## Le principe

En République de Frankia, ORACLE, l'IA officielle d'information, publie les nouvelles sur la Table de flux. Elle se dit neutre. Mais à chaque manche, l'un des cinq pôles d'influence (Journaux, Réseaux sociaux, Entreprises, Puissance étrangère, Politique) lui glisse en secret une fausse information qui sert son intérêt.

Les joueurs délibèrent, puis votent : quelle info est fausse, quelle technique de manipulation elle utilise, et quel pôle l'a injectée.

> Face à chaque info : suis-je manipulé ? Si oui, pourquoi ?

**Objectif pédagogique :** reconnaître les mécanismes de la désinformation, et comprendre qu'une IA n'est pas neutre : elle peut être nourrie par des lobbies.

## Deux formats, deux modules

- **Jeu virtuel :** la version web, jouable contre des bots.
- **Jeu physique :** un kit PDF à imprimer (à venir).

Le joueur choisit un module. L'IA tire ensuite au sort une thématique et un scénario, sans l'annoncer.

| Module | Thématiques |
| --- | --- |
| Démocratie nationale (le quotidien, la proximité) | Affaires publiques locales, politique locale, entreprises locales, faits divers |
| Souveraineté nationale (Frankia face au monde) | Ingérence étrangère, géopolitique, guerre économique, guerre, Europa, IA, cyberattaque |

Scénarios jouables aujourd'hui (un par thématique, 11 au total) :

| Module | Thématique | Scénario | Fichier |
| --- | --- | --- | --- |
| Démocratie nationale | Affaires publiques locales | L'affaire des Hautes-Brumes (parc éolien) | dans `index.html` |
| Démocratie nationale | Politique locale | L'école de Valbrune | `scenarios/ecole-valbrune.js` |
| Démocratie nationale | Entreprises locales | Le plan social de Méridia | `scenarios/usine-meridia.js` |
| Démocratie nationale | Faits divers | Les poissons de l'Orsanne | `scenarios/riviere-orsanne.js` |
| Souveraineté nationale | Ingérence étrangère | Les 4 000 faux comptes | `scenarios/faux-comptes.js` |
| Souveraineté nationale | Géopolitique | La crise du détroit de Varn | `scenarios/crise-gazovie.js` |
| Souveraineté nationale | Guerre économique | L'affaire Lumio | `scenarios/rachat-lumio.js` |
| Souveraineté nationale | Guerre | La guerre de Varnie | `scenarios/crise-varnie.js` |
| Souveraineté nationale | Europa | La directive des champs | `scenarios/directive-europa.js` |
| Souveraineté nationale | IA | Le deepfake du ministre | `scenarios/deepfake-ministre.js` |
| Souveraineté nationale | Cyberattaque | Le CHU en otage | `scenarios/hopitaux-rancon.js` |

## Règles en bref

- Chaque pôle commence avec 10 Confiance et 0 Intérêt.
- Le désinformateur change à chaque manche et reste secret. Il a 3 fausses infos (crédible +3, douteuse +5, invraisemblable +8) et 2 vraies (+1). Il ne vote pas.
- Les autres pôles ont 5 vraies infos (+1 ou +2).
- Bien démasquer la fausse info et son auteur rapporte de la Confiance. Accuser à tort en coûte. On peut aussi déclarer « toutes vraies ».
- À 0 Confiance, un pôle est discrédité et ne joue plus. Après 5 manches, le pôle encore en jeu avec le plus d'Intérêt gagne.

## Contribuer

Le moteur du jeu tient dans `index.html` (HTML, CSS et JavaScript, sans dépendance ni étape de build). Les scénarios sont dans `scenarios/`, un fichier par affaire.

**Méthode de travail de l'équipe (SDD + Pull Requests + Previews) :**
- **Signaler un bug, proposer une idée ou un scénario (sans coder) :** ouvrez une [Issue](https://github.com/Adopt-AI-JIH/declic/issues/new/choose) grâce aux formulaires guidés.
- **Modifier le jeu ou ajouter un scénario :** travaillez sur une branche dédiée, vérifiez vos changements avec `node scripts/validate.mjs`, puis ouvrez une **Pull Request**. Un lien de **preview (staging)** est généré automatiquement dans les commentaires de la PR pour tester avant le merge sur `main`.
- **Travailler avec une IA (Claude, Mistral, ChatGPT, Gemini…) :** les règles complètes sont dans [`AGENTS.md`](AGENTS.md) et [`specs/00-invariants.md`](specs/00-invariants.md).

Dans le code :

- `MODULES` liste les modules, les thématiques et les idées de scénarios.
- `DELIB_SECONDS` est la durée de délibération : 30 s en test, 180 s en vraie partie.
- `EXTRA_SCENES` contient les scènes illustrées réutilisables (mairie, école, usine, rivière, écrans, carte, parlement, champs, télé, hôpital, alerte, frontière).

### Écrire un nouveau scénario

1. Créez une branche (`git checkout -b scenario/mon-scenario`).
2. Copiez un fichier de `scenarios/` et renommez-le.
3. Changez `id`, `module`, `theme` (un identifiant de `MODULES`), le titre, le pitch, les 5 acteurs et leurs 5 intérêts.
4. Pour chacune des 5 manches, écrivez :
   - un titre, une scène (`"usine:TEXTE DU PANNEAU"`), un titre d'annonce et 3 paragraphes de contexte ;
   - pour chaque pôle, 3 fausses infos qui servent son intérêt, de la plus crédible à la moins crédible : `[texte, source, "techniques", pourquoi c'est faux]` ;
   - 9 vraies infos : `[niveau, texte, source]`, avec le niveau `b` (banale), `s` (surprenante) ou `i` (invraisemblable mais vraie).
5. Ajoutez une ligne `<script src="scenarios/mon-fichier.js"></script>` dans `index.html`, à côté des autres.
6. Lancez `node scripts/validate.mjs` (qui exécute automatiquement `checkScenarios()` et les smoke tests) et vérifiez que tout est `✅`.
7. Ouvrez une Pull Request et testez le lien de preview généré automatiquement.

Les techniques possibles sont `emotion`, `urgence`, `autorite`, `consensus`, `polarisation` et `dilemme`.

## Documentation

- [Guide d'équipe](docs/guide-equipe.md) : mode d'emploi pour les membres non-techniques, les vibecoders multi-LLM et l'automatisation GitHub.
- [Règles agents IA (`AGENTS.md`)](AGENTS.md) : harness lu par Claude, Mistral, ChatGPT et Gemini.
- [Invariants du projet (`specs/00-invariants.md`)](specs/00-invariants.md) : règles produit, pédagogiques et techniques intouchables.
- [Fiche synthèse](docs/fiche-synthese.md) : le concept, les rôles, le déroulement d'une manche, le barème et les points à trancher en groupe.
- [Mesure d'impact V1 (LaTeX + stats)](docs/evaluation/mesure-impact-v1.tex) : protocole croisé A/B, questionnaires 12 items + question ouverte, grille de codage double-évaluateur, modèle CSV et script `scripts/impact-stats.mjs`.
