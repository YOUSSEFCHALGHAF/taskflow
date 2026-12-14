// errors.js — classe d'erreur métier réutilisable (reprise au chapitre 3)
export class AppError extends Error {
  constructor(message, status = 500, details) {
    super(message);
    this.name = 'AppError';
    this.status = status;   // code HTTP : 422, 404, 500…
    this.details = details; // informations en plus (facultatif)
  }
}