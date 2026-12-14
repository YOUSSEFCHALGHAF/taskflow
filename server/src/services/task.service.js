// services/task.service.js — règles métier des tâches
import { Task } from '../models/Task.js';
import { AppError } from '../utils/AppError.js';
import * as projectService from './project.service.js';

export async function listByProject(projectId, { status, q } = {}) {
  await projectService.getById(projectId); // 404 si le projet n'existe pas
  const filtre = { project: projectId };
  if (status) filtre.status = status;
  if (q) filtre.title = { $regex: projectService.escapeRegex(q), $options: 'i' };
  return Task.find(filtre).sort({ createdAt: -1 });
}

export async function create(projectId, data) {
  await projectService.getById(projectId);
  return Task.create({ ...data, project: projectId });
}

export async function getById(id) {
  const task = await Task.findById(id).populate('project', 'name status');
  if (!task) throw AppError.notFound('Tâche introuvable');
  return task;
}

export async function update(id, data) {
  const task = await Task.findById(id);
  if (!task) throw AppError.notFound('Tâche introuvable');
  Object.assign(task, data);
  return task.save();
}

export async function remove(id) {
  const task = await Task.findById(id);
  if (!task) throw AppError.notFound('Tâche introuvable');
  await task.deleteOne();
}