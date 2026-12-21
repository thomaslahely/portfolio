---
titre: Comment j’héberge lahely.fr
url: /projets/vps-lahely
---

# Comment j’héberge lahely.fr

J’administre un serveur virtuel Ubuntu chez OVHcloud. Il héberge ce portfolio, [son assistant](/projets/chatbot-rag-portfolio/), le service de surveillance Uptime Kuma et le gestionnaire de mots de passe Vaultwarden.

## Pourquoi seul Caddy publie des ports sur Internet

En configurant Docker, j’ai découvert qu’un port publié par un conteneur pouvait contourner les règles du pare-feu ufw. J’ai donc réservé les ports publics 80 et 443 à Caddy.

Chaque service dispose de son propre conteneur et d’un fichier Docker Compose. Caddy transmet les requêtes aux services sur un réseau Docker commun et renouvelle les certificats HTTPS avec Let’s Encrypt. Un enregistrement DNS générique chez OVH couvre les sous-domaines de lahely.fr. J’ai activé DNSSEC sur le domaine.

## Accès et sauvegardes

J’ai limité les connexions SSH aux clés et désactivé la connexion directe du compte root. Le pare-feu ufw autorise SSH, HTTP et HTTPS. Fail2ban bloque les adresses qui accumulent les échecs de connexion.

Les mises à jour de sécurité s’installent automatiquement avec unattended-upgrades. OVHcloud sauvegarde le serveur chaque jour. J’ai fermé les inscriptions sur Vaultwarden.

## Mes vérifications

Avant de recharger une configuration, je vérifie sa syntaxe avec `caddy validate` ou `sshd -t`. Après chaque changement, je consulte les journaux et je teste les réponses HTTP et DNS avec `curl` et `dig`.
