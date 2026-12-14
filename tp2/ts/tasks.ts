// tasks.ts — BONUS : tasks.js converti en TypeScript avec une interface Task
import { AppError } from './errors.ts';

export const STATUTS = ['todo', 'doing', 'done'] as const;
export type Statut = (typeof STATUTS)[number]; // "todo" | "doing" | "done"

export interface Task {
  id: number;
  title: string;
  status: Statut;
  readonly createdAt: string; // non modifiable
}

export type Stats = Record<Statut, number>;

function verifierTitre(titre: string | undefined): asserts titre is string {
  if (!titre || titre.trim().length < 3) {
    throw new AppError('Le titre doit contenir au moins 3 caractères', 422, { titre });
  }
}

export function ajouterTache(tasks: Task[], titre: string, status: Statut = 'todo'): Task[] {
  verifierTitre(titre);
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  const nouvelle: Task = { id, title: titre.trim(), status, createdAt: new Date().toISOString() };
  return [...tasks, nouvelle];
}

export function listerTaches(tasks: Task[]): string[] {
  return tasks.map(({ id, title, status }) => `#${id} [${status}] ${title}`);
}

export function filtrerParStatut(tasks: Task[], status: Statut): Task[] {
  return tasks.filter((t) => t.status === status);
}

export function changerStatut(tasks: Task[], id: number, status: Statut): Task[] {
  if (!tasks.some((t) => t.id === id)) throw new AppError(`Tâche #${id} introuvable`, 404);
  return tasks.map((t) => (t.id === id ? { ...t, status } : t));
}

export function progression(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  const faites = tasks.reduce((acc, t) => acc + (t.status === 'done' ? 1 : 0), 0);
  return Math.round((faites / tasks.length) * 100);
}

export function statistiques(tasks: Task[]): Stats {
  return tasks.reduce<Stats>(
    (acc, t) => ({ ...acc, [t.status]: acc[t.status] + 1 }),
    { todo: 0, doing: 0, done: 0 },
  );
}