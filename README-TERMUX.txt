PROTECTA — SITE VITRINE
=======================

CONTENU
- Site responsive en français, sans ville affichée.
- Services : nettoyage extérieur, désherbage/débroussaillage léger, dératisation et dispositifs anti-rongeurs.
- Boutons WhatsApp et e-mail intégrés.
- Formulaire de demande de rendez-vous envoyé vers WhatsApp.
- Portrait fourni utilisé pour la présentation.
- Visuels du catalogue générés à titre illustratif : ils ne sont pas présentés comme des chantiers réellement effectués.
- Aucun faux avis client, aucune statistique commerciale inventée.

DÉPLOIEMENT DEPUIS TERMUX
1. Décompresser le ZIP dans Termux.
2. Entrer dans le dossier protecta-site.
3. Exécuter :
   bash termux-deploy.sh
4. Se connecter à GitHub si demandé, puis saisir son nom d'utilisateur et le nom du dépôt.
5. Le script crée le dépôt public s'il n'existe pas, pousse le code et active GitHub Pages via GitHub Actions.

Le lien du site sera de la forme :
https://UTILISATEURGITHUB.github.io/NOM-DU-DEPOT/

IMPORTANT
- Le dépôt doit être public pour un usage GitHub Pages gratuit classique.
- Si GitHub demande une confirmation d'autorisation Pages, ouvre Settings > Pages et sélectionne GitHub Actions comme source.
- Les photos de dératisation sont des illustrations. N'utilise des produits rodenticides que dans le respect des règles applicables, des notices et des précautions de sécurité.
- Avant publication, vérifie le numéro WhatsApp et l'adresse e-mail.

MISES À JOUR — PARTAGE SOCIAL
- Chaque prestation dispose désormais d'une URL dédiée dans /services/.
- Les pages de prestation contiennent leurs propres métadonnées Open Graph et Twitter Cards.
- Les cartes de services proposent WhatsApp, Facebook, Telegram, partage natif Android et copie du lien.
- Les animations au défilement déjà présentes dans le projet sont conservées.
- Les aperçus sociaux utilisent les images publiques du dossier assets/.

URLs des prestations (après déploiement)
- Nettoyage extérieur : https://mannher813-beep.github.io/protecta-site/services/nettoyage-exterieur/
- Désherbage : https://mannher813-beep.github.io/protecta-site/services/desherbage/
- Dératisation : https://mannher813-beep.github.io/protecta-site/services/deratisation/
- Dispositifs anti-rongeurs : https://mannher813-beep.github.io/protecta-site/services/dispositifs-anti-rongeurs/

Après mise en ligne, teste chaque URL dans le navigateur et actualise le cache des aperçus si nécessaire avec Facebook Sharing Debugger :
https://developers.facebook.com/tools/debug/
