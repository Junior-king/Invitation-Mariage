# Invitation-Mariage
1. Description du projet


     Ce projet est une application web complète d'invitation de mariage interactive et de contrôle d'accès (HTML, CSS, JavaScript pur, compatible mode local et synchronisation temps réel via Firebase Firestore). Elle associe une expérience visuelle soignée côté invités (enveloppe animée, compte à rebours, histoire du couple, galerie photo, programme, lieu, tenue) à un système de billetterie unique et un espace privé d'organisation (admin-scan.html).


2. Ce que fait le site concrètement
   Côté invités (index.html) :Accueil immersif : Ouverture d'une enveloppe avec sceau de cire, affichage des informations clés, compte à rebours en direct jusqu'au jour J, chronologie de l'histoire du couple, galerie souvenir, déroulé de la journée, carte Google Maps avec itinéraire et palette des tenues conseillées.

   Confirmation & Invitation PDF unique : L'invité choisit sa civilité (Monsieur, Madame — 1 place, ou Couple — 2 places), saisit son nom complet et télécharge immédiatement son invitation personnalisée au format PDF intégrant un QR Code unique (INV-XXXX).   Protection anti-doublon stricte (1/1) : Une fois générée et téléchargée, l'invitation est verrouillée : il devient impossible pour le même invité de régénérer ou retélécharger une seconde copie.

   Import de liste PDF de référence : Permet de charger un PDF contenant les noms des invités et leurs tables prévues pour pré-remplir le plan de salle.   Gestion des tables & suivi des présences : Création des tables, suivi des places occupées/restantes, filtre en direct entre invités Présents (scannés) et Absents (non scannés), et export JSON des données.   Scanner QR Code à l'entrée : Lecture via la caméra du téléphone (ou saisie manuelle du code) affichant instantanément le nom, le nombre de places et la table attribuée, tout en bloquant les passes déjà scannés.

   
3. Les avantages de ce site
   Unicité garantie des invitations : Le quota strict d'une seule génération (1/1) empêche le partage abusif ou la duplication d'invitations PDF par un même invité.   Contrôle fluide à l'entrée sans matériel coûteux : Un simple smartphone suffit aux hôtesses d'accueil pour scanner les QR Codes, connaître la table de chaque arrivé et repérer les tentatives de double entrée.   Double fonctionnement (Hors ligne + Cloud temps réel) : Fonctionne immédiatement en local pour les tests et bascule sur Firebase Firestore dès que la configuration est renseignée afin de synchroniser plusieurs téléphones simultanément.
   
   Zéro frais d'hébergement obligatoires & déploiement simple : Architecture statique légère (index.html, style.css, index.js, admin-scan.html) hébergeable gratuitement sur Vercel, Netlify ou GitHub Pages.   Maîtrise des effectifs en direct : Grâce à l'import de la liste PDF de référence et aux compteurs en haut du panneau Admin, les mariés savent à tout moment combien d'invités sont présents et combien manquent encore.   
