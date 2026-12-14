// tasks.js — logique métier pure : aucune lecture de fichier ici
import { AppError } from './errors.js';

export const STATUTS = ['todo', 'doing', 'done'];

// Vérifie le titre : au moins 3 caractères
function verifierTitre(titre) {
  if (!titre || titre.trim().length < 3) {
    throw new AppError('Le titre doit contenir au moins 3 caractères', 422, { titre });
  }
}

// Ajouter : renvoie un NOUVEAU tableau (spread), l'original n'est pas modifié
export function ajouterTache(tasks, titre, status = 'todo') {
  verifierTitre(titre);
  if (!STATUTS.includes(status)) {
    throw new AppError(`Statut invalide : ${status}`, 422, { statutsPermis: STATUTS });
  }
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  const nouvelle = { id, title: titre.trim(), status, createdAt: new Date().toISOString() };
  return [...tasks, nouvelle];
}

// Lister : map pour produire des lignes lisibles
export function listerTaches(tasks) {
  return tasks.map(({ id, title, status }) => `#${id} [${status}] ${title}`);
}

// Filtrer par statut : filter
export function filtrerParStatut(tasks, status) {
  return tasks.filter((t) => t.status === status);
}

// Changer le statut d'une tâche : map + spread (immutabilité)
export function changerStatut(tasks, id, status) {
  if (!STATUTS.includes(status)) throw new AppError(`Statut invalide : ${status}`, 422);
  if (!tasks.some((t) => t.id === id)) throw new AppError(`Tâche #${id} introuvable`, 404);
  return tasks.map((t) => (t.id === id ? { ...t, status } : t));
}

// Progression en % : reduce
export function progression(tasks) {
  if (tasks.length === 0) return 0;
  const faites = tasks.reduce((acc, t) => acc + (t.status === 'done' ? 1 : 0), 0);
  return Math.round((faites / tasks.length) * 100);
}

// Statistiques par statut : reduce vers un objet
export function statistiques(tasks) {
  return tasks.reduce(
    (acc, t) => ({ ...acc, [t.status]: (acc[t.status] ?? 0) + 1 }),
    { todo: 0, doing: 0, done: 0 },
  );
}