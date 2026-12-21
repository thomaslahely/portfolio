---
titre: Une poursuite et deux simulations de grues sous Unity
url: /projets/unity-jeux
---

# Une poursuite et deux simulations de grues sous Unity

<!-- À COMPLÉTER : cours et année, captures d'écran ou vidéo à ajouter sur le site. -->

J’ai programmé en C# un personnage poursuivi par un ennemi, puis deux simulations de grues articulées. Ces trois exercices m’ont permis de travailler sur les commandes au clavier et la physique de Unity.

## La poursuite

Le joueur peut se déplacer, pivoter, courir et sauter au clavier. L’ennemi suit automatiquement le personnage.

## Les grues articulées

J’ai utilisé le composant `ArticulationBody` pour simuler la rotation de la flèche, le déplacement du chariot et la montée ou la descente du moufle. Le joueur peut aussi changer de caméra et commander le grappin. La simulation détecte les objets.

Dans la seconde version, j’ai séparé les commandes par type de mouvement. Chaque mouvement possède sa propre machine à états, avec une énumération en C#. Les axes d’entrée permettent de doser les mouvements.

[Voir le code sur GitHub](https://github.com/thomaslahely/Unity)
