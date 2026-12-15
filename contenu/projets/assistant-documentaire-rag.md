---
titre: Projet — assistant documentaire local (RAG) sur des cours
url: /projets/assistant-documentaire-rag
---

# Projet — assistant documentaire local (RAG) sur des cours

<!-- Code : ~/Cours/MasterM2IA/rag-cours (pas de dépôt public). -->

## Résumé

Un assistant qui répond aux questions sur un corpus de 59 PDF de cours hétérogènes, en
s'appuyant sur les passages retrouvés. Évalué sur 100 questions annotées : le bon passage
figure dans les 5 premiers résultats dans 94,4 % des cas (recall@5).

## Pipeline du RAG

Thomas a construit toute la chaîne du RAG (Retrieval-Augmented Generation) en Python :
ingestion des PDF, découpage en passages, index vectoriel multilingue avec le modèle
d'embeddings E5 (`intfloat/multilingual-e5-small`, via sentence-transformers), recherche
sémantique, puis génération de la réponse par un modèle de langage exécuté en local, sans
envoyer les documents à un service externe.

<!-- À PRÉCISER : quel modèle de génération local (nom, taille, outil : Ollama, llama.cpp, MLX…) ? -->

## Évaluation du moteur de recherche

Plutôt que de juger les réponses « à l'œil », Thomas a annoté 100 questions avec les
passages attendus, puis mesuré le recall@k de la recherche (à 1, 5, 10 et 30 résultats).
Résultat : un recall@5 de 94,4 %. L'écart entre recall@30 et recall@5 donne le gain maximal
qu'un reranker pourrait encore apporter.

## Savoir ne pas répondre : le seuil de refus

Un seuil de similarité, calibré grâce à l'évaluation, fait refuser la question quand aucun
passage n'est assez proche : l'assistant ne répond pas sans source.

## Suite du projet

La même méthode (embeddings E5, mesure du recall@k, seuil de refus) a ensuite servi pour le
[chatbot de ce portfolio](/projets/chatbot-rag-portfolio/).

## Technologies

Python, sentence-transformers, embeddings multilingues E5, NumPy, recherche vectorielle,
évaluation recall@k, modèle de langage local.
