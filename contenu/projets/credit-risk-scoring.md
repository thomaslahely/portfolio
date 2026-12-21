---
titre: Expliquer un score de risque de crédit
url: /projets/credit-risk-scoring
---

# Expliquer un score de risque de crédit

<!-- À PRÉCISER : métrique de comparaison (AUC, F1, coût des erreurs…), scores obtenus, modèle retenu et pourquoi. -->

<!-- À VÉRIFIER : les exemples de variables ci-dessus sont des colonnes de German Credit ; garder celles qui ressortent vraiment dans tes graphiques SHAP. -->

Pour chaque demande de crédit, je voulais savoir ce qui avait pesé dans la prédiction du modèle. J’ai utilisé SHAP pour mesurer la contribution de chaque variable au score.

## Trois modèles sur les mêmes données

J’ai comparé une régression logistique, une forêt aléatoire et XGBoost sur le jeu de données German Credit. Les trois modèles classent les dossiers en deux catégories de risque. J’ai préparé les données en Python avec pandas et utilisé scikit-learn pour la modélisation.

## Lire une prédiction

Pour un dossier donné, SHAP indique dans quel sens et de combien le montant du prêt, sa durée ou l’historique de crédit font varier le score par rapport à une valeur de référence.

J’ai développé une API REST avec FastAPI pour obtenir la prédiction du modèle retenu dès qu’on lui transmet un nouveau dossier.
