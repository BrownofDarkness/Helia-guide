#!/usr/bin/env node
/**
 * strip-emojis.mjs — retire les emojis du contenu MDX en préservant le sens.
 *
 * Usage :
 *   node scripts/strip-emojis.mjs src/content/docs/05-frontend-html-css [autres chemins…]
 *   node scripts/strip-emojis.mjs --dry src/content/docs          (rapport sans écrire)
 *
 * Règles (dans l'ordre) :
 *   - Marqueurs sémantiques → texte : ✅ en début de ligne → « - **Avantage** : »,
 *     ❌ en début de ligne → « - **Limite** : » ; ✅/❌ ailleurs (code, tableaux) →
 *     « Bon » / « À éviter » quand ils sont seuls devant du texte en minuscule,
 *     sinon simplement retirés.
 *   - Tout autre emoji (et le sélecteur de variante U+FE0F) est retiré, avec
 *     l'espace qui le suit.
 * Les lignes encore ambiguës sont listées en fin de rapport pour relecture.
 */
import { readFileSync, writeFileSync, statSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const roots = args.filter((a) => a !== '--dry');
if (!roots.length) {
  console.error('Usage : node scripts/strip-emojis.mjs [--dry] <chemin> [...]');
  process.exit(1);
}

const EMOJI = /(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}]\u{FE0F}?|\u{FE0F})/gu;
// Flèches et symboles typographiques légitimes à conserver
const KEEP = new Set(['→', '←', '↔', '↑', '↓', '⇒', '⌘', '↵', '✓', '✗', '×']);

function files(path) {
  const st = statSync(path);
  if (st.isFile()) return ['.md', '.mdx'].includes(extname(path)) ? [path] : [];
  return readdirSync(path).flatMap((f) => files(join(path, f)));
}

function cleanLine(line, inCode) {
  let out = line;
  // Puces pour/contre en début de ligne (hors code indenté)
  // → élément de liste « - **Avantage** : … » (minuscule après les deux-points)
  // (un mot en capitales comme « HTML » est laissé tel quel)
  const lower = (w) => (/^\p{Lu}(\p{Ll}|$)/u.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w);
  if (!inCode) {
    out = out.replace(/^(\s*)(?:[-*]\s+)?✅\uFE0F?\s+(\S+)/u, (_, ind, w) => `${ind}- **Avantage** : ${lower(w)}`);
    out = out.replace(/^(\s*)(?:[-*]\s+)?❌\uFE0F?\s+(\S+)/u, (_, ind, w) => `${ind}- **Limite** : ${lower(w)}`);
  }
  // Dans un commentaire ou une cellule : « ❌ tu casses » → « À éviter : tu casses »
  out = out.replace(/❌\uFE0F?\s+(?=\p{Ll})/gu, 'À éviter : ');
  out = out.replace(/✅\uFE0F?\s+(?=\p{Ll})/gu, 'Bon : ');
  // Reste : retirer l'emoji et l'espace qui suit
  out = out.replace(new RegExp(EMOJI.source + '\\s?', 'gu'), (m) => (KEEP.has(m.trim()) ? m : ''));
  // Titres de frontmatter : pas d'espace résiduel après « title: »
  out = out.replace(/^(title:\s*)\s+/, '$1');
  return out;
}

let changedFiles = 0;
let removed = 0;
const review = [];

for (const root of roots) {
  for (const file of files(root)) {
    const src = readFileSync(file, 'utf8');
    const lines = src.split('\n');
    let inCode = false;
    const next = lines.map((l, i) => {
      if (/^\s*(```|~~~)/.test(l)) inCode = !inCode;
      const before = (l.match(EMOJI) || []).filter((m) => !KEEP.has(m)).length;
      if (!before) return l;
      removed += before;
      const c = cleanLine(l, inCode);
      if (/^\s*$/.test(c) || /\|\s*\|/.test(c) || /\*\*\s*\*\*/.test(c)) review.push(`${file}:${i + 1}  ${c.trim()}`);
      return c;
    });
    const out = next.join('\n');
    if (out !== src) {
      changedFiles++;
      if (!dry) writeFileSync(file, out);
    }
  }
}

console.log(`${dry ? '[dry] ' : ''}${removed} emoji(s) traités dans ${changedFiles} fichier(s).`);
if (review.length) {
  console.log('\nÀ relire :');
  for (const r of review) console.log('  ' + r);
}
