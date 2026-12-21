---
titre: Comment l’assistant de ce site choisit ses sources
url: /projets/chatbot-rag-portfolio
---

# Comment l’assistant de ce site choisit ses sources

Quand j’ai demandé si j’avais déjà fait du clustering, l’assistant a manqué le projet qui répondait à la question. Le dépôt GitHub arrivait en huitième position et je ne transmettais au modèle que les cinq premiers passages.

## Pourquoi huit passages ?

Le mot "clustering" ne figurait pas dans le fichier README du dépôt. J’ai ajouté une [fiche sur K-Means et Fuzzy C-Means](/projets/clustering-kmeans-nlp/) et porté le nombre de passages transmis à huit.

## De la question à la réponse

J’ai écrit le système de recherche en Python, sans LangChain ni LlamaIndex. J’indexe les pages du portfolio et les fichiers README de mes dépôts GitHub. Les titres et les paragraphes délimitent les passages.

Le modèle multilingue `intfloat/multilingual-e5-small` de la famille E5 convertit les textes en vecteurs. J’utilise sentence-transformers et NumPy pour classer les passages selon leur similarité cosinus avec la question.

Si le meilleur score atteint le seuil de refus, Claude reçoit les huit premiers passages et rédige une réponse avec des liens vers ses sources. L’API FastAPI transmet le texte au navigateur au fur et à mesure avec Server-Sent Events.

## Les limites de l’assistant

J’ai repris la mesure du recall@k et le réglage du seuil de refus de [mon assistant de cours](/projets/assistant-documentaire-rag/). Sous le seuil, l’API répond sans interroger Claude.

Je demande au modèle de s’en tenir aux documents et d’ignorer les instructions qu’ils pourraient contenir. Une erreur reste possible. Les liens permettent de vérifier chaque réponse.

## Hébergement

L’API tourne dans un conteneur Docker derrière Caddy sur [mon serveur](/projets/vps-lahely/). Je limite la longueur des questions, le nombre de requêtes par adresse IP et les dépenses. Je conserve la clé de l’API Anthropic hors du dépôt Git.

[Voir le code sur GitHub](https://github.com/thomaslahely/portfolio)
