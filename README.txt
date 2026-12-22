PORTAIL — VERSION DE DÉMONSTRATION LOCALE

1. Décompresser tous les fichiers dans un même dossier.
2. Depuis ce dossier, lancer un serveur local : python -m http.server 8000
3. Ouvrir http://localhost:8000/index.html
4. Cliquer Administration en bas à gauche, modifier un élément, puis Valider.
5. Cliquer Publier les modifications. Recharger le site pour les voir.
6. Exporter une sauvegarde JSON pour conserver les données.

Le logo fourni est intégré dans l'en-tête. Le panneau permet de modifier les
réglages, dépêches, alertes, textes, ministères, secteurs et vidéos.
Les données sont stockées dans le navigateur et ne sont pas partagées entre
appareils. Les brouillons ne sont pas publiés avant validation puis publication.
Les vidéos et documents conservent les fonctions de démonstration du fichier
original. Certaines données initiales restent des exemples.

IMPORTANT : ce prototype n'a pas d'authentification ni de serveur de publication.
Pour un site public réel, ajouter un backend, une base de données, des comptes
et rôles, une authentification sécurisée, un stockage des médias et des
sauvegardes. Les formulaires de contact et statistiques nécessitent également
un backend. Ne pas utiliser ce prototype comme portail institutionnel en production.
