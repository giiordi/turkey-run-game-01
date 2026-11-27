import { cpSync, mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repository = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
// Fail clearly before writing a partial hand-in if capture has not been completed.
const captures = readdirSync(join(repository, 'screenshots')).filter(name => /\.(png|jpe?g)$/i.test(name));
if (captures.length < 3 || captures.length > 4) {
  throw new Error(`Expected 3 or 4 real browser screenshots; found ${captures.length}. Run the capture workflow first.`);
}
mkdirSync(output, { recursive: true });
for (const directory of ['game', 'screenshots']) {
  cpSync(join(repository, directory), join(output, directory), { recursive: true });
}
const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
});
writeFileSync(join(output, 'dossier.json'), dossier);
console.log('Gobble! static game and dossier prepared.');
