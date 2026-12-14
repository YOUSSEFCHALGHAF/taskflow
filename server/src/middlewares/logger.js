// middlewares/logger.js — méthode, URL, statut, durée de chaque requête
export function logger(req, res, next) {
  const debut = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - debut} ms`);
  });
  next(); // sans next(), la requête resterait bloquée
}