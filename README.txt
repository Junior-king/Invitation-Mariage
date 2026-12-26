STRUCTURE DU PROJET - INVITATION DE MARIAGE 
==============================================

1. index.html       : Page principale d'invitation (enveloppe, sections, RSVP avec limite stricte de 1 génération/téléchargement, PDF/QR, CGU & Confidentialité)
2. style.css        : Styles complets (crème, terracotta, brun profond, mobile-first, animations)
3. index.js         : Configuration, animations, accès caché admin, quota strict 1/1, génération PDF & QR Code
4. admin-scan.html  : Espace privé (PIN 2027 en mode démo seulement) avec :
   - Import d'une liste PDF de référence (noms & tables)
   - Suivi en temps réel des Présents vs Absents
   - Attribution des tables (1 place Monsieur/Madame, 2 places Couple)
   - Scanner QR Code caméra + vérification manuelle
5. commun.js        : Configuration Firebase et fonctions partagées
6. firestore.rules  : Règles de sécurité à coller dans Firebase
7. photos/          : Dossier où placer vos images et ./photos/invitation-template.jpg
