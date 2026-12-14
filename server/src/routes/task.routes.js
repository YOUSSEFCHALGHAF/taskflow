// routes/task.routes.js — /api/tasks/:id (une tâche précise)
import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import * as ctrl from '../controllers/task.controller.js';
import * as s from '../validators/task.schemas.js';

const router = Router();

router.route('/:id')
  .get(validate(s.taskIdSchema), ctrl.getOne)
  .patch(validate(s.updateTaskSchema), ctrl.update)
  .delete(validate(s.taskIdSchema), ctrl.remove);

export default router;