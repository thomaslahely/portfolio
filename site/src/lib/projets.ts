import { getCollection, type CollectionEntry } from 'astro:content';

// Projets mis en avant, dans cet ordre ; les autres suivent par ordre alphabétique.
// Les 6 premiers sont affichés sur la page d'accueil (« Projets à la une »).
// Domaine, titre de carte, description courte et illustration facultative.
export const fiches: Record<string, [string,string,string,number?]> = {
  'assistant-documentaire-rag': ['IA générative', 'Mes cours en 59 PDF', 'Mon assistant répond à mes questions sans envoyer mes cours à un service externe.', 0],
  'hackathon-ia-frugale': ['Recherche', 'Prix SEN-S en IA frugale', 'Nous avons comparé l’énergie consommée par trois méthodes de simulation de la croissance d’une tumeur.', 1],
  'capteur-biodiversite-esp32': ['Embarqué', 'À quel oiseau appartient ce chant ?', 'Mon capteur reconnaît les chants sur un ESP32-S3, même sans connexion réseau.', 2],
  'credit-risk-scoring': ['Machine learning', 'Risque de crédit', 'Quelle part du score vient du montant du prêt ou de sa durée ? J’utilise SHAP pour le mesurer.', 3],
  'recherche-matim-fibres-vegetales': ['Recherche', 'Fibres végétales au MATIM', 'J’ai entraîné un modèle à prédire la rigidité des fibres à partir de simulations par éléments finis.', 4],
  'chatbot-rag-portfolio': ['IA générative', 'L’assistant de ce site', 'Une question sur le clustering m’a fait revoir la façon dont l’assistant choisit ses sources.', 5],
  'vps-lahely': ['Développement', 'Mon serveur lahely.fr', 'J’héberge ce site sur Ubuntu. Parmi mes conteneurs Docker, seul Caddy publie des ports sur Internet.'],
  'clustering-kmeans-nlp': ['Machine learning', 'K-Means et Fuzzy C-Means', 'J’ai programmé K-Means puis comparé les groupes obtenus avec ceux de Fuzzy C-Means.'],
  'monitoring-remotelabz': ['Développement', 'Supervision de RemoteLabz', 'Dans Grafana, je peux consulter la charge du serveur au moment où un test Playwright échoue.'],
  'prediction-stress-smartphone': ['Machine learning', 'Stress et usage du téléphone', 'Mon application estime le stress et la productivité à partir des données d’usage d’un smartphone.'],
  'jeu-allumettes-arduino': ['Embarqué', 'Les 21 allumettes sur Arduino', 'Il faut laisser la dernière allumette à son adversaire. Mon programme choisit ses coups avec Minimax.'],
  'base-de-donnees-cabinet-conseil': ['Développement', 'Les missions d’un cabinet de conseil', 'J’ai conçu une base de données qui relie les candidats aux missions proposées par les entreprises.'],
  'olympique-laravel': ['Développement', 'Olympique', 'J’ai développé cette application web en PHP avec Laravel.'],
  'unity-jeux': ['Développement', 'Deux grues sous Unity', 'J’ai simulé les mouvements de grues articulées et programmé une poursuite en C#.'],
  'simulation-fourmis-c': ['Développement', 'Des fourmis dans le terminal', 'Chaque fourmi a son propre thread. Toutes partagent la même grille.'],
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

export function titreCourt(projet: CollectionEntry<'projets'>) {
  return projet.data.titre;
}

/** Premier paragraphe après le titre, sans les notes privées ni les balises Markdown. */
export function resume(projet: CollectionEntry<'projets'>) {
  const corps = (projet.body ?? '').replace(/<!--[\s\S]*?-->/g, '');
  return corps
    .replace(/^#{1,2} .+$/gm, '')
    .trim()
    .split(/\n\s*\n/)[0]
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*]/g, '')
    .replace(/\s+/g, ' ');
}
