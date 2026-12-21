---
titre: Projet — assistant documentaire local (RAG) sur des cours
url: /projets/assistant-documentaire-rag
---

# Assistant documentaire local (RAG) sur des cours

<!-- Code : ~/Cours/MasterM2IA/rag-cours (pas de dépôt public). -->

## Résumé

J’ai construit un assistant qui interroge 59 PDF de cours sans envoyer les documents à un service externe. Pour 85 des 90 questions avec réponse, au moins un des cinq premiers passages provient d’un document attendu.

## Pipeline du RAG

J’ai construit toute la chaîne du RAG (Retrieval-Augmented Generation) en Python :
ingestion des PDF, découpage en passages, index vectoriel multilingue avec le modèle
d'embeddings E5 (`intfloat/multilingual-e5-small`, via sentence-transformers), recherche
sémantique, puis génération de la réponse par un modèle de langage exécuté en local, sans
envoyer les documents à un service externe.

<!-- À PRÉCISER : quel modèle de génération local (nom, taille, outil : Ollama, llama.cpp, MLX…) ? -->

## Évaluation du moteur de recherche

J’ai annoté 100 questions. Pour 90 d’entre elles, j’ai indiqué les documents qui contiennent la réponse. Les 10 autres servent à vérifier si l’assistant sait refuser une question hors corpus.

Je classe les passages par similarité avec la question, puis je vérifie le document d’origine de chacun des cinq premiers passages. Le moteur retrouve au moins un document attendu pour **85 questions sur 90**, soit **94,4 % de recall@5**.

Cette mesure évalue la sélection des documents. Un passage issu du bon PDF peut être trop vague pour répondre. Il faut donc évaluer séparément la précision du passage et la qualité de la réponse générée.

## Savoir ne pas répondre : le seuil de refus

Un seuil de similarité, calibré grâce à l'évaluation, fait refuser la question quand aucun
passage n'est assez proche : l'assistant ne répond pas sans source.

## Suite du projet

La même méthode (embeddings E5, mesure du recall@k, seuil de refus) a ensuite servi pour le
[chatbot de ce portfolio](/projets/chatbot-rag-portfolio/).

## Technologies

Python, sentence-transformers, embeddings multilingues E5, NumPy, recherche vectorielle,
évaluation recall@k, modèle de langage local.
