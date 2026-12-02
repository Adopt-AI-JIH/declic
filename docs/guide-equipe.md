# Guide d'équipe — Travailler ensemble sur Déclic

Ce guide explique comment l'équipe collabore sur `Adopt-AI-JIH/declic`, que vous soyez **membre non-technique** ou **vibecoder** (Claude, Mistral, ChatGPT, Gemini).

---

## 1. Pour les membres non-techniques (sans code, sans Git)

Tout se fait directement sur le site GitHub :

### A. Proposer une idée, un scénario ou signaler un bug
1. Allez dans l'onglet **Issues** du dépôt puis cliquez sur **New issue**.
2. Choisissez le formulaire adapté :
   - **🐛 Signaler un bug**
   - **✨ Proposer une amélioration / fonctionnalité**
   - **🎭 Proposer ou corriger un scénario**
3. Remplissez les champs en français simple (vous pouvez glisser-déposer des captures d'écran).
4. *(Optionnel — automatisation IA)* : ajoutez le label **`ai-pr`** si l'issue est bien cadrée et que vous souhaitez qu'un agent IA propose automatiquement une première Pull Request.

### B. Tester une Pull Request avant mise en ligne (Staging / Preview)
1. Ouvrez la **Pull Request (PR)** proposée.
2. Lisez le résumé « Ce qui change » et « Comment tester ».
3. Cliquez sur le **lien de preview** posté automatiquement en commentaire par le bot *(ex. `https://adopt-ai-jih.github.io/declic/pr-preview/pr-12/` — un QR code est aussi fourni pour tester sur téléphone)*.
4. Jouez et vérifiez les critères attendus.
5. Deux choix :
   - **Des ajustements sont nécessaires** → laissez un commentaire simple dans la PR.
   - **Tout est bon** → cliquez sur **Files changed → Review changes → Approve**. Une fois la PR mergée, le site de production (`https://adopt-ai-jih.github.io/declic/`) se met à jour automatiquement et la preview temporaire est supprimée.

---

## 2. Pour les vibecoders (Claude, Mistral, ChatGPT, Gemini)

### Comment votre LLM connaît les règles du projet
La source de vérité unique est [`AGENTS.md`](../AGENTS.md) (avec [`specs/00-invariants.md`](../specs/00-invariants.md)). Des fichiers relais pointent automatiquement vers `AGENTS.md` :

| Outil | Fichier lu automatiquement |
| :--- | :--- |
| **Claude Code** | `CLAUDE.md` → `AGENTS.md` |
| **Gemini CLI / Antigravity** | `GEMINI.md` + `AGENTS.md` |
| **ChatGPT / Codex / Mistral Vibe** | `AGENTS.md` |
| **GitHub Copilot** | `.github/copilot-instructions.md` → `AGENTS.md` |

### Le workflow SDD en 5 étapes
1. **Partir d'une Issue** (et créer une branche `feat/...`, `fix/...`, ou `scenario/...` depuis `main` — jamais de commit sur `main`).
2. **Spec avant code (si nouvelle feature majeure)** : copier `specs/_template.md` vers `specs/<num>-<slug>.md` et faire valider le comportement attendu avant d'implémenter. *(Pour un petit bug ou un scénario standard, l'Issue suffit.)*
3. **Coder de manière chirurgicale** en respectant `specs/00-invariants.md` (zéro build, zéro dépendance, chemins relatifs).
4. **Lancer le harness de validation obligatoire :**
   ```bash
   node scripts/validate.mjs
   ```
   Il doit afficher `✅ Tous les contrôles sont passés`.
5. **Ouvrir une Pull Request** liée à l'Issue (`Closes #<numéro>`), attendre le lien de preview posté en commentaire, vérifier visuellement et demander une review.

### Prompt prêt à copier-coller (ChatGPT web, Claude.ai, Le Chat Mistral, Gemini web)
Si vous utilisez une interface web qui ne lit pas automatiquement les fichiers du dépôt, commencez votre conversation par :

> Lis d'abord `AGENTS.md` et `specs/00-invariants.md` du dépôt `Adopt-AI-JIH/declic`.
> Nous travaillons en méthode SDD sur l'issue #<NUMÉRO> : [coller le contenu de l'issue].
> 1. Propose d'abord un plan court (ou une fiche spec basée sur `specs/_template.md`) et attends mon OK avant d'écrire du code.
> 2. N'introduis aucune dépendance ni étape de build, garde des chemins relatifs, et fais des modifications chirurgicales dans `index.html`.
> 3. Assure-toi que toutes les règles de `scripts/validate.mjs` et `checkScenarios()` sont respectées.

---

## 3. Automatisation Issue → PR (label `ai-pr`)

Quand un membre de l'équipe ajoute le label **`ai-pr`** sur une Issue (ou lance le workflow **Agent IA — Issue vers PR** manuellement dans l'onglet **Actions**) :
1. GitHub Actions vérifie que la personne est bien membre du dépôt *(sécurité dépôt public)*.
2. L'agent IA configuré (**Claude** si `ANTHROPIC_API_KEY` est défini, sinon **Gemini** si `GEMINI_API_KEY` est défini) lit `AGENTS.md`, `specs/00-invariants.md` et l'Issue.
3. Il implémente la demande sur une branche `ai/issue-<N>`, exécute `node scripts/validate.mjs`, pousse la branche et ouvre une Pull Request prête pour la review.

---

## 4. Configuration GitHub à activer une fois (Admin)

Après le merge de la PR mettant en place cette méthodologie sur `main`, un administrateur du dépôt doit activer **3 réglages** (une seule fois) :

### Étape 1 — Labels, Ruleset `main` et GitHub Pages
Exécutez le script automatisé (nécessite `gh` connecté en admin) :
```bash
bash scripts/setup-github.sh
```
*(Ou faites-le manuellement dans **Settings** :)*
1. **Settings → Actions → General → Workflow permissions** : sélectionner **Read and write permissions** et cocher **Allow GitHub Actions to create and approve pull requests**.
2. **Actions → Pages (Production & PR Previews) → Run workflow** sur `main` (crée la branche `gh-pages`).
3. **Settings → Pages → Build and deployment** : Source = **Deploy from a branch**, Branch = **`gh-pages`** / `/ (root)`.
4. **Settings → Rules → Rulesets** : protéger `main` (PR obligatoire, au moins **1 approbation**, status check obligatoire `Harness SDD (checkScenarios + smoke tests)`, suppression des pushs directs).

### Étape 2 — Activer l'agent IA Issue → PR (optionnel)
Dans **Settings → Secrets and variables → Actions → New repository secret**, ajouter **au moins une** des deux clés API :
- `ANTHROPIC_API_KEY` *(pour Claude Code)* **ou**
- `GEMINI_API_KEY` *(pour Gemini CLI — clé gratuite possible sur Google AI Studio)*

*(Optionnel mais recommandé pour que les PR ouvertes par le bot déclenchent automatiquement le lien de preview :)*
- Ajouter un Personal Access Token (fine-grained, droits `Contents: Read & Write`, `Issues: Read & Write`, `Pull requests: Read & Write` sur ce dépôt uniquement) dans le secret **`BOT_GITHUB_TOKEN`**.
