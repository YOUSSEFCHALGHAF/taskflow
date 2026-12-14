// app.js — crée l'application Express (testable sans ouvrir de port)
import express from 'express';
import mongoose from 'mongoose';
import { logger } from './middlewares/logger.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';
import projectRoutes from './routes/project.routes.js';
import taskRoutes from './routes/task.routes.js';

export function createApp() {
  const app = express();

  app.use(logger);
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    const db = mongoose.connection.readyState === 1 ? 'connectée' : 'déconnectée';
    res.json({ status: 'ok', db, uptime: Math.round(process.uptime()) });
  });

  app.use('/api/projects', projectRoutes);
  app.use('/api/tasks', taskRoutes);

  app.use(notFound);
  app.use(errorHandler); // toujours en dernier
  return app;
}