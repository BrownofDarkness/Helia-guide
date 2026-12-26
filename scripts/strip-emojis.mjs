#!/usr/bin/env node
/**
 * strip-emojis.mjs — retire les emojis du contenu MDX en préservant le sens.
 *
 * Usage :
 *   node scripts/strip-emojis.mjs src/content/docs/05-frontend-html-css [autres chemins…]
 *   node scripts/strip-emojis.mjs --dry src/content/docs          (rapport sans écrire)
 *
 * Règles :
 *   Tableaux — une cellule qui ne contient qu'un marqueur devient un mot :
 *     ✅ → Oui, ❌ → Non, ⚠️ → Partiel, 🟢 → Favorable, 🟡 → Moyen, 🔴 → Défavorable,
 *     répétitions (⭐⭐⭐, 🟢🟢, ✅✅✅) → ★★★.
 *   Texte — ✅ / ❌ en début de ligne → « - **Avantage** : » / « - **Limite** : » ;
 *     devant un mot en minuscule → « Bon : » / « À éviter : » ; sinon retirés.
 *   Code — dans un bloc ``` : seuls ✅ ❌ ⚠️ (marqueurs de commentaire) sont traités ;
 *     le code inline `…` et les caractères entre guillemets ('😀') ne sont jamais
 *     touchés (démonstrations Unicode, données).
 *   Tout autre emoji est retiré avec l'espace qui le suit.
 * Les lignes qui restent suspectes sont listées pour relecture.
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

const EMOJI_SRC =
  '(?:[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B00}-\\u{2BFF}\\u{2300}-\\u{23FF}]\\u{FE0F}?|\\u{FE0F})';
const EMOJI = new RegExp(EMOJI_SRC, 'gu');
// Symboles typographiques monochromes conservés
const KEEP = new Set(['⌘', '↵', '✓', '✗', '×', '★', '☐', '☑', '⏎']);
const isKept = (m) => KEEP.has(m.replace(/\uFE0F/g, '').trim());
const count = (s) => (s.match(EMOJI) || []).filter((m) => !isKept(m)).length;

const CELL_WORD = {
  '✅': 'Oui',
  '❌': 'Non',
  '⚠': 'Partiel',
  '🟢': 'Favorable',
  '🟡': 'Moyen',
  '🟠': 'Moyen',
  '🔴': 'Défavorable',
};

function files(path) {
  const st = statSync(path);
  if (st.isFile()) return ['.md', '.mdx'].includes(extname(path)) ? [path] : [];
  return readdirSync(path).flatMap((f) => files(join(path, f)));
}

const lowerFirst = (w) => (/^\p{Lu}(\p{Ll}|$)/u.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w);

/** Nettoie un fragment de prose (hors code inline). */
function cleanProse(text, lineStart) {
  let out = text;
  if (lineStart) {
    out = out.replace(/^(\s*)(?:[-*]\s+)?✅\uFE0F?\s+(\S+)/u, (_, ind, w) => `${ind}- **Avantage** : ${lowerFirst(w)}`);
    out = out.replace(/^(\s*)(?:[-*]\s+)?❌\uFE0F?\s+(\S+)/u, (_, ind, w) => `${ind}- **Limite** : ${lowerFirst(w)}`);
  }
  out = out.replace(/❌\uFE0F?\s+(?=\p{Ll})/gu, 'À éviter : ');
  out = out.replace(/✅\uFE0F?\s+(?=\p{Ll})/gu, 'Bon : ');
  // Emoji entre guillemets : c'est une donnée, on la garde
  const saved = [];
  out = out.replace(new RegExp(`(['"])(?:${EMOJI_SRC})+\\1`, 'gu'), (m) => {
    saved.push(m);
    return `\u0000${saved.length - 1}\u0000`;
  });
  out = out.replace(new RegExp(EMOJI_SRC + '\\s?', 'gu'), (m) => (isKept(m) ? m : ''));
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[Number(i)]);
  return out;
}

/** Applique cleanProse en dehors des segments `code inline`. */
function cleanOutsideInlineCode(line, atLineStart = true) {
  const parts = line.split(/(`[^`]*`)/);
  return parts
    .map((p, i) => (/^`[^`]*`$/.test(p) ? p : cleanProse(p, atLineStart && i === 0)))
    .join('');
}

function cleanTableRow(line) {
  const cells = line.split('|');
  return cells
    .map((cell, i) => {
      if (i === 0 || i === cells.length - 1) return cell;
      const trimmed = cell.trim();
      const marks = trimmed.match(EMOJI);
      const rest = trimmed.replace(EMOJI, '').trim();
      if (marks && !rest && !marks.every(isKept)) {
        const base = marks.map((m) => m.replace(/\uFE0F/g, ''));
        const word = base.length > 1 || base[0] === '⭐' ? '★'.repeat(base.length) : CELL_WORD[base[0]] ?? '';
        return cell.replace(trimmed, word);
      }
      // Marqueur oui/non en tête de cellule suivi d'une précision : « Oui (déclarative) »
      const lead = cell.match(/^(\s*)(✅|❌)\uFE0F?\s*(.*)$/su);
      if (lead) {
        const [, sp, mark, tail] = lead;
        return `${sp}${mark === '✅' ? 'Oui' : 'Non'}${tail.trim() ? (tail.trim().startsWith('(') ? ' ' : ', ') + cleanOutsideInlineCode(tail, false) : ' '}`;
      }
      return cleanOutsideInlineCode(cell, false);
    })
    .join('|');
}

function cleanCodeLine(line) {
  return line
    .replace(/❌\uFE0F?\s+(?=\p{Ll})/gu, 'À éviter : ')
    .replace(/✅\uFE0F?\s+(?=\p{Ll})/gu, 'Bon : ')
    .replace(/(?:✅|❌|⚠)\uFE0F?\s?/gu, '');
}

let changedFiles = 0;
let removed = 0;
const review = [];

for (const root of roots) {
  for (const file of files(root)) {
    const src = readFileSync(file, 'utf8');
    let inCode = false;
    const next = src.split('\n').map((l, i) => {
      if (/^\s*(```|~~~)/.test(l)) {
        inCode = !inCode;
        return l;
      }
      const before = count(l);
      if (!before) return l;
      let c;
      if (inCode) c = cleanCodeLine(l);
      else if (/^\s*\|/.test(l)) c = cleanTableRow(l);
      else c = cleanOutsideInlineCode(l).replace(/^title:\s+/, "title: ");
      removed += before - count(c);
      const emptyCell = /\|\s*\|/.test(c) && !/\|\s*\|/.test(l);
      const emptyMarkup = /\*\*\s*\*\*|^\s*[-*]\s*$|^\s*>\s*$/.test(c);
      if (emptyCell || emptyMarkup) review.push(`${file}:${i + 1}  ${c.trim()}`);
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
