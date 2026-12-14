// storage.js — lecture / écriture de tasks.json avec fs/promises + async/await
import { readFile, writeFile } from 'node:fs/promises';
import { AppError } from './errors.js';

// Chemin de tasks.json, à la racine de tp2/ (fonctionne d'où qu'on lance node)
export const FICHIER = new URL('../tasks.json', import.meta.url);

export async function chargerTaches(fichier = FICHIER) {
  let contenu;
  try {
    contenu = await readFile(fichier, 'utf8');
  } catch (err) {
    if (err.code === 'ENOENT') return []; // fichier absent : on démarre avec une liste vide
    throw err; // autre erreur (droits…) : on ne l'avale pas
  }
  try {
    const data = JSON.parse(contenu);
    if (!Array.isArray(data)) throw new Error('le contenu doit être un tableau');
    return data;
  } catch (err) {
    throw new AppError('Fichier tasks.json invalide (JSON mal formé)', 500, { cause: err.message });
  }
}

export async function sauvegarderTaches(tasks, fichier = FICHIER) {
  // null, 2 → JSON indenté, lisible à l'œil
  await writeFile(fichier, JSON.stringify(tasks, null, 2), 'utf8');
}