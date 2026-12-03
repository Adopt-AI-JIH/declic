# Direction artistique des illustrations de contexte

> **Depuis la spec 04**, l'image de chaque manche est une **image comics** (voir la section 9). Le jeu l'affiche si le fichier `assets/scenes/<type>.webp` existe. Sinon, il affiche l'illustration SVG décrite ci-dessous, qui sert donc de secours.

Les illustrations qui ouvrent chaque manche sont générées en SVG par `js/illustrations.js`, sans aucune image externe. Elles suivent un style d'**illustration éditoriale en ligne claire** : celui des dessins de presse et des couvertures de magazine, avec des aplats, un trait fin, peu de couleurs et une lumière très travaillée.

Ce document fixe les règles du style. Toute nouvelle scène, ou toute retouche, doit les respecter.

## 1. Le trait

- **Ligne claire :** un contour fin, régulier, sans variation d'épaisseur (1,1 px pour une image de 640 px de large).
- **Couleur du trait :** une encre bleu-noir (`#1b2a33`), jamais du noir pur.
- **Ce qui a un contour :** les plans proches (personnages, mobilier, véhicules, bâtiments du premier plan, panneaux).
- **Ce qui n'a pas de contour :** le ciel, les nuages et les lointains (silhouettes de ville, collines, rangées d'arbres au loin).
- **Détails :** de rares traits intérieurs (un pli de manche, un meneau de fenêtre, le pli d'une jupe). Pas de hachures.

## 2. La couleur

- **Une ambiance par image :** une famille de couleurs dominante, plus **un seul accent** saturé (orange, corail ou rouge).
- **Au plus 7 teintes principales** par image.
- **Perspective atmosphérique :** plus un plan est loin, plus il est clair et désaturé. Plus il est proche, plus il est sombre et contrasté.

| Ambiance | Utilisée pour | Dominante | Accent |
| --- | --- | --- | --- |
| `jour` | extérieurs, places, campagne | ciel vert d'eau, feuillages vert profond, villes corail et saumon | orange corail |
| `bureau` | intérieurs de travail, usine, rue | ciel cyan pâle, structure bleu-vert, immeubles ocre et brique | orange vif |
| `soir` | salons, salles de réunion | bleus profonds, horizon orangé à travers les fenêtres | lampe chaude |
| `orage` | tempête, mer agitée | gris-vert, mer sombre, écume claire | ciré jaune |
| `alerte` | cyberattaque, salle de crise de nuit | bleu nuit | rouge alarme |
| `poussiere` | frontière, paysages secs | sable, ocres, montagnes beiges | rouge brique |

## 3. La lumière et les volumes

- **Aplats** avec **un seul ton d'ombre** (la face d'un immeuble à l'ombre, le revers d'un nuage).
- **Dégradés réservés** au ciel, aux sols et aux halos de lumière (lampe, écran, téléphone).
- **Taches de lumière géométriques :** la lumière d'une fenêtre se pose au sol en parallélogramme clair.
- **Reflets :** un sol brillant reflète les personnages, inversés et très transparents.
- **Fenêtres allumées** en jaune chaud, réparties au hasard (environ 1 sur 10 le jour, 1 sur 3 la nuit).

## 4. La matière

- **Grain fin** sur toute l'image, plus visible dans les grands aplats (rendu « risographie »).
- **Léger vignettage** qui assombrit les bords.

## 5. Les personnages

- **Proportions réalistes :** environ 7 à 7,5 têtes, jambes longues, silhouettes élancées.
- **Vus de profil** (ou de dos dans une foule).
- **Visage minimal :** un point pour l'œil, le nez dessiné par le contour du profil. Pas de bouche, pas de sourcils.
- **Cheveux** en une seule masse de couleur (court, chignon, queue de cheval, long, bouclé), ou un couvre-chef (béret, casque, casquette, capuche).
- **Vêtements en aplats :** un haut, un bas (pantalon droit, pantalon large, jupe midi, short), des chaussures foncées. Les membres sont effilés : larges à l'épaule et à la hanche, fins au poignet et à la cheville.
- **Poses naturelles :** marcher, regarder son téléphone, prendre des notes, montrer du doigt, porter un sac ou une valise, être assis.
- **Diversité** de couleurs de peau, d'âges et de styles dans chaque foule.
- **Taille dans le cadre :** environ un quart à un tiers de la hauteur de l'image.

## 6. La composition

- **Cinématographique :** horizon bas, beaucoup de ciel, de grands nuages plats aux bords arrondis, quelques oiseaux.
- **Un premier plan qui cadre :** des branches et des feuillages qui descendent des coins hauts, une grille, un montant de fenêtre, un plafond.
- **Trois plans lisibles :** le décor lointain (silhouettes de ville), le décor moyen (le bâtiment de la scène), puis les personnages.
- **Architecture détaillée :** grilles de fenêtres régulières, corniches, châteaux d'eau sur les toits.
- **Texte dans l'image :** uniquement des enseignes, panneaux, bannières ou écrans intégrés au décor, en capitales simples. Jamais de bulles de bande dessinée.

## 7. Les scènes disponibles

Un scénario choisit une scène avec `scene: "type:TEXTE"`. Le texte, facultatif, s'affiche sur le panneau ou l'enseigne de la scène.

| Type | Décor | Paramètres |
| --- | --- | --- |
| `annonce` | promenade en bord de mer, projet éolien au large | texte du panneau |
| `inauguration` | éoliennes qui tournent, fanions, foule de dos | aucun |
| `tempete` | mer agitée, pluie, pale arrachée, témoin sur le quai | aucun |
| `reunion` | salle municipale au crépuscule, estrade, public | texte de la bannière |
| `campagne` | mur d'affiches électorales, bureau de vote | `NOM1:slogan1:NOM2:slogan2` |
| `mairie` | place, façade d'hôtel de ville, platanes | texte du fronton |
| `ecole` | école en brique, grille, parent et enfants | texte du panneau |
| `usine` | halle en sheds, cheminées, grillage, ouvriers | texte de l'enseigne |
| `riviere` | berge, roseaux, poissons morts, pêcheur | texte du panneau |
| `ecrans` | salon de nuit, ville allumée, portable | texte affiché à l'écran |
| `carte` | salle de crise, carte murale de deux pays | `PAYS1:PAYS2` |
| `parlement` | colonnade, coupole, drapeaux | texte du fronton |
| `champs` | champs en perspective, tracteur (trois si le texte contient « MANIF ») | texte du panneau |
| `tv` | salon du soir, journal télévisé | texte du bandeau |
| `hopital` | façade d'hôpital, croix, ambulance | texte de l'enseigne |
| `alerte` | salle sombre, écran géant rouge, cadenas | texte de l'écran |
| `frontiere` | route, poste-frontière, familles avec valises | texte du panneau |

Un type inconnu affiche une rue de ville par défaut (`ville`).

## 8. Ajouter ou retoucher une scène

1. Toutes les briques de dessin sont dans `js/illustrations.js` :
   - décor : `sky`, `cloud`, `canopy`, `foliageFrame`, `tree`, `water`, `railing`, `pavement` ;
   - architecture : `building`, `skyline`, `houses`, `bigWindow`, `sign`, `turbine` ;
   - personnages : `figure`, `someone`, `backFigure`, `crowdBack` ;
   - véhicules et objets : `tractor`, `ambulance`, `lamp`.
2. Ajoutez une fonction dans `SCENES` et, si besoin, son ambiance dans `AMBIANCE`.
3. Pour vérifier une scène, ouvrez le jeu puis tapez dans la console du navigateur :
   `document.getElementById("app").innerHTML = '<div class="scene">' + sceneSVG("usine:TEST") + '</div>'`
4. Relisez-la en la comparant aux règles ci-dessus (trait, palette, accent unique, grain, composition), puis lancez `node scripts/validate.mjs`.

## 9. Images comics (spec 04)

La direction artistique des écrans de jeu remplace l'illustration SVG par une **image comics** : une seule image par type de scène, réutilisée par toutes les manches de ce type. Le scénario aléatoire est couvert lui aussi.

### Fichiers attendus

Chaque image se dépose dans `assets/scenes/`, avec pour nom exact le type de scène suivi de `.webp`. Il n'y a rien d'autre à modifier : le jeu la trouve tout seul.

| Fichier | Scène à dessiner |
| --- | --- |
| `annonce.webp` | promenade en bord de mer, projet d'éoliennes au large |
| `inauguration.webp` | éoliennes qui tournent, fanions, foule de dos |
| `tempete.webp` | mer déchaînée, pluie, pale d'éolienne arrachée, témoin sur le quai |
| `reunion.webp` | salle municipale au crépuscule, estrade, public agité |
| `campagne.webp` | mur d'affiches électorales (sans texte lisible), bureau de vote |
| `mairie.webp` | place, façade d'hôtel de ville, platanes |
| `ecole.webp` | école en brique, grille, parents et enfants |
| `usine.webp` | usine à toits en dents de scie, cheminées, grillage, ouvriers |
| `riviere.webp` | berge, roseaux, poissons morts, pêcheur |
| `ecrans.webp` | salon de nuit, ville allumée, téléphone qui brille |
| `carte.webp` | salle de crise, grande carte murale de deux pays |
| `parlement.webp` | colonnade, coupole, drapeaux |
| `champs.webp` | champs en perspective, tracteurs |
| `tv.webp` | salon du soir, journal télévisé à l'écran |
| `hopital.webp` | façade d'hôpital, ambulance |
| `alerte.webp` | salle informatique sombre, écran géant rouge, cadenas |
| `frontiere.webp` | route, poste-frontière, familles avec valises |
| `ville.webp` | rue de ville (scène par défaut) |

### Image de référence

![Référence du style comics : incendie de voitures, pompiers](images/reference-comics.webp)

`docs/images/reference-comics.webp` est **la référence obligatoire** : toutes les images doivent avoir l'air de sortir de la même série. Dans un générateur qui l'accepte (Midjourney `--sref`, Gemini, ChatGPT, Firefly…), joignez-la comme **image de style** à chaque génération.

Ce qui fait ce style :
- **Une scène quasi photo-réaliste, redessinée en comics :** proportions, perspective et objets réels (voitures, uniformes, bâtiments), mais retracés à l'encre.
- **Encrage noir irrégulier :** contours appuyés autour des personnages et des objets, et des hachures dans les ombres.
- **Trame de points (benday)** visible dans les zones claires et dans le ciel.
- **Palette très contrastée :** un foyer chaud (orange, rouge, jaune) contre des ombres bleu nuit et gris acier. Un seul accent fluo, comme le casque jaune.
- **Lumière dramatique :** contre-jour, braises, fumée, reflets sur les carrosseries.
- **Cadrage cinéma :** personnages au premier plan, de dos ou de trois quarts, l'événement au fond. Les bords de l'image sont un peu assombris.

### Règles du style

- **Comics encré, comme la référence :** contours noirs, trame de points (benday), couleurs saturées.
- **Lumière dramatique :** contre-jours, flammes, néons, gyrophares.
- **Aucun texte dans l'image :** ni enseigne lisible, ni bulle, ni bandeau, ni logo. Le jeu affiche déjà le titre et le contexte à côté.
- **Personnages crédibles et variés** en âge, en couleur de peau et en style. Pas de visage de personne réelle, pas de marque réelle.
- **Format :**
  - paysage 4:3, environ 1200 × 900 px ;
  - WebP de moins de 250 Ko ;
  - le sujet principal au centre, car l'image peut être recadrée légèrement.

### Prompt type (générateur d'images)

À utiliser **avec l'image de référence jointe comme image de style** :

> Dans exactement le même style que l'image de référence : scène quasi photo-réaliste redessinée en comics, encrage noir appuyé, hachures dans les ombres, trame de points benday visible, palette très contrastée (foyer de lumière chaude orange et rouge contre des ombres bleu nuit et gris acier), lumière dramatique, bords légèrement assombris. Scène : *[description de la ligne du tableau]*, dans une ville européenne fictive d'aujourd'hui. Cadrage cinéma, plan large, personnages au premier plan de dos ou de trois quarts. **Aucun texte, aucune lettre, aucun chiffre, aucun panneau lisible, aucune bulle, aucun logo.** Format paysage 4:3.

Pour Midjourney, ajoutez à la fin : `--sref <lien de l'image de référence> --ar 4:3 --no text, letters, logo, watermark`.

Avant de déposer une image, vérifiez qu'aucune lettre n'y apparaît : les générateurs en ajoutent souvent sur les panneaux. Ouvrez ensuite le jeu et lancez une manche de cette scène.
