---
titre: Les 21 allumettes sur Arduino
url: /projets/jeu-allumettes-arduino
---

# Les 21 allumettes sur Arduino

<!-- À COMPLÉTER : contexte (cours ? projet perso ?), durée, ce que tu as appris. -->

J’ai programmé en C++ un adversaire qui joue aux 21 allumettes sur une carte Elegoo Mega 2560. À chaque tour, on retire une, deux ou trois allumettes. Qui prend la dernière perd.

## Comment Minimax choisit son coup

L’algorithme Minimax explore les suites de coups possibles. Pour chaque coup de l’ordinateur, il tient compte de la meilleure réponse de son adversaire.

Avec cinq allumettes, par exemple, le deuxième joueur peut toujours en laisser une. Si le premier en prend deux, le deuxième en prend deux aussi. Ensemble, ils en ont retiré quatre.

La même stratégie fonctionne avec 21 allumettes. En jouant en second, on peut en laisser successivement 17, 13, 9, 5 puis 1 à son adversaire.

## Le montage

J’ai câblé un écran LCD de deux lignes de 16 caractères, un potentiomètre de contraste et un clavier matriciel de 4 × 4 touches sur une plaque d’essai. Les bibliothèques Arduino `LiquidCrystal` et `Keypad` gèrent l’affichage et la saisie.

[Voir le code sur GitHub](https://github.com/thomaslahely/jeu-allumettes-arduino)
