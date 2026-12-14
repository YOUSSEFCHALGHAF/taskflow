// services/project.service.js — règles métier des projets (aucun req / res ici)
import { Project } from '../models/Project.js';
import { Task } from '../models/Task.js';
import { AppError } from '../utils/AppError.js';

// Échappe les caractères spéciaux pour une recherche texte sans risque
export const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function list({ status, q } = {}) {
  const filtre = {};
  if (status) filtre.status = status;
  if (q) filtre.name = { $regex: escapeRegex(q), $options: 'i' };
  return Project.find(filtre).sort({ createdAt: -1 });
}

export async function getById(id) {
  const project = await Project.findById(id);
  if (!project) throw AppError.notFound('Projet introuvable');
  return project;
}

export async function create(data) {
  return Project.create(data);
}

export async function update(id, data) {
  const project = await getById(id);
  Object.assign(project, data); // data a déjà été nettoyé par Zod
  return project.save();        // save() relance les validateurs Mongoose
}

export async function remove(id) {
  const project = await getById(id);
  await Task.deleteMany({ project: project._id }); // supprimer aussi ses tâches
  await project.deleteOne();
}