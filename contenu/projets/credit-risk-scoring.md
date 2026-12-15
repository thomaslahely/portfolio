---
titre: Projet — Credit Risk Scoring, un modèle de risque de crédit interprétable
url: /projets/credit-risk-scoring
---

# Projet — Credit Risk Scoring, un modèle de risque de crédit interprétable

## Résumé

Un modèle de scoring qui classe les demandeurs de crédit en bon ou mauvais risque, explique
chacune de ses prédictions avec SHAP et répond en temps réel grâce à une API REST FastAPI.

## Données et modèles comparés

Sur le jeu de données German Credit, Thomas a comparé trois modèles de classification :
la régression logistique, la forêt aléatoire (Random Forest) et XGBoost (gradient boosting).

<!-- À PRÉCISER : métrique de comparaison (AUC, F1, coût des erreurs…), scores obtenus, modèle retenu et pourquoi. -->

## Interprétabilité avec SHAP

Dans le crédit, une décision doit pouvoir être expliquée au client comme au régulateur.
Les prédictions du modèle sont expliquées avec SHAP, qui mesure la contribution de chaque
variable (montant, durée, historique de crédit…) à la décision.

<!-- À VÉRIFIER : les exemples de variables ci-dessus sont des colonnes de German Credit ; garder celles qui ressortent vraiment dans tes graphiques SHAP. -->

## Déploiement en API

Le modèle retenu est servi par une API REST développée avec FastAPI, qui renvoie une
prédiction en temps réel pour chaque nouvelle demande.

## Technologies

Python, Pandas, scikit-learn, XGBoost, SHAP, FastAPI.
