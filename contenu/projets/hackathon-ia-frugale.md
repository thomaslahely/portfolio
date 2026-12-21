---
titre: Prix SEN-S au hackathon IA frugale et efficiente
url: /projets/hackathon-ia-frugale
---

# Prix SEN-S au hackathon IA frugale et efficiente

<!-- Code : ~/Cours/MasterM2IA/eventfrugale/Hackathon-URCA-2026 (dépôt d'équipe, pas de lien public). -->

En changeant de méthode de calcul, nous avons pu **diviser par 33** la consommation d’énergie d’une simulation sans changer son résultat. Notre équipe a reçu le prix SEN-S à l’Université de Reims en décembre 2026.

## Un même calcul, trois méthodes

Nous avons simulé la croissance d’une tumeur cérébrale. L’équation de Fisher-KPP décrit la diffusion des cellules dans le tissu et leur prolifération.

Pour la méthode des différences finies, nous avons testé deux versions du schéma de Crank-Nicolson. Dans la version optimisée, nous calculions la factorisation LU une seule fois et la réutilisions à chaque pas de temps.

Nous avons aussi testé des éléments finis P1 sur un maillage triangulaire et un réseau de neurones qui intègre les lois physiques, ou PINN. Pour ce dernier, nous avons mesuré séparément le coût de l’entraînement et celui des prédictions.

## Comment nous avons mesuré l’énergie

Nous avons répété chaque essai cinq fois et retenu la médiane. Nous avons conservé la même graine aléatoire et le même nombre de threads pour tous les essais.

Joule Profiler mesure l’énergie consommée par le programme. CodeCarbon estime cette consommation et les émissions de CO₂ associées en tenant compte du réseau électrique. Le facteur 33 correspond au plus grand écart de consommation observé dans nos essais.

Nous avons utilisé Python, NumPy, PyTorch, ScimBa et uv.
