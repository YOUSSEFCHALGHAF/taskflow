// controllers/project.controller.js — traduit HTTP ⇄ service, aucune logique métier
import * as projectService from '../services/project.service.js';

export async function list(req, res) {
  res.json(await projectService.list(req.query));
}

export async function getOne(req, res) {
  res.json(await projectService.getById(req.params.id));
}

export async function create(req, res) {
  const project = await projectService.create(req.body);
  res.status(201).location(`/api/projects/${project.id}`).json(project);
}

export async function update(req, res) {
  res.json(await projectService.update(req.params.id, req.body));
}

export async function remove(req, res) {
  await projectService.remove(req.params.id);
  res.status(204).end();
}