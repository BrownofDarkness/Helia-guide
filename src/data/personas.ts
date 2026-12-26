/**
 * Source unique des 5 personnages du fil rouge.
 *
 * Tous les composants (Scenario, ScenarioTabs, ScenarioPicker, PersonaSwitcher,
 * PersonaAvatar, ProjectSnapshot) lisent ces données : un changement ici se
 * répercute partout.
 */

export type ParcoursId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface Persona {
  id: ParcoursId;
  name: string;
  initial: string;
  /** Nom du projet construit au fil du guide */
  project: string;
  /** Icône Lucide associée au projet */
  icon: string;
  /** Domaine fictif du projet (affiché dans la barre d'URL des snapshots) */
  domain: string;
  /** Pitch en une phrase */
  pitch: string;
  /** Qui est le personnage, en une ligne */
  who: string;
  /** Couverture des axes */
  coverage: string;
  /** Technologies principales du projet, pour comparer les parcours d'un coup d'œil */
  stack: string;
  /** Aperçu de l'épisode 5.1, affiché dans le hero de l'accueil */
  teaser: {
    episode: string;
    title: string;
    /** HTML court (balises <code> autorisées) */
    text: string;
    done: string[];
    todo: string[];
    commit: string;
  };
  href: string;
}

export const PERSONAS: Record<ParcoursId, Persona> = {
  A: {
    id: 'A',
    name: 'Marie',
    initial: 'M',
    project: 'La Boulangerie de Lina',
    icon: 'wheat',
    domain: 'boulangerie-lina.fr',
    pitch: 'Mettre en ligne la boulangerie artisanale de sa sœur, du site vitrine au click & collect.',
    who: '32 ans, ex-prof d’histoire en reconversion',
    coverage: 'Axes 1 à 17',
    stack: "Astro, React, Hono, Stripe",
    teaser: {
      episode: '5.1',
      title: "Lina ne trouve pas son propre numéro",
      text: "Sa page d'accueil n'est qu'une pile de <code>&lt;div&gt;</code>. Marie va la restructurer avec les bonnes balises, et gagner l'accessibilité et le SEO au passage.",
      done: ["Page d’accueil sémantique", "Téléphone cliquable sur mobile"],
      todo: ["Mise en page des cartes de pains"],
      commit: "feat(accueil): structure sémantique",
    },
    href: '/fil-rouge/marie/',
  },
  B: {
    id: 'B',
    name: 'Hugo',
    initial: 'H',
    project: 'Studio Pulse',
    icon: 'heart-pulse',
    domain: 'studio-pulse.fr',
    pitch: 'Digitaliser le studio de yoga de sa cousine : planning, abonnements, paiement.',
    who: '28 ans, ex-commercial en reconversion',
    coverage: 'Axes 1 à 17',
    stack: "Next.js, Stripe, Postgres",
    teaser: {
      episode: '5.1',
      title: "La page du studio",
      text: "Inès veut une page qui présente le studio, les profs et les cours, lisible par les élèves malvoyantes. Hugo découpe la page en régions nommées.",
      done: ["Profs en <code>&lt;article&gt;</code>, sections nommées", "Repères pour les lecteurs d’écran"],
      todo: ["Planning des cours en grille"],
      commit: "feat: page du studio sémantique",
    },
    href: '/fil-rouge/hugo/',
  },
  C: {
    id: 'C',
    name: 'Sami',
    initial: 'S',
    project: 'GreenBox',
    icon: 'leaf',
    domain: 'greenbox.shop',
    pitch: 'Lancer sa boutique d’épicerie zéro-déchet livrée à vélo.',
    who: '35 ans, ex-ingénieur télécom devenu entrepreneur',
    coverage: 'Axes 1 à 17',
    stack: "Next.js, Cloudflare Workers, Neon",
    teaser: {
      episode: '5.1',
      title: "200 produits invisibles",
      text: "Pour que Google comprenne ses fiches (titre, prix, stock), Sami commence par le HTML sémantique et les données structurées schema.org.",
      done: ["Fiches produit sémantiques", "Données structurées Product et Offer"],
      todo: ["Mise en page du catalogue"],
      commit: "feat(seo): données structurées produit",
    },
    href: '/fil-rouge/sami/',
  },
  D: {
    id: 'D',
    name: 'Léa',
    initial: 'L',
    project: 'CoupDeMain',
    icon: 'handshake',
    domain: 'coupdemain.app',
    pitch: 'Créer une plateforme d’entraide entre voisins, jusqu’au temps réel et au mobile.',
    who: '22 ans, étudiante en informatique',
    coverage: 'Axes 1 à 17',
    stack: "Next.js PWA, Yjs, Claude Haiku",
    teaser: {
      episode: '5.1',
      title: "Une structure pour tous les voisins",
      text: "Beaucoup de voisins utilisent un lecteur d'écran ou un petit mobile. Léa veut une structure limpide avant le moindre style.",
      done: ["Formulaire de demande accessible au clavier", "Types de demande groupés en <code>&lt;fieldset&gt;</code>"],
      todo: ["Mise en page du feed"],
      commit: "feat: formulaire de demande",
    },
    href: '/fil-rouge/lea/',
  },
  E: {
    id: 'E',
    name: 'Yanis',
    initial: 'Y',
    project: 'Tasky',
    icon: 'list-checks',
    domain: 'tasky.club',
    pitch: 'Développer le gestionnaire de tâches de son association sportive.',
    who: '26 ans, dev junior en scale-up et bénévole associatif',
    coverage: 'Axes 1 à 17',
    stack: "Next.js, Hono, Fly.io",
    teaser: {
      episode: '5.1',
      title: "Un board sans div cliquable",
      text: "Avant React, Yanis écrit le kanban en HTML pur : de vrais <code>&lt;button&gt;</code> plutôt que des <code>&lt;div onclick&gt;</code>, dès le premier commit.",
      done: ["Colonnes en sections titrées", "Vrais boutons pour déplacer une tâche"],
      todo: ["Glisser-déposer des cartes"],
      commit: "feat(board): structure du kanban",
    },
    href: '/fil-rouge/yanis/',
  },
};

export const PERSONA_LIST: Persona[] = Object.values(PERSONAS);
