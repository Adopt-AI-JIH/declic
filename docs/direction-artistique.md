# Direction artistique des illustrations de contexte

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
