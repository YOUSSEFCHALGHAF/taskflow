// middlewares/errorHandler.js — toutes les erreurs au même format JSON
import { AppError } from '../utils/AppError.js';

// Route inconnue → 404
export function notFound(req, _res, next) {
  next(AppError.notFound(`Route introuvable : ${req.method} ${req.originalUrl}`));
}

// Middleware d'erreur : 4 paramètres obligatoires
export function errorHandler(err, _req, res, _next) {
  let status = err.status ?? 500;
  let message = err.message;

  if (err.type === 'entity.parse.failed') {   // corps JSON mal formé
    status = 400;
    message = 'JSON invalide';
  }
  if (status >= 500) console.error(err);

  res.status(status).json({ error: { status, message, details: err.details } });
}