---
titre: Comparer K-Means et Fuzzy C-Means en Python
url: /projets/clustering-kmeans-nlp
---

# Comparer K-Means et Fuzzy C-Means en Python

<!-- À COMPLÉTER : dans quel cours / quelle année ? seul ou en binôme ?
     Ce que tu as appris, une difficulté rencontrée, un résultat chiffré du rapport. -->

Avec K-Means, chaque point appartient à un seul groupe. Avec Fuzzy C-Means, un point peut appartenir à plusieurs groupes à des degrés différents. J’ai comparé ces deux méthodes de clustering sur des données synthétiques.

## Programmer K-Means

J’ai écrit l’algorithme moi-même. À chaque itération, je calcule la distance euclidienne entre chaque point et les centres des groupes. Je rattache le point au centre le plus proche, puis je recalcule les centres jusqu’à convergence.

J’ai visualisé chaque itération avec Matplotlib et comparé mon résultat à celui de scikit-learn.

## Mesurer la qualité des groupes

J’ai généré des données avec `make_blobs` et testé trois façons d’initialiser les centres de K-Means. J’ai ensuite utilisé l’indice de Dunn pour comparer les groupes obtenus avec ceux de Fuzzy C-Means. Mon rapport détaille cette comparaison.

## Analyse de sentiments sur des tweets

Dans le second volet du projet, j’ai classé des tweets par sentiment, notamment des messages sur les compagnies aériennes américaines.

J’ai retiré la ponctuation, les émojis et les mots vides. Avec NLTK, j’ai découpé les textes en mots puis extrait leurs racines. J’ai ensuite représenté les tweets par des vecteurs TF-IDF et entraîné une forêt aléatoire.

J’ai également utilisé NumPy, pandas, scikit-fuzzy, SciPy et seaborn.

[Voir le code sur GitHub](https://github.com/thomaslahely/KmeansFMeans)
