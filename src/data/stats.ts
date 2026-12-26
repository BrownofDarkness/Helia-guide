/**
 * Chiffres du guide, calculés au build depuis les sources.
 * Aucun chiffre écrit à la main : ils ne peuvent plus diverger du contenu.
 */
import fs from 'node:fs';
import path from 'node:path';
import { glossaire } from './glossaire';
import { pieges } from './pieges';
import { AXES } from './axes';
import { PERSONA_LIST } from './personas';

const ROOT = process.cwd();

/**
 * Un exercice = un dossier `canevas/` sous `exercises/`, à n'importe quelle profondeur.
 * Même règle que scripts/build-exercise-zips.mjs, qui en fait un zip téléchargeable.
 */
function countExercises(dir = path.join(ROOT, 'exercises')): number {
  if (!fs.existsSync(dir)) return 0;
  let n = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'node_modules') continue;
    if (entry.name === 'canevas') n++;
    else if (entry.name !== 'correction') n += countExercises(path.join(dir, entry.name));
  }
  return n;
}

export const STATS = {
  axes: AXES.length,
  parcours: PERSONA_LIST.length,
  termes: Object.keys(glossaire).length,
  exercices: countExercises(),
  pieges: pieges.length,
  /** Pages des 17 axes, pour le pourcentage de progression */
  pages: AXES.reduce((total, axe) => total + axe.total, 0),
};
