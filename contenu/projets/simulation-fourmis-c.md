---
titre: Une colonie de fourmis dans le terminal
url: /projets/simulation-fourmis-c
---

# Une colonie de fourmis dans le terminal

<!-- À COMPLÉTER : cours (système / programmation concurrente ?), année,
     difficultés rencontrées (synchronisation, interblocages…). -->

Dans cette simulation en C, chaque fourmi se déplace au hasard sur une grille. Un clic permet d’ajouter ou de retirer des fourmis et des obstacles pendant que la simulation tourne.

## Un thread par fourmi

Avec la bibliothèque POSIX `pthread`, je crée un thread pour chaque nouvelle fourmi. Ce thread se termine quand la fourmi disparaît. Comme toutes les fourmis partagent la grille, j’utilise des mutex pour éviter que plusieurs threads la modifient en même temps.

Sous Linux, la bibliothèque `ncurses` gère les clics de souris, l’affichage de la grille et les messages d’état.

[Voir le code sur GitHub](https://github.com/thomaslahely/ncurses-fourmis-simulation)
