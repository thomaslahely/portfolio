---
titre: Une base de données pour un cabinet de conseil
url: /projets/base-de-donnees-cabinet-conseil
---

# Une base de données pour un cabinet de conseil

<!-- À COMPLÉTER : année, seul ou en groupe, SGBD utilisé si implémentation. -->

Comment relier une candidature à une mission, à une entreprise et aux diplômes du candidat ? J’ai conçu une base de données relationnelle pour un cabinet qui place des candidats en entreprise, dans le cadre du cours Info505.

## Du modèle conceptuel aux tables

Avec la méthode Merise, j’ai décrit les relations entre candidats, entreprises, missions, fonctions, diplômes, instituts, annonces et conventions. Ce modèle conceptuel de données, ou MCD, définit les informations à relier.

J’ai ensuite traduit ces relations en tables, colonnes et contraintes d’intégrité dans le modèle physique de données, ou MPD.

## Éviter les doublons

J’ai étudié les dépendances fonctionnelles entre les attributs pour normaliser les tables et limiter les répétitions. J’ai rédigé le rapport en LaTeX.

[Voir le code sur GitHub](https://github.com/thomaslahely/ProjetBDCabinetConseil)
