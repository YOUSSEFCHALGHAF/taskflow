// routes/project.routes.js — /api/projects (+ tâches imbriquées)
import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import * as ctrl from '../controllers/project.controller.js';
import * as taskCtrl from '../controllers/task.controller.js';
import * as s from '../validators/project.schemas.js';
import * as ts from '../validators/task.schemas.js';

const router = Router();

router.route('/')
  .get(validate(s.listProjectsSchema), ctrl.list)
  .post(validate(s.createProjectSchema), ctrl.create);

router.route('/:id')
  .get(validate(s.projectIdSchema), ctrl.getOne)
  .patch(validate(s.updateProjectSchema), ctrl.update)
  .delete(validate(s.projectIdSchema), ctrl.remove);

// Routes imbriquées : les tâches d'un projet
router.route('/:projectId/tasks')
  .get(validate(ts.listTasksSchema), taskCtrl.listByProject)
  .post(validate(ts.createTaskSchema), taskCtrl.create);

export default router;