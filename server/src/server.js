// server.js — d'abord la base, ensuite le serveur
import { checkEnv, env } from './config/env.js';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';

try {
  checkEnv();
  await connectDB(env.mongoUri);
  createApp().listen(env.port, () => console.log(`API sur http://localhost:${env.port}/api`));
} catch (err) {
  console.error('Démarrage impossible :', err.message);
  process.exit(1);
}