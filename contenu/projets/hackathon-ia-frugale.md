---
titre: Projet — hackathon « IA frugale et efficiente », prix SEN-S
url: /projets/hackathon-ia-frugale
---

# Projet — hackathon « IA frugale et efficiente », prix SEN-S

<!-- Code : ~/Cours/MasterM2IA/eventfrugale/Hackathon-URCA-2026 (dépôt d'équipe, pas de lien public). -->

## Résumé

Lauréat du prix SEN-S au hackathon « IA frugale et efficiente » de l'Université de Reims
(décembre 2026). En équipe, Thomas a mesuré l'énergie et le CO₂ de trois façons de simuler
la croissance d'une tumeur cérébrale : jusqu'à 33 fois moins d'énergie pour un résultat
identique.

## La question posée

Comment estimer l'empreinte carbone de l'exécution d'un programme ? Le cas d'étude choisi
par l'équipe est la croissance d'une tumeur cérébrale, modélisée par l'équation de
Fisher-KPP (diffusion des cellules tumorales dans le tissu et prolifération).

## Trois solveurs comparés

- **Différences finies** (schéma de Crank-Nicolson), en version naïve et en version
  optimisée (factorisation LU calculée une seule fois au lieu de résoudre le système à
  chaque pas de temps).
- **Éléments finis** P1 sur un maillage triangulaire, la méthode « réaliste » en santé.
- **PINN** (réseau de neurones informé par la physique) avec la bibliothèque ScimBa : le
  coût de l'entraînement et celui de l'utilisation du réseau sont mesurés séparément.

## Mesurer l'énergie et le CO₂

L'équipe a comparé deux outils : CodeCarbon, qui estime l'énergie consommée et la convertit
en émissions de CO₂ selon l'intensité carbone du réseau électrique, et Joule Profiler, qui
mesure l'énergie consommée par le programme. Pour des mesures reproductibles : graine
aléatoire fixée, 5 répétitions par mesure (on garde la médiane) et le même nombre de threads
pour tous les algorithmes.

## Résultat

Pour un résultat identique, la consommation d'énergie varie jusqu'à un facteur 33 selon
l'algorithme et son implémentation : en calcul scientifique comme en IA, le choix de la
méthode pèse directement sur l'empreinte carbone.

## Technologies

Python, NumPy, PyTorch, ScimBa, CodeCarbon, Joule Profiler, uv.
