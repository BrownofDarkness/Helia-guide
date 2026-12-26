/**
 * Liste des exercices du guide, calculée au build.
 *
 * Source de vérité : les blocs <ExerciseDownload> des pages d'axe (titre,
 * description, emplacement) et le README de chaque exercice (difficulté, durée).
 * Ajouter un exercice dans un chapitre suffit pour qu'il apparaisse ici.
 */
import fs from 'node:fs';
import path from 'node:path';
import { AXES } from './axes';

export type Difficulte = 'facile' | 'intermédiaire' | 'avancé';

export interface Exercice {
  /** Numéro affiché, ex. « 8.2 » */
  num: string;
  axeNum: number;
  axeTitle: string;
  title: string;
  description: string;
  /** Page du guide qui présente l'exercice */
  href: string;
  difficulte?: Difficulte;
  duree?: string;
  canevas: string;
  correction: string;
}

const ROOT = process.cwd();
const DOCS = path.join(ROOT, 'src', 'content', 'docs');

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return e.name.endsWith('.mdx') ? [p] : [];
  });
}

function attrs(block: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of block.matchAll(/(\w+)="([^"]*)"/g)) out[m[1]] = m[2];
  return out;
}

/** Lit « **Difficulté** : … » et « **Durée estimée** : … » dans le README de l'exercice. */
function readmeMeta(axe: string, slug: string): { difficulte?: Difficulte; duree?: string } {
  const readme = path.join(ROOT, 'exercises', axe, slug, 'README.md');
  if (!fs.existsSync(readme)) return {};
  const text = fs.readFileSync(readme, 'utf8');
  const level = text.match(/\*\*Difficulté\*\*\s*:\s*(facile|intermédiaire|avancé)/i)?.[1]?.toLowerCase();
  const duree = text.match(/\*\*Durée estimée\*\*\s*:\s*([^\n—]+)/)?.[1]?.trim();
  return { difficulte: level as Difficulte | undefined, duree };
}

function pageHref(file: string): string {
  const rel = path.relative(DOCS, file).replace(/\\/g, '/').replace(/\.mdx$/, '');
  return '/' + rel.replace(/(^|\/)index$/, '') + '/';
}

function collect(): Exercice[] {
  const list: Exercice[] = [];
  for (const file of walk(DOCS)) {
    const text = fs.readFileSync(file, 'utf8');
    for (const m of text.matchAll(/<ExerciseDownload\b([\s\S]*?)\/>/g)) {
      const a = attrs(m[1]);
      if (!a.axe || !a.slug) continue;
      const axeNum = Number(a.axe.slice(0, 2));
      const exNum = Number(a.slug.slice(0, 2)) || 1;
      const flat = `${a.axe}-${a.slug}`.replace(/\//g, '-');
      list.push({
        num: `${axeNum}.${exNum}`,
        axeNum,
        axeTitle: AXES.find((x) => x.num === axeNum)?.title ?? `Axe ${axeNum}`,
        title: a.title ?? 'Exercice',
        description: a.description ?? '',
        href: pageHref(file),
        ...readmeMeta(a.axe, a.slug),
        canevas: `/downloads/${flat}-canevas.zip`,
        correction: `/downloads/${flat}-correction.zip`,
      });
    }
  }
  return list.sort((x, y) => x.axeNum - y.axeNum || x.num.localeCompare(y.num, 'fr', { numeric: true }));
}

export const EXERCICES = collect();
