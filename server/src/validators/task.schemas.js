// validators/task.schemas.js
import { z } from 'zod';
import { objectId, recherche } from './common.js';
import { TASK_STATUSES, PRIORITIES } from '../models/Task.js';

const taskBody = z.object({
  title: z.string().trim().min(3, 'Au moins 3 caractères').max(120),
  description: z.string().trim().max(1000).optional(),
  assignee: objectId.nullable().optional(),
  status: z.enum(TASK_STATUSES).optional(),
  priority: z.enum(PRIORITIES).optional(),
  dueDate: z.coerce.date().optional(),
});

const projectParams = z.object({ projectId: objectId });

export const listTasksSchema = {
  params: projectParams,
  query: z.object({ status: z.enum(TASK_STATUSES).optional(), q: recherche }),
};
export const createTaskSchema = { params: projectParams, body: taskBody };
export const taskIdSchema = { params: z.object({ id: objectId }) };
export const updateTaskSchema = { params: z.object({ id: objectId }), body: taskBody.partial() };