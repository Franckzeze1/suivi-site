# Suivi Chargements — le site

Le site couvre 16 pays d'Afrique de l'Ouest (CEDEAO, Mauritanie et Cap-Vert). On peut faire des trajets de ville à ville dans un même pays ou entre deux pays. Il est prévu pour plus de 1 000 camions en même temps.

Le site existe en **français et en anglais** : le bouton FR / EN en haut de chaque page permet de changer de langue. Le lien de suivi envoyé au client s'ouvre dans la langue du transitaire qui l'a envoyé, et le client peut aussi changer de langue.

*English: the site and the driver app are available in French and English. Use the FR / EN button at the top of each page.*

Trois espaces séparés, chacun avec son identifiant et son mot de passe :

- **Mon espace (administrateur)** : voit tous les transitaires, toutes les marchandises et tous les téléphones. Il ouvre les espaces des transitaires et peut les suspendre.
- **Espace transitaire** : ne voit que ses propres chauffeurs, clients et marchandises. Il enregistre les départs, relie les téléphones et enregistre les livraisons.
- **Espace client** : ne voit que ses marchandises, avec la carte, le trajet, le chauffeur et le camion.
- **Lien WhatsApp** : un lien par marchandise, que le client ouvre sans compte.

## Mettre le site en ligne (gratuit, avec GitHub Pages)

1. Sur github.com, crée un nouveau dépôt nommé `suivi-site`, en **Public**.
   GitHub Pages n'est gratuit que pour les dépôts publics. Le code ne contient aucun secret : la clé qu'il contient est faite pour être publique, et les données sont protégées sur le serveur par les règles d'accès.
2. Clique sur « Add file », puis « Upload files ». Envoie `index.html` et `app.js`, puis clique sur « Commit changes ».
3. Va dans **Settings**, puis **Pages**. Dans « Source », choisis « Deploy from a branch », puis la branche `main` et le dossier `/ (root)`. Clique sur **Save**.
4. Attends 1 à 2 minutes. L'adresse du site s'affiche en haut de la page Pages : `https://franckzeze1.github.io/suivi-site/`
5. Ouvre l'adresse et crée ton compte administrateur dans la case « Premier lancement ». Fais-le tout de suite : seul le premier compte créé devient administrateur.

Plus tard, tu pourras brancher ton propre nom de domaine dans Settings, puis Pages, puis « Custom domain ».

## Le premier départ d'un transitaire

1. **Chauffeurs** : ajouter le chauffeur, avec son nom, son WhatsApp, sa plaque et les photos de son permis et de sa carte grise.
2. **Lire les conditions** au chauffeur, une seule fois, puis cocher la case.
3. **Relier son téléphone** : dans l'application « Suivi Chauffeur », scanner le QR code affiché.
4. **Nouveau départ** : choisir le chauffeur et l'arrivée, puis enregistrer. Le suivi démarre tout seul.
5. **Envoyer le lien au client** par WhatsApp.
6. À l'arrivée, ouvrir la marchandise et cliquer sur **Enregistrer la livraison**.
