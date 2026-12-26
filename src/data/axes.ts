/**
 * Source unique des 17 axes : utilisée par la carte d'accueil, la palette de
 * commandes et la sidebar. `total` = nombre de pages de l'axe (pour la progression).
 */

export type PhaseId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface Axe {
  num: number;
  slug: string;
  title: string;
  short: string;
  icon: string;
  phase: PhaseId;
  total: number;
  summary: string;
}

export const PHASES: Record<PhaseId, { label: string; summary: string }> = {
  A: { label: 'Fondations', summary: 'Comprendre la machine, le réseau et les outils avant d’écrire du code.' },
  B: { label: 'Frontend', summary: 'Ce que l’utilisateur voit et touche : HTML, CSS, JavaScript, frameworks.' },
  C: { label: 'Backend & données', summary: 'Les serveurs, les API et les données qui font vivre l’application.' },
  D: { label: 'Industrialisation', summary: 'Tester, sécuriser, accélérer et déployer comme une équipe pro.' },
  E: { label: 'Le métier', summary: 'Travailler en équipe, se spécialiser et construire sa carrière.' },
};

export const AXES: Axe[] = [
  { num: 1, slug: '01-fondations', title: 'Fondations informatiques', short: 'Fondations', icon: 'cpu', phase: 'A', total: 5, summary: 'Matériel, OS, ligne de commande, données, algorithmie.' },
  { num: 2, slug: '02-web', title: 'Comment fonctionne le Web', short: 'Le Web', icon: 'globe', phase: 'A', total: 5, summary: 'Réseaux, HTTP, TLS, navigateur.' },
  { num: 3, slug: '03-analyse-conception', title: 'Analyse & conception', short: 'Analyse', icon: 'pencil-ruler', phase: 'A', total: 7, summary: 'Recueil du besoin, modélisation, architecture, données, UX/UI.' },
  { num: 4, slug: '04-outils', title: 'Outils du développeur', short: 'Outils', icon: 'wrench', phase: 'A', total: 6, summary: 'Éditeur, Git, gestionnaires de paquets, Docker, productivité.' },
  { num: 5, slug: '05-frontend-html-css', title: 'Frontend : HTML & CSS', short: 'HTML & CSS', icon: 'palette', phase: 'B', total: 4, summary: 'Sémantique, mise en page, accessibilité.' },
  { num: 6, slug: '06-javascript-typescript', title: 'JavaScript & TypeScript', short: 'JS & TS', icon: 'braces', phase: 'B', total: 5, summary: 'Le langage, l’asynchrone, les API du navigateur, le typage.' },
  { num: 7, slug: '07-frameworks-frontend', title: 'Frameworks frontend', short: 'Frameworks', icon: 'layers', phase: 'B', total: 7, summary: 'React, Vue, Svelte, méta-frameworks, design systems.' },
  { num: 8, slug: '08-backend', title: 'Backend (multi-langages)', short: 'Backend', icon: 'server', phase: 'C', total: 13, summary: 'Concepts communs, Node/TS, Python, PHP, architectures, protocoles d’API.' },
  { num: 9, slug: '09-bases-de-donnees', title: 'Bases de données', short: 'Données', icon: 'database', phase: 'C', total: 5, summary: 'SQL, NoSQL, ORM, exploitation des bases.' },
  { num: 10, slug: '10-baas', title: 'BaaS & services managés', short: 'BaaS', icon: 'cloud', phase: 'C', total: 6, summary: 'Plateformes, services spécialisés, serverless & edge, sécurité.' },
  { num: 11, slug: '11-qualite-tests', title: 'Qualité & tests', short: 'Tests', icon: 'flask-conical', phase: 'D', total: 5, summary: 'Bonnes pratiques, tests, analyse statique, documentation.' },
  { num: 12, slug: '12-securite', title: 'Sécurité applicative', short: 'Sécurité', icon: 'shield-check', phase: 'D', total: 5, summary: 'OWASP, sécurité frontend et backend, pratiques continues.' },
  { num: 13, slug: '13-performance-a11y', title: 'Performance & accessibilité', short: 'Perf & a11y', icon: 'gauge', phase: 'D', total: 6, summary: 'Mesurer, optimiser front et back, accessibilité, i18n.' },
  { num: 14, slug: '14-devops', title: 'DevOps & exploitation', short: 'DevOps', icon: 'rocket', phase: 'D', total: 7, summary: 'CI/CD, IaC, hébergement, conteneurs, observabilité, fiabilité.' },
  { num: 15, slug: '15-methodes-soft-skills', title: 'Méthodes & soft skills', short: 'Méthodes', icon: 'users-round', phase: 'E', total: 5, summary: 'Méthodes agiles, outils d’équipe, communication, apprendre à apprendre.' },
  { num: 16, slug: '16-specialisations', title: 'Spécialisations', short: 'Spécialités', icon: 'microscope', phase: 'E', total: 7, summary: 'Mobile, temps réel, 3D, IA, edge & WebAssembly, Web3.' },
  { num: 17, slug: '17-carriere', title: 'Carrière & parcours', short: 'Carrière', icon: 'briefcase', phase: 'E', total: 7, summary: 'Portfolio, recherche d’emploi, cadrage stratégique, modes d’exercice, éthique.' },
];
