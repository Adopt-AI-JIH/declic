#!/usr/bin/env bash
# Script de configuration one-shot du dépôt GitHub Adopt-AI-JIH/declic.
# À exécuter UNE FOIS après le merge de la PR de méthodologie sur main,
# avec un compte administrateur connecté à `gh`.

set -euo pipefail

REPO="${1:-Adopt-AI-JIH/declic}"

echo "🔧 Configuration du dépôt ${REPO}..."

# 1. Créer / mettre à jour les labels de la méthodologie
echo "🏷️  Création des labels..."
declare -A LABELS=(
  ["bug"]="d73a4a|Quelque chose ne fonctionne pas"
  ["feature"]="0e8a16|Nouvelle fonctionnalité ou amélioration"
  ["scenario"]="5319e7|Nouveau scénario ou correction pédagogique"
  ["triage"]="fbca04|À relire et prioriser par l'équipe"
  ["spec-a-valider"]="1d76db|Mini-spec SDD à valider avant de coder"
  ["pret-a-coder"]="0075ca|Spec validée, prêt pour un vibecoder ou l'agent IA"
  ["en-review"]="c2e0c6|PR ouverte avec preview prête à tester"
  ["ai-pr"]="f9d0c4|Déclenche l'agent IA pour proposer une PR automatiquement"
)

for name in "${!LABELS[@]}"; do
  IFS="|" read -r color desc <<< "${LABELS[$name]}"
  gh label create "$name" -R "$REPO" --color "$color" --description "$desc" --force
done

# 2. Autoriser GitHub Actions à écrire et ouvrir des PR + suppression auto des branches mergées
echo "⚙️  Activation de la suppression automatique des branches après merge..."
gh api -X PATCH "repos/${REPO}" -F delete_branch_on_merge=true --silent

echo "⚙️  Permissions Actions (write + création de PR)..."
gh api -X PUT "repos/${REPO}/actions/permissions/workflow" \
  -f default_workflow_permissions=write \
  -F can_approve_pull_request_reviews=true --silent

# 3. Initialiser la branche gh-pages si absente en déclenchant le workflow Pages
echo "🚀 Vérification de la branche gh-pages..."
if ! gh api "repos/${REPO}/branches/gh-pages" >/dev/null 2>&1; then
  echo "   Déclenchement du workflow pages.yml pour créer gh-pages..."
  gh workflow run pages.yml -R "$REPO" --ref main || true
  echo "   ⏳ Attendez ~30 secondes que gh-pages soit créée, puis passez Settings → Pages sur la branche gh-pages."
else
  echo "   Branche gh-pages déjà présente. Bascule de GitHub Pages sur gh-pages..."
  gh api -X PUT "repos/${REPO}/pages" \
    -f "source[branch]=gh-pages" \
    -f "source[path]=/" --silent || echo "   ⚠️ Basculez manuellement Settings → Pages → Branch: gh-pages / (root)."
fi

# 4. Créer le Ruleset de protection de main (si inexistant)
echo "🛡️  Configuration de la protection de branche sur main..."
EXISTING_RULESET=$(gh api "repos/${REPO}/rulesets" --jq '.[] | select(.name == "Protection main (SDD)") | .id' || true)
if [ -z "$EXISTING_RULESET" ]; then
  gh api -X POST "repos/${REPO}/rulesets" --input - <<'EOF' --silent
{
  "name": "Protection main (SDD)",
  "target": "branch",
  "enforcement": "active",
  "conditions": {
    "ref_name": {
      "include": ["refs/heads/main"],
      "exclude": []
    }
  },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 1,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": false,
        "required_status_checks": [
          { "context": "Harness SDD (checkScenarios + smoke tests)" }
        ]
      }
    }
  ]
}
EOF
  echo "   ✅ Ruleset 'Protection main (SDD)' créé."
else
  echo "   ℹ️ Ruleset 'Protection main (SDD)' déjà présent (id: ${EXISTING_RULESET})."
fi

echo ""
echo "✅ Configuration GitHub terminée !"
echo "   Il ne reste qu'à ajouter GEMINI_API_KEY ou ANTHROPIC_API_KEY dans Settings → Secrets → Actions pour activer le label ai-pr."
