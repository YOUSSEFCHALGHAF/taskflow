// demo.ts — teste la version TypeScript
import { ajouterTache, changerStatut, listerTaches, progression, statistiques, type Task } from './tasks.ts';
import { AppError } from './errors.ts';

let tasks: Task[] = [];
tasks = ajouterTache(tasks, 'Maquette');
tasks = ajouterTache(tasks, 'API projets', 'doing');
tasks = ajouterTache(tasks, 'Tests', 'done');
tasks = changerStatut(tasks, 1, 'done');

console.log(listerTaches(tasks).join('\n'));
console.log('Stats :', statistiques(tasks), `→ ${progression(tasks)} %`);

try {
  ajouterTache(tasks, 'ab');
} catch (err) {
  if (err instanceof AppError) console.log(`❌ [${err.status}] ${err.message}`);
}

// Décommentez pour voir TypeScript refuser le code (npm run ts:check) :
// ajouterTache(tasks, 'Déployer', 'fini');