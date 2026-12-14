/* Suivi Chargements — site à trois espaces : administrateur, transitaire, client (+ lien public de suivi). */
"use strict";

// ───────────────────────── Langues : français / anglais ─────────────────────────
// Ordre : ?l=en dans l'adresse, puis le choix mémorisé, puis la langue du navigateur.
const EN = {
"Conteneur": "Container",
"Véhicule": "Vehicle",
"Vrac": "Bulk",
"Colis / palettes": "Parcels / pallets",
"Citerne": "Tanker",
"Autre": "Other",
"Sénégal": "Senegal",
"Mauritanie": "Mauritania",
"Gambie": "Gambia",
"Guinée-Bissau": "Guinea-Bissau",
"Guinée": "Guinea",
"Bénin": "Benin",
"Cap-Vert": "Cape Verde",
"Port autonome de Dakar": "Port of Dakar",
"à l'instant": "just now",
"Identifiant ou mot de passe incorrect.": "Wrong username or password.",
"Ce compte est suspendu. Contactez l'administrateur.": "This account is suspended. Contact the administrator.",
"Identifiant invalide : 3 à 40 caractères, lettres, chiffres, point ou tiret (un numéro de téléphone convient).": "Invalid username: 3 to 40 characters, letters, digits, dot or dash (a phone number works).",
"Le mot de passe doit faire au moins 6 caractères.": "The password must be at least 6 characters.",
"Cet identifiant est déjà utilisé. Choisissez-en un autre.": "This username is already taken. Choose another one.",
"Le compte administrateur existe déjà.": "The administrator account already exists.",
"Indiquez le nom de l'entreprise.": "Enter the company name.",
"Ce client a déjà un accès.": "This customer already has an account.",
"Client introuvable.": "Customer not found.",
"Vous n'avez pas le droit de faire cela.": "You are not allowed to do this.",
"Votre session a expiré. Reconnectez-vous.": "Your session has expired. Please sign in again.",
"Le chauffeur doit d'abord accepter les conditions de suivi.": "The driver must first accept the tracking conditions.",
"Le téléphone de ce chauffeur n'est pas encore relié.": "This driver's phone is not linked yet.",
"Chauffeur introuvable.": "Driver not found.",
"Indiquez le lieu d'arrivée.": "Enter the destination.",
"Indiquez la ville de départ.": "Enter the departure city.",
"Indiquez le nom de la personne présente.": "Enter the name of the person present.",
"Cette marchandise est déjà livrée.": "These goods are already delivered.",
"Le serveur a rencontré un problème. Réessayez dans un instant.": "The server had a problem. Try again in a moment.",
"Pas de connexion internet. Vérifiez le réseau et réessayez.": "No internet connection. Check the network and try again.",
"Erreur : ": "Error: ",
"Fermer": "Close",
"Ce compte n'a pas d'espace. Contactez l'administrateur.": "This account has no workspace. Contact the administrator.",
"Ex. 771234567 ou prenom.nom": "E.g. 771234567 or firstname.lastname",
"Se connecter": "Sign in",
"Connexion…": "Signing in…",
"Identifiant": "Username",
"Mot de passe": "Password",
"Suivi en direct des marchandises au départ du port de Dakar.": "Live tracking of goods across West Africa.",
"Votre nom": "Your name",
"Ex. franck ou 771234567": "E.g. franck or 771234567",
"6 caractères minimum": "At least 6 characters",
"Créer mon compte administrateur": "Create my administrator account",
"Premier lancement": "First launch",
"Aucun administrateur n'existe encore. Créez le vôtre maintenant : c'est « Mon espace », qui voit tout.": "No administrator exists yet. Create yours now: it is \"My space\", which sees everything.",
"Création…": "Creating…",
"Nom": "Name",
"Identifiant de connexion": "Sign-in username",
"Suivi Chargements": "Suivi Chargements",
"Port de Dakar → Afrique de l'Ouest": "Freight tracking · West Africa",
"Carte": "Map",
"Marchandises": "Goods",
"Transitaires": "Forwarders",
"Téléphones": "Phones",
"Mon compte": "My account",
"Nouveau départ": "New departure",
"Chauffeurs": "Drivers",
"Clients": "Customers",
"Mes marchandises": "My goods",
"Mon espace · Administrateur": "My space · Administrator",
"Espace transitaire": "Forwarder space",
"Espace client": "Customer space",
"Administrateur": "Administrator",
"Chargement…": "Loading…",
"Chercher : ville, conteneur, plaque, code…": "Search: city, container, plate, code…",
"Tous les pays": "All countries",
"Tous les signaux": "All signals",
"Signal récent": "Recent signal",
"Sans signal récent": "No recent signal",
"Tous les transitaires": "All forwarders",
"Toutes les marchandises en route": "All goods on the road",
"Vos marchandises en route": "Your goods on the road",
"En route": "On the road",
"Position ": "Position ",
"Ouvrir le dossier": "Open the file",
"En attente du premier signal": "Waiting for the first signal",
" autres camions sur la carte. Utilisez la recherche ou les filtres pour les trouver.": " more trucks on the map. Use search or filters to find them.",
"Aucun camion ne correspond aux filtres.": "No truck matches the filters.",
"Aucune marchandise en route pour le moment.": "No goods on the road right now.",
"en route": "on the road",
"signal récent (< 45 min)": "recent signal (< 45 min)",
"sans signal récent": "no recent signal",
"pays concernés": "countries",
"pays concerné": "country",
"Mis à jour ": "Updated ",
"Chercher : n° conteneur, ville, plaque, code…": "Search: container no., city, plate, code…",
"Toutes": "All",
"Livrées": "Delivered",
"Code ": "Code ",
" · départ ": " · departed ",
" · client ": " · customer ",
"sans transitaire": "no forwarder",
"Livrée": "Delivered",
"Les 200 plus récentes sont affichées. Affinez la recherche pour trouver les autres.": "The 200 most recent are shown. Refine the search to find the others.",
"Aucun résultat.": "No results.",
"Aucune marchandise pour le moment.": "No goods yet.",
"Aucune marchandise. Créez un « Nouveau départ ».": "No goods yet. Create a \"New departure\".",
"+ Nouveau départ": "+ New departure",
"Marchandise introuvable.": "Goods not found.",
"← Retour": "← Back",
"Bonjour": "Hello",
", suivez votre marchandise ": ", track your goods ",
" en direct (": " live (",
"Envoyer le lien au client (WhatsApp)": "Send the link to the customer (WhatsApp)",
"Lien copié.": "Link copied.",
"Copier le lien de suivi": "Copy the tracking link",
"Confirmer la livraison de ": "Confirm delivery of ",
" ? Le suivi du téléphone s'arrêtera.": "? Phone tracking will stop.",
"✓ Enregistrer la livraison": "✓ Record delivery",
"Livrée le ": "Delivered on ",
"Trajet national": "Domestic trip",
"Trajet international": "International trip",
"Départ": "Departure",
"Référence": "Reference",
"Description": "Description",
"Client": "Customer",
"Transitaire": "Forwarder",
"Chauffeur et camion": "Driver and truck",
"Chauffeur": "Driver",
"Camion": "Truck",
"Téléphone": "Phone",
"Contact ": "Contact ",
" · batterie ": " · battery ",
"Bonjour ": "Hello ",
"WhatsApp chauffeur": "WhatsApp driver",
"Appeler": "Call",
"Une question ?": "A question?",
"Contactez votre transitaire ": "Contact your forwarder ",
"Bonjour, au sujet de ma marchandise ": "Hello, about my goods ",
"WhatsApp transitaire": "WhatsApp forwarder",
"Départ : ": "Departure: ",
"Arrivée : ": "Arrival: ",
"Aucune position enregistrée pour ce trajet.": "No position recorded for this trip.",
"En attente du premier signal du téléphone du chauffeur (il arrive dans les 10 minutes après le départ, puis tous les 10 km environ).": "Waiting for the first signal from the driver's phone (it arrives within 10 minutes of departure, then about every 10 km).",
"Dernière position": "Last position",
"Position actuelle": "Current position",
"Parcouru": "Travelled",
"Reste": "Remaining",
" km à vol d'oiseau jusqu'à ": " km as the crow flies to ",
"Dernier point": "Last point",
"Pas de nouvelle position depuis ": "No new position for ",
". Le camion est peut-être dans une zone sans réseau : les positions arriveront dès que le réseau revient.": ". The truck may be in an area without network: positions will arrive as soon as the network is back.",
"Suivi de marchandise": "Goods tracking",
"Lien de suivi personnel — ne le partagez qu'avec les personnes concernées.": "Personal tracking link — share it only with the people concerned.",
"Ce lien de suivi n'est pas valide. Demandez un nouveau lien à votre transitaire.": "This tracking link is not valid. Ask your forwarder for a new link.",
"Aucun chauffeur n'est prêt.": "No driver is ready.",
"Vous n'avez encore aucun chauffeur.": "You don't have any driver yet.",
"Avant le premier départ, enregistrez le chauffeur, lisez-lui les conditions de suivi et reliez son téléphone (une seule fois).": "Before the first departure, register the driver, read the tracking conditions to them and link their phone (only once).",
"Aller aux chauffeurs": "Go to drivers",
"— Aucun client pour l'instant —": "— No customer for now —",
"N° conteneur, BL, châssis…": "Container no., B/L, chassis…",
"Ex. 2 × 40 pieds, riz, 25 tonnes": "E.g. 2 × 40 ft, rice, 25 tonnes",
"Ville de départ": "Departure city",
"Ville d'arrivée": "Destination city",
"Trajet national (": "Domestic trip (",
"Trajet international : ": "International trip: ",
" · ville hors liste : elle n'apparaîtra pas comme repère sur la carte": " · city not in the list: it won't be marked on the map",
"— Choisir le chauffeur —": "— Choose the driver —",
" (conditions non acceptées)": " (conditions not accepted)",
" (téléphone non relié)": " (phone not linked)",
"Plaque du camion": "Truck plate",
"Téléphone : dernier contact ": "Phone: last contact ",
"🚚 Enregistrer le départ et lancer le suivi": "🚚 Record the departure and start tracking",
"Choisissez le chauffeur.": "Choose the driver.",
"Enregistrement…": "Saving…",
", votre marchandise ": ", your goods ",
" vient de quitter ": " just left ",
" pour ": " for ",
". Suivez-la en direct : ": ". Track them live: ",
"✓ Départ enregistré": "✓ Departure recorded",
"Code du dossier : ": "File code: ",
"Le téléphone du chauffeur démarre le suivi tout seul dans les 10 minutes. Il n'a rien à toucher.": "The driver's phone starts tracking by itself within 10 minutes. The driver has nothing to do.",
"Voir le dossier": "View the file",
"Type de marchandise": "Type of goods",
"Référence ": "Reference ",
"(facultatif)": "(optional)",
"Description ": "Description ",
"Pays de départ": "Departure country",
"Pays d'arrivée": "Destination country",
"Sans nom": "No name",
"1. Conditions à lire": "1. Conditions to read",
"2. Téléphone à relier": "2. Phone to link",
"3. Scanner le QR sur le téléphone": "3. Scan the QR on the phone",
"Prêt · contact ": "Ready · contact ",
"WhatsApp ": "WhatsApp ",
"Camion ": "Truck ",
"Lire les conditions": "Read the conditions",
"Relier un autre téléphone": "Link another phone",
"Relier son téléphone": "Link their phone",
"Modifier / documents": "Edit / documents",
"Aucun chauffeur. Ajoutez le premier.": "No driver. Add the first one.",
"+ Ajouter un chauffeur": "+ Add a driver",
"Une seule fois par chauffeur : 1) l'enregistrer, 2) lui lire les conditions, 3) relier son téléphone. Ensuite, chaque départ se fait en un clic.": "Only once per driver: 1) register them, 2) read them the conditions, 3) link their phone. After that, each departure takes one click.",
"Ex. 77 123 45 67": "E.g. 24 123 4567",
"Ex. AA-120-NH": "E.g. GR-1234-22",
"(photo)": "(photo)",
"Enregistrer": "Save",
"Ajouter le chauffeur": "Add the driver",
"Indiquez au moins le prénom.": "Enter at least the first name.",
"Numéro WhatsApp invalide.": "Invalid WhatsApp number.",
"Envoi des photos…": "Uploading photos…",
"Prénom": "First name",
"Numéro WhatsApp": "WhatsApp number",
"Permis de conduire": "Driving licence",
"Carte grise du camion": "Truck registration",
"Nouveau chauffeur": "New driver",
"Le chauffeur accepte": "The driver accepts",
"Cochez la case une fois les conditions lues au chauffeur.": "Tick the box once the conditions have been read to the driver.",
"Lisez ces conditions à voix haute à ": "Read these conditions aloud to ",
"le chauffeur": "the driver",
", dans sa langue. Il ne les accepte qu'une seule fois.": ", in their language. They accept them only once.",
"Conditions de suivi": "Tracking conditions",
"J'ai lu les conditions au chauffeur et il les accepte.": "I read the conditions to the driver and they accept them.",
"Personne présente (témoin)": "Person present (witness)",
"Préparation du QR code…": "Preparing the QR code…",
"Relier le téléphone de ": "Link the phone of ",
"Relier un nouveau téléphone ? L'ancien téléphone de ": "Link a new phone? The old phone of ",
"ce chauffeur": "this driver",
" ne sera plus suivi.": " will no longer be tracked.",
"Installez l'application « Suivi Chauffeur » sur son téléphone Android.": "Install the \"Suivi Chauffeur\" app on their Android phone.",
"Ouvrez-la et touchez « 1. Relier au chauffeur ».": "Open it and tap \"1. Link to the driver\".",
"Scannez ce QR code, puis faites les étapes 2 à 6 de l'application.": "Scan this QR code, then do steps 2 to 6 in the app.",
"Ce QR code est personnel. Ne le partagez pas : il permet d'envoyer des positions au nom de ce chauffeur.": "This QR code is personal. Don't share it: it lets anyone send positions in this driver's name.",
"Terminé": "Done",
" en route · ": " on the road · ",
" au total": " in total",
"Accès : ": "Account: ",
"Pas de compte (lien WhatsApp seulement)": "No account (WhatsApp link only)",
"Nouveau mot de passe": "New password",
"Créer son accès": "Create their account",
"Modifier": "Edit",
"Aucun client. Ajoutez le premier.": "No customer. Add the first one.",
"+ Ajouter un client": "+ Add a customer",
"Chaque client reçoit un lien WhatsApp par marchandise. Pour les clients réguliers, créez un accès : ils verront toutes leurs marchandises.": "Each customer gets a WhatsApp link per shipment. For regular customers, create an account: they will see all their goods.",
"Nom de la personne ou de la société": "Name of the person or company",
"Ex. 77 123 45 67 ou +223 …": "E.g. 24 123 4567 or +234 …",
"Ajouter le client": "Add the customer",
"Indiquez le nom.": "Enter the name.",
"Nouveau client": "New customer",
", voici votre accès pour suivre vos marchandises en direct :\n": ", here is your access to track your goods live:\n",
"\nIdentifiant : ": "\nUsername: ",
"\nMot de passe : ": "\nPassword: ",
"Créer l'accès": "Create the account",
"Accès créé. Envoyez-le au client :": "Account created. Send it to the customer:",
"Envoyer par WhatsApp": "Send by WhatsApp",
" pourra se connecter et voir toutes ses marchandises.": " will be able to sign in and see all their goods.",
"Identifiant ": "Username ",
"(son numéro, par exemple)": "(their number, for example)",
"Accès client": "Customer account",
"Changer le mot de passe": "Change the password",
"Mot de passe changé.": "Password changed.",
"Nouveau mot de passe pour ": "New password for ",
"Suspendu": "Suspended",
" marchandises · ": " shipments · ",
" téléphones": " phones",
" · WhatsApp ": " · WhatsApp ",
"Compte : ": "Account: ",
"Mot de passe de ": "Password of ",
"+ Autre compte": "+ Another account",
"Suspendre ": "Suspend ",
"Réactiver ": "Reactivate ",
" Ses comptes et ceux de ses clients ne pourront plus se connecter.": " Their accounts and their customers' accounts will no longer be able to sign in.",
"Suspendre": "Suspend",
"Réactiver": "Reactivate",
"Aucun transitaire. Ouvrez le premier espace transitaire.": "No forwarder. Open the first forwarder space.",
"+ Nouveau transitaire": "+ New forwarder",
"Chaque transitaire a son espace : il ne voit que ses chauffeurs, ses clients et ses marchandises.": "Each forwarder has their own space: they only see their drivers, customers and goods.",
"Ex. Transit Diallo SARL": "E.g. Accra Freight Ltd",
"WhatsApp de l'entreprise": "Company WhatsApp",
"Nom du responsable": "Manager's name",
"Ex. son numéro de téléphone": "E.g. their phone number",
"Créer le compte": "Create the account",
"Ouvrir l'espace transitaire": "Open the forwarder space",
"suivre vos marchandises en direct": "track your goods live",
"votre espace transitaire": "your forwarder space",
"Espace créé. Envoyez les accès :": "Space created. Send the access details:",
"Entreprise": "Company",
"Pays": "Country",
"Responsable": "Manager",
"Nouveau compte · ": "New account · ",
"Nouveau transitaire": "New forwarder",
"Chercher : nom du chauffeur ou numéro": "Search: driver name or number",
"Sans contact depuis 2 h": "No contact for 2 h",
"En contact": "In contact",
"Tous": "All",
"Sans transitaire": "No forwarder",
" · appli ": " · app ",
"200 téléphones affichés. Affinez la recherche pour voir les autres.": "200 phones shown. Refine the search to see the others.",
"Tous les téléphones sont en contact. 👍": "All phones are in contact. 👍",
"Aucun téléphone.": "No phone.",
"Téléphones des chauffeurs": "Drivers' phones",
"Sans mission, chaque téléphone donne signe de vie toutes les 10 minutes. Rouge : plus de contact depuis 2 heures (éteint, sans réseau ou application bloquée).": "Without a mission, each phone checks in every 10 minutes. Red: no contact for 2 hours (off, no network or app blocked).",
"Changer mon mot de passe": "Change my password",
"Espace": "Space",
"Se déconnecter": "Sign out",
"Les deux mots de passe ne sont pas identiques.": "The two passwords don't match.",
"Le retaper": "Type it again",
"Nouveau mot de passe ": "New password ",
"Livrée le": "Delivered on",
"📲 Installer l'application": "📲 Install the app",
"Installer Suivi Chargements sur ce téléphone": "Install Suivi Chargements on this phone",
"Ajoutez l'application à l'écran d'accueil : elle s'ouvrira en plein écran, comme une vraie application.": "Add the app to your home screen: it will open full screen, like a real app.",
"Sur iPhone : touchez le bouton Partager (le carré avec une flèche vers le haut) en bas de Safari, puis « Sur l'écran d'accueil », puis « Ajouter ».": "On iPhone: tap the Share button (the square with an up arrow) at the bottom of Safari, then \"Add to Home Screen\", then \"Add\".",
"Sur Android : ouvrez le menu ⋮ de Chrome, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».": "On Android: open Chrome's ⋮ menu, then \"Install app\" or \"Add to Home screen\".",
"Application": "App",
"Le QR code de ce chauffeur n'a pas encore été scanné : le téléphone n'est pas connecté. Scannez le dernier QR code dans l'application Suivi Chauffeur.": "This driver's QR code has not been scanned yet: the phone is not connected. Scan the latest QR code in the Suivi Chauffeur app.",
" (QR code pas encore scanné)": " (QR code not scanned yet)",
"Application chauffeur (Android)": "Driver app (Android)",
"Envoyez ce lien au chauffeur par WhatsApp : il l'ouvre sur son téléphone et installe l'application. Si Android affiche un avertissement, touchez « Installer quand même ».": "Send this link to the driver by WhatsApp: they open it on their phone and install the app. If Android shows a warning, tap \"Install anyway\".",
"Télécharger l'application": "Download the app",
"Copier le lien": "Copy the link",
"Envoyer l'application": "Send the app",
"Installe l'application Suivi Chauffeur sur ton téléphone avec ce lien : ": "Install the Suivi Chauffeur app on your phone with this link: ",
"Installez l'application « Suivi Chauffeur » sur son téléphone Android (lien en haut de la page Chauffeurs).": "Install the \"Suivi Chauffeur\" app on their Android phone (link at the top of the Drivers page).",
"Important : un nouveau QR code remplace le précédent. Scannez toujours le dernier QR code affiché.": "Important: a new QR code replaces the previous one. Always scan the latest QR code shown.",
"La marchandise n'est pas encore arrivée à destination.": "The goods have not reached the destination yet.",
"Ce lien n'est pas valide.": "This link is not valid.",
"Arrivée à destination": "Arrived at destination",
"Arrivée le ": "Arrived on ",
"arrivées": "arrived",
"Arrivée": "Arrived",
"Livrée : ": "Delivered: ",
"confirmée par le client": "confirmed by the customer",
"enregistrée par le transitaire": "recorded by the forwarder",
"automatique, le camion est reparti après le déchargement": "automatic, the truck left after unloading",
"automatique, 72 h après l'arrivée": "automatic, 72 h after arrival",
"✓ J'ai reçu ma marchandise": "✓ I received my goods",
"Confirmer que vous avez bien reçu votre marchandise ? Le suivi du camion s'arrêtera.": "Confirm that you received your goods? Truck tracking will stop.",
"Merci ! Réception confirmée.": "Thank you! Receipt confirmed.",
"Zone d'arrivée": "Arrival zone",
"Zone d'arrivée (rayon autour de la ville)": "Arrival zone (radius around the city)",
"km autour de ": "km around ",
"Le camion est considéré arrivé quand il entre dans cette zone. Le suivi s'arrête tout seul quand il en ressort après au moins 30 min (déchargement terminé), ou quand le client confirme la réception.": "The truck counts as arrived when it enters this zone. Tracking stops by itself when it leaves after at least 30 min (unloading done), or when the customer confirms receipt.",
"Le camion est arrivé à destination le ": "The truck arrived at destination on ",
". Le suivi s'arrêtera tout seul quand il repartira après le déchargement, ou quand la réception sera confirmée.": ". Tracking will stop by itself when it leaves after unloading, or when receipt is confirmed.",
"1 km (dépôt précis)": "1 km (precise depot)",
"3 km": "3 km",
"5 km (conseillé)": "5 km (recommended)",
"10 km (grande ville)": "10 km (large city)",
"20 km": "20 km",
"Le téléphone de ce chauffeur n'est pas protégé contre la désinstallation. Faites l'étape 6 dans l'application Suivi Chauffeur.": "This driver's phone is not protected against uninstalling. Do step 6 in the Suivi Chauffeur app.",
" (téléphone non protégé)": " (phone not protected)",
"Protection retirée": "Protection removed",
"Localisation coupée": "Location off",
"Téléphone muet depuis ": "Phone silent for ",
"Alertes": "Alerts",
"alertes": "alerts",
"Protégé contre la désinstallation": "Protected against uninstalling",
"Non protégé : faire l'étape 6 dans l'application": "Not protected: do step 6 in the app",
"Protection inconnue : mettre à jour l'application": "Protection unknown: update the app",
"Protection retirée le ": "Protection removed on ",
"⚠ Le chauffeur a retiré la protection de l'application le ": "⚠ The driver removed the app's protection on ",
" : il peut maintenant la désinstaller. Appelez-le.": ": they can now uninstall it. Call them.",
"⚠ Le téléphone n'est pas protégé contre la désinstallation.": "⚠ The phone is not protected against uninstalling.",
"⚠ La localisation est coupée sur le téléphone du chauffeur. Appelez-le.": "⚠ Location is turned off on the driver's phone. Call them.",
"⚠ Le téléphone ne répond plus depuis ": "⚠ The phone has not responded for ",
" : il est peut-être éteint, sans réseau, ou l'application a été désinstallée. Appelez le chauffeur.": ": it may be off, out of network, or the app was uninstalled. Call the driver.",
"Protection": "Protection",
"Protégé": "Protected",
"Non protégé": "Not protected",
"Scannez ce QR code, puis faites les étapes 2 à 7 de l'application (l'étape 6 protège l'application contre la désinstallation).": "Scan this QR code, then do steps 2 to 7 in the app (step 6 protects the app against uninstalling).",
"Langue du chauffeur (écran et voix du téléphone)": "Driver's language (phone screen and voice)",
"Votre abonnement a expiré : renouvelez-le dans l'onglet Abonnement pour enregistrer de nouveaux départs.": "Your subscription has expired: renew it in the Subscription tab to record new departures.",
"Votre forfait ne permet pas de relier plus de téléphones. Passez au forfait supérieur dans l'onglet Abonnement.": "Your plan does not allow more phones. Upgrade in the Subscription tab.",
"Indiquez la référence de la transaction (au moins 4 caractères).": "Enter the transaction reference (at least 4 characters).",
"Cette référence de transaction a déjà été utilisée.": "This transaction reference has already been used.",
"Durée invalide.": "Invalid duration.",
"Forfait invalide.": "Invalid plan.",
"Vous avez déjà plusieurs paiements en attente de vérification.": "You already have several payments awaiting verification.",
"Ce paiement a déjà été traité.": "This payment has already been processed.",
"Cette transaction n'envoie pas le montant exact demandé à la bonne adresse.": "This transaction does not send the exact requested amount to the right address.",
"Cette transaction a déjà servi pour un autre paiement.": "This transaction has already been used for another payment.",
"Cette transaction est antérieure à votre commande.": "This transaction is older than your order.",
"Cette commande a expiré (24 h). Demandez un nouveau montant.": "This order has expired (24 h). Request a new amount.",
"Valeur invalide.": "Invalid value.",
"Les caractères < et > ne sont pas autorisés.": "The characters < and > are not allowed.",
"Abonnements": "Subscriptions",
"Abonnement": "Subscription",
"Votre abonnement a expiré : vos marchandises ne sont plus visibles ici (le lien WhatsApp reste disponible).": "Your subscription has expired: your goods are no longer shown here (the WhatsApp link still works).",
"Choisir un forfait": "Choose a plan",
"Votre abonnement a expiré : les nouveaux départs et les nouveaux téléphones sont bloqués. Le suivi en cours continue.": "Your subscription has expired: new departures and new phones are blocked. Ongoing tracking continues.",
"Essai gratuit jusqu'au ": "Free trial until ",
"jours": "days",
"Votre abonnement se termine le ": "Your subscription ends on ",
"Votre abonnement": "Your subscription",
"essai gratuit": "free trial",
"Actif jusqu'au ": "Active until ",
"Expiré": "Expired",
"Téléphones reliés : ": "Linked phones: ",
"illimité": "unlimited",
"Il reste ": "Remaining: ",
"à payer pour ": "to pay for ",
"mois": "months",
"Jusqu'à ": "Up to ",
"téléphones de chauffeurs": "driver phones",
"Téléphones illimités": "Unlimited phones",
"Toutes vos marchandises en direct": "All your goods live",
"Choisi": "Selected",
"Ex. référence du reçu": "E.g. receipt reference",
"J'ai payé, envoyer la référence": "I've paid, send the reference",
"Envoi…": "Sending…",
"Merci ! Votre paiement est en attente de vérification. Votre abonnement sera prolongé dès sa validation (en général dans la journée).": "Thank you! Your payment is awaiting verification. Your subscription will be extended once it is validated (usually within the day).",
"Envoyez exactement ": "Send exactly ",
" au numéro ": " to the number ",
"Copiez la référence de la transaction indiquée dans le reçu (SMS ou application).": "Copy the transaction reference shown on the receipt (SMS or app).",
"Collez-la ci-dessous et validez.": "Paste it below and submit.",
"Référence de la transaction": "Transaction reference",
"Préparation…": "Preparing…",
"Obtenir le montant exact à payer": "Get the exact amount to pay",
"Vérifier mon paiement": "Verify my payment",
"Copié.": "Copied.",
"Copier": "Copy",
"Paiement reçu et vérifié. Votre abonnement est prolongé. Merci !": "Payment received and verified. Your subscription is extended. Thank you!",
"Réseau : BNB Smart Chain (BEP-20) uniquement. Un envoi sur un autre réseau (TRC-20, ERC-20…) serait perdu.": "Network: BNB Smart Chain (BEP-20) only. Funds sent on another network (TRC-20, ERC-20…) would be lost.",
"Montant exact": "Exact amount",
"Adresse": "Address",
"Valable": "Valid for",
"24 heures": "24 hours",
"Aucun paiement pour le moment.": "No payments yet.",
"1. Choisissez votre forfait": "1. Choose your plan",
"Durée": "Duration",
"2. Payez": "2. Pay",
"Le paiement en ligne n'est pas encore ouvert. Contactez l'administrateur pour payer.": "Online payment is not open yet. Contact the administrator to pay.",
"Historique des paiements": "Payment history",
"encaissé ce mois-ci": "collected this month",
"encaissé au total": "collected in total",
"abonnés payants": "paying subscribers",
"en essai gratuit": "on free trial",
"expirés": "expired",
"référence": "reference",
"Avez-vous bien reçu ce paiement dans votre application ": "Did you really receive this payment in your app ",
"✓ Valider": "✓ Validate",
"Raison du refus (visible par le client) :": "Reason for refusal (visible to the customer):",
"Paiement non reçu": "Payment not received",
"Refuser": "Refuse",
"Aucun paiement à valider.": "No payments to validate.",
"(client de ": "(customer of ",
"(transitaire)": "(forwarder)",
"téléphones": "phones",
"jusqu'au ": "until ",
"Encaisser / prolonger": "Collect / extend",
"Essai": "Trial",
"Actif": "Active",
"Aucun abonné pour le moment.": "No subscribers yet.",
"Numéro Wave qui reçoit les paiements": "Wave number receiving payments",
"Numéro Orange Money qui reçoit les paiements": "Orange Money number receiving payments",
"Durée de l'essai gratuit (jours)": "Free trial length (days)",
"Réglages enregistrés.": "Settings saved.",
"Moyens de paiement": "Payment methods",
"Un moyen de paiement laissé vide n'est pas proposé aux abonnés.": "A payment method left empty is not offered to subscribers.",
"Forfaits et prix (par mois)": "Plans and prices (per month)",
"Prix": "Price",
"Téléphones max": "Max phones",
"Proposé": "Offered",
"enregistré.": "saved.",
"Paiements à valider": "Payments to validate",
"Abonnés": "Subscribers",
"Réglages": "Settings",
"Ex. payé en espèces le 12/12": "E.g. paid in cash on 12/12",
"Enregistrer le paiement": "Record the payment",
"Pour un paiement reçu en main propre ou par virement : l'abonnement de ": "For a payment received in person or by transfer: the subscription of ",
" est prolongé tout de suite.": " is extended immediately.",
"Forfait": "Plan",
"Note (facultatif)": "Note (optional)",
"En attente": "Pending",
"Validé": "Validated",
"Refusé": "Refused",
"transitaire": "forwarder",
"client": "customer",
"Espèces / virement": "Cash / transfer",
"Carte Visa / Mastercard": "Visa / Mastercard card",
"Ouvrez la page de paiement sécurisée et payez ": "Open the secure payment page and pay ",
" avec votre carte Visa ou Mastercard (les cartes prépayées sont acceptées).": " with your Visa or Mastercard card (prepaid cards are accepted).",
"Ouvrir la page de paiement par carte": "Open the card payment page",
"Copiez la référence du paiement indiquée à la fin (ou dans l'e-mail de confirmation).": "Copy the payment reference shown at the end (or in the confirmation e-mail).",
"Vos numéros de carte sont saisis uniquement sur la page du prestataire de paiement : ce site ne les voit jamais.": "Your card numbers are entered only on the payment provider's page: this site never sees them.",
"Lien de paiement par carte Visa / Mastercard": "Visa / Mastercard card payment link",
"Le lien « https://… » de votre page de paiement chez un prestataire (PayDunya, CinetPay, PayTech…). Laissez vide tant que vous n'en avez pas.": "The “https://…” link of your payment page at a provider (PayDunya, CinetPay, PayTech…). Leave empty until you have one.",
"Le lien doit commencer par https:// (sans espace).": "The link must start with https:// (no spaces).",
"Ce moyen de paiement n'est pas disponible.": "This payment method is not available.",
"Sur le téléphone Android du chauffeur, scannez ce QR code avec l'appareil photo (ou ouvrez le lien reçu par WhatsApp).": "On the driver's Android phone, scan this QR code with the camera (or open the link received by WhatsApp).",
"Le fichier « suivi-chauffeur.apk » se télécharge. Ouvrez-le.": "The file “suivi-chauffeur.apk” downloads. Open it.",
"Si Android le demande, autorisez l'installation depuis cette source (« Paramètres » → autoriser), puis revenez en arrière.": "If Android asks, allow installation from this source (“Settings” → allow), then go back.",
"Touchez « Installer ». Si un avertissement de sécurité s'affiche, touchez « Installer quand même ».": "Tap “Install”. If a security warning appears, tap “Install anyway”.",
"Ouvrez l'application, puis reliez-la au chauffeur : page Chauffeurs → « Relier son téléphone ».": "Open the app, then link it to the driver: Drivers page → “Link their phone”.",
"Installer l'application Suivi Chauffeur": "Install the Suivi Chauffeur app",
"Le chauffeur scanne ce QR code avec l'appareil photo de son téléphone pour télécharger l'application.": "The driver scans this QR code with their phone camera to download the app.",
"L'application « Suivi Chauffeur » s'installe sur le téléphone Android de chaque chauffeur. Elle envoie la position du camion pendant les missions. Elle est gratuite et incluse dans votre abonnement.": "The “Suivi Chauffeur” app is installed on each driver's Android phone. It sends the truck's position during missions. It is free and included in your subscription.",
"À scanner avec le téléphone du chauffeur": "Scan with the driver's phone",
"Partager sur WhatsApp": "Share on WhatsApp",
"Android uniquement (version 7 ou plus récente). Les iPhone ne sont pas pris en charge.": "Android only (version 7 or later). iPhones are not supported.",
"Installez l'application « Suivi Chauffeur » sur son téléphone Android. ": "Install the “Suivi Chauffeur” app on their Android phone. ",
"Afficher le QR d'installation": "Show the install QR code",
};
function choisirLangue() {
  const p = new URLSearchParams(location.search).get("l");
  if (p === "fr" || p === "en") { try { localStorage.setItem("langue", p); } catch { /* stockage bloqué */ } return p; }
  try { const m = localStorage.getItem("langue"); if (m === "fr" || m === "en") return m; } catch { /* stockage bloqué */ }
  return /^en/i.test(navigator.language || "") ? "en" : "fr";
}
const LANGUE = choisirLangue();
const LOCALE = LANGUE === "en" ? "en-GB" : "fr-FR";
document.documentElement.lang = LANGUE;
const tr = s => (LANGUE === "en" && typeof s === "string" && Object.prototype.hasOwnProperty.call(EN, s)) ? EN[s] : s;
function changerLangue(l) {
  try { localStorage.setItem("langue", l); } catch { /* stockage bloqué */ }
  const u = new URL(location.href); u.searchParams.delete("l"); if (u.searchParams.has("s")) u.searchParams.set("l", l);
  location.replace(u.toString());
}
function boutonLangue(sombre) {
  const autre = LANGUE === "en" ? "fr" : "en";
  return h("button", { type: "button", class: "langue" + (sombre ? " sombre" : ""), title: autre === "en" ? "English" : "Français",
    "aria-label": autre === "en" ? "Switch to English" : "Passer en français", onclick: () => changerLangue(autre) },
    LANGUE === "en" ? "FR" : "EN");
}

// ───────────────────────── Réglages ─────────────────────────
const SB_URL = "https://xiwyuimjrmvaisswykto.supabase.co";
const SB_CLE = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhpd3l1aW1qcm12YWlzc3d5a3RvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5OTQ5MzUsImV4cCI6MjExMTU3MDkzNX0.sn6vAIsFdyrpaGMQMi-LwAjdupeaKiIB4EIYRLUbZOk";
const POINT_RECEPTION = SB_URL + "/functions/v1/position"; // adresse mise dans le QR code du téléphone
const FONCTION_COMPTES = SB_URL + "/functions/v1/comptes";
const DOMAINE_COMPTES = "suivi-chargements.example.com";
// Pays d'Afrique de l'Ouest : indicatif téléphonique et villes (nom, latitude, longitude, port ?)
const PAYS_INFO = {
  "Sénégal": { ind: "221", villes: [["Port autonome de Dakar", 14.684, -17.429, 1], ["Dakar", 14.693, -17.447], ["Rufisque", 14.716, -17.273], ["Diamniadio", 14.718, -17.183], ["Thiès", 14.791, -16.926], ["Mbour", 14.420, -16.965], ["Touba", 14.850, -15.883], ["Diourbel", 14.655, -16.234], ["Kaolack", 14.146, -16.073], ["Fatick", 14.339, -16.411], ["Kaffrine", 14.106, -15.550], ["Louga", 15.619, -16.224], ["Linguère", 15.395, -15.119], ["Saint-Louis", 16.026, -16.489], ["Richard-Toll", 16.462, -15.700], ["Matam", 15.656, -13.255], ["Bakel", 14.905, -12.457], ["Tambacounda", 13.771, -13.667], ["Kidira", 14.460, -12.217], ["Vélingara", 13.150, -14.110], ["Kolda", 12.894, -14.946], ["Sédhiou", 12.708, -15.557], ["Ziguinchor", 12.583, -16.272], ["Kédougou", 12.556, -12.175], ["Karang", 13.580, -16.470]] },
  "Mali": { ind: "223", villes: [["Bamako", 12.639, -8.003], ["Kati", 12.744, -8.072], ["Kayes", 14.447, -11.445], ["Diboli", 14.470, -12.200], ["Kita", 13.035, -9.490], ["Nioro du Sahel", 15.230, -9.590], ["Ségou", 13.431, -6.266], ["San", 13.303, -4.896], ["Mopti", 14.494, -4.198], ["Sikasso", 11.317, -5.667], ["Koutiala", 12.390, -5.464], ["Bougouni", 11.418, -7.483], ["Zégoua", 10.480, -5.650], ["Gao", 16.272, -0.044], ["Tombouctou", 16.773, -3.007]] },
  "Mauritanie": { ind: "222", villes: [["Nouakchott", 18.079, -15.965, 1], ["Nouadhibou", 20.942, -17.038, 1], ["Rosso", 16.513, -15.805], ["Kaédi", 16.150, -13.505], ["Aleg", 17.058, -13.909], ["Kiffa", 16.620, -11.404], ["Sélibaby", 15.159, -12.184], ["Ayoun el-Atrous", 16.657, -9.611], ["Néma", 16.617, -7.250], ["Atar", 20.517, -13.050], ["Zouérate", 22.735, -12.471]] },
  "Gambie": { ind: "220", villes: [["Banjul", 13.454, -16.578, 1], ["Serekunda", 13.438, -16.678], ["Brikama", 13.271, -16.649], ["Soma", 13.433, -15.533], ["Farafenni", 13.567, -15.600], ["Basse Santa Su", 13.310, -14.222]] },
  "Guinée-Bissau": { ind: "245", villes: [["Bissau", 11.864, -15.598, 1], ["Canchungo", 12.067, -16.033], ["São Domingos", 12.400, -16.200], ["Bafatá", 12.167, -14.661], ["Gabú", 12.280, -14.222]] },
  "Guinée": { ind: "224", villes: [["Conakry", 9.509, -13.712, 1], ["Kamsar", 10.650, -14.610, 1], ["Boké", 10.942, -14.296], ["Kindia", 10.057, -12.865], ["Mamou", 10.375, -12.091], ["Labé", 11.318, -12.283], ["Faranah", 10.041, -10.743], ["Kankan", 10.385, -9.306], ["Siguiri", 11.422, -9.168], ["Kissidougou", 9.185, -10.100], ["Guéckédou", 8.567, -10.133], ["N'Zérékoré", 7.756, -8.818]] },
  "Burkina Faso": { ind: "226", villes: [["Ouagadougou", 12.371, -1.520], ["Bobo-Dioulasso", 11.178, -4.297], ["Koudougou", 12.252, -2.363], ["Banfora", 10.633, -4.761], ["Niangoloko", 10.280, -4.920], ["Dédougou", 12.463, -3.461], ["Ouahigouya", 13.583, -2.417], ["Kaya", 13.091, -1.084], ["Dori", 14.035, -0.034], ["Tenkodogo", 11.780, -0.370], ["Pô", 11.167, -1.150], ["Fada N'Gourma", 12.062, 0.358], ["Kantchari", 12.480, 1.520]] },
  "Côte d'Ivoire": { ind: "225", villes: [["Abidjan", 5.290, -4.010, 1], ["San-Pédro", 4.748, -6.636, 1], ["Aboisso", 5.468, -3.207], ["Yamoussoukro", 6.827, -5.289], ["Gagnoa", 6.131, -5.951], ["Daloa", 6.877, -6.450], ["Man", 7.413, -7.554], ["Bouaké", 7.690, -5.030], ["Bondoukou", 8.040, -2.800], ["Odienné", 9.510, -7.564], ["Korhogo", 9.458, -5.630], ["Ferkessédougou", 9.593, -5.194], ["Ouangolodougou", 9.968, -5.149]] },
  "Ghana": { ind: "233", zero: true, villes: [["Tema", 5.669, -0.017, 1], ["Takoradi", 4.898, -1.760, 1], ["Accra", 5.603, -0.187], ["Cape Coast", 5.106, -1.247], ["Elubo", 5.274, -2.758], ["Aflao", 6.117, 1.183], ["Kumasi", 6.688, -1.624], ["Techiman", 7.583, -1.933], ["Kintampo", 8.056, -1.731], ["Tamale", 9.404, -0.853], ["Wa", 10.060, -2.509], ["Bolgatanga", 10.786, -0.851], ["Paga", 10.988, -1.112]] },
  "Togo": { ind: "228", villes: [["Lomé", 6.137, 1.212, 1], ["Kpalimé", 6.900, 0.630], ["Notsé", 6.950, 1.170], ["Atakpamé", 7.533, 1.133], ["Sokodé", 8.983, 1.133], ["Kara", 9.551, 1.186], ["Dapaong", 10.862, 0.205], ["Cinkassé", 11.096, 0.001]] },
  "Bénin": { ind: "229", villes: [["Cotonou", 6.366, 2.418, 1], ["Porto-Novo", 6.497, 2.605], ["Abomey-Calavi", 6.448, 2.356], ["Sèmè-Kpodji", 6.383, 2.617], ["Bohicon", 7.178, 2.067], ["Parakou", 9.337, 2.630], ["Djougou", 9.708, 1.666], ["Natitingou", 10.304, 1.380], ["Kandi", 11.134, 2.938], ["Malanville", 11.862, 3.383]] },
  "Niger": { ind: "227", villes: [["Niamey", 13.512, 2.112], ["Tillabéri", 14.211, 1.453], ["Dosso", 13.049, 3.194], ["Gaya", 11.884, 3.447], ["Birni N'Konni", 13.796, 5.250], ["Tahoua", 14.889, 5.266], ["Maradi", 13.500, 7.102], ["Zinder", 13.806, 8.988], ["Agadez", 16.974, 7.991], ["Diffa", 13.315, 12.611]] },
  "Nigeria": { ind: "234", zero: true, villes: [["Lagos (Apapa)", 6.449, 3.364, 1], ["Lagos", 6.524, 3.379], ["Port Harcourt", 4.815, 7.049, 1], ["Seme", 6.380, 2.720], ["Abeokuta", 7.145, 3.361], ["Ibadan", 7.378, 3.947], ["Ilorin", 8.497, 4.542], ["Benin City", 6.335, 5.627], ["Warri", 5.517, 5.750], ["Onitsha", 6.145, 6.788], ["Aba", 5.107, 7.367], ["Abuja", 9.076, 7.399], ["Jos", 9.896, 8.858], ["Kaduna", 10.510, 7.416], ["Kano", 12.002, 8.592], ["Katsina", 12.990, 7.600], ["Jibia", 13.094, 7.226], ["Sokoto", 13.006, 5.247], ["Illela", 13.730, 5.300], ["Maiduguri", 11.846, 13.160]] },
  "Sierra Leone": { ind: "232", zero: true, villes: [["Freetown", 8.484, -13.234, 1], ["Lungi", 8.616, -13.195], ["Kambia", 9.126, -12.918], ["Makeni", 8.886, -12.044], ["Bo", 7.965, -11.739], ["Kenema", 7.877, -11.190], ["Koidu", 8.644, -10.971]] },
  "Liberia": { ind: "231", zero: true, villes: [["Monrovia", 6.301, -10.797, 1], ["Buchanan", 5.881, -10.047, 1], ["Kakata", 6.531, -10.353], ["Gbarnga", 6.995, -9.472], ["Ganta", 7.235, -8.981], ["Harper", 4.375, -7.717]] },
  "Cap-Vert": { ind: "238", villes: [["Praia", 14.933, -23.513, 1], ["Mindelo", 16.890, -24.980, 1]] },
};
const PAYS = Object.keys(PAYS_INFO);
const TYPES = ["Conteneur", "Véhicule", "Vrac", "Colis / palettes", "Citerne", "Autre"];
const DEPART_DEFAUT = "Port autonome de Dakar";
const sansAccent = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
// Cherche une ville connue (d'abord dans le pays indiqué) et renvoie ses coordonnées
function trouverVille(nom, pays) {
  const n = sansAccent(nom);
  if (!n) return null;
  const listes = pays && PAYS_INFO[pays] ? [[pays, PAYS_INFO[pays]]] : [];
  for (const [p, info] of listes.concat(Object.entries(PAYS_INFO))) {
    const v = info.villes.find(x => sansAccent(x[0]) === n) || info.villes.find(x => sansAccent(x[0]).replace(/^port autonome de /, "") === n);
    if (v) return { nom: v[0], lat: v[1], lng: v[2], pays: p };
  }
  return null;
}
const paysDeLEntreprise = () => (etat.entreprise && etat.entreprise.pays) || "Sénégal";
function villeParDefaut(pays) {
  const v = PAYS_INFO[pays]?.villes || [];
  return (v.find(x => x[3]) || v[0] || [""])[0];
}
const RAFRAICHIR_MS = 60000;
const CONDITIONS_FR = [
  "Pendant chaque mission, la position du téléphone est envoyée automatiquement à l'entreprise de transit, même écran éteint.",
  "Le suivi démarre quand le départ est enregistré et s'arrête tout seul à la livraison. En dehors des missions, aucune position n'est gardée.",
  "Les positions servent uniquement à suivre la marchandise et à informer le client.",
  "Le chauffeur garde le téléphone allumé et chargé pendant le trajet.",
  "Le chauffeur peut demander à arrêter le suivi en prévenant le transitaire.",
];
const CONDITIONS_EN = [
  "During each mission, the phone's position is sent automatically to the forwarding company, even with the screen off.",
  "Tracking starts when the departure is recorded and stops by itself at delivery. Outside missions, no position is kept.",
  "Positions are used only to follow the goods and to inform the customer.",
  "The driver keeps the phone switched on and charged during the trip.",
  "The driver can ask to stop tracking by telling the forwarder.",
];
const CONDITIONS = LANGUE === "en" ? CONDITIONS_EN : CONDITIONS_FR;

const sb = supabase.createClient(SB_URL, SB_CLE, { auth: { persistSession: true, autoRefreshToken: true } });

const etat = { session: null, profil: null, entreprise: null, minuteries: [], cartes: [] };

// ───────────────────────── Outils ─────────────────────────
function h(tag, attrs, ...enfants) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "style") el.style.cssText = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else if (k === "html") el.innerHTML = v; // réservé au contenu écrit ici, jamais aux données
    else if (v === true) el.setAttribute(k, "");
    else if (k === "placeholder" || k === "title" || k === "aria-label") el.setAttribute(k, tr(v));
    else el.setAttribute(k, v);
  }
  for (const e of enfants.flat(Infinity)) {
    if (e === null || e === undefined || e === false) continue;
    el.append(e instanceof Node ? e : document.createTextNode(tr(String(e))));
  }
  return el;
}
const $ = (s, r = document) => r.querySelector(s);

function normaliserIdentifiant(v) {
  const s = String(v ?? "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "").replace(/^\+/, "");
  return /^[a-z0-9._-]{3,40}$/.test(s) ? s : null;
}
// Numéro au format international pour WhatsApp. Sans indicatif, on prend celui du pays du transitaire.
function numeroWa(v, pays) {
  const brut = String(v ?? "").trim();
  let d = brut.replace(/\D/g, "");
  if (!d) return "";
  if (brut.startsWith("+")) return d;
  if (d.startsWith("00")) return d.slice(2);
  const indicatifs = Object.values(PAYS_INFO).map(p => p.ind);
  if (d.length >= 11 && indicatifs.some(i => d.startsWith(i))) return d; // déjà avec indicatif
  const info = PAYS_INFO[pays || paysDeLEntreprise()] || PAYS_INFO["Sénégal"];
  if (info.zero && d.startsWith("0")) d = d.slice(1); // Ghana, Nigeria… : le 0 local disparaît
  return info.ind + d;
}
function lienWa(numero, texte, pays) {
  const n = numeroWa(numero, pays);
  return "https://wa.me/" + (n || "") + "?text=" + encodeURIComponent(texte || "");
}
function motDePasseAuHasard() {
  const a = "abcdefghjkmnpqrstuvwxyz23456789";
  const t = new Uint32Array(8); crypto.getRandomValues(t);
  return Array.from(t, x => a[x % a.length]).join("");
}
const fmtDate = d => d ? new Date(d).toLocaleString(LOCALE, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";
// Durée écoulée sans « il y a » : « 5 min », « 3 h », « 2 j » / « 2 d »
function duree(d) {
  const sec = Math.max(0, (Date.now() - new Date(d).getTime()) / 1000);
  if (sec < 3600) return Math.max(1, Math.round(sec / 60)) + " min";
  if (sec < 86400) return Math.round(sec / 3600) + " h";
  return Math.round(sec / 86400) + (LANGUE === "en" ? " d" : " j");
}
function ilYa(d) {
  if (!d) return LANGUE === "en" ? "never" : "jamais";
  if ((Date.now() - new Date(d).getTime()) / 1000 < 90) return tr("à l'instant");
  return LANGUE === "en" ? duree(d) + " ago" : "il y a " + duree(d);
}
function distanceKm(pts) {
  let km = 0;
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1], pts[i]];
    const R = 6371, dLat = (b[0] - a[0]) * Math.PI / 180, dLng = (b[1] - a[1]) * Math.PI / 180;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
    km += 2 * R * Math.asin(Math.sqrt(x));
  }
  return km;
}

const MESSAGES = {
  "Invalid login credentials": tr("Identifiant ou mot de passe incorrect."),
  "User is banned": tr("Ce compte est suspendu. Contactez l'administrateur."),
  identifiant_invalide: tr("Identifiant invalide : 3 à 40 caractères, lettres, chiffres, point ou tiret (un numéro de téléphone convient)."),
  mot_de_passe_trop_court: tr("Le mot de passe doit faire au moins 6 caractères."),
  identifiant_deja_pris: tr("Cet identifiant est déjà utilisé. Choisissez-en un autre."),
  admin_existe_deja: tr("Le compte administrateur existe déjà."),
  entreprise_requise: tr("Indiquez le nom de l'entreprise."),
  client_a_deja_un_compte: tr("Ce client a déjà un accès."),
  client_introuvable: tr("Client introuvable."),
  interdit: tr("Vous n'avez pas le droit de faire cela."),
  non_connecte: tr("Votre session a expiré. Reconnectez-vous."),
  consentement_requis: tr("Le chauffeur doit d'abord accepter les conditions de suivi."),
  telephone_non_relie: tr("Le téléphone de ce chauffeur n'est pas encore relié."),
  abonnement_expire: tr("Votre abonnement a expiré : renouvelez-le dans l'onglet Abonnement pour enregistrer de nouveaux départs."),
  limite_forfait: tr("Votre forfait ne permet pas de relier plus de téléphones. Passez au forfait supérieur dans l'onglet Abonnement."),
  reference_requise: tr("Indiquez la référence de la transaction (au moins 4 caractères)."),
  paiements_reference_unique: tr("Cette référence de transaction a déjà été utilisée."),
  duree_invalide: tr("Durée invalide."),
  forfait_invalide: tr("Forfait invalide."),
  trop_de_paiements_en_attente: tr("Vous avez déjà plusieurs paiements en attente de vérification."),
  paiement_deja_traite: tr("Ce paiement a déjà été traité."),
  lien_invalide: tr("Le lien doit commencer par https:// (sans espace)."),
  moyen_invalide: tr("Ce moyen de paiement n'est pas disponible."),
  valeur_invalide: tr("Valeur invalide."),
  sans_html: tr("Les caractères < et > ne sont pas autorisés."),
  telephone_jamais_connecte: tr("Le QR code de ce chauffeur n'a pas encore été scanné : le téléphone n'est pas connecté. Scannez le dernier QR code dans l'application Suivi Chauffeur."),
  telephone_non_protege: tr("Le téléphone de ce chauffeur n'est pas protégé contre la désinstallation. Faites l'étape 6 dans l'application Suivi Chauffeur."),
  chauffeur_introuvable: tr("Chauffeur introuvable."),
  arrivee_requise: tr("Indiquez le lieu d'arrivée."),
  depart_requis: tr("Indiquez la ville de départ."),
  temoin_requis: tr("Indiquez le nom de la personne présente."),
  mission_introuvable_ou_deja_livree: tr("Cette marchandise est déjà livrée."),
  pas_encore_arrivee: tr("La marchandise n'est pas encore arrivée à destination."),
  lien_invalide: tr("Ce lien n'est pas valide."),
  erreur_serveur: tr("Le serveur a rencontré un problème. Réessayez dans un instant."),
};
function texteErreur(e) {
  const brut = typeof e === "string" ? e : (e?.message || e?.erreur || e?.error_description || "");
  for (const [cle, txt] of Object.entries(MESSAGES)) if (brut.includes(cle)) return txt;
  if (/Failed to fetch|NetworkError|Load failed/i.test(brut)) return tr("Pas de connexion internet. Vérifiez le réseau et réessayez.");
  return tr("Erreur : ") + (brut || "inconnue");
}
function message(conteneur, type, texte) {
  conteneur.replaceChildren(texte ? h("div", { class: "msg " + type }, texte) : "");
}

async function appelComptes(action, donnees = {}) {
  const { data: s } = await sb.auth.getSession();
  const jeton = s?.session?.access_token || SB_CLE;
  const r = await fetch(FONCTION_COMPTES, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + jeton, apikey: SB_CLE },
    body: JSON.stringify({ action, ...donnees }),
  });
  let j = {};
  try { j = await r.json(); } catch { /* réponse vide */ }
  if (!r.ok || j.ok === false) throw new Error(j.erreur || ("http_" + r.status));
  return j;
}

async function rpc(nom, params) {
  const { data, error } = await sb.rpc(nom, params);
  if (error) throw error;
  return data;
}

// Réduit une photo avant l'envoi (réseau lent) : 1600 px maximum, JPEG
async function reduirePhoto(fichier) {
  if (!fichier || !fichier.type.startsWith("image/")) return fichier;
  try {
    const img = await createImageBitmap(fichier);
    const max = 1600, k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise(res => c.toBlob(res, "image/jpeg", 0.8));
    return blob || fichier;
  } catch { return fichier; }
}

function fenetre(titre, contenu, { large } = {}) {
  const voile = h("div", { class: "voile", onclick: e => { if (e.target === voile) fermer(); } });
  const fermer = () => voile.remove();
  voile.append(h("div", { class: "fenetre", style: large ? "max-width:720px" : "" },
    h("div", { class: "fenetre-tete" }, h("h2", null, titre), h("button", { class: "fermer", "aria-label": tr("Fermer"), onclick: fermer }, "×")),
    contenu));
  document.body.append(voile);
  return fermer;
}

function nettoyer() {
  etat.minuteries.forEach(clearInterval); etat.minuteries = [];
  etat.cartes.forEach(c => { try { c.remove(); } catch { /* déjà retirée */ } }); etat.cartes = [];
}
function toutesLes(ms, f) { const id = setInterval(f, ms); etat.minuteries.push(id); return id; }

// ───────────────────────── Carte ─────────────────────────
function nouvelleCarte(el) {
  const carte = L.map(el, { zoomControl: true, attributionControl: true }).setView([14.0, -11.5], 5);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(carte);
  etat.cartes.push(carte);
  setTimeout(() => carte.invalidateSize(), 50);
  return carte;
}
function repere(classe) {
  return L.divIcon({ className: "", html: '<div class="repere ' + (classe || "") + '"></div>', iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] });
}
const iconeVille = type => L.divIcon({ className: "", html: '<div class="ville ' + type + '"></div>', iconSize: [16, 16], iconAnchor: [8, 8] });
const iconeDepart = () => L.divIcon({ className: "", html: '<div class="point-depart"></div>', iconSize: [14, 14], iconAnchor: [7, 7] });

// ───────────────────────── Application installable (Android, iPhone, ordinateur) ─────────────────────────
let invitationInstall = null;
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => { /* site utilisable sans */ }); });
}
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); invitationInstall = e;
  document.querySelectorAll(".bouton-installer").forEach(b => b.classList.remove("cache"));
});
window.addEventListener("appinstalled", () => { invitationInstall = null; document.querySelectorAll(".bloc-installer").forEach(b => b.remove()); });
const estInstallee = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const estIphone = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
// Bloc « Installer l'application » : bouton direct sur Android/ordinateur, explication sur iPhone. Rien si déjà installée.
function blocInstallation(compact) {
  if (estInstallee()) return null;
  const aide = h("p", { class: "muet petit", style: "margin:6px 0 0" },
    estIphone() ? tr("Sur iPhone : touchez le bouton Partager (le carré avec une flèche vers le haut) en bas de Safari, puis « Sur l'écran d'accueil », puis « Ajouter ».")
      : tr("Sur Android : ouvrez le menu ⋮ de Chrome, puis « Installer l'application » ou « Ajouter à l'écran d'accueil »."));
  const bouton = h("button", { type: "button", class: "btn jaune petit bouton-installer" + (invitationInstall ? "" : " cache"), onclick: async () => {
    if (!invitationInstall) return;
    invitationInstall.prompt();
    try { await invitationInstall.userChoice; } catch { /* refus */ }
    invitationInstall = null;
  } }, tr("📲 Installer l'application"));
  return h("div", { class: (compact ? "" : "bloc ") + "bloc-installer", style: compact ? "margin-top:18px;padding-top:14px;border-top:1px solid var(--ligne)" : "" },
    h("h3", null, tr("Installer Suivi Chargements sur ce téléphone")),
    h("p", { class: "muet petit", style: "margin:6px 0 0" }, tr("Ajoutez l'application à l'écran d'accueil : elle s'ouvrira en plein écran, comme une vraie application.")),
    estIphone() ? null : h("div", { class: "btns", style: "margin-top:10px" }, bouton),
    aide);
}

// ───────────────────────── Démarrage ─────────────────────────
async function demarrer() {
  const jetonPublic = new URLSearchParams(location.search).get("s");
  if (jetonPublic) return pagePublique(jetonPublic);

  const { data } = await sb.auth.getSession();
  etat.session = data.session;
  sb.auth.onAuthStateChange((evt, session) => {
    etat.session = session;
    if (evt === "SIGNED_OUT") { etat.profil = null; afficherConnexion(); }
  });
  if (!etat.session) return afficherConnexion();
  await chargerProfil();
}

async function chargerProfil() {
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return afficherConnexion();
  const { data: p, error } = await sb.from("profils").select("*").eq("user_id", user.id).maybeSingle();
  if (error || !p) {
    await sb.auth.signOut();
    return afficherConnexion(tr("Ce compte n'a pas d'espace. Contactez l'administrateur."));
  }
  etat.profil = p;
  if (p.entreprise_id) {
    const { data: e } = await sb.from("entreprises").select("*").eq("id", p.entreprise_id).maybeSingle();
    etat.entreprise = e;
  }
  await chargerAbonnement();
  window.onhashchange = router;
  if (!location.hash) location.hash = accueilDuRole();
  else router();
}
const accueilDuRole = () => etat.profil.role === "client" ? "#/marchandises" : "#/carte";

// ───────────────────────── Connexion ─────────────────────────
async function afficherConnexion(avertissement) {
  nettoyer();
  window.onhashchange = null;
  const msg = h("div");
  const ident = h("input", { type: "text", id: "ident", autocomplete: "username", autocapitalize: "none", placeholder: tr("Ex. 771234567 ou prenom.nom"), required: true });
  const mdp = h("input", { type: "password", id: "mdp", autocomplete: "current-password", required: true });
  const bouton = h("button", { class: "btn large", type: "submit" }, tr("Se connecter"));
  const zonePremier = h("div");

  const form = h("form", { onsubmit: async e => {
    e.preventDefault();
    const id = normaliserIdentifiant(ident.value);
    if (!id) return message(msg, "err", MESSAGES.identifiant_invalide);
    bouton.disabled = true; message(msg, "info", tr("Connexion…"));
    const { error } = await sb.auth.signInWithPassword({ email: id + "@" + DOMAINE_COMPTES, password: mdp.value });
    bouton.disabled = false;
    if (error) return message(msg, "err", texteErreur(error));
    message(msg, "", "");
    location.hash = "";
    await chargerProfil();
  } },
    h("label", { for: "ident" }, tr("Identifiant")), ident,
    h("label", { for: "mdp" }, tr("Mot de passe")), mdp,
    h("div", { class: "btns" }, bouton), msg);

  document.getElementById("app").replaceChildren(
    h("div", { class: "connexion" },
      h("div", { class: "bloc" },
        h("div", { style: "display:flex;justify-content:space-between;align-items:flex-start;gap:10px" }, logo(true), boutonLangue(true)),
        h("p", { class: "muet", style: "margin:6px 0 4px" }, tr("Suivi en direct des marchandises au départ du port de Dakar.")),
        avertissement ? h("div", { class: "msg err" }, avertissement) : null,
        form, zonePremier, blocInstallation(true))));

  // Premier lancement : création du compte administrateur
  try {
    const r = await appelComptes("etat");
    if (!r.admin_existe) zonePremier.replaceChildren(formulairePremierAdmin());
  } catch { /* serveur injoignable : on garde le formulaire de connexion */ }
}

function formulairePremierAdmin() {
  const msg = h("div");
  const nom = h("input", { type: "text", id: "pa-nom", placeholder: tr("Votre nom") });
  const ident = h("input", { type: "text", id: "pa-id", autocapitalize: "none", placeholder: tr("Ex. franck ou 771234567") });
  const mdp = h("input", { type: "password", id: "pa-mdp", autocomplete: "new-password", placeholder: tr("6 caractères minimum") });
  const btn = h("button", { class: "btn jaune large", type: "submit" }, tr("Créer mon compte administrateur"));
  return h("div", { class: "msg info", style: "margin-top:18px" },
    h("b", null, tr("Premier lancement")),
    h("p", { style: "margin:4px 0 0" }, tr("Aucun administrateur n'existe encore. Créez le vôtre maintenant : c'est « Mon espace », qui voit tout.")),
    h("form", { onsubmit: async e => {
      e.preventDefault();
      btn.disabled = true; message(msg, "info", tr("Création…"));
      try {
        await appelComptes("premier_admin", { nom: nom.value, identifiant: ident.value, mot_de_passe: mdp.value });
        const id = normaliserIdentifiant(ident.value);
        const { error } = await sb.auth.signInWithPassword({ email: id + "@" + DOMAINE_COMPTES, password: mdp.value });
        if (error) throw error;
        location.hash = ""; await chargerProfil();
      } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
    } },
      h("label", { for: "pa-nom" }, tr("Nom")), nom,
      h("label", { for: "pa-id" }, tr("Identifiant de connexion")), ident,
      h("label", { for: "pa-mdp" }, tr("Mot de passe")), mdp,
      h("div", { class: "btns" }, btn), msg));
}

function logo(sombre) {
  return h("a", { class: "logo", href: "#", style: sombre ? "color:var(--marque)" : "" },
    h("span", { html: '<svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="' + (sombre ? "#0f3d3e" : "#f2c14e") + '"/><path d="M6 20h14v-8H6zM20 14h4l3 3v3h-7z" fill="' + (sombre ? "#f2c14e" : "#0f3d3e") + '"/><circle cx="10" cy="22" r="2.5" fill="#fff"/><circle cx="23" cy="22" r="2.5" fill="#fff"/></svg>' }),
    h("span", null, "Suivi Chargements", h("small", null, tr("Port de Dakar → Afrique de l'Ouest"))));
}

// ───────────────────────── Habillage et navigation ─────────────────────────
const MENUS = {
  admin: [["#/carte", tr("Carte")], ["#/dossiers", tr("Marchandises")], ["#/transitaires", tr("Transitaires")], ["#/abonnements", tr("Abonnements")], ["#/telephones", tr("Téléphones")], ["#/compte", tr("Mon compte")]],
  transitaire: [["#/carte", tr("Carte")], ["#/depart", tr("Nouveau départ")], ["#/dossiers", tr("Marchandises")], ["#/chauffeurs", tr("Chauffeurs")], ["#/clients", tr("Clients")], ["#/abonnement", tr("Abonnement")], ["#/compte", tr("Mon compte")]],
  client: [["#/marchandises", tr("Mes marchandises")], ["#/abonnement", tr("Abonnement")], ["#/compte", tr("Mon compte")]],
};
const NOM_ESPACE = { admin: tr("Mon espace · Administrateur"), transitaire: tr("Espace transitaire"), client: tr("Espace client") };

function habillage(contenu) {
  const p = etat.profil;
  const actuel = "#/" + (location.hash.slice(2).split("/")[0] || "");
  const sousTitre = p.role === "admin" ? tr("Administrateur") : (etat.entreprise?.nom || "") + (p.role === "client" ? " · " + p.nom : "");
  document.getElementById("app").replaceChildren(
    h("header", { class: "entete" },
      h("div", { class: "entete-in" }, logo(false),
        h("div", { class: "espace" }, h("span", { class: "pastille", title: NOM_ESPACE[p.role] }, sousTitre || NOM_ESPACE[p.role]), boutonLangue())),
      h("nav", { class: "onglets" }, MENUS[p.role].map(([href, txt]) =>
        h("a", { href, class: href === actuel || (href === "#/dossiers" && actuel === "#/dossier") || (href === "#/marchandises" && actuel === "#/dossier") ? "actif" : "" }, txt)))),
    h("main", null, bandeauAbonnement(), contenu),
    h("div", { class: "pied" }, NOM_ESPACE[p.role]));
  const actif = document.querySelector(".onglets a.actif");
  if (actif) actif.scrollIntoView({ inline: "center", block: "nearest" });
}

function router() {
  if (!etat.profil) return;
  nettoyer();
  const [page, arg] = location.hash.slice(2).split("/");
  const role = etat.profil.role;
  const pages = {
    admin: { carte: pageCarte, dossiers: pageDossiers, dossier: pageDossier, transitaires: pageTransitaires, abonnements: pageAbonnementsAdmin, telephones: pageTelephones, compte: pageCompte },
    transitaire: { carte: pageCarte, depart: pageDepart, dossiers: pageDossiers, dossier: pageDossier, chauffeurs: pageChauffeurs, clients: pageClients, abonnement: pageAbonnement, compte: pageCompte },
    client: { marchandises: pageDossiers, dossier: pageDossier, abonnement: pageAbonnement, compte: pageCompte },
  }[role];
  const f = pages[page];
  if (!f) { location.hash = accueilDuRole(); return; }
  const zone = h("div", null, h("div", { class: "chargement" }, tr("Chargement…")));
  habillage(zone);
  Promise.resolve(f(zone, arg ? decodeURIComponent(arg) : null)).catch(err => {
    zone.replaceChildren(h("div", { class: "msg err" }, texteErreur(err)));
  });
}

// ───────────────────────── État d'une mission : en route → arrivée → livrée ─────────────────────────
const CLOTURES = { client: "confirmée par le client", manuel: "enregistrée par le transitaire",
  auto_sortie: "automatique, le camion est reparti après le déchargement", auto_delai: "automatique, 72 h après l'arrivée" };
function etiquetteEtat(m, detail) {
  if (m.fin) return h("span", { class: "etq ok" }, detail ? tr("Livrée le ") + fmtDate(m.fin) : tr("Livrée"));
  if (m.arrivee_le) return h("span", { class: "etq arrivee" }, detail ? tr("Arrivée le ") + fmtDate(m.arrivee_le) : tr("Arrivée à destination"));
  return h("span", { class: "etq route" }, tr("En route"));
}

// ───────────────────────── Alertes du téléphone pendant une mission ─────────────────────────
// protege === false : protection contre la désinstallation retirée ; etat_app "gps_coupe" ; plus de contact depuis 2 h
function alertesTelephone(t) {
  if (!t) return [];
  const a = [];
  if (t.protege === false) a.push(tr("Protection retirée"));
  if (t.etat_app === "gps_coupe") a.push(tr("Localisation coupée"));
  const contact = t.contact || t.dernier_contact;
  if (contact && (Date.now() - new Date(contact)) / 60000 > 60) a.push(tr("Téléphone muet depuis ") + duree(contact));
  return a;
}

// ───────────────────────── Carte de toutes les missions en cours ─────────────────────────
const MAX_LISTE = 100;
function selectPays(tous, valeur) {
  return h("select", null, h("option", { value: "" }, tous), PAYS.map(p => h("option", { value: p, selected: p === valeur }, p)));
}
const trajetTexte = m => tr(m.depart || DEPART_DEFAUT) + (m.pays_depart && m.pays_depart !== m.pays_arrivee ? " (" + tr(m.pays_depart) + ")" : "") +
  " → " + (m.arrivee || "?") + (m.pays_arrivee ? " (" + tr(m.pays_arrivee) + ")" : "");

async function pageCarte(zone) {
  const role = etat.profil.role;
  const elCarte = h("div", { class: "carte haute" });
  const chiffres = h("div", { class: "chiffres" });
  const liste = h("div", { class: "liste" });
  const recherche = h("input", { type: "search", placeholder: tr("Chercher : ville, conteneur, plaque, code…") });
  const filtrePays = selectPays(tr("Tous les pays"));
  const filtreSignal = h("select", null, h("option", { value: "" }, tr("Tous les signaux")), h("option", { value: "recent" }, tr("Signal récent")), h("option", { value: "ancien" }, tr("Sans signal récent")), role !== "client" ? h("option", { value: "alerte" }, tr("Alertes")) : null);
  const filtreE = role === "admin" ? h("select", null, h("option", { value: "" }, tr("Tous les transitaires"))) : null;
  zone.replaceChildren(
    h("div", { class: "titre-page" }, h("h1", null, role === "admin" ? tr("Toutes les marchandises en route") : tr("Vos marchandises en route")),
      h("span", { class: "muet petit", id: "maj" }, "")),
    chiffres, h("div", { class: "filtres" }, recherche, filtrePays, filtreSignal, filtreE), elCarte,
    h("h2", { style: "margin:18px 0 10px" }, tr("En route")), liste);
  const carte = nouvelleCarte(elCarte);
  // Regroupement des camions proches : la carte reste lisible avec des milliers de camions
  const couche = (L.markerClusterGroup ? L.markerClusterGroup({ maxClusterRadius: 45, showCoverageOnHover: false }) : L.layerGroup()).addTo(carte);
  let premier = true;
  let lignes = [];

  const noms = {};
  if (role === "admin") {
    const { data } = await sb.from("entreprises").select("id,nom").order("nom");
    (data || []).forEach(e => { noms[e.id] = e.nom; filtreE.append(h("option", { value: e.id }, e.nom)); });
  }

  function afficher() {
    const q = sansAccent(recherche.value);
    const res = lignes.filter(m => {
      const age = m.horodatage ? (Date.now() - new Date(m.horodatage)) / 60000 : Infinity;
      if (filtreSignal.value === "recent" && age >= 45) return false;
      if (filtreSignal.value === "ancien" && age < 45) return false;
      if (filtreSignal.value === "alerte" && !alertesTelephone(m).length) return false;
      if (filtrePays.value && m.pays_depart !== filtrePays.value && m.pays_arrivee !== filtrePays.value) return false;
      if (filtreE && filtreE.value && m.entreprise_id !== filtreE.value) return false;
      if (q && !sansAccent([m.code, m.titre, m.depart, m.arrivee, m.pays_depart, m.pays_arrivee, m.plaque, noms[m.entreprise_id]].join(" ")).includes(q)) return false;
      return true;
    });
    couche.clearLayers();
    const marqueurs = [], bornes = [];
    for (const m of res) {
      if (m.lat == null) continue;
      const age = (Date.now() - new Date(m.horodatage)) / 60000;
      const mk = L.marker([m.lat, m.lng], { icon: repere(alertesTelephone(m).length ? "alerte" : age > 90 ? "vieux" : "") });
      mk.bindPopup(() => h("div", null, h("b", null, m.titre || m.code), h("br"), trajetTexte(m), h("br"),
        h("span", { class: "muet" }, tr("Position ") + ilYa(m.horodatage) + (m.vitesse_kmh ? " · " + Math.round(m.vitesse_kmh) + " km/h" : "")),
        role === "admin" && noms[m.entreprise_id] ? [h("br"), noms[m.entreprise_id]] : null, h("br"),
        h("a", { href: "#/dossier/" + encodeURIComponent(m.code) }, tr("Ouvrir le dossier"))));
      marqueurs.push(mk); bornes.push([m.lat, m.lng]);
    }
    if (couche.addLayers) couche.addLayers(marqueurs); else marqueurs.forEach(mk => mk.addTo(couche));
    if (premier && bornes.length) { carte.fitBounds(bornes, { padding: [40, 40], maxZoom: 12 }); premier = false; }

    liste.replaceChildren(...res.slice(0, MAX_LISTE).map(m => {
      const age = m.horodatage ? (Date.now() - new Date(m.horodatage)) / 60000 : Infinity;
      return h("div", { class: "ligne cliquable", onclick: () => { location.hash = "#/dossier/" + encodeURIComponent(m.code); } },
        h("div", { class: "icone-rond" }, "🚚"),
        h("div", { class: "corps" },
          h("div", { class: "t" }, m.titre || m.code),
          h("div", { class: "muet petit" }, trajetTexte(m) + (m.plaque ? " · " + m.plaque : "") + (role === "admin" && noms[m.entreprise_id] ? " · " + noms[m.entreprise_id] : "")),
          h("div", { class: "petit", style: "display:flex;gap:6px;flex-wrap:wrap" }, m.lat == null ? h("span", { class: "etq alerte" }, tr("En attente du premier signal"))
            : h("span", { class: "etq " + (age > 90 ? "alerte" : "route") }, tr("Position ") + ilYa(m.horodatage)),
            m.arrivee_le ? h("span", { class: "etq arrivee" }, tr("Arrivée le ") + fmtDate(m.arrivee_le)) : null,
            alertesTelephone(m).map(x => h("span", { class: "etq rouge" }, x)))));
    }));
    if (res.length > MAX_LISTE) liste.append(h("div", { class: "vide" }, (res.length - MAX_LISTE) + tr(" autres camions sur la carte. Utilisez la recherche ou les filtres pour les trouver.")));
    if (!res.length) liste.append(h("div", { class: "vide bloc" }, lignes.length ? tr("Aucun camion ne correspond aux filtres.") : tr("Aucune marchandise en route pour le moment.")));
  }

  async function charger() {
    lignes = await rpc("carte_en_cours");
    const recents = lignes.filter(m => m.horodatage && (Date.now() - new Date(m.horodatage)) / 60000 < 45).length;
    const nbAlertes = lignes.filter(m => alertesTelephone(m).length).length;
    const nbArrivees = lignes.filter(m => m.arrivee_le).length;
    const pays = new Set(lignes.flatMap(m => [m.pays_depart, m.pays_arrivee]).filter(Boolean));
    chiffres.replaceChildren(
      h("div", { class: "chiffre" }, h("b", null, lignes.length.toLocaleString(LOCALE)), tr("en route")),
      h("div", { class: "chiffre" }, h("b", null, recents.toLocaleString(LOCALE)), tr("signal récent (< 45 min)")),
      h("div", { class: "chiffre" }, h("b", null, (lignes.length - recents).toLocaleString(LOCALE)), tr("sans signal récent")),
      h("div", { class: "chiffre" }, h("b", null, nbArrivees.toLocaleString(LOCALE)), tr("arrivées")),
      role !== "client" ? h("div", { class: "chiffre", style: nbAlertes ? "border-color:var(--rouge)" : "" }, h("b", { style: nbAlertes ? "color:var(--rouge)" : "" }, nbAlertes.toLocaleString(LOCALE)), tr("alertes")) : null,
      h("div", { class: "chiffre" }, h("b", null, String(pays.size)), pays.size > 1 ? tr("pays concernés") : tr("pays concerné")));
    afficher();
    const maj = $("#maj"); if (maj) maj.textContent = tr("Mis à jour ") + new Date().toLocaleTimeString(LOCALE, { hour: "2-digit", minute: "2-digit" });
  }
  let attente;
  recherche.addEventListener("input", () => { clearTimeout(attente); attente = setTimeout(afficher, 250); });
  [filtrePays, filtreSignal, filtreE].filter(Boolean).forEach(el => el.addEventListener("input", afficher));
  await charger();
  toutesLes(RAFRAICHIR_MS, () => charger().catch(() => {}));
}

// ───────────────────────── Liste des marchandises (recherche faite par le serveur) ─────────────────────────
async function pageDossiers(zone) {
  const role = etat.profil.role;
  if (role === "client" && etat.abonnement && !etat.abonnement.actif) {
    zone.replaceChildren(h("h1", null, tr("Mes marchandises")), h("div", { class: "bloc", style: "margin-top:14px" },
      h("p", { style: "margin-top:0" }, tr("Votre abonnement a expiré : vos marchandises ne sont plus visibles ici (le lien WhatsApp reste disponible).")),
      h("a", { class: "btn jaune", href: "#/abonnement" }, tr("Choisir un forfait"))));
    return;
  }
  const [entreprises, clients] = await Promise.all([
    role === "admin" ? sb.from("entreprises").select("id,nom").order("nom") : Promise.resolve({ data: [] }),
    role === "transitaire" ? sb.from("clients").select("id,nom") : Promise.resolve({ data: [] }),
  ]);
  const nomE = Object.fromEntries((entreprises.data || []).map(e => [e.id, e.nom]));
  const nomC = Object.fromEntries((clients.data || []).map(c => [c.id, c.nom]));

  const recherche = h("input", { type: "search", placeholder: tr("Chercher : n° conteneur, ville, plaque, code…") });
  const filtreEtat = h("select", null, h("option", { value: "" }, tr("Toutes")), h("option", { value: "route" }, tr("En route")), h("option", { value: "livre" }, tr("Livrées")));
  const filtrePays = selectPays(tr("Tous les pays"));
  const filtreE = role === "admin" ? h("select", null, h("option", { value: "" }, tr("Tous les transitaires")),
    Object.entries(nomE).map(([id, n]) => h("option", { value: id }, n))) : null;
  const liste = h("div", { class: "liste" }, h("div", { class: "chargement" }, tr("Chargement…")));
  let numero = 0;

  async function charger() {
    const n = ++numero;
    let req = sb.from("missions")
      .select("code,titre,marchandise_type,reference,depart,arrivee,pays_depart,pays_arrivee,debut,fin,arrivee_le,plaque,entreprise_id,client_id")
      .order("debut", { ascending: false }).limit(200);
    if (filtreEtat.value === "route") req = req.is("fin", null);
    if (filtreEtat.value === "livre") req = req.not("fin", "is", null);
    if (filtrePays.value) req = req.or("pays_depart.eq." + JSON.stringify(filtrePays.value) + ",pays_arrivee.eq." + JSON.stringify(filtrePays.value));
    if (filtreE && filtreE.value) req = req.eq("entreprise_id", filtreE.value);
    const q = recherche.value.trim().replace(/[,()*%"\\]/g, " ").trim();
    if (q) req = req.or(["code", "titre", "reference", "depart", "arrivee", "plaque"].map(c => c + '.ilike."*' + q + '*"').join(","));
    const { data: missions, error } = await req;
    if (n !== numero) return; // une recherche plus récente est en cours
    if (error) { liste.replaceChildren(h("div", { class: "msg err" }, texteErreur(error))); return; }
    liste.replaceChildren(...(missions || []).map(m => h("div", { class: "ligne cliquable", onclick: () => { location.hash = "#/dossier/" + encodeURIComponent(m.code); } },
      h("div", { class: "icone-rond", style: m.fin ? "background:var(--ok-fond);color:var(--ok)" : "" }, m.fin ? "✓" : "🚚"),
      h("div", { class: "corps" },
        h("div", { class: "t" }, (m.titre || m.code)),
        h("div", { class: "muet petit" }, [tr(m.marchandise_type), trajetTexte(m)].filter(Boolean).join(" · ")),
        h("div", { class: "muet petit" }, tr("Code ") + m.code + tr(" · départ ") + fmtDate(m.debut) +
          (nomC[m.client_id] ? tr(" · client ") + nomC[m.client_id] : "") + (role === "admin" ? " · " + (nomE[m.entreprise_id] || tr("sans transitaire")) : ""))),
      etiquetteEtat(m))));
    if ((missions || []).length === 200) liste.append(h("div", { class: "vide" }, tr("Les 200 plus récentes sont affichées. Affinez la recherche pour trouver les autres.")));
    if (!(missions || []).length) liste.append(h("div", { class: "vide bloc" }, q || filtreEtat.value || filtrePays.value || (filtreE && filtreE.value) ? tr("Aucun résultat.") :
      role === "client" ? tr("Aucune marchandise pour le moment.") : tr("Aucune marchandise. Créez un « Nouveau départ ».")));
  }
  let attente;
  recherche.addEventListener("input", () => { clearTimeout(attente); attente = setTimeout(charger, 350); });
  [filtreEtat, filtrePays, filtreE].filter(Boolean).forEach(el => el.addEventListener("input", charger));

  zone.replaceChildren(
    h("div", { class: "titre-page" }, h("h1", null, role === "client" ? tr("Mes marchandises") : tr("Marchandises")),
      role === "transitaire" ? h("a", { class: "btn jaune", href: "#/depart" }, tr("+ Nouveau départ")) : null),
    h("div", { class: "filtres" }, recherche, filtreEtat, filtrePays, filtreE), liste);
  await charger();
}

// ───────────────────────── Fiche d'une marchandise ─────────────────────────
async function pageDossier(zone, code) {
  const role = etat.profil.role;
  const d = await rpc("details_mission", { p_code: code });
  if (!d) { zone.replaceChildren(h("div", { class: "msg err" }, tr("Marchandise introuvable.")), h("a", { class: "btn second", href: "#/" + (role === "client" ? "marchandises" : "dossiers"), style: "margin-top:12px" }, tr("← Retour"))); return; }

  async function positions() {
    const { data, error } = await sb.from("positions").select("lat,lng,horodatage,vitesse_kmh")
      .eq("mission_code", code).order("horodatage", { ascending: false }).limit(3000);
    if (error) throw error;
    if (!(data || []).length && Array.isArray(d.trajet)) return d.trajet; // trajet archivé (livré depuis plus de 7 jours)
    return (data || []).reverse().map(p => [p.lat, p.lng, p.horodatage, p.vitesse_kmh]);
  }
  const vue = vueSuivi(d, await positions(), {
    retour: "#/" + (role === "client" ? "marchandises" : "dossiers"),
    actions: role !== "client" ? actionsDossier(d) : null,
    telephone: role !== "client" ? d.telephone : null,
    voirClient: role !== "client",
    confirmer: role === "client" ? () => rpc("confirmer_reception", { p_code: d.code }) : null,
  });
  zone.replaceChildren(vue.el);
  if (!d.fin) toutesLes(RAFRAICHIR_MS, async () => {
    try { const n = await rpc("details_mission", { p_code: code }); if (n && (n.arrivee_le !== d.arrivee_le || n.fin !== d.fin)) return router(); } catch { /* réseau */ }
    try { vue.maj(await positions()); } catch { /* réseau */ }
  });
}

function actionsDossier(d) {
  const role = etat.profil.role;
  const msg = h("div");
  const lien = location.origin + location.pathname + "?s=" + d.lien_jeton + "&l=" + LANGUE;
  const texteClient = tr("Bonjour") + (d.client?.nom ? " " + d.client.nom : "") + tr(", suivez votre marchandise ") + (d.titre || d.code) +
    tr(" en direct (") + (d.depart || DEPART_DEFAUT) + " → " + d.arrivee + ") : " + lien;
  const blocs = [];
  if (role === "transitaire" && d.lien_jeton) {
    blocs.push(h("a", { class: "btn vert", href: lienWa(d.client?.whatsapp, texteClient), target: "_blank", rel: "noopener" }, tr("Envoyer le lien au client (WhatsApp)")));
    blocs.push(h("button", { class: "btn second", onclick: async () => {
      try { await navigator.clipboard.writeText(lien); message(msg, "ok", tr("Lien copié.")); } catch { message(msg, "info", lien); }
    } }, tr("Copier le lien de suivi")));
  }
  if (!d.fin && (role === "transitaire" || role === "admin")) {
    blocs.push(h("button", { class: "btn jaune", onclick: async e => {
      if (!confirm(tr("Confirmer la livraison de ") + (d.titre || d.code) + tr(" ? Le suivi du téléphone s'arrêtera."))) return;
      e.target.disabled = true;
      try { await rpc("terminer_mission", { p_code: d.code }); router(); }
      catch (err) { e.target.disabled = false; message(msg, "err", texteErreur(err)); }
    } }, tr("✓ Enregistrer la livraison")));
  }
  return blocs.length ? h("div", null, h("div", { class: "btns", style: "margin-top:0" }, blocs), msg) : null;
}

function alertesFiche(d, t) {
  if (!t || d.fin) return null;
  const lignes = [];
  if (t.protege === false) lignes.push(t.protection_retiree_le
    ? tr("⚠ Le chauffeur a retiré la protection de l'application le ") + fmtDate(t.protection_retiree_le) + tr(" : il peut maintenant la désinstaller. Appelez-le.")
    : tr("⚠ Le téléphone n'est pas protégé contre la désinstallation."));
  if (t.etat_app === "gps_coupe") lignes.push(tr("⚠ La localisation est coupée sur le téléphone du chauffeur. Appelez-le."));
  if (t.dernier_contact && (Date.now() - new Date(t.dernier_contact)) / 60000 > 60)
    lignes.push(tr("⚠ Le téléphone ne répond plus depuis ") + duree(t.dernier_contact) + tr(" : il est peut-être éteint, sans réseau, ou l'application a été désinstallée. Appelez le chauffeur."));
  return lignes.length ? h("div", { class: "msg err", style: "margin:0 0 14px" }, lignes.map((l, i) => [i ? h("br") : null, l])) : null;
}

// Vue partagée : fiche + carte du trajet (utilisée par les espaces et par le lien public)
function boutonConfirmer(confirmer) {
  const msg = h("div");
  return h("div", null, h("button", { class: "btn vert large", onclick: async e => {
    if (!confirm(tr("Confirmer que vous avez bien reçu votre marchandise ? Le suivi du camion s'arrêtera."))) return;
    e.target.disabled = true;
    try { await confirmer(); message(msg, "ok", tr("Merci ! Réception confirmée.")); setTimeout(() => location.reload(), 1200); }
    catch (err) { e.target.disabled = false; message(msg, "err", texteErreur(err)); }
  } }, tr("✓ J'ai reçu ma marchandise")), msg);
}

function vueSuivi(d, pts, { retour, actions, telephone, voirClient, confirmer } = {}) {
  const elCarte = h("div", { class: "carte" });
  const infosTrajet = h("dl", { class: "infos" });
  const derniere = h("div");

  const ch = d.chauffeur || {};
  const nomChauffeur = [ch.prenom, ch.nom].filter(Boolean).join(" ");
  const el = h("div", null,
    retour ? h("a", { href: retour, class: "muet petit", style: "text-decoration:none" }, tr("← Retour")) : null,
    h("div", { class: "titre-page" },
      h("div", null, h("h1", null, d.titre || d.code), h("div", { class: "muet petit" }, tr("Code ") + d.code + (d.marchandise_type ? " · " + tr(d.marchandise_type) : ""))),
      etiquetteEtat(d, true)),
    !d.fin && d.arrivee_le ? h("div", { class: "msg ok", style: "margin:0 0 14px" }, tr("Le camion est arrivé à destination le ") + fmtDate(d.arrivee_le) +
      tr(". Le suivi s'arrêtera tout seul quand il repartira après le déchargement, ou quand la réception sera confirmée.")) : null,
    alertesFiche(d, telephone),
    confirmer && !d.fin && (d.arrivee_le || d.arrivee_lat == null) ? h("div", { class: "bloc" }, boutonConfirmer(confirmer)) : null,
    actions ? h("div", { class: "bloc" }, actions) : null,
    h("div", { class: "grille g-detail" },
      h("div", null, elCarte, derniere),
      h("div", null,
        h("div", { class: "bloc" },
          h("div", { class: "trajet" }, h("span", null, tr(d.depart || DEPART_DEFAUT) + (d.pays_depart ? " (" + tr(d.pays_depart) + ")" : "")), h("span", { class: "fleche" }, "→"),
            h("span", null, d.arrivee + (d.pays_arrivee ? " (" + tr(d.pays_arrivee) + ")" : ""))),
          h("div", { class: "muet petit", style: "margin-top:4px" }, d.pays_depart && d.pays_arrivee ? (d.pays_depart === d.pays_arrivee ? tr("Trajet national") : tr("Trajet international")) : ""),
          h("dl", { class: "infos", style: "margin-top:12px" },
            h("dt", null, tr("Départ")), h("dd", null, fmtDate(d.debut)),
            d.arrivee_le ? [h("dt", null, tr("Arrivée")), h("dd", null, fmtDate(d.arrivee_le))] : null,
            d.fin ? [h("dt", null, tr("Livrée le")), h("dd", null, fmtDate(d.fin) + (d.cloture && CLOTURES[d.cloture] ? " (" + tr(CLOTURES[d.cloture]) + ")" : ""))] : null,
            d.arrivee_lat != null && !d.fin ? [h("dt", null, tr("Zone d'arrivée")), h("dd", null, Math.round((d.rayon_m || 5000) / 100) / 10 + " " + tr("km autour de ") + d.arrivee)] : null,
            d.reference ? [h("dt", null, tr("Référence")), h("dd", null, d.reference)] : null,
            d.description ? [h("dt", null, tr("Description")), h("dd", null, d.description)] : null,
            voirClient && d.client ? [h("dt", null, tr("Client")), h("dd", null, d.client.nom)] : null,
            d.entreprise ? [h("dt", null, tr("Transitaire")), h("dd", null, d.entreprise.nom)] : null),
          infosTrajet),
        h("div", { class: "bloc" },
          h("h3", { style: "margin-bottom:10px" }, tr("Chauffeur et camion")),
          h("dl", { class: "infos" },
            h("dt", null, tr("Chauffeur")), h("dd", null, nomChauffeur || "—"),
            h("dt", null, tr("Camion")), h("dd", null, d.plaque || "—"),
            telephone ? [h("dt", null, tr("Téléphone")), h("dd", null, tr("Contact ") + ilYa(telephone.dernier_contact) + (telephone.batterie != null ? tr(" · batterie ") + telephone.batterie + " %" : ""))] : null),
          ch.whatsapp ? h("div", { class: "btns" },
            h("a", { class: "btn vert petit", href: lienWa(ch.whatsapp, tr("Bonjour ") + (ch.prenom || "") + ",", d.entreprise?.pays), target: "_blank", rel: "noopener" }, tr("WhatsApp chauffeur")),
            h("a", { class: "btn second petit", href: "tel:+" + numeroWa(ch.whatsapp, d.entreprise?.pays) }, tr("Appeler"))) : null),
        d.entreprise?.whatsapp && !telephone ? h("div", { class: "bloc" },
          h("h3", null, tr("Une question ?")),
          h("p", { class: "muet petit", style: "margin:6px 0 0" }, tr("Contactez votre transitaire ") + d.entreprise.nom + "."),
          h("div", { class: "btns" }, h("a", { class: "btn vert petit", href: lienWa(d.entreprise.whatsapp, tr("Bonjour, au sujet de ma marchandise ") + (d.titre || d.code) + " :", d.entreprise.pays), target: "_blank", rel: "noopener" }, tr("WhatsApp transitaire")))) : null)));

  const carte = nouvelleCarte(elCarte);
  const couche = L.layerGroup().addTo(carte);
  let cadre = false;
  // Villes de départ et d'arrivée (coordonnées enregistrées, sinon retrouvées dans la liste des villes)
  const vDep = d.depart_lat != null ? { lat: d.depart_lat, lng: d.depart_lng } : trouverVille(d.depart, d.pays_depart);
  const vArr = d.arrivee_lat != null ? { lat: d.arrivee_lat, lng: d.arrivee_lng } : trouverVille(d.arrivee, d.pays_arrivee);
  function villes() {
    if (vArr && !d.fin) L.circle([vArr.lat, vArr.lng], { radius: d.rayon_m || 5000, color: "#b3541e", weight: 1.5, dashArray: "4 6", fillOpacity: .06 }).addTo(couche);
    if (vDep) L.marker([vDep.lat, vDep.lng], { icon: iconeVille("dep") }).addTo(couche).bindTooltip(h("span", null, tr("Départ : ") + (d.depart || DEPART_DEFAUT)), { permanent: true, direction: "top", offset: [0, -8], className: "etiquette-ville" });
    if (vArr) L.marker([vArr.lat, vArr.lng], { icon: iconeVille("arr") }).addTo(couche).bindTooltip(h("span", null, tr("Arrivée : ") + d.arrivee), { permanent: true, direction: "top", offset: [0, -8], className: "etiquette-ville" });
  }
  function maj(points) {
    couche.clearLayers();
    villes();
    if (!points.length) {
      const b = [vDep, vArr].filter(Boolean).map(v => [v.lat, v.lng]);
      if (!cadre && b.length) { b.length > 1 ? carte.fitBounds(b, { padding: [50, 50] }) : carte.setView(b[0], 10); cadre = true; }
      derniere.replaceChildren(h("div", { class: "msg info" }, d.fin ? tr("Aucune position enregistrée pour ce trajet.") :
        tr("En attente du premier signal du téléphone du chauffeur (il arrive dans les 10 minutes après le départ, puis tous les 10 km environ).")));
      infosTrajet.replaceChildren();
      return;
    }
    const lignes = points.map(p => [p[0], p[1]]);
    L.polyline(lignes, { color: "#0f3d3e", weight: 4, opacity: .85 }).addTo(couche);
    L.marker(lignes[0], { icon: iconeDepart(), title: tr("Départ") }).addTo(couche);
    const dern = points[points.length - 1];
    const age = (Date.now() - new Date(dern[2])) / 60000;
    L.marker([dern[0], dern[1]], { icon: repere(d.fin ? "fin" : age > 90 ? "vieux" : "") }).addTo(couche)
      .bindPopup((d.fin ? tr("Dernière position") : tr("Position actuelle")) + " · " + fmtDate(dern[2]));
    let reste = null;
    if (vArr && !d.fin && !d.arrivee_le) {
      L.polyline([[dern[0], dern[1]], [vArr.lat, vArr.lng]], { color: "#b3541e", weight: 2, dashArray: "6 8", opacity: .8 }).addTo(couche);
      reste = distanceKm([[dern[0], dern[1]], [vArr.lat, vArr.lng]]);
    }
    if (!cadre) { carte.fitBounds(lignes.concat([vDep, vArr].filter(Boolean).map(v => [v.lat, v.lng])), { padding: [50, 50], maxZoom: 13 }); cadre = true; }
    const km = distanceKm(lignes);
    infosTrajet.replaceChildren(...[
      h("dt", null, tr("Parcouru")), h("dd", null, "≈ " + Math.round(km) + " km"),
      reste != null ? [h("dt", null, tr("Reste")), h("dd", null, "≈ " + Math.round(reste) + tr(" km à vol d'oiseau jusqu'à ") + d.arrivee)] : null,
      h("dt", null, d.fin ? tr("Dernier point") : tr("Dernière position")), h("dd", null, fmtDate(dern[2]) + " (" + ilYa(dern[2]) + ")")].flat().filter(Boolean));
    infosTrajet.style.marginTop = "8px";
    derniere.replaceChildren(!d.fin && age > 90 ? h("div", { class: "msg info" },
      tr("Pas de nouvelle position depuis ") + duree(dern[2]) + tr(". Le camion est peut-être dans une zone sans réseau : les positions arriveront dès que le réseau revient.")) : "");
  }
  maj(pts);
  return { el, maj };
}

// ───────────────────────── Lien public (client sans compte) ─────────────────────────
async function pagePublique(jeton) {
  const zone = h("div", null, h("div", { class: "chargement" }, tr("Chargement…")));
  document.getElementById("app").replaceChildren(
    h("header", { class: "entete" }, h("div", { class: "entete-in" }, logo(false),
      h("div", { class: "espace" }, h("span", { class: "pastille" }, tr("Suivi de marchandise")), boutonLangue()))),
    h("main", null, zone),
    h("div", { class: "pied" }, tr("Lien de suivi personnel — ne le partagez qu'avec les personnes concernées.")));
  let d;
  try { d = await rpc("suivi_public", { p_jeton: jeton }); }
  catch (e) { zone.replaceChildren(h("div", { class: "msg err" }, texteErreur(e))); return; }
  if (!d) { zone.replaceChildren(h("div", { class: "msg err" }, tr("Ce lien de suivi n'est pas valide. Demandez un nouveau lien à votre transitaire."))); return; }
  const pts = p => (p.positions || []).map(x => [x[0], x[1], x[2], x[3]]);
  const vue = vueSuivi(d, pts(d), { voirClient: false, confirmer: () => rpc("confirmer_reception_public", { p_jeton: jeton }) });
  zone.replaceChildren(vue.el);
  if (!d.fin) setInterval(async () => {
    try {
      const n = await rpc("suivi_public", { p_jeton: jeton });
      if (!n) return;
      if (n.arrivee_le !== d.arrivee_le || n.fin !== d.fin) return location.reload();
      vue.maj(pts(n));
    } catch { /* réseau */ }
  }, RAFRAICHIR_MS);
}

// ───────────────────────── Transitaire : nouveau départ ─────────────────────────
async function pageDepart(zone) {
  const [{ data: chauffeurs }, { data: clients }, { data: telephones }] = await Promise.all([
    sb.from("chauffeurs").select("*").order("prenom"),
    sb.from("clients").select("id,nom,whatsapp").order("nom"),
    sb.from("appareils").select("chauffeur_id,dernier_contact,batterie,protege").eq("actif", true),
  ]);
  const tel = Object.fromEntries((telephones || []).map(t => [t.chauffeur_id, t]));
  const prets = (chauffeurs || []).filter(c => c.consentement_le && tel[c.id] && tel[c.id].dernier_contact && tel[c.id].protege !== false);

  if (!(chauffeurs || []).length || !prets.length) {
    zone.replaceChildren(h("h1", null, tr("Nouveau départ")),
      h("div", { class: "bloc", style: "margin-top:14px" },
        h("p", { style: "margin-top:0" }, (chauffeurs || []).length ? tr("Aucun chauffeur n'est prêt.") : tr("Vous n'avez encore aucun chauffeur.")),
        h("p", { class: "muet" }, tr("Avant le premier départ, enregistrez le chauffeur, lisez-lui les conditions de suivi et reliez son téléphone (une seule fois).")),
        h("a", { class: "btn", href: "#/chauffeurs" }, tr("Aller aux chauffeurs"))));
    return;
  }

  const msg = h("div");
  const selClient = h("select", { id: "d-client" }, h("option", { value: "" }, tr("— Aucun client pour l'instant —")),
    (clients || []).map(c => h("option", { value: c.id }, c.nom)));
  const selType = h("select", { id: "d-type" }, TYPES.map(t => h("option", { value: t }, t)));
  const ref = h("input", { type: "text", id: "d-ref", placeholder: tr("N° conteneur, BL, châssis…"), autocapitalize: "characters" });
  const desc = h("textarea", { id: "d-desc", placeholder: tr("Ex. 2 × 40 pieds, riz, 25 tonnes") });
  // Départ et arrivée : un pays puis une ville (liste proposée, ou n'importe quelle autre ville tapée à la main)
  const paysE = paysDeLEntreprise();
  const champVille = (id, pays, valeur, exemple) => {
    const liste = h("datalist", { id: id + "-liste" });
    const input = h("input", { type: "text", id, list: id + "-liste", value: valeur || "", placeholder: exemple, autocomplete: "off" });
    const remplir = p => liste.replaceChildren(...(PAYS_INFO[p]?.villes || []).map(v => h("option", { value: v[0] })));
    remplir(pays);
    return { input, liste, remplir };
  };
  const paysDep = h("select", { id: "d-pays-dep" }, PAYS.map(p => h("option", { value: p, selected: p === paysE }, p)));
  const paysArr = h("select", { id: "d-pays-arr" }, PAYS.map(p => h("option", { value: p, selected: p === paysE }, p)));
  const vDep = champVille("d-dep", paysE, villeParDefaut(paysE), tr("Ville de départ"));
  const vArr = champVille("d-arr", paysE, "", tr("Ville d'arrivée"));
  const depart = vDep.input, arrivee = vArr.input;
  const typeTrajet = h("div", { class: "petit muet", style: "margin-top:6px" });
  const majTrajet = () => {
    const conn = trouverVille(arrivee.value, paysArr.value);
    typeTrajet.textContent = (paysDep.value === paysArr.value ? tr("Trajet national (") + tr(paysDep.value) + ")" : tr("Trajet international : ") + tr(paysDep.value) + " → " + tr(paysArr.value)) +
      (arrivee.value.trim() && !conn ? tr(" · ville hors liste : elle n'apparaîtra pas comme repère sur la carte") : "");
  };
  paysDep.addEventListener("change", () => { vDep.remplir(paysDep.value); depart.value = villeParDefaut(paysDep.value); majTrajet(); });
  paysArr.addEventListener("change", () => { vArr.remplir(paysArr.value); arrivee.value = ""; majTrajet(); });
  arrivee.addEventListener("input", majTrajet);
  majTrajet();
  const selCh = h("select", { id: "d-ch", required: true }, h("option", { value: "" }, tr("— Choisir le chauffeur —")),
    (chauffeurs || []).map(c => {
      const pret = c.consentement_le && tel[c.id] && tel[c.id].dernier_contact && tel[c.id].protege !== false;
      const raison = !c.consentement_le ? tr(" (conditions non acceptées)") : !tel[c.id] ? tr(" (téléphone non relié)")
        : !tel[c.id].dernier_contact ? tr(" (QR code pas encore scanné)") : tel[c.id].protege === false ? tr(" (téléphone non protégé)") : "";
      return h("option", { value: c.id, disabled: !pret }, [c.prenom, c.nom].filter(Boolean).join(" ") + (c.plaque ? " · " + c.plaque : "") + raison);
    }));
  const rayon = h("select", { id: "d-rayon" }, [[1000, "1 km (dépôt précis)"], [3000, "3 km"], [5000, "5 km (conseillé)"], [10000, "10 km (grande ville)"], [20000, "20 km"]]
    .map(([v, t]) => h("option", { value: v, selected: v === 5000 }, t)));
  const plaque = h("input", { type: "text", id: "d-plaque", placeholder: tr("Plaque du camion"), autocapitalize: "characters" });
  const etatTel = h("div", { class: "petit muet", style: "margin-top:6px" });
  selCh.addEventListener("change", () => {
    const c = (chauffeurs || []).find(x => x.id === selCh.value);
    if (c && !plaque.value) plaque.value = c.plaque || "";
    const t = c && tel[c.id];
    etatTel.textContent = t ? tr("Téléphone : dernier contact ") + ilYa(t.dernier_contact) + (t.batterie != null ? tr(" · batterie ") + t.batterie + " %" : "") : "";
  });
  const btn = h("button", { class: "btn jaune large", type: "submit" }, tr("🚚 Enregistrer le départ et lancer le suivi"));

  const form = h("form", { class: "bloc", onsubmit: async e => {
    e.preventDefault();
    if (!selCh.value) return message(msg, "err", tr("Choisissez le chauffeur."));
    if (!depart.value.trim()) return message(msg, "err", tr("Indiquez la ville de départ."));
    if (!arrivee.value.trim()) return message(msg, "err", MESSAGES.arrivee_requise);
    const cDep = trouverVille(depart.value, paysDep.value), cArr = trouverVille(arrivee.value, paysArr.value);
    btn.disabled = true; message(msg, "info", tr("Enregistrement…"));
    try {
      const r = await rpc("demarrer_mission", { p: {
        client_id: selClient.value, chauffeur_id: selCh.value, marchandise_type: selType.value, reference: ref.value,
        description: desc.value, depart: cDep ? cDep.nom : depart.value.trim(), arrivee: cArr ? cArr.nom : arrivee.value.trim(),
        pays_depart: paysDep.value, pays_arrivee: paysArr.value, plaque: plaque.value, rayon_m: Number(rayon.value),
        depart_lat: cDep?.lat, depart_lng: cDep?.lng, arrivee_lat: cArr?.lat, arrivee_lng: cArr?.lng,
      } });
      const cl = (clients || []).find(c => c.id === selClient.value);
      const lien = location.origin + location.pathname + "?s=" + r.lien_jeton + "&l=" + LANGUE;
      const texte = tr("Bonjour") + (cl ? " " + cl.nom : "") + tr(", votre marchandise ") + (ref.value || selType.value) + tr(" vient de quitter ") +
        (depart.value || DEPART_DEFAUT) + tr(" pour ") + arrivee.value + tr(". Suivez-la en direct : ") + lien;
      zone.replaceChildren(h("div", { class: "bloc" },
        h("h1", null, tr("✓ Départ enregistré")),
        h("p", null, tr("Code du dossier : "), h("b", null, r.code)),
        h("p", { class: "muet" }, tr("Le téléphone du chauffeur démarre le suivi tout seul dans les 10 minutes. Il n'a rien à toucher.")),
        h("div", { class: "btns" },
          h("a", { class: "btn vert", href: lienWa(cl?.whatsapp, texte), target: "_blank", rel: "noopener" }, tr("Envoyer le lien au client (WhatsApp)")),
          h("a", { class: "btn", href: "#/dossier/" + r.code }, tr("Voir le dossier")),
          h("button", { class: "btn second", onclick: () => router() }, tr("Nouveau départ")))));
    } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
  } },
    h("div", { class: "grille g2" },
      h("div", null, h("label", { for: "d-type" }, tr("Type de marchandise")), selType),
      h("div", null, h("label", { for: "d-ref" }, tr("Référence "), h("span", { class: "muet" }, tr("(facultatif)"))), ref)),
    h("label", { for: "d-desc" }, tr("Description "), h("span", { class: "muet" }, tr("(facultatif)"))), desc,
    h("div", { class: "grille g2" },
      h("div", null, h("label", { for: "d-pays-dep" }, tr("Pays de départ")), paysDep, h("label", { for: "d-dep" }, tr("Ville de départ")), depart, vDep.liste),
      h("div", null, h("label", { for: "d-pays-arr" }, tr("Pays d'arrivée")), paysArr, h("label", { for: "d-arr" }, tr("Ville d'arrivée")), arrivee, vArr.liste)),
    typeTrajet,
    h("label", { for: "d-client" }, tr("Client")), selClient,
    h("div", { class: "grille g2" },
      h("div", null, h("label", { for: "d-ch" }, tr("Chauffeur")), selCh, etatTel),
      h("div", null, h("label", { for: "d-plaque" }, tr("Camion")), plaque)),
    h("label", { for: "d-rayon" }, tr("Zone d'arrivée (rayon autour de la ville)")), rayon,
    h("div", { class: "petit muet", style: "margin-top:6px" }, tr("Le camion est considéré arrivé quand il entre dans cette zone. Le suivi s'arrête tout seul quand il en ressort après au moins 30 min (déchargement terminé), ou quand le client confirme la réception.")),
    h("div", { class: "btns" }, btn), msg);

  zone.replaceChildren(h("div", { class: "titre-page" }, h("h1", null, tr("Nouveau départ"))), form);
}

// ───────────────────────── Transitaire : chauffeurs ─────────────────────────
// Le fichier de l'application est publié à côté du site (suivi-chauffeur.apk)
const LIEN_APK = new URL("suivi-chauffeur.apk", location.origin + location.pathname).toString();
function qrApplication(taille) {
  const qr = h("div", { class: "qr" });
  try { new QRCode(qr, { text: LIEN_APK, width: taille, height: taille, correctLevel: QRCode.CorrectLevel.M }); } catch { return null; }
  return qr;
}
function etapesInstallation() {
  return h("ol", { style: "padding-left:20px;margin:8px 0" },
    h("li", null, tr("Sur le téléphone Android du chauffeur, scannez ce QR code avec l'appareil photo (ou ouvrez le lien reçu par WhatsApp).")),
    h("li", null, tr("Le fichier « suivi-chauffeur.apk » se télécharge. Ouvrez-le.")),
    h("li", null, tr("Si Android le demande, autorisez l'installation depuis cette source (« Paramètres » → autoriser), puis revenez en arrière.")),
    h("li", null, tr("Touchez « Installer ». Si un avertissement de sécurité s'affiche, touchez « Installer quand même ».")),
    h("li", null, tr("Ouvrez l'application, puis reliez-la au chauffeur : page Chauffeurs → « Relier son téléphone ».")));
}
function fenetreInstallation() {
  fenetre(tr("Installer l'application Suivi Chauffeur"), h("div", null,
    h("p", { class: "muet petit", style: "margin-top:0" }, tr("Le chauffeur scanne ce QR code avec l'appareil photo de son téléphone pour télécharger l'application.")),
    qrApplication(220), etapesInstallation()));
}
function blocApplication() {
  const msg = h("div");
  const qr = qrApplication(150);
  return h("div", { class: "bloc" },
    h("h3", null, "📱 " + tr("Application chauffeur (Android)")),
    h("p", { class: "muet petit", style: "margin:6px 0 0" }, tr("L'application « Suivi Chauffeur » s'installe sur le téléphone Android de chaque chauffeur. Elle envoie la position du camion pendant les missions. Elle est gratuite et incluse dans votre abonnement.")),
    h("div", { style: "display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;margin-top:8px" },
      qr ? h("div", { style: "text-align:center" }, qr, h("div", { class: "muet petit" }, tr("À scanner avec le téléphone du chauffeur"))) : null,
      h("div", { style: "flex:1;min-width:240px" }, etapesInstallation())),
    h("div", { class: "btns" },
      h("a", { class: "btn second petit", href: LIEN_APK, download: "suivi-chauffeur.apk" }, tr("Télécharger l'application")),
      h("button", { class: "btn second petit", onclick: async () => {
        try { await navigator.clipboard.writeText(LIEN_APK); message(msg, "ok", tr("Lien copié.")); } catch { message(msg, "info", LIEN_APK); }
      } }, tr("Copier le lien")),
      h("a", { class: "btn second petit", href: "https://wa.me/?text=" + encodeURIComponent(tr("Installe l'application Suivi Chauffeur sur ton téléphone avec ce lien : ") + LIEN_APK), target: "_blank", rel: "noopener" }, tr("Partager sur WhatsApp"))),
    h("p", { class: "muet petit" }, tr("Android uniquement (version 7 ou plus récente). Les iPhone ne sont pas pris en charge.")), msg);
}
async function pageChauffeurs(zone) {
  const [{ data: chauffeurs, error }, { data: telephones }] = await Promise.all([
    sb.from("chauffeurs").select("*").order("cree_le", { ascending: false }),
    sb.from("appareils").select("chauffeur_id,dernier_contact,batterie,version_app,protege,protection_retiree_le").eq("actif", true),
  ]);
  if (error) throw error;
  const tel = Object.fromEntries((telephones || []).map(t => [t.chauffeur_id, t]));
  const liste = h("div", { class: "liste" });
  for (const c of chauffeurs || []) {
    const t = tel[c.id];
    const nom = [c.prenom, c.nom].filter(Boolean).join(" ") || tr("Sans nom");
    const etapes = !c.consentement_le ? h("span", { class: "etq alerte" }, tr("1. Conditions à lire"))
      : !t ? h("span", { class: "etq alerte" }, tr("2. Téléphone à relier"))
      : !t.dernier_contact ? h("span", { class: "etq alerte" }, tr("3. Scanner le QR sur le téléphone"))
      : h("span", { class: "etq ok" }, tr("Prêt · contact ") + ilYa(t.dernier_contact) + (t.batterie != null ? " · " + t.batterie + " %" : ""));
    const protection = !t || !t.dernier_contact ? null
      : t.protege === true ? h("span", { class: "etq ok" }, tr("Protégé contre la désinstallation"))
      : t.protege === false ? h("span", { class: "etq rouge" }, t.protection_retiree_le ? tr("Protection retirée le ") + fmtDate(t.protection_retiree_le) : tr("Non protégé : faire l'étape 6 dans l'application"))
      : h("span", { class: "etq gris" }, tr("Protection inconnue : mettre à jour l'application"));
    liste.append(h("div", { class: "ligne" },
      h("div", { class: "icone-rond" }, (c.prenom || "?").slice(0, 1).toUpperCase()),
      h("div", { class: "corps" },
        h("div", { class: "t" }, nom),
        h("div", { class: "muet petit" }, [c.whatsapp && tr("WhatsApp ") + c.whatsapp, c.plaque && tr("Camion ") + c.plaque].filter(Boolean).join(" · ") || "—"),
        h("div", { style: "margin-top:6px;display:flex;gap:6px;flex-wrap:wrap" }, etapes, protection),
        h("div", { class: "actions" },
          !c.consentement_le ? h("button", { class: "btn petit jaune", onclick: () => fenetreConsentement(c) }, tr("Lire les conditions")) : null,
          c.consentement_le ? h("button", { class: "btn petit " + (t ? "second" : "jaune"), onclick: () => fenetreRelier(c, !!t) }, t ? tr("Relier un autre téléphone") : tr("Relier son téléphone")) : null,
          h("button", { class: "btn petit second", onclick: () => fenetreChauffeur(c) }, tr("Modifier / documents")),
          c.whatsapp ? h("a", { class: "btn petit second", href: lienWa(c.whatsapp, tr("Bonjour ") + (c.prenom || "") + ","), target: "_blank", rel: "noopener" }, "WhatsApp") : null,
          c.whatsapp ? h("a", { class: "btn petit second", href: lienWa(c.whatsapp, tr("Installe l'application Suivi Chauffeur sur ton téléphone avec ce lien : ") + LIEN_APK), target: "_blank", rel: "noopener" }, tr("Envoyer l'application")) : null))));
  }
  if (!(chauffeurs || []).length) liste.append(h("div", { class: "vide bloc" }, tr("Aucun chauffeur. Ajoutez le premier.")));
  zone.replaceChildren(
    h("div", { class: "titre-page" }, h("h1", null, tr("Chauffeurs")), h("button", { class: "btn jaune", onclick: () => fenetreChauffeur(null) }, tr("+ Ajouter un chauffeur"))),
    h("p", { class: "muet petit", style: "margin-top:-6px" }, tr("Une seule fois par chauffeur : 1) l'enregistrer, 2) lui lire les conditions, 3) relier son téléphone. Ensuite, chaque départ se fait en un clic.")),
    blocApplication(),
    liste);
}

function fenetreChauffeur(c) {
  const msg = h("div");
  const prenom = h("input", { type: "text", id: "c-prenom", value: c?.prenom || "", required: true });
  const nom = h("input", { type: "text", id: "c-nom", value: c?.nom || "" });
  const wa = h("input", { type: "tel", id: "c-wa", value: c?.whatsapp || "", placeholder: tr("Ex. 77 123 45 67"), required: true });
  const plaque = h("input", { type: "text", id: "c-plaque", value: c?.plaque || "", autocapitalize: "characters", placeholder: tr("Ex. AA-120-NH") });
  const fichiers = {};
  function champPhoto(cle, libelle) {
    const apercu = h("span");
    const input = h("input", { type: "file", accept: "image/*", capture: "environment", id: "c-" + cle,
      onchange: () => { fichiers[cle] = input.files[0]; if (fichiers[cle]) apercu.replaceChildren(h("img", { src: URL.createObjectURL(fichiers[cle]), alt: "" })); } });
    const existant = c?.[cle];
    if (existant) sb.storage.from("documents").createSignedUrl(existant, 600).then(({ data }) => {
      if (data?.signedUrl && !fichiers[cle]) apercu.replaceChildren(h("a", { href: data.signedUrl, target: "_blank", rel: "noopener" }, h("img", { src: data.signedUrl, alt: libelle })));
    });
    return [h("label", { for: "c-" + cle }, libelle + " ", h("span", { class: "muet" }, tr("(photo)"))), h("div", { class: "champ-fichier" }, apercu, input)];
  }
  const btn = h("button", { class: "btn large", type: "submit" }, c ? tr("Enregistrer") : tr("Ajouter le chauffeur"));
  let fermer;
  const form = h("form", { onsubmit: async e => {
    e.preventDefault();
    if (!prenom.value.trim()) return message(msg, "err", tr("Indiquez au moins le prénom."));
    if (numeroWa(wa.value).length < 8) return message(msg, "err", tr("Numéro WhatsApp invalide."));
    btn.disabled = true; message(msg, "info", tr("Enregistrement…"));
    try {
      const champs = { prenom: prenom.value.trim(), nom: nom.value.trim(), whatsapp: wa.value.trim(), plaque: plaque.value.trim().toUpperCase() };
      let id = c?.id;
      if (id) {
        const { error } = await sb.from("chauffeurs").update(champs).eq("id", id); if (error) throw error;
      } else {
        const { data, error } = await sb.from("chauffeurs").insert({ ...champs, entreprise_id: etat.profil.entreprise_id }).select("id").single();
        if (error) throw error; id = data.id;
      }
      const maj = {};
      for (const cle of ["permis_photo", "carte_grise_photo"]) {
        if (!fichiers[cle]) continue;
        message(msg, "info", tr("Envoi des photos…"));
        const blob = await reduirePhoto(fichiers[cle]);
        const chemin = etat.profil.entreprise_id + "/" + id + "/" + cle + "-" + Date.now() + ".jpg";
        const { error } = await sb.storage.from("documents").upload(chemin, blob, { contentType: blob.type || "image/jpeg", upsert: false });
        if (error) throw error;
        maj[cle] = chemin;
      }
      if (Object.keys(maj).length) { const { error } = await sb.from("chauffeurs").update(maj).eq("id", id); if (error) throw error; }
      fermer(); router();
    } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
  } },
    h("div", { class: "grille g2" }, h("div", null, h("label", { for: "c-prenom" }, tr("Prénom")), prenom), h("div", null, h("label", { for: "c-nom" }, tr("Nom")), nom)),
    h("div", { class: "grille g2" }, h("div", null, h("label", { for: "c-wa" }, tr("Numéro WhatsApp")), wa), h("div", null, h("label", { for: "c-plaque" }, tr("Plaque du camion")), plaque)),
    champPhoto("permis_photo", tr("Permis de conduire")),
    champPhoto("carte_grise_photo", tr("Carte grise du camion")),
    h("div", { class: "btns" }, btn), msg);
  fermer = fenetre(c ? tr("Chauffeur") : tr("Nouveau chauffeur"), form);
}

function fenetreConsentement(c) {
  const msg = h("div");
  const temoin = h("input", { type: "text", id: "temoin", placeholder: tr("Votre nom"), value: etat.profil.nom || "" });
  const coche = h("input", { type: "checkbox", id: "accord" });
  const btn = h("button", { class: "btn jaune large", type: "submit" }, tr("Le chauffeur accepte"));
  let fermer;
  const form = h("form", { onsubmit: async e => {
    e.preventDefault();
    if (!coche.checked) return message(msg, "err", tr("Cochez la case une fois les conditions lues au chauffeur."));
    btn.disabled = true;
    try { await rpc("enregistrer_consentement", { p_chauffeur: c.id, p_temoin: temoin.value }); fermer(); fenetreRelier(c, false); }
    catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
  } },
    h("p", { class: "muet", style: "margin-top:0" }, tr("Lisez ces conditions à voix haute à ") + (c.prenom || tr("le chauffeur")) + tr(", dans sa langue. Il ne les accepte qu'une seule fois.")),
    h("div", { class: "conditions" }, h("b", null, tr("Conditions de suivi")), h("ol", null, CONDITIONS.map(t => h("li", null, t)))),
    h("div", { class: "btns" },
      "speechSynthesis" in window ? [["fr-FR", "🔊 Français", "Conditions de suivi. " + CONDITIONS_FR.join(" ")],
        ["en-GB", "🔊 English", "Tracking conditions. " + CONDITIONS_EN.join(" ")]].map(([lang, libelle, texte]) =>
        h("button", { type: "button", class: "btn second petit", onclick: () => {
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(texte);
          u.lang = lang; u.rate = .9; speechSynthesis.speak(u);
        } }, libelle)) : null),
    h("label", { class: "cocher" }, coche, tr("J'ai lu les conditions au chauffeur et il les accepte.")),
    h("label", { for: "temoin" }, tr("Personne présente (témoin)")), temoin,
    h("div", { class: "btns" }, btn), msg);
  fermer = fenetre(tr("Conditions de suivi"), form);
}

async function fenetreRelier(c, dejaRelie) {
  const zone = h("div", null, h("div", { class: "chargement" }, tr("Préparation du QR code…")));
  const fermer = fenetre(tr("Relier le téléphone de ") + (c.prenom || "chauffeur"), zone);
  if (dejaRelie && !confirm(tr("Relier un nouveau téléphone ? L'ancien téléphone de ") + (c.prenom || tr("ce chauffeur")) + tr(" ne sera plus suivi."))) { fermer(); return; }
  try {
    const r = await rpc("relier_telephone", { p_chauffeur: c.id });
    const qr = h("div", { class: "qr" });
    // Langue de l'application et de la voix sur le téléphone du chauffeur
    const langueTel = h("select", { id: "r-langue" }, h("option", { value: "fr", selected: LANGUE === "fr" }, "Français"), h("option", { value: "en", selected: LANGUE === "en" }, "English"));
    const dessiner = () => {
      qr.replaceChildren();
      new QRCode(qr, { text: JSON.stringify({ s: POINT_RECEPTION, j: r.jeton, n: r.prenom || c.prenom || "", l: langueTel.value }), width: 260, height: 260, correctLevel: QRCode.CorrectLevel.M });
    };
    langueTel.addEventListener("change", dessiner);
    zone.replaceChildren(
      h("ol", { style: "padding-left:20px;margin-top:0" },
        h("li", null, tr("Installez l'application « Suivi Chauffeur » sur son téléphone Android. "),
          h("button", { type: "button", class: "btn second petit", onclick: () => fenetreInstallation() }, tr("Afficher le QR d'installation"))),
        h("li", null, tr("Ouvrez-la et touchez « 1. Relier au chauffeur ».")),
        h("li", null, tr("Scannez ce QR code, puis faites les étapes 2 à 7 de l'application (l'étape 6 protège l'application contre la désinstallation)."))),
      h("div", { class: "msg info", style: "margin:8px 0" }, tr("Important : un nouveau QR code remplace le précédent. Scannez toujours le dernier QR code affiché.")),
      h("label", { for: "r-langue" }, tr("Langue du chauffeur (écran et voix du téléphone)")), langueTel,
      qr,
      h("p", { class: "muet petit" }, tr("Ce QR code est personnel. Ne le partagez pas : il permet d'envoyer des positions au nom de ce chauffeur.")),
      h("div", { class: "btns" }, h("button", { class: "btn large", onclick: () => { fermer(); router(); } }, tr("Terminé"))));
    dessiner();
  } catch (err) { zone.replaceChildren(h("div", { class: "msg err" }, texteErreur(err))); }
}

// ───────────────────────── Transitaire : clients ─────────────────────────
async function pageClients(zone) {
  const [{ data: clients, error }, { data: comptes }, nb] = await Promise.all([
    sb.from("clients").select("*").order("nom"),
    sb.from("profils").select("user_id,client_id,identifiant").eq("role", "client"),
    rpc("stats_clients"),
  ]);
  if (error) throw error;
  const compteDe = Object.fromEntries((comptes || []).map(p => [p.client_id, p]));
  const liste = h("div", { class: "liste" });
  for (const c of clients || []) {
    const compte = compteDe[c.id];
    const n = nb[c.id] || { route: 0, total: 0 };
    liste.append(h("div", { class: "ligne" },
      h("div", { class: "icone-rond", style: "background:#f6ecd0;color:#8a6510" }, c.nom.slice(0, 1).toUpperCase()),
      h("div", { class: "corps" },
        h("div", { class: "t" }, c.nom),
        h("div", { class: "muet petit" }, (c.whatsapp ? tr("WhatsApp ") + c.whatsapp + " · " : "") + n.route + tr(" en route · ") + n.total + tr(" au total")),
        h("div", { style: "margin-top:6px" }, compte ? h("span", { class: "etq ok" }, tr("Accès : ") + compte.identifiant) : h("span", { class: "etq gris" }, tr("Pas de compte (lien WhatsApp seulement)"))),
        h("div", { class: "actions" },
          compte ? h("button", { class: "btn petit second", onclick: () => fenetreMotDePasse(compte.user_id, c.nom, c.whatsapp, compte.identifiant) }, tr("Nouveau mot de passe"))
            : h("button", { class: "btn petit jaune", onclick: () => fenetreAccesClient(c) }, tr("Créer son accès")),
          h("button", { class: "btn petit second", onclick: () => fenetreClient(c) }, tr("Modifier"))))));
  }
  if (!(clients || []).length) liste.append(h("div", { class: "vide bloc" }, tr("Aucun client. Ajoutez le premier.")));
  zone.replaceChildren(
    h("div", { class: "titre-page" }, h("h1", null, tr("Clients")), h("button", { class: "btn jaune", onclick: () => fenetreClient(null) }, tr("+ Ajouter un client"))),
    h("p", { class: "muet petit", style: "margin-top:-6px" }, tr("Chaque client reçoit un lien WhatsApp par marchandise. Pour les clients réguliers, créez un accès : ils verront toutes leurs marchandises.")),
    liste);
}

function fenetreClient(c) {
  const msg = h("div");
  const nom = h("input", { type: "text", id: "cl-nom", value: c?.nom || "", required: true, placeholder: tr("Nom de la personne ou de la société") });
  const wa = h("input", { type: "tel", id: "cl-wa", value: c?.whatsapp || "", placeholder: tr("Ex. 77 123 45 67 ou +223 …") });
  const btn = h("button", { class: "btn large", type: "submit" }, c ? tr("Enregistrer") : tr("Ajouter le client"));
  let fermer;
  const form = h("form", { onsubmit: async e => {
    e.preventDefault();
    if (!nom.value.trim()) return message(msg, "err", tr("Indiquez le nom."));
    btn.disabled = true;
    try {
      const champs = { nom: nom.value.trim(), whatsapp: wa.value.trim() };
      const { error } = c ? await sb.from("clients").update(champs).eq("id", c.id)
        : await sb.from("clients").insert({ ...champs, entreprise_id: etat.profil.entreprise_id });
      if (error) throw error;
      fermer(); router();
    } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
  } }, h("label", { for: "cl-nom" }, tr("Nom")), nom, h("label", { for: "cl-wa" }, tr("Numéro WhatsApp")), wa, h("div", { class: "btns" }, btn), msg);
  fermer = fenetre(c ? tr("Client") : tr("Nouveau client"), form);
}

function texteIdentifiants(nom, identifiant, mdp) {
  return tr("Bonjour ") + nom + tr(", voici votre accès pour suivre vos marchandises en direct :\n") +
    location.origin + location.pathname + (LANGUE === "en" ? "?l=en" : "") + tr("\nIdentifiant : ") + identifiant + tr("\nMot de passe : ") + mdp;
}

function fenetreAccesClient(c) {
  const msg = h("div");
  const ident = h("input", { type: "text", id: "ac-id", value: numeroWa(c.whatsapp) || "", autocapitalize: "none" });
  const mdp = h("input", { type: "text", id: "ac-mdp", value: motDePasseAuHasard() });
  const btn = h("button", { class: "btn jaune large", type: "submit" }, tr("Créer l'accès"));
  const zone = h("div");
  const form = h("form", { onsubmit: async e => {
    e.preventDefault();
    btn.disabled = true; message(msg, "info", tr("Création…"));
    try {
      const r = await appelComptes("creer_acces_client", { client_id: c.id, identifiant: ident.value, mot_de_passe: mdp.value });
      const texte = texteIdentifiants(c.nom, r.identifiant, mdp.value);
      zone.replaceChildren(h("div", { class: "msg ok" }, tr("Accès créé. Envoyez-le au client :")),
        h("div", { class: "identifiants" }, texte.split("\n").map((l, i) => [i ? h("br") : null, l])),
        h("div", { class: "btns" }, h("a", { class: "btn vert", href: lienWa(c.whatsapp, texte), target: "_blank", rel: "noopener" }, tr("Envoyer par WhatsApp")),
          h("button", { class: "btn second", onclick: () => router() }, tr("Terminé"))));
      form.remove();
    } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
  } },
    h("p", { class: "muet", style: "margin-top:0" }, c.nom + tr(" pourra se connecter et voir toutes ses marchandises.")),
    h("label", { for: "ac-id" }, tr("Identifiant "), h("span", { class: "muet" }, tr("(son numéro, par exemple)"))), ident,
    h("label", { for: "ac-mdp" }, tr("Mot de passe")), mdp,
    h("div", { class: "btns" }, btn), msg);
  fenetre(tr("Accès client"), h("div", null, form, zone));
}

function fenetreMotDePasse(userId, nom, whatsapp, identifiant) {
  const msg = h("div");
  const mdp = h("input", { type: "text", id: "nm-mdp", value: motDePasseAuHasard() });
  const btn = h("button", { class: "btn large", type: "submit" }, tr("Changer le mot de passe"));
  const zone = h("div");
  const form = h("form", { onsubmit: async e => {
    e.preventDefault(); btn.disabled = true;
    try {
      await appelComptes("changer_mot_de_passe", { user_id: userId, mot_de_passe: mdp.value });
      const texte = texteIdentifiants(nom, identifiant, mdp.value);
      zone.replaceChildren(h("div", { class: "msg ok" }, tr("Mot de passe changé.")),
        h("div", { class: "identifiants" }, texte.split("\n").map((l, i) => [i ? h("br") : null, l])),
        whatsapp ? h("div", { class: "btns" }, h("a", { class: "btn vert", href: lienWa(whatsapp, texte), target: "_blank", rel: "noopener" }, tr("Envoyer par WhatsApp"))) : null);
      form.remove();
    } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
  } }, h("p", { class: "muet", style: "margin-top:0" }, tr("Nouveau mot de passe pour ") + nom + " (" + identifiant + ")."), h("label", { for: "nm-mdp" }, tr("Nouveau mot de passe")), mdp, h("div", { class: "btns" }, btn), msg);
  fenetre(tr("Mot de passe"), h("div", null, form, zone));
}

// ───────────────────────── Administrateur : transitaires ─────────────────────────
async function pageTransitaires(zone) {
  const [{ data: entreprises, error }, { data: comptes }, stats] = await Promise.all([
    sb.from("entreprises").select("*").order("cree_le", { ascending: false }),
    sb.from("profils").select("user_id,entreprise_id,nom,identifiant").eq("role", "transitaire"),
    rpc("stats_entreprises"),
  ]);
  if (error) throw error;
  const liste = h("div", { class: "liste" });
  for (const e of entreprises || []) {
    const s = stats[e.id] || { route: 0, total: 0, tel: 0 };
    const ses = (comptes || []).filter(p => p.entreprise_id === e.id);
    liste.append(h("div", { class: "ligne" },
      h("div", { class: "icone-rond" }, e.nom.slice(0, 1).toUpperCase()),
      h("div", { class: "corps" },
        h("div", { class: "t" }, e.nom, " ", e.actif ? null : h("span", { class: "etq rouge" }, tr("Suspendu"))),
        h("div", { class: "muet petit" }, tr(e.pays || "Sénégal") + " · " + s.route + tr(" en route · ") + s.total + tr(" marchandises · ") + s.tel + tr(" téléphones") + (e.whatsapp ? tr(" · WhatsApp ") + e.whatsapp : "")),
        h("div", { class: "petit", style: "margin-top:4px" }, ses.map(p => h("div", null, tr("Compte : "), h("b", null, p.identifiant), p.nom ? " (" + p.nom + ")" : ""))),
        h("div", { class: "actions" },
          ses.map(p => h("button", { class: "btn petit second", onclick: () => fenetreMotDePasse(p.user_id, p.nom || e.nom, e.whatsapp, p.identifiant) }, tr("Mot de passe de ") + p.identifiant)),
          h("button", { class: "btn petit second", onclick: () => fenetreTransitaire(e) }, tr("+ Autre compte")),
          h("button", { class: "btn petit " + (e.actif ? "rouge" : "vert"), onclick: async ev => {
            if (!confirm((e.actif ? tr("Suspendre ") : tr("Réactiver ")) + e.nom + " ?" + (e.actif ? tr(" Ses comptes et ceux de ses clients ne pourront plus se connecter.") : ""))) return;
            ev.target.disabled = true;
            try { await appelComptes("activer_entreprise", { entreprise_id: e.id, actif: !e.actif }); router(); }
            catch (err) { ev.target.disabled = false; alert(texteErreur(err)); }
          } }, e.actif ? tr("Suspendre") : tr("Réactiver"))))));
  }
  if (!(entreprises || []).length) liste.append(h("div", { class: "vide bloc" }, tr("Aucun transitaire. Ouvrez le premier espace transitaire.")));
  zone.replaceChildren(
    h("div", { class: "titre-page" }, h("h1", null, tr("Transitaires")), h("button", { class: "btn jaune", onclick: () => fenetreTransitaire(null) }, tr("+ Nouveau transitaire"))),
    h("p", { class: "muet petit", style: "margin-top:-6px" }, tr("Chaque transitaire a son espace : il ne voit que ses chauffeurs, ses clients et ses marchandises.")),
    liste);
}

function fenetreTransitaire(entreprise) {
  const msg = h("div");
  const nomE = h("input", { type: "text", id: "t-e", value: entreprise?.nom || "", disabled: !!entreprise, placeholder: tr("Ex. Transit Diallo SARL") });
  const waE = h("input", { type: "tel", id: "t-wa", value: entreprise?.whatsapp || "", disabled: !!entreprise, placeholder: tr("WhatsApp de l'entreprise") });
  const paysT = h("select", { id: "t-pays", disabled: !!entreprise }, PAYS.map(p => h("option", { value: p, selected: p === (entreprise?.pays || "Sénégal") }, p)));
  const nom = h("input", { type: "text", id: "t-nom", placeholder: tr("Nom du responsable") });
  const ident = h("input", { type: "text", id: "t-id", autocapitalize: "none", placeholder: tr("Ex. son numéro de téléphone") });
  const mdp = h("input", { type: "text", id: "t-mdp", value: motDePasseAuHasard() });
  const btn = h("button", { class: "btn jaune large", type: "submit" }, entreprise ? tr("Créer le compte") : tr("Ouvrir l'espace transitaire"));
  const zone = h("div");
  const form = h("form", { onsubmit: async e => {
    e.preventDefault(); btn.disabled = true; message(msg, "info", tr("Création…"));
    try {
      await appelComptes("creer_transitaire", { entreprise: nomE.value, entreprise_id: entreprise?.id, whatsapp: waE.value, pays: paysT.value, nom: nom.value, identifiant: ident.value, mot_de_passe: mdp.value });
      const texte = texteIdentifiants(nom.value || nomE.value, normaliserIdentifiant(ident.value), mdp.value).replace(tr("suivre vos marchandises en direct"), tr("votre espace transitaire"));
      zone.replaceChildren(h("div", { class: "msg ok" }, tr("Espace créé. Envoyez les accès :")),
        h("div", { class: "identifiants" }, texte.split("\n").map((l, i) => [i ? h("br") : null, l])),
        h("div", { class: "btns" }, h("a", { class: "btn vert", href: lienWa(waE.value, texte, paysT.value), target: "_blank", rel: "noopener" }, tr("Envoyer par WhatsApp")),
          h("button", { class: "btn second", onclick: () => router() }, tr("Terminé"))));
      form.remove();
    } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
  } },
    h("div", { class: "grille g2" }, h("div", null, h("label", { for: "t-e" }, tr("Entreprise")), nomE), h("div", null, h("label", { for: "t-pays" }, tr("Pays")), paysT)),
    h("label", { for: "t-wa" }, tr("WhatsApp de l'entreprise")), waE,
    h("label", { for: "t-nom" }, tr("Responsable")), nom,
    h("div", { class: "grille g2" }, h("div", null, h("label", { for: "t-id" }, tr("Identifiant")), ident), h("div", null, h("label", { for: "t-mdp" }, tr("Mot de passe")), mdp)),
    h("div", { class: "btns" }, btn), msg);
  fenetre(entreprise ? tr("Nouveau compte · ") + entreprise.nom : tr("Nouveau transitaire"), h("div", null, form, zone));
}

// ───────────────────────── Administrateur : téléphones ─────────────────────────
async function pageTelephones(zone) {
  const { data: entreprises } = await sb.from("entreprises").select("id,nom").order("nom");
  const nomE = Object.fromEntries((entreprises || []).map(e => [e.id, e.nom]));
  const recherche = h("input", { type: "search", placeholder: tr("Chercher : nom du chauffeur ou numéro") });
  const filtreEtat = h("select", null, h("option", { value: "probleme" }, tr("Sans contact depuis 2 h")), h("option", { value: "ok" }, tr("En contact")), h("option", { value: "" }, tr("Tous")));
  const filtreE = h("select", null, h("option", { value: "" }, tr("Tous les transitaires")), (entreprises || []).map(e => h("option", { value: e.id }, e.nom)));
  const liste = h("div", { class: "liste" });
  let numero = 0;
  async function charger() {
    const n = ++numero;
    let req = sb.from("appareils").select("id,libelle,chauffeur_wa,actif,dernier_contact,batterie,version_app,entreprise_id,protege")
      .eq("actif", true).order("dernier_contact", { ascending: filtreEtat.value === "probleme", nullsFirst: filtreEtat.value === "probleme" }).limit(200);
    const limite = new Date(Date.now() - 2 * 3600 * 1000).toISOString();
    if (filtreEtat.value === "probleme") req = req.or("dernier_contact.is.null,dernier_contact.lt." + limite);
    if (filtreEtat.value === "ok") req = req.gte("dernier_contact", limite);
    if (filtreE.value) req = req.eq("entreprise_id", filtreE.value);
    const q = recherche.value.trim().replace(/[,()*%"\\]/g, " ").trim();
    if (q) req = req.or('libelle.ilike."*' + q + '*",chauffeur_wa.ilike."*' + q + '*"');
    const { data: tels, error } = await req;
    if (n !== numero) return;
    if (error) { liste.replaceChildren(h("div", { class: "msg err" }, texteErreur(error))); return; }
    liste.replaceChildren(...(tels || []).map(t => {
      const age = t.dernier_contact ? (Date.now() - new Date(t.dernier_contact)) / 60000 : Infinity;
      return h("div", { class: "ligne" },
        h("div", { class: "icone-rond" }, "📱"),
        h("div", { class: "corps" },
          h("div", { class: "t" }, t.libelle || t.chauffeur_wa || tr("Téléphone")),
          h("div", { class: "muet petit" }, (nomE[t.entreprise_id] || tr("Sans transitaire")) + (t.chauffeur_wa ? " · " + t.chauffeur_wa : "") + (t.version_app ? tr(" · appli ") + t.version_app : ""))),
        h("div", { style: "display:flex;flex-direction:column;gap:4px;align-items:flex-end" },
          h("span", { class: "etq " + (age < 20 ? "ok" : age < 120 ? "alerte" : "rouge") }, ilYa(t.dernier_contact) + (t.batterie != null ? " · " + t.batterie + " %" : "")),
          t.protege === true ? h("span", { class: "etq ok" }, tr("Protégé")) : t.protege === false ? h("span", { class: "etq rouge" }, tr("Non protégé")) : null));
    }));
    if ((tels || []).length === 200) liste.append(h("div", { class: "vide" }, tr("200 téléphones affichés. Affinez la recherche pour voir les autres.")));
    if (!(tels || []).length) liste.append(h("div", { class: "vide bloc" }, filtreEtat.value === "probleme" ? tr("Tous les téléphones sont en contact. 👍") : tr("Aucun téléphone.")));
  }
  let attente;
  recherche.addEventListener("input", () => { clearTimeout(attente); attente = setTimeout(charger, 350); });
  [filtreEtat, filtreE].forEach(el => el.addEventListener("input", charger));
  zone.replaceChildren(h("div", { class: "titre-page" }, h("h1", null, tr("Téléphones des chauffeurs"))),
    h("p", { class: "muet petit", style: "margin-top:-6px" }, tr("Sans mission, chaque téléphone donne signe de vie toutes les 10 minutes. Rouge : plus de contact depuis 2 heures (éteint, sans réseau ou application bloquée).")),
    h("div", { class: "filtres" }, recherche, filtreEtat, filtreE), liste);
  await charger();
}

// ───────────────────────── Abonnements ─────────────────────────
const fcfa = n => Math.round(Number(n || 0)).toLocaleString(LOCALE) + " FCFA";
const NOMS_MOYENS = { wave: "Wave", orange_money: "Orange Money", carte: "Carte Visa / Mastercard", especes: "Espèces / virement", usdt: "USDT" };
const STATUTS_PAIEMENT = { en_attente: ["etq alerte", "En attente"], valide: ["etq ok", "Validé"], refuse: ["etq rouge", "Refusé"], expire: ["etq gris", "Expiré"] };
const valeurParam = v => (v === null || v === undefined) ? "" : String(v);

async function appelFonction(nom, donnees = {}) {
  const { data: s } = await sb.auth.getSession();
  const r = await fetch(SB_URL + "/functions/v1/" + nom, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + (s?.session?.access_token || SB_CLE), apikey: SB_CLE },
    body: JSON.stringify(donnees),
  });
  let j = {};
  try { j = await r.json(); } catch { /* réponse vide */ }
  if (!r.ok || j.ok === false) throw new Error(j.erreur || ("http_" + r.status));
  return j;
}

async function chargerAbonnement() {
  if (!["transitaire", "client"].includes(etat.profil?.role)) { etat.abonnement = null; return null; }
  try { etat.abonnement = await rpc("mon_abonnement"); } catch { etat.abonnement = null; }
  return etat.abonnement;
}

// Bandeau en haut des pages : essai, échéance proche, abonnement expiré
function bandeauAbonnement() {
  const a = etat.abonnement;
  if (!a || location.hash.startsWith("#/abonnement")) return null;
  const jours = a.expire_le ? Math.ceil((new Date(a.expire_le) - Date.now()) / 86400000) : 0;
  const lien = h("a", { href: "#/abonnement", class: "btn petit jaune", style: "margin-left:8px" }, tr("Choisir un forfait"));
  if (!a.actif) return h("div", { class: "msg err", style: "margin:0 0 14px" },
    etat.profil.role === "client" ? tr("Votre abonnement a expiré : vos marchandises ne sont plus visibles ici (le lien WhatsApp reste disponible).")
      : tr("Votre abonnement a expiré : les nouveaux départs et les nouveaux téléphones sont bloqués. Le suivi en cours continue."), " ", lien);
  if (a.essai) return h("div", { class: "msg info", style: "margin:0 0 14px" }, tr("Essai gratuit jusqu'au ") + fmtDate(a.expire_le) + " (" + jours + " " + tr("jours") + ").", " ", lien);
  if (jours <= 5) return h("div", { class: "msg info", style: "margin:0 0 14px" }, tr("Votre abonnement se termine le ") + fmtDate(a.expire_le) + ".", " ", lien);
  return null;
}

async function pageAbonnement(zone) {
  const a = await chargerAbonnement();
  if (!a) throw new Error("interdit");
  const role = etat.profil.role;
  const moyens = a.moyens || {};
  const forfaits = a.forfaits || [];
  const jours = a.expire_le ? Math.ceil((new Date(a.expire_le) - Date.now()) / 86400000) : 0;
  const actuel = forfaits.find(f => f.code === a.forfait);

  // ── État actuel
  const etatBloc = h("div", { class: "bloc" },
    h("div", { class: "titre-page", style: "margin:0" },
      h("div", null, h("h2", null, tr("Votre abonnement")),
        h("div", { class: "muet petit" }, (actuel ? actuel.nom : a.forfait || "—") + (a.essai ? " · " + tr("essai gratuit") : ""))),
      a.actif ? h("span", { class: "etq ok" }, tr("Actif jusqu'au ") + fmtDate(a.expire_le)) : h("span", { class: "etq rouge" }, tr("Expiré"))),
    role === "transitaire" ? h("p", { class: "muet petit", style: "margin:10px 0 0" },
      tr("Téléphones reliés : ") + (a.telephones ?? 0) + (actuel?.max_telephones ? " / " + actuel.max_telephones : " / " + tr("illimité"))) : null,
    a.actif && jours <= 5 ? h("p", { class: "petit", style: "margin:6px 0 0" }, tr("Il reste ") + jours + " " + tr("jours") + ".") : null);

  // ── Choix du forfait et de la durée
  let choix = forfaits.find(f => f.code === a.forfait) || forfaits[0];
  const duree = h("select", { id: "ab-duree" }, [1, 3, 6, 12].map(n => h("option", { value: n }, n + " " + tr(n > 1 ? "mois" : "mois"))));
  const total = h("div", { class: "chiffre", style: "margin-top:12px" });
  const cartes = h("div", { class: "grille g3" });
  function majTotal() {
    const n = Number(duree.value);
    total.replaceChildren(h("b", null, fcfa((choix?.prix_fcfa || 0) * n)), tr("à payer pour ") + n + " " + tr("mois") + " · " + (choix?.nom || ""));
  }
  function dessinerCartes() {
    cartes.replaceChildren(...forfaits.map(f => h("button", { type: "button", class: "bloc", style: "text-align:left;cursor:pointer;margin:0;" + (f.code === choix?.code ? "border:2px solid var(--marque-2)" : ""),
      onclick: () => { choix = f; dessinerCartes(); majTotal(); } },
      h("h3", null, f.nom),
      h("div", { style: "font-size:1.4rem;font-weight:700;color:var(--marque);margin:6px 0" }, fcfa(f.prix_fcfa), h("span", { class: "muet petit" }, " / " + tr("mois"))),
      role === "transitaire" ? h("div", { class: "muet petit" }, f.max_telephones ? tr("Jusqu'à ") + f.max_telephones + " " + tr("téléphones de chauffeurs") : tr("Téléphones illimités")) : h("div", { class: "muet petit" }, tr("Toutes vos marchandises en direct")),
      f.code === choix?.code ? h("div", { class: "etq ok", style: "margin-top:8px" }, tr("Choisi")) : null)));
  }
  duree.addEventListener("change", majTotal);
  dessinerCartes(); majTotal();

  // ── Paiement
  const zonePaiement = h("div");
  const msg = h("div");
  const disponibles = [
    valeurParam(moyens.wave) && ["wave", "Wave"],
    valeurParam(moyens.orange_money) && ["orange_money", "Orange Money"],
    /^https:\/\//.test(valeurParam(moyens.carte)) && ["carte", tr("Carte Visa / Mastercard")],
  ].filter(Boolean);
  const boutons = h("div", { class: "btns", style: "margin-top:0" }, disponibles.map(([code, nom]) =>
    h("button", { type: "button", class: "btn second", onclick: () => afficherMoyen(code) }, nom)));

  function afficherMoyen(code) {
    message(msg, "", "");
    const montant = h("b", null, fcfa((choix?.prix_fcfa || 0) * Number(duree.value)));
    const ref = h("input", { type: "text", id: "ab-ref", placeholder: tr("Ex. référence du reçu"), autocomplete: "off" });
    const btn = h("button", { class: "btn jaune", type: "submit" }, tr("J'ai payé, envoyer la référence"));
    let etapes;
    if (code === "carte") {
      const lien = valeurParam(moyens.carte);
      etapes = h("ol", { style: "padding-left:20px" },
        h("li", null, tr("Ouvrez la page de paiement sécurisée et payez "), montant, tr(" avec votre carte Visa ou Mastercard (les cartes prépayées sont acceptées)."),
          h("div", { style: "margin-top:8px" }, h("a", { class: "btn second", href: lien, target: "_blank", rel: "noopener noreferrer" }, tr("Ouvrir la page de paiement par carte")))),
        h("li", null, tr("Copiez la référence du paiement indiquée à la fin (ou dans l'e-mail de confirmation).")),
        h("li", null, tr("Collez-la ci-dessous et validez.")));
    } else {
      const numero = valeurParam(code === "wave" ? moyens.wave : moyens.orange_money);
      etapes = h("ol", { style: "padding-left:20px" },
        h("li", null, tr("Envoyez exactement "), montant, tr(" au numéro "), h("b", null, numero), " (" + NOMS_MOYENS[code] + ")."),
        h("li", null, tr("Copiez la référence de la transaction indiquée dans le reçu (SMS ou application).")),
        h("li", null, tr("Collez-la ci-dessous et validez.")));
    }
    zonePaiement.replaceChildren(h("form", { class: "bloc", onsubmit: async e => {
      e.preventDefault();
      btn.disabled = true; message(msg, "info", tr("Envoi…"));
      try {
        await rpc("creer_paiement", { p: { forfait: choix.code, mois: Number(duree.value), moyen: code, reference: ref.value } });
        message(msg, "ok", tr("Merci ! Votre paiement est en attente de vérification. Votre abonnement sera prolongé dès sa validation (en général dans la journée)."));
        setTimeout(() => router(), 2500);
      } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
    } },
      h("h3", null, tr(NOMS_MOYENS[code])),
      code === "carte" ? h("p", { class: "muet petit" }, tr("Vos numéros de carte sont saisis uniquement sur la page du prestataire de paiement : ce site ne les voit jamais.")) : null,
      etapes,
      h("label", { for: "ab-ref" }, tr("Référence de la transaction")), ref,
      h("div", { class: "btns" }, btn), msg));
  }

  // ── Historique
  const histo = h("div", { class: "liste" }, (a.paiements || []).map(p => {
    const [cls, lib] = STATUTS_PAIEMENT[p.statut] || ["etq gris", p.statut];
    return h("div", { class: "ligne" },
      h("div", { class: "corps" },
        h("div", { class: "t" }, fcfa(p.montant_fcfa) + " · " + p.mois + " " + tr("mois") + " · " + (forfaits.find(f => f.code === p.forfait)?.nom || p.forfait)),
        h("div", { class: "muet petit" }, tr(NOMS_MOYENS[p.moyen] || p.moyen) +
          (p.reference ? " · " + p.reference : "") + " · " + fmtDate(p.cree_le)),
        p.note ? h("div", { class: "muet petit" }, p.note) : null),
      h("span", { class: cls }, tr(lib)));
  }));
  if (!(a.paiements || []).length) histo.append(h("div", { class: "vide" }, tr("Aucun paiement pour le moment.")));

  zone.replaceChildren(
    h("div", { class: "titre-page" }, h("h1", null, tr("Abonnement"))),
    etatBloc,
    h("h2", { style: "margin:18px 0 10px" }, tr("1. Choisissez votre forfait")), cartes,
    h("div", { class: "grille g2", style: "margin-top:12px;align-items:end" },
      h("div", null, h("label", { for: "ab-duree" }, tr("Durée")), duree), total),
    h("h2", { style: "margin:18px 0 10px" }, tr("2. Payez")),
    disponibles.length ? boutons : h("div", { class: "msg info" }, tr("Le paiement en ligne n'est pas encore ouvert. Contactez l'administrateur pour payer.")),
    zonePaiement,
    h("h2", { style: "margin:18px 0 10px" }, tr("Historique des paiements")), histo);
}

// ── Administrateur : abonnements, paiements à valider, prix et réglages
async function pageAbonnementsAdmin(zone) {
  const [donnees, parametres, { data: forfaits }] = await Promise.all([rpc("liste_abonnements"), rpc("lire_parametres"), sb.from("forfaits").select("*").order("cible").order("ordre")]);
  const abos = donnees.abonnements || [];
  const actifs = abos.filter(x => new Date(x.expire_le) > Date.now());
  const msg = h("div");

  const chiffres = h("div", { class: "chiffres" },
    h("div", { class: "chiffre" }, h("b", null, fcfa(donnees.revenus_mois)), tr("encaissé ce mois-ci")),
    h("div", { class: "chiffre" }, h("b", null, fcfa(donnees.revenus_total)), tr("encaissé au total")),
    h("div", { class: "chiffre" }, h("b", null, String(actifs.filter(x => !x.essai).length)), tr("abonnés payants")),
    h("div", { class: "chiffre" }, h("b", null, String(actifs.filter(x => x.essai).length)), tr("en essai gratuit")),
    h("div", { class: "chiffre" }, h("b", null, String(abos.length - actifs.length)), tr("expirés")));

  // Paiements à valider
  const attente = h("div", { class: "liste" }, (donnees.en_attente || []).map(p => h("div", { class: "ligne" },
    h("div", { class: "corps" },
      h("div", { class: "t" }, p.nom + " · " + fcfa(p.montant_fcfa)),
      h("div", { class: "muet petit" }, tr(NOMS_MOYENS[p.moyen] || p.moyen) + " · " + tr("référence") + " " + (p.reference || "—") + " · " + p.mois + " " + tr("mois") + " · " + fmtDate(p.cree_le)),
      h("div", { class: "actions" },
        h("button", { class: "btn petit vert", onclick: async ev => {
          if (!confirm(tr("Avez-vous bien reçu ce paiement dans votre application ") + (NOMS_MOYENS[p.moyen] || "") + " ?")) return;
          ev.target.disabled = true;
          try { await rpc("traiter_paiement", { p_id: p.id, p_accepter: true, p_note: null }); router(); } catch (err) { ev.target.disabled = false; message(msg, "err", texteErreur(err)); }
        } }, tr("✓ Valider")),
        h("button", { class: "btn petit rouge", onclick: async ev => {
          const note = prompt(tr("Raison du refus (visible par le client) :"), tr("Paiement non reçu"));
          if (note === null) return;
          ev.target.disabled = true;
          try { await rpc("traiter_paiement", { p_id: p.id, p_accepter: false, p_note: note.replace(/[<>]/g, "") }); router(); } catch (err) { ev.target.disabled = false; message(msg, "err", texteErreur(err)); }
        } }, tr("Refuser")))))));
  if (!(donnees.en_attente || []).length) attente.append(h("div", { class: "vide bloc" }, tr("Aucun paiement à valider.")));

  // Abonnés
  const liste = h("div", { class: "liste" }, abos.map(x => {
    const actif = new Date(x.expire_le) > Date.now();
    const f = (forfaits || []).find(y => y.code === x.forfait);
    return h("div", { class: "ligne" },
      h("div", { class: "icone-rond", style: x.client_id ? "background:#f6ecd0;color:#8a6510" : "" }, (x.nom || "?").slice(0, 1).toUpperCase()),
      h("div", { class: "corps" },
        h("div", { class: "t" }, x.nom || "—", " ", h("span", { class: "muet petit" }, x.client_id ? tr("(client de ") + (x.entreprise_du_client || "?") + ")" : tr("(transitaire)"))),
        h("div", { class: "muet petit" }, (f?.nom || x.forfait) + (x.telephones != null ? " · " + x.telephones + " " + tr("téléphones") : "") + " · " + tr("jusqu'au ") + fmtDate(x.expire_le)),
        h("div", { class: "actions" }, h("button", { class: "btn petit second", onclick: () => fenetreEncaisser(x, forfaits || []) }, tr("Encaisser / prolonger")))),
      x.essai && actif ? h("span", { class: "etq arrivee" }, tr("Essai")) : actif ? h("span", { class: "etq ok" }, tr("Actif")) : h("span", { class: "etq rouge" }, tr("Expiré")));
  }));
  if (!abos.length) liste.append(h("div", { class: "vide bloc" }, tr("Aucun abonné pour le moment.")));

  // Réglages des moyens de paiement
  const champ = (id, libelle, valeur, aide) => {
    const i = h("input", { type: "text", id, value: valeurParam(valeur), autocomplete: "off" });
    return [i, h("div", null, h("label", { for: id }, libelle), i, aide ? h("div", { class: "muet petit", style: "margin-top:4px" }, aide) : null)];
  };
  const [wave, cWave] = champ("p-wave", tr("Numéro Wave qui reçoit les paiements"), parametres.wave_numero);
  const [om, cOm] = champ("p-om", tr("Numéro Orange Money qui reçoit les paiements"), parametres.orange_numero);
  const [carte, cCarte] = champ("p-carte", tr("Lien de paiement par carte Visa / Mastercard"), parametres.carte_lien, tr("Le lien « https://… » de votre page de paiement chez un prestataire (PayDunya, CinetPay, PayTech…). Laissez vide tant que vous n'en avez pas."));
  const [essai, cEssai] = champ("p-essai", tr("Durée de l'essai gratuit (jours)"), parametres.essai_jours);
  const msgP = h("div");
  const reglages = h("form", { class: "bloc", onsubmit: async e => {
    e.preventDefault();
    try {
      await rpc("modifier_parametres", { p: { wave_numero: wave.value.trim(), orange_numero: om.value.trim(), carte_lien: carte.value.trim(),
        essai_jours: Math.round(Number(essai.value)) } });
      message(msgP, "ok", tr("Réglages enregistrés."));
    } catch (err) { message(msgP, "err", texteErreur(err)); }
  } }, h("h3", null, tr("Moyens de paiement")), h("div", { class: "grille g2" }, cWave, cOm), cCarte, h("div", { class: "grille g2" }, cEssai),
    h("p", { class: "muet petit" }, tr("Un moyen de paiement laissé vide n'est pas proposé aux abonnés.")),
    h("div", { class: "btns" }, h("button", { class: "btn", type: "submit" }, tr("Enregistrer"))), msgP);

  // Prix des forfaits
  const msgF = h("div");
  const prix = h("div", { class: "bloc" }, h("h3", null, tr("Forfaits et prix (par mois)")),
    (forfaits || []).map(f => {
      const p = h("input", { type: "text", value: String(f.prix_fcfa), inputmode: "numeric", "aria-label": tr("Prix") + " " + f.nom });
      const m = h("input", { type: "text", value: f.max_telephones == null ? "" : String(f.max_telephones), inputmode: "numeric", placeholder: tr("illimité"), "aria-label": tr("Téléphones") + " " + f.nom, disabled: f.cible === "client" });
      const a = h("input", { type: "checkbox", checked: f.actif });
      return h("div", { class: "grille g3", style: "align-items:end;margin-top:10px" },
        h("div", null, h("label", null, f.nom + " ", h("span", { class: "muet" }, "(" + tr(f.cible) + ")")), p),
        h("div", null, h("label", null, tr("Téléphones max")), m),
        h("div", { style: "display:flex;gap:10px;align-items:center" },
          h("label", { class: "cocher", style: "margin:0" }, a, tr("Proposé")),
          h("button", { class: "btn petit second", type: "button", onclick: async () => {
            try {
              await rpc("modifier_forfait", { p_code: f.code, p_prix: Math.round(Number(p.value)), p_max: m.value.trim() ? Math.round(Number(m.value)) : null, p_actif: a.checked });
              message(msgF, "ok", f.nom + " : " + tr("enregistré."));
            } catch (err) { message(msgF, "err", texteErreur(err)); }
          } }, tr("Enregistrer"))));
    }), msgF);

  zone.replaceChildren(
    h("div", { class: "titre-page" }, h("h1", null, tr("Abonnements"))), chiffres, msg,
    h("h2", { style: "margin:18px 0 10px" }, tr("Paiements à valider")), attente,
    h("h2", { style: "margin:18px 0 10px" }, tr("Abonnés")), liste,
    h("h2", { style: "margin:18px 0 10px" }, tr("Réglages")), reglages, prix);
}

function fenetreEncaisser(x, forfaits) {
  const cible = x.client_id ? "client" : "transitaire";
  const msg = h("div");
  const selF = h("select", { id: "en-f" }, forfaits.filter(f => f.cible === cible).map(f => h("option", { value: f.code, selected: f.code === x.forfait }, f.nom + " · " + fcfa(f.prix_fcfa) + "/" + tr("mois"))));
  const selM = h("select", { id: "en-m" }, [1, 2, 3, 6, 12].map(n => h("option", { value: n }, n + " " + tr("mois"))));
  const note = h("input", { type: "text", id: "en-n", placeholder: tr("Ex. payé en espèces le 12/12") });
  const btn = h("button", { class: "btn jaune large", type: "submit" }, tr("Enregistrer le paiement"));
  let fermer;
  const form = h("form", { onsubmit: async e => {
    e.preventDefault(); btn.disabled = true;
    try {
      await rpc("encaisser", { p: { entreprise_id: x.entreprise_id || "", client_id: x.client_id || "", forfait: selF.value, mois: Number(selM.value), note: note.value.replace(/[<>]/g, "") } });
      fermer(); router();
    } catch (err) { btn.disabled = false; message(msg, "err", texteErreur(err)); }
  } },
    h("p", { class: "muet", style: "margin-top:0" }, tr("Pour un paiement reçu en main propre ou par virement : l'abonnement de ") + (x.nom || "") + tr(" est prolongé tout de suite.")),
    h("label", { for: "en-f" }, tr("Forfait")), selF,
    h("label", { for: "en-m" }, tr("Durée")), selM,
    h("label", { for: "en-n" }, tr("Note (facultatif)")), note,
    h("div", { class: "btns" }, btn), msg);
  fermer = fenetre(tr("Encaisser / prolonger"), form);
}

// ───────────────────────── Mon compte ─────────────────────────
function pageCompte(zone) {
  const p = etat.profil;
  const msg = h("div");
  const m1 = h("input", { type: "password", id: "m1", autocomplete: "new-password" });
  const m2 = h("input", { type: "password", id: "m2", autocomplete: "new-password" });
  const btn = h("button", { class: "btn", type: "submit" }, tr("Changer mon mot de passe"));
  zone.replaceChildren(
    h("h1", { style: "margin-bottom:14px" }, tr("Mon compte")),
    blocInstallation(),
    h("div", { class: "grille g2" },
      h("div", { class: "bloc" },
        h("dl", { class: "infos" },
          h("dt", null, tr("Espace")), h("dd", null, NOM_ESPACE[p.role]),
          h("dt", null, tr("Nom")), h("dd", null, p.nom || "—"),
          h("dt", null, tr("Identifiant")), h("dd", null, p.identifiant),
          etat.entreprise ? [h("dt", null, tr("Entreprise")), h("dd", null, etat.entreprise.nom)] : null),
        h("div", { class: "btns" }, h("button", { class: "btn second", onclick: async () => { await sb.auth.signOut(); location.hash = ""; } }, tr("Se déconnecter")))),
      h("form", { class: "bloc", onsubmit: async e => {
        e.preventDefault();
        if (m1.value.length < 6) return message(msg, "err", MESSAGES.mot_de_passe_trop_court);
        if (m1.value !== m2.value) return message(msg, "err", tr("Les deux mots de passe ne sont pas identiques."));
        btn.disabled = true;
        const { error } = await sb.auth.updateUser({ password: m1.value });
        btn.disabled = false;
        if (error) return message(msg, "err", texteErreur(error));
        m1.value = m2.value = ""; message(msg, "ok", tr("Mot de passe changé."));
      } }, h("h2", null, tr("Mot de passe")),
        h("label", { for: "m1" }, tr("Nouveau mot de passe")), m1,
        h("label", { for: "m2" }, tr("Le retaper")), m2, h("div", { class: "btns" }, btn), msg)));
}

demarrer().catch(err => {
  document.getElementById("app").replaceChildren(h("div", { class: "msg err", style: "margin:20px" }, texteErreur(err)));
});
