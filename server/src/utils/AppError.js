// utils/AppError.js — erreur métier avec un code HTTP
export class AppError extends Error {
  constructor(message, status = 500, details) {
    super(message);
    this.status = status;
    this.details = details;
  }

  static notFound(msg = 'Ressource introuvable') {
    return new AppError(msg, 404);
  }

  static forbidden(msg = 'Accès refusé') {
    return new AppError(msg, 403);
  }
}