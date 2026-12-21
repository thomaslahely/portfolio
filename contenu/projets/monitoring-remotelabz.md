---
titre: Suivre les tests et les ressources de RemoteLabz
url: /projets/monitoring-remotelabz
---

# Suivre les tests et les ressources de RemoteLabz

<!-- À COMPLÉTER : année du TER, encadrant / équipe, ton rôle exact,
     ce que tu as appris, résultat (dashboards obtenus, problèmes détectés). -->

J’ai réuni dans Grafana les résultats des tests de RemoteLabz et les mesures de la machine qui l’héberge. On peut ainsi consulter la charge du serveur au moment où un test échoue.

RemoteLabz permet aux enseignants de préparer des travaux pratiques de réseau à distance avec QEMU, RabbitMQ et Docker. J’y ai contribué dans le cadre d’un travail d’étude et de recherche.

## Une mesure toutes les 15 secondes

Sur la machine virtuelle Linux, j’ai lancé Node Exporter dans un conteneur Docker. Toutes les 15 secondes, Prometheus relève les données du processeur, de la mémoire, du disque et du réseau. J’ai installé Prometheus comme service systemd.

## Les tests dans Grafana

J’ai écrit des tests de bout en bout avec Playwright. Pour afficher leurs résultats dans Grafana, j’ai développé un service Node.js qui les publie au format Prometheus. Le fichier `metrics.js` utilise Express et prom-client. Le gestionnaire de processus pm2 maintient ce service en fonctionnement.

[Voir le code sur GitHub](https://github.com/thomaslahely/ProjetTER)
