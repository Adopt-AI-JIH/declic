#!/usr/bin/env bash
# Ajoute ?v=<version> aux fichiers locaux chargés par la page publiée :
#   - les scripts de js/ et de scenarios/ (balises <script src="...">),
#   - les images de assets/ appelées depuis le CSS (url("assets/...")).
# Pourquoi : GitHub Pages autorise les navigateurs à garder un fichier 10 minutes en cache.
# Sans version, un visiteur récent peut recevoir la nouvelle page avec un ancien script,
# et l'accueil reste vide. Avec ?v=<commit>, chaque mise en ligne a ses propres adresses.
#
# Utilisé par .github/workflows/pages.yml sur la copie publiée (_site/index.html) :
# le fichier index.html du dépôt n'est jamais modifié.
#
# Usage : bash scripts/versionner-fichiers.sh _site/index.html <version>
set -euo pipefail

page="${1:?Chemin de la page à versionner manquant}"
version="${2:?Version manquante (ex. les 8 premiers caractères du commit)}"

sed -E -i \
  -e "s#(src=\"(js|scenarios)/[^\"?]+\\.js)\"#\\1?v=${version}\"#g" \
  -e "s#(url\\(\"?assets/[^\")?]+)(\"?\\))#\\1?v=${version}\\2#g" \
  "$page"

# Contrôle : plus aucun script local sans version.
if grep -Eq "src=\"(js|scenarios)/[^\"?]+\\.js\"" "$page"; then
  echo "Erreur : des scripts locaux n'ont pas reçu de version." >&2
  exit 1
fi
echo "Fichiers versionnés avec ?v=${version} : $(grep -o "?v=${version}" "$page" | wc -l)"
