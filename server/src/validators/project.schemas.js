// validators/project.schemas.js
import { z } from 'zod';
import { objectId, recherche } from './common.js';
import { PROJECT_STATUSES } from '../models/Project.js';

const projectBody = z.object({
  name: z.string().trim().min(3, 'Au moins 3 caractères').max(80),
  description: z.string().trim().max(500).optional(),
  status: z.enum(PROJECT_STATUSES).optional(),
  deadline: z.coerce.date().optional(),
});

export const listProjectsSchema = {
  query: z.object({ status: z.enum(PROJECT_STATUSES).optional(), q: recherche }),
};
export const createProjectSchema = { body: projectBody };
export const projectIdSchema = { params: z.object({ id: objectId }) };
export const updateProjectSchema = { params: z.object({ id: objectId }), body: projectBody.partial() };