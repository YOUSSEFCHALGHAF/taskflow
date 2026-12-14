// controllers/task.controller.js
import * as taskService from '../services/task.service.js';

export async function listByProject(req, res) {
  res.json(await taskService.listByProject(req.params.projectId, req.query));
}

export async function create(req, res) {
  const task = await taskService.create(req.params.projectId, req.body);
  res.status(201).location(`/api/tasks/${task.id}`).json(task);
}

export async function getOne(req, res) {
  res.json(await taskService.getById(req.params.id));
}

export async function update(req, res) {
  res.json(await taskService.update(req.params.id, req.body));
}

export async function remove(req, res) {
  await taskService.remove(req.params.id);
  res.status(204).end();
}