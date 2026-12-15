---
titre: Projet — prédiction des propriétés de fibres végétales par machine learning (laboratoire MATIM)
url: /projets/recherche-matim-fibres-vegetales
---

# Projet — prédiction des propriétés de fibres végétales par machine learning (laboratoire MATIM)

## Résumé

Assistant de recherche au laboratoire MATIM de l'Université de Reims (avril – juin 2026),
Thomas a prédit le module de Young (la rigidité) de fibres végétales par apprentissage
supervisé, à partir de simulations par éléments finis.

## Des simulations par éléments finis comme données

Les données d'apprentissage proviennent de simulations par éléments finis réalisées avec
Abaqus. Chaque fibre simulée est décrite par 11 descripteurs, et le modèle apprend à prédire
son module de Young à partir de ces descripteurs, sans relancer de simulation.

<!-- À PRÉCISER : nombre de simulations, modèles essayés, meilleur score (R², erreur relative). -->

## Réduction de dimension et problème inverse

Thomas a appliqué des méthodes de réduction de dimension aux descripteurs, puis résolu un
problème inverse : remonter des propriétés recherchées vers les caractéristiques de la
fibre qui les produisent.

<!-- À VÉRIFIER : la phrase sur le problème inverse correspond-elle bien à ce que tu as fait ? -->

## Des interfaces pour les chercheurs

Pour que les chercheurs puissent utiliser les modèles sans écrire de code, Thomas a
développé deux interfaces de prédiction : une application web avec Streamlit et une
application de bureau avec PyQt6.

## Technologies

Python, apprentissage supervisé, réduction de dimension, simulation par éléments finis
(Abaqus), Streamlit, PyQt6.
