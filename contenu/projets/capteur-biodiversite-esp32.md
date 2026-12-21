---
titre: Reconnaître les oiseaux à leur chant sur un ESP32
url: /projets/capteur-biodiversite-esp32
---

# Reconnaître les oiseaux à leur chant sur un ESP32

<!-- À PRÉCISER : nombre d'espèces reconnues, précision mesurée, consommation / autonomie sur batterie. -->

Mon capteur identifie les chants d’oiseaux en temps réel, même loin de toute connexion réseau. Le microphone capte le son et le microcontrôleur ESP32-S3 identifie l’espèce sur place.

## Faire tenir le modèle en mémoire

J’ai conçu le modèle de classification audio avec Edge Impulse. Pour réduire la place qu’il occupe en mémoire et accélérer les calculs, j’ai réduit la précision numérique de ses paramètres. Cette technique s’appelle la quantification.

Le capteur peut ainsi classer un enregistrement sans l’envoyer à un serveur. Pour ce projet d’IA embarquée, ou TinyML, j’ai utilisé Python et C++ avec Arduino.
