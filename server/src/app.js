// app.js — crée et configure l'application (sans ouvrir de port)
import express from 'express';
import { logger } from './middlewares/logger.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';
import taskRoutes from './routes/task.routes.js';

export function createApp() {
  const app = express();

  app.use(logger);          // 1. journalise
  app.use(express.json());  // 2. lit le corps JSON

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', uptime: Math.round(process.uptime()) });
  });
  app.use('/api/tasks', taskRoutes);

  app.use(notFound);        // route inconnue → 404
  app.use(errorHandler);    // toujours en DERNIER
  return app;
}