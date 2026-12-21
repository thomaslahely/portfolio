---
titre: Un assistant pour interroger mes 59 PDF de cours
url: /projets/assistant-documentaire-rag
---

# Un assistant pour interroger mes 59 PDF de cours

<!-- Code : ~/Cours/MasterM2IA/rag-cours (pas de dépôt public). -->

<!-- À PRÉCISER : quel modèle de génération local (nom, taille, outil : Ollama, llama.cpp, MLX…) ? -->

J’ai développé un assistant qui cherche la réponse à une question dans mes cours. La recherche et la génération du texte se font sur mon ordinateur. Les PDF restent donc sur ma machine.

## Comment l’assistant retrouve un passage

J’ai découpé les PDF en passages. En Python, j’utilise sentence-transformers et le modèle multilingue `intfloat/multilingual-e5-small` pour représenter chaque passage et chaque question par un vecteur.

Je compare ces vecteurs avec NumPy. Le modèle de langage reçoit les passages les plus proches de la question pour rédiger sa réponse. C’est le principe de la génération augmentée par la recherche, ou RAG.

## Ce que mesurent les 94,4 %

J’ai annoté 100 questions. Pour 90 d’entre elles, j’ai indiqué quels PDF contenaient la réponse. Pour les 10 autres, j’attendais que l’assistant refuse de répondre.

Pour **85 questions sur 90**, au moins un des cinq premiers passages venait d’un PDF attendu. Cela donne un rappel à cinq résultats, ou recall@5, de **94,4 %**.

Le moteur peut retrouver le bon PDF et se tromper de chapitre. Pour évaluer la réponse, il faut encore vérifier le passage retenu et ce que le modèle en a fait.

## Quand l’assistant s’abstient

J’ai fixé un seuil de similarité à partir de ces essais. Si aucun passage ne l’atteint, l’assistant refuse de répondre. J’ai repris cette méthode pour [l’assistant de ce site](/projets/chatbot-rag-portfolio/).
