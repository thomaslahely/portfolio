---
titre: Prédire la rigidité des fibres végétales au MATIM
url: /projets/recherche-matim-fibres-vegetales
---

# Prédire la rigidité des fibres végétales au MATIM

<!-- À PRÉCISER : nombre de simulations, modèles essayés, meilleur score (R², erreur relative). -->

<!-- À VÉRIFIER : la phrase sur le problème inverse correspond-elle bien à ce que tu as fait ? -->

Peut-on estimer la rigidité d’une fibre végétale sans relancer une simulation par éléments finis à chaque essai ? J’ai travaillé sur cette question d’avril à juin 2026 comme assistant de recherche au laboratoire MATIM de l’Université de Reims.

## Ce que le modèle apprend des simulations

Les simulations par éléments finis réalisées avec Abaqus m’ont fourni les données d’apprentissage. Pour chaque fibre simulée, je disposais de 11 caractéristiques et d’une mesure de sa rigidité, le module de Young.

J’ai entraîné des modèles d’apprentissage supervisé en Python pour prédire ce module à partir des 11 caractéristiques. J’ai aussi étudié comment réduire le nombre de variables.

## Le problème inverse

J’ai ensuite étudié la question dans l’autre sens. Si on fixe la rigidité souhaitée, quelles caractéristiques la fibre doit-elle avoir ?

## Deux interfaces pour les chercheurs

Pour permettre aux chercheurs de tester les modèles sans écrire de code, j’ai développé une application web avec Streamlit et une application de bureau avec PyQt6.
