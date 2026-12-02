# Déclic · Ministère de la Vérité

Serious game contre la désinformation. Projet AdoptAI 2026, défi « Disinformation & Democratic Sovereignty » : un kit pour la population, du lycée à l'EHPAD.

**▶ Jouer :** https://oveurlamenace.github.io/declic/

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

Scénarios jouables aujourd'hui : *L'affaire des Hautes-Brumes* (parc éolien, Démocratie nationale).

## Règles en bref

- Chaque pôle commence avec 10 Confiance et 0 Intérêt.
- Le désinformateur change à chaque manche et reste secret. Il a 3 fausses infos (crédible +3, douteuse +5, invraisemblable +8) et 2 vraies (+1). Il ne vote pas.
- Les autres pôles ont 5 vraies infos (+1 ou +2).
- Bien démasquer la fausse info et son auteur rapporte de la Confiance. Accuser à tort en coûte. On peut aussi déclarer « toutes vraies ».
- À 0 Confiance, un pôle est discrédité et ne joue plus. Après 5 manches, le pôle encore en jeu avec le plus d'Intérêt gagne.

## Contribuer

Tout le jeu tient dans `index.html` : HTML, CSS et JavaScript, sans dépendance ni étape de build.

- **Depuis le navigateur :** ouvrez `index.html` sur GitHub, cliquez sur le crayon, modifiez, puis « Commit changes ». Le site se met à jour en une à deux minutes.
- **En local :** clonez le dépôt, puis ouvrez `index.html` dans un navigateur.

Dans le code :

- `SCENARIO` contient un scénario : contexte de chaque manche, fausses infos du désinformateur et vraies infos d'ORACLE.
- `MORE_FAKES` contient les fausses infos des autres pôles.
- `MODULES` liste les modules, les thématiques et les idées de scénarios.
- `DELIB_SECONDS` est la durée de délibération : 30 s en test, 180 s en vraie partie.

Pour ne pas se marcher dessus : prévenez l'équipe avant de modifier une grosse partie, ou travaillez sur une branche et ouvrez une pull request.

## Documentation

- [Fiche synthèse](docs/fiche-synthese.md) : le concept, les rôles, le déroulement d'une manche, le barème et les points à trancher en groupe.
