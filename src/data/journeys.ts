/**
 * journeys.ts — extrait, au build, la frise d'un personnage depuis le contenu.
 *
 * Source de vérité : la section « Le fil rouge de cet axe » de chaque
 * index d'axe, où chaque personnage a un <Scenario moment="arc"> listant
 * ses épisodes sous la forme « 1. **6.1 · Titre.** Description ».
 * Le lien d'un épisode pointe vers le chapitre qui contient son intro
 * (<Scenario parcours="X" episode="6.1" …>), à défaut vers le chapitre
 * dont le titre commence par « 6.1 — ».
 *
 * Ainsi, modifier un arc dans un axe met à jour la page du personnage.
 */
import type { ParcoursId } from './personas';

export interface JourneyEpisode {
  id: string;
  title: string;
  /** HTML sûr : texte échappé, `code` converti en <code>. */
  html: string;
  href?: string;
}
export interface JourneyAxe {
  axe: number;
  title: string;
  href: string;
  episodes: JourneyEpisode[];
}

const FILES = import.meta.glob('../content/docs/[0-9][0-9]-*/**/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const inlineHtml = (s: string) =>
  escapeHtml(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

/** '../content/docs/06-x/02-async.mdx' → '/06-x/02-async/' */
function toHref(path: string) {
  const slug = path
    .replace(/^.*content\/docs\//, '')
    .replace(/\.mdx$/, '')
    .replace(/(^|\/)index$/, '');
  return `/${slug}${slug ? '/' : ''}`;
}

function frontTitle(src: string) {
  return src.match(/^title:\s*(.+)$/m)?.[1]?.trim() ?? '';
}

function findChapter(dir: string, parcours: ParcoursId, id: string) {
  const entries = Object.entries(FILES).filter(([p]) => p.includes(`/${dir}/`) && !p.endsWith(`/${dir}/index.mdx`));
  const intro = new RegExp(`<Scenario parcours="${parcours}" episode="${id.replace('.', '\\.')}"(?! moment)`);
  const byIntro = entries.find(([, src]) => intro.test(src));
  if (byIntro) return toHref(byIntro[0]);
  const byTitle = entries.find(([, src]) => frontTitle(src).startsWith(`${id} —`));
  return byTitle ? toHref(byTitle[0]) : undefined;
}

function build(parcours: ParcoursId): JourneyAxe[] {
  const arcRe = new RegExp(
    `<Scenario parcours="${parcours}" episode="(\\d+)" moment="arc" title="([^"]+)">([\\s\\S]*?)</Scenario>`
  );
  const itemRe = /^\d+\.\s+\*\*([\d.]+)\s+·\s+(.+?)\.?\*\*\s*(.*)$/gm;
  const out: JourneyAxe[] = [];

  for (const [path, src] of Object.entries(FILES)) {
    const m = path.match(/content\/docs\/((\d\d)-[^/]+)\/index\.mdx$/);
    if (!m) continue;
    const arc = src.match(arcRe);
    if (!arc) continue;
    const [, axe, title, body] = arc;
    const dir = m[1];
    const episodes = [...body.matchAll(itemRe)].map(([, id, epTitle, text]) => ({
      id,
      title: epTitle,
      html: inlineHtml(text),
      href: findChapter(dir, parcours, id),
    }));
    out.push({ axe: Number(axe), title, href: toHref(path), episodes });
  }
  return out.sort((a, b) => a.axe - b.axe);
}

const cache = new Map<ParcoursId, JourneyAxe[]>();
export function getJourney(parcours: ParcoursId): JourneyAxe[] {
  if (!cache.has(parcours)) cache.set(parcours, build(parcours));
  return cache.get(parcours)!;
}
