---
titre: Prédire la rigidité des fibres végétales au MATIM
url: /projets/recherche-matim-fibres-vegetales
---

# Prédire la rigidité des fibres végétales au MATIM

D’avril à juin 2026, j’ai travaillé au laboratoire MATIM de l’Université de Reims sur une question concrète. Peut-on prédire la rigidité d’une fibre végétale sans relancer une simulation par éléments finis pour chaque nouvelle composition ?

Sur 150 configurations simulées, la régression Ridge a donné la plus faible erreur des six modèles testés. Son erreur absolue moyenne est passée de **7,8 GPa en validation croisée** à **12,5 GPa sur 25 mesures expérimentales indépendantes**. Ce second test m’a ensuite permis de détecter un biais quand j’ai enrichi le jeu d’entraînement.

## Ce que j’ai gardé des simulations Abaqus

Le laboratoire m’a fourni un modèle de fibre en trois dimensions. Dans Abaqus, la fibre gonfle sous l’effet de l’humidité, puis subit une traction. La grandeur que je cherche à prédire est le module de Young longitudinal, noté E. Plus il est élevé, plus la fibre résiste à l’allongement.

Pour chacune des 150 configurations du plan d’expériences, j’ai retenu 11 caractéristiques. Quatre décrivent la géométrie de la fibre, dont son diamètre et la part de vide au centre, appelée lumen. Les sept autres décrivent sa composition, notamment les proportions de cellulose et de lignine.

J’ai écarté la force de traction. Elle intervient directement dans le calcul du module de Young et on ne la connaît qu’après la simulation. La fournir au modèle aurait faussé l’évaluation.

## Six modèles sur les mêmes données

J’ai réparti les 150 configurations en dix groupes. À chaque tour, j’ai réservé un groupe pour le test et utilisé les neuf autres pour ajuster la standardisation des variables et entraîner les modèles avec scikit-learn. Chaque configuration a donc servi une fois de test.

Les valeurs de E s’étendaient d’environ 4 à 88 GPa. J’ai entraîné les modèles sur le logarithme de E pour limiter le poids des valeurs extrêmes, puis reconverti les prédictions en gigapascals pour calculer l’erreur absolue moyenne, ou MAE.

| Modèle | R² sur log(E) | MAE en GPa |
| :--- | ---: | ---: |
| **Ridge** | **0,549** | **7,80** |
| Lasso | 0,544 | 7,92 |
| Processus gaussien, noyau Matérn 5/2 | 0,533 | 7,94 |
| Forêt aléatoire | 0,498 | 8,20 |
| Régression à vecteurs de support, noyau radial | 0,436 | 8,66 |
| Gradient boosting | 0,420 | 8,83 |

[![Six nuages de points comparant prédictions et valeurs de référence. Les points passent sous la diagonale pour les fibres les plus rigides.](/matim/modeles.png)](/matim/modeles.png)

*Figure 5 du rapport, p. 16. Sur la diagonale rouge, la prédiction est exacte. En dessous, le modèle sous-estime la rigidité. Les six modèles ont du mal à retrouver les valeurs les plus élevées.*

## Le rôle du lumen et de la cellulose

J’ai mélangé les valeurs de chaque variable à tour de rôle pour voir laquelle faisait le plus chuter le score de Ridge. Le lumen arrive en tête, devant la cellulose cristalline. J’ai ensuite utilisé SHAP pour comprendre le sens de leur contribution à chaque prédiction.

[![Graphique SHAP. Les valeurs élevées du lumen sont à gauche du zéro et celles de la cellulose à droite.](/matim/shap.png)](/matim/shap.png)

*Figure 8 du rapport, p. 19. Chaque point représente une fibre. Le rouge indique une valeur élevée de la variable. Un lumen important tire la prédiction vers le bas, tandis qu’une forte proportion de cellulose cristalline la tire vers le haut.*

## Quand ajouter des données augmente l’erreur

J’ai complété les simulations avec les valeurs théoriques publiées par Königsberger et ses collègues en 2023. En validation interne, le R² de Ridge est passé de 0,45 à 0,63. Pour cette comparaison, j’ai calculé les deux scores sur E en GPa. Le score de 0,549 du premier tableau correspond au même modèle de départ, évalué sur log(E).

J’ai ensuite testé les deux versions de Ridge sur 25 mesures expérimentales indépendantes de lin, de chanvre, de bambou, de jute et de sisal.

| Données d’entraînement | R² sur les 25 mesures | Erreur absolue moyenne |
| :--- | ---: | ---: |
| 150 simulations seules | 0,28 | 12,5 GPa |
| Simulations et valeurs théoriques | −0,78 | 20,2 GPa |

Le modèle avait appris à reproduire la surestimation des valeurs théoriques. **L’erreur sur les fibres réelles avait augmenté de 7,7 GPa** alors que le score interne s’améliorait. J’ai donc conservé le test sur les mesures indépendantes pour évaluer chaque ajout de données.

## Peut-on estimer la rigidité d’une espèce absente de l’entraînement ?

Pour ce test, j’ai retiré à tour de rôle une espèce des données bibliographiques d’entraînement avant de prédire ses mesures. Le R² global atteint 0,24, mais il est négatif pour chacune des quatre espèces où on peut le calculer. Le jute ne compte qu’une mesure.

[![Prédictions pour les espèces laissées de côté et scores par espèce. Le bambou présente le plus grand écart.](/matim/especes.png)](/matim/especes.png)

*Figure 12 du rapport, p. 23. Le graphique de droite montre ce que masque le score global. Pour le bambou, les cinq mesures donnent une erreur absolue moyenne de 17,6 GPa.*

Avec si peu de mesures par espèce, les scores restent incertains. Avant d’utiliser le modèle pour une nouvelle espèce, je commencerais par recueillir quelques mesures sur ses fibres.

## Partir d’une rigidité cible pour chercher une composition

J’ai développé une application web avec Streamlit et une application de bureau avec PyQt6. Dans les deux, on peut saisir les 11 caractéristiques d’une fibre pour estimer sa rigidité, ou fixer une rigidité cible et chercher une composition qui s’en approche.

Pour ce problème inverse, j’ai utilisé l’algorithme d’optimisation SLSQP. Les sept fractions de composition doivent totaliser 100 %. Plusieurs compositions peuvent satisfaire cette contrainte et atteindre la même cible, y compris des combinaisons très éloignées des fibres connues.

J’ai ajouté un curseur pour régler le compromis entre la précision sur la cible et la proximité avec une fibre de référence. Pour une cible de **50 GPa**, avec un réglage de 0,30, l’outil propose une composition proche du sisal. Le modèle prédit **46,8 GPa** pour cette composition. Il reste à vérifier cette valeur expérimentalement.

[![Écran d’optimisation PyQt6 pour une cible de 50 GPa. La prédiction est de 46,8 GPa et deux paramètres atteignent leur borne minimale.](/matim/optimisation.png)](/matim/optimisation.png)

*Figure 17 du rapport, p. 28. L’interface signale en rouge les paramètres qui atteignent une limite et indique en bas la fibre connue la plus proche.*

Figures extraites de mon rapport de stage de master 1, *Apprentissage automatique pour la prédiction des propriétés mécaniques des fibres végétales élémentaires*, Université de Reims Champagne-Ardenne, juin 2026.
