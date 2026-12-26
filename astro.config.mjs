// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://helia-52w.pages.dev',
  // Pré-charge les pages au survol des liens — élimine le FOUC du HTML
  // qui apparaît avant le CSS lors des transitions ClientRouter.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [
    starlight({
      title: 'Helia',
      description:
        'Apprends le développement web avec Helia : guide francophone gratuit, de zéro à dev compétent. 17 axes, 5 parcours immersifs, un glossaire de plus de 100 termes.',
      locales: {
        root: { label: 'Français', lang: 'fr' },
      },
      logo: {
        src: './src/assets/logo.svg',
        replacesTitle: false,
      },
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/custom.css',
      ],
      head: [
        // `rel="icon"` est le standard moderne (Chrome le préfère à shortcut icon).
        // Le `?v=2` casse le cache navigateur lorsqu'on met à jour le SVG.
        {
          tag: 'link',
          attrs: { rel: 'icon', href: '/favicon.svg?v=2', type: 'image/svg+xml' },
        },
        // OG image — carte riche au partage social (Twitter/X, LinkedIn, Discord, ...)
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://helia-52w.pages.dev/og-image.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:alt', content: 'Helia — guide francophone du développeur web' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://helia-52w.pages.dev/og-image.png' },
        },
      ],
      lastUpdated: true,
      pagination: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 4 },
      components: {
        Head: './src/components/StarlightHead.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        Footer: './src/components/StarlightFooter.astro',
        Hero: './src/components/HomeHero.astro',
        SocialIcons: './src/components/HeaderLinks.astro',
      },
      sidebar: [
        {
          label: 'Commencer',
          items: [
            { label: 'Préambule', link: '/00-preambule/' },
            { label: 'Comment lire ce guide', link: '/00-preambule/conventions/' },
            { label: 'Les cinq parcours', collapsed: true, autogenerate: { directory: 'fil-rouge' } },
          ],
        },
        {
          label: 'Fondations',
          items: [
            { label: '01 · Fondations informatiques', collapsed: true, autogenerate: { directory: '01-fondations' } },
            { label: '02 · Comment fonctionne le Web', collapsed: true, autogenerate: { directory: '02-web' } },
            { label: '03 · Analyse & conception', collapsed: true, autogenerate: { directory: '03-analyse-conception' } },
            { label: '04 · Outils du développeur', collapsed: true, autogenerate: { directory: '04-outils' } },
          ],
        },
        {
          label: 'Frontend',
          items: [
            { label: '05 · HTML & CSS', collapsed: true, autogenerate: { directory: '05-frontend-html-css' } },
            { label: '06 · JavaScript & TypeScript', collapsed: true, autogenerate: { directory: '06-javascript-typescript' } },
            { label: '07 · Frameworks frontend', collapsed: true, autogenerate: { directory: '07-frameworks-frontend' } },
          ],
        },
        {
          label: 'Backend & données',
          items: [
            { label: '08 · Backend', collapsed: true, autogenerate: { directory: '08-backend' } },
            { label: '09 · Bases de données', collapsed: true, autogenerate: { directory: '09-bases-de-donnees' } },
            { label: '10 · BaaS & services managés', collapsed: true, autogenerate: { directory: '10-baas' } },
          ],
        },
        {
          label: 'Industrialisation',
          items: [
            { label: '11 · Qualité & tests', collapsed: true, autogenerate: { directory: '11-qualite-tests' } },
            { label: '12 · Sécurité applicative', collapsed: true, autogenerate: { directory: '12-securite' } },
            { label: '13 · Performance & accessibilité', collapsed: true, autogenerate: { directory: '13-performance-a11y' } },
            { label: '14 · DevOps & exploitation', collapsed: true, autogenerate: { directory: '14-devops' } },
          ],
        },
        {
          label: 'Le métier',
          items: [
            { label: '15 · Méthodes & soft skills', collapsed: true, autogenerate: { directory: '15-methodes-soft-skills' } },
            { label: '16 · Spécialisations', collapsed: true, autogenerate: { directory: '16-specialisations' } },
            { label: '17 · Carrière & parcours', collapsed: true, autogenerate: { directory: '17-carriere' } },
          ],
        },
        {
          label: 'Ressources',
          items: [
            { label: 'Exercices', link: '/exercices/' },
            { label: 'Glossaire', link: '/glossaire/' },
            { label: 'Pièges réels', link: '/pieges/' },
            { label: 'À propos', link: '/a-propos/' },
          ],
        },
      ],
    }),
  ],
});
