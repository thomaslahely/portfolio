---
titre: "Projet — IA embarquée : capteur autonome de biodiversité sur ESP32 (chants d'oiseaux)"
url: /projets/capteur-biodiversite-esp32
---

# Projet — IA embarquée : capteur autonome de biodiversité sur ESP32 (chants d'oiseaux)

## Résumé

Thomas a réalisé un projet d'IA embarquée (TinyML) : un capteur autonome qui reconnaît des
chants d'oiseaux en temps réel, directement sur un microcontrôleur ESP32-S3, sans connexion réseau.

## IA embarquée sur ESP32 : la classification audio sur le microcontrôleur

Le modèle de classification audio a été conçu avec Edge Impulse, puis quantifié pour tenir
dans la mémoire du microcontrôleur et s'y exécuter rapidement. Toute l'inférence se fait sur
l'appareil : le microphone écoute, le modèle reconnaît l'espèce en temps réel.

<!-- À PRÉCISER : nombre d'espèces reconnues, précision mesurée, consommation / autonomie sur batterie. -->

## Un capteur autonome hors réseau

Le capteur fonctionne hors réseau : aucun enregistrement n'a besoin d'être envoyé à un
serveur pour être classé. C'est adapté au suivi de la biodiversité sur le terrain, loin de
toute connexion.

## Technologies

C++ (Arduino, ESP32-S3), Edge Impulse, TinyML, quantification de modèle, Python.
