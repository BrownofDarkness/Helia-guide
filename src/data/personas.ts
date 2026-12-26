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
    coverage: 'Axes 1 à 17 — le plus complet',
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
    href: '/fil-rouge/yanis/',
  },
};

export const PERSONA_LIST: Persona[] = Object.values(PERSONAS);
