#!/data/data/com.termux/files/usr/bin/bash
set -e
echo "=== Déploiement PROTECTA sur GitHub Pages ==="
pkg update -y
pkg install -y git gh
if ! gh auth status >/dev/null 2>&1; then
  echo "Connexion GitHub : suis le code affiché dans le navigateur."
  gh auth login -p https -w
fi
read -r -p "Nom d'utilisateur GitHub : " GH_USER
read -r -p "Nom du dépôt (ex. protecta-site) [protecta-site] : " REPO
REPO=${REPO:-protecta-site}
git config user.name "$GH_USER"
if [ -z "$(git config user.email || true)" ]; then
  git config user.email "${GH_USER}@users.noreply.github.com"
fi
if [ ! -d .git ]; then git init -b main; fi
git add .
if ! git diff --cached --quiet; then
  git commit -m "Initial Protecta website"
fi
if gh repo view "$GH_USER/$REPO" >/dev/null 2>&1; then
  echo "Dépôt existant détecté."
else
  gh repo create "$GH_USER/$REPO" --public --source=. --remote=origin --push
fi
if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "https://github.com/$GH_USER/$REPO.git"
fi
gh auth setup-git
git branch -M main
git push -u origin main
# Configure GitHub Pages to use GitHub Actions. A 409 can mean it is already configured.
gh api --method POST "repos/$GH_USER/$REPO/pages" -f build_type=workflow >/dev/null 2>&1 || true
echo
echo "Code envoyé. Laisse GitHub Actions terminer le déploiement."
echo "Lien attendu : https://$GH_USER.github.io/$REPO/"
echo "Consulte l'onglet Actions du dépôt si le site n'apparaît pas après quelques minutes."
