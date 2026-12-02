# Spec — V1 Questionnaires et protocole de mesure d'impact

- **Issue GitHub :** `#3`
- **Statut :** `Validée`
- **Auteur(s) :** Équipe Déclic

## 1. Contexte et objectif

Fournir un kit d'évaluation V1 rigoureux, léger (~5 minutes, adaptable à l'oral en EHPAD) et présentable devant un jury (critère « qualité d'exécution ») pour mesurer les premiers signaux d'impact pédagogique de Déclic sur :
1. la reconnaissance des 6 techniques de manipulation,
2. le discernement vrai / faux (sans confondre amélioration et simple méfiance généralisée),
3. le réflexe durable (*« Suis-je manipulé ? Qui y gagne ? »*) sur des sujets de transfert hors éoliennes.

## 2. Livrables attendus

1. **Document LaTeX prêt à compiler (`docs/evaluation/mesure-impact-v1.tex`)** contenant :
   - Le protocole complet (plan croisé randomisé A → B / B → A, mention du futur quiz C à J+15 / J+60, consignes papier et oral EHPAD, limites assumées).
   - Les **2 questionnaires équivalents A et B** (12 items chacun : 7 vrais dont 3 surprenants/choquants mais exacts, 5 faux couvrant les 6 techniques, hors éoliennes, inspirés de mécanismes VIGINUM / EUvsDisinfo) + **question ouverte WhatsApp**.
   - Le corrigé animateur et la table d'équivalence A/B.
   - La **grille de codage double-évaluateur** de la question ouverte (4 critères, exemples d'ancrage, accord inter-juges).
   - Les formules et le tableau LaTeX de synthèse des indicateurs statistiques.
2. **Modèles CSV compatibles Excel / LibreOffice** :
   - `docs/evaluation/modele-donnees-pilote.csv` (vierge, prêt pour la saisie pilote).
   - `docs/evaluation/exemple-donnees-pilote.csv` (16 participants fictifs pour tester le script).
3. **Script d'analyse statistique zéro-dépendance (`scripts/impact-stats.mjs`)** :
   - Calcule taux de vrais jugés vrais, taux de faux jugés faux, biais de méfiance ($c$), discernement ($d'$ corrigé Hautus), AUC ROC, écart de notes (Vrai − Faux), score réflexe + accord inter-juges ($\kappa$ de Cohen), contrôle d'équivalence A vs B au pré-test, test apparié pré vs post ($t$ apparié et Wilcoxon signé) et taille d'effet ($d_z$).
   - Option `--latex` générant directement le tableau de résultats LaTeX.

## 3. Hors périmètre

- Aucune modification du moteur du jeu (`index.html`) ni des scénarios (`scenarios/*.js`).
- Le quiz C (mesures différées J+15 / J+60) et le protocole avec groupe témoin relèvent d'une V2.

## 4. Critères d'acceptation

- [ ] `docs/evaluation/mesure-impact-v1.tex` est un document LaTeX autonome, syntaxiquement valide et compilable (Overleaf / TeX Live).
- [ ] Les versions A et B contiennent chacune exactement 12 items (7 vrais dont 3 surprenants, 5 faux couvrant les 6 techniques, aucun item sur les éoliennes) + 1 question ouverte.
- [ ] `node scripts/impact-stats.mjs docs/evaluation/exemple-donnees-pilote.csv` et `--latex` s'exécutent sans erreur et produisent des indicateurs cohérents.
- [ ] `node scripts/validate.mjs` passe sans erreur (`✅`).
