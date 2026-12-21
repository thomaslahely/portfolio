import { getCollection, type CollectionEntry } from 'astro:content';

// Projets mis en avant, dans cet ordre ; les autres suivent par ordre alphabétique.
// Les 6 premiers sont affichés sur la page d'accueil (« Projets à la une »).
// Domaine, titre de carte, description courte et illustration facultative.
export const fiches: Record<string, [string,string,string,number?]> = {
  'assistant-documentaire-rag': ['IA générative','Assistant documentaire local','Retrouver la source d’une réponse parmi 59 PDF de cours avec E5.',0],
  'hackathon-ia-frugale': ['Recherche','IA frugale, prix SEN-S','Mesurer l’énergie nécessaire pour simuler la croissance d’une tumeur.',1],
  'capteur-biodiversite-esp32': ['Embarqué','Reconnaissance de chants d’oiseaux','Identifier des oiseaux hors ligne sur un microcontrôleur ESP32-S3.',2],
  'credit-risk-scoring': ['Machine learning','Risque de crédit','Expliquer chaque prédiction du modèle avec SHAP et la servir via FastAPI.',3],
  'recherche-matim-fibres-vegetales': ['Recherche','Fibres végétales au MATIM','Prédire la rigidité d’une fibre à partir de onze caractéristiques.',4],
  'chatbot-rag-portfolio': ['IA générative','L’assistant de ce site','Sélectionner les passages utiles et citer les sources au fil de la réponse.',5],
  'vps-lahely': ['Développement','Mon serveur lahely.fr','Héberger mes services avec Docker et Caddy sur Ubuntu.'],
  'clustering-kmeans-nlp': ['Machine learning','K-Means et Fuzzy C-Means','Comparer deux méthodes de regroupement et mesurer la qualité des groupes.'],
  'monitoring-remotelabz': ['Développement','Supervision de RemoteLabz','Surveiller une plateforme de travaux pratiques et ses tests automatisés.'],
  'prediction-stress-smartphone': ['Machine learning','Stress et smartphone','Étudier les liens entre usage du téléphone, stress et productivité.'],
  'jeu-allumettes-arduino': ['Embarqué','Les 21 allumettes','Programmer un adversaire sur Arduino et câbler son interface.'],
  'base-de-donnees-cabinet-conseil': ['Développement','Base de données de conseil','Modéliser les données d’un cabinet avec Merise.'],
  'olympique-laravel': ['Développement','Olympique','Développer une application web avec Laravel.'],
  'unity-jeux': ['Développement','Jeux sous Unity','Explorer les mécanismes de jeu en C# à travers trois réalisations.'],
  'simulation-fourmis-c': ['Développement','Colonie de fourmis','Simuler des fourmis en C avec un thread par insecte.'],
};
const ORDRE = Object.keys(fiches);
export async function projetsTries() {
  const projets = await getCollection('projets');
  const rang = (id: string) => {
    const i = ORDRE.indexOf(id);
    return i === -1 ? ORDRE.length : i;
  };
  return projets.sort((a, b) => rang(a.id) - rang(b.id) || a.id.localeCompare(b.id));
}

/** « Projet — serveur personnel lahely.fr » → « Serveur personnel lahely.fr » */
export function titreCourt(projet: CollectionEntry<'projets'>) {
  const titre = projet.data.titre.replace(/^Projet( TER)?\s+—\s+/, '');
  return titre.charAt(0).toUpperCase() + titre.slice(1);
}

/** Premier paragraphe de la section « Résumé » (ou de la page), sans Markdown. */
export function resume(projet: CollectionEntry<'projets'>) {
  const corps = (projet.body ?? '').replace(/<!--[\s\S]*?-->/g, '');
  // sans section « Résumé » : le texte qui suit le premier titre ## (la ligne du titre est retirée avec lui)
  const section = corps.split(/^##\s+Résumé\s*$/m)[1] ?? corps.split(/^##\s+.*$/m)[1] ?? '';
  const paragraphe = section.trim().split(/\n\s*\n/)[0] ?? '';
  return paragraphe
    .split('\n')
    .filter((ligne) => !ligne.startsWith('Code source'))
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*]/g, '')
    .trim();
}
