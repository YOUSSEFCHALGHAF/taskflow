// middlewares/errorHandler.js — un seul endroit traduit les erreurs en réponses HTTP
import mongoose from 'mongoose';
import { AppError } from '../utils/AppError.js';

export function notFound(req, _res, next) {
  next(AppError.notFound(`Route introuvable : ${req.method} ${req.originalUrl}`));
}

export function errorHandler(err, _req, res, _next) {
  let status = err.status ?? 500;
  let message = err.message;
  let details = err.details;

  if (err.type === 'entity.parse.failed') {
    status = 400; message = 'JSON invalide';
  } else if (err instanceof mongoose.Error.CastError) {
    status = 400; message = 'Identifiant invalide';
  } else if (err instanceof mongoose.Error.ValidationError) {
    status = 422; message = 'Données invalides';
    details = Object.values(err.errors).map((e) => ({ field: `body.${e.path}`, message: e.message }));
  } else if (err.code === 11000) {
    status = 409; message = 'Valeur déjà utilisée';
  }

  if (status >= 500) {
    console.error(err);
    if (process.env.NODE_ENV === 'production') message = 'Erreur interne du serveur';
  }

  res.status(status).json({ error: { status, message, details } });
}