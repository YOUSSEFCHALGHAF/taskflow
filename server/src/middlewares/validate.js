// middlewares/validate.js — vérifie params, query et body avec Zod
import { AppError } from '../utils/AppError.js';

export const validate = (schemas) => (req, _res, next) => {
  const details = [];

  for (const part of ['params', 'query', 'body']) {
    if (!schemas[part]) continue;
    const r = schemas[part].safeParse(req[part] ?? {});
    if (r.success) {
      // Données nettoyées (champs inconnus retirés). defineProperty car
      // req.query est en lecture seule dans Express 5.
      Object.defineProperty(req, part, { value: r.data, writable: true, enumerable: true });
    } else {
      r.error.issues.forEach((i) =>
        details.push({ field: [part, ...i.path].join('.'), message: i.message }));
    }
  }

  if (details.length) return next(new AppError('Données invalides', 422, details));
  next();
};