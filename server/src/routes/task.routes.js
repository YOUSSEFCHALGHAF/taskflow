// routes/task.routes.js — CRUD /api/tasks en mémoire
import { Router } from 'express';
import { AppError } from '../utils/AppError.js';

const router = Router();
const STATUTS = ['todo', 'doing', 'done'];

// « Base de données » en mémoire (perdue à chaque redémarrage)
let tasks = [
  { id: 1, title: 'Découvrir Express', status: 'done' },
  { id: 2, title: 'Écrire les routes CRUD', status: 'doing' },
  { id: 3, title: 'Tester avec Thunder Client', status: 'todo' },
];
let prochainId = 4;

// Petite validation (Zod la remplacera en séance 4)
function verifier({ title, status }, partiel = false) {
  const details = [];
  if (!partiel || title !== undefined) {
    if (typeof title !== 'string' || title.trim().length < 3) {
      details.push({ field: 'body.title', message: 'Au moins 3 caractères' });
    }
  }
  if (status !== undefined && !STATUTS.includes(status)) {
    details.push({ field: 'body.status', message: `Valeurs permises : ${STATUTS.join(', ')}` });
  }
  if (details.length) throw new AppError('Données invalides', 422, details);
}

function trouver(id) {
  const task = tasks.find((t) => t.id === Number(id));
  if (!task) throw AppError.notFound(`Tâche ${id} introuvable`);
  return task;
}

// GET /api/tasks?status=done&q=api → liste filtrée
router.get('/', (req, res) => {
  const { status, q } = req.query;
  let result = tasks;
  if (status) result = result.filter((t) => t.status === status);
  if (q) result = result.filter((t) => t.title.toLowerCase().includes(q.toLowerCase()));
  res.json(result);
});

// GET /api/tasks/:id → détail
router.get('/:id', (req, res) => {
  res.json(trouver(req.params.id));
});

// POST /api/tasks → 201 + Location
router.post('/', (req, res) => {
  verifier(req.body);
  const task = { id: prochainId++, title: req.body.title.trim(), status: req.body.status ?? 'todo' };
  tasks.push(task);
  res.status(201).location(`/api/tasks/${task.id}`).json(task);
});

// PATCH /api/tasks/:id → modification partielle (seulement title et status)
router.patch('/:id', (req, res) => {
  const task = trouver(req.params.id);
  verifier(req.body, true);
  const { title, status } = req.body; // on ne copie JAMAIS req.body en entier
  if (title !== undefined) task.title = title.trim();
  if (status !== undefined) task.status = status;
  res.json(task);
});

// DELETE /api/tasks/:id → 204 sans corps
router.delete('/:id', (req, res) => {
  trouver(req.params.id);
  tasks = tasks.filter((t) => t.id !== Number(req.params.id));
  res.status(204).end();
});

export default router;