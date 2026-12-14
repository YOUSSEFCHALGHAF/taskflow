// test-erreurs.js — vérifie les 3 cas d'erreur demandés (étape 04)
import { writeFile, rm } from 'node:fs/promises';
import { AppError } from './errors.js';
import { ajouterTache } from './tasks.js';
import { chargerTaches } from './storage.js';

const tmp = new URL('../test-tmp.json', import.meta.url);

// 1) Fichier absent → liste vide, pas de plantage
await rm(tmp, { force: true });
console.log('1. Fichier absent  →', await chargerTaches(tmp));

// 2) JSON invalide → AppError 500
await writeFile(tmp, '{ ceci n\'est pas du JSON');
try {
  await chargerTaches(tmp);
} catch (err) {
  console.log('2. JSON invalide   →', err instanceof AppError, err.status, err.message);
}
await rm(tmp, { force: true });

// 3) Titre trop court → AppError 422
try {
  ajouterTache([], 'ab');
} catch (err) {
  console.log('3. Titre trop court →', err instanceof AppError, err.status, err.message);
}