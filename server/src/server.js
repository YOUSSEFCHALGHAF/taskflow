// server.js — démarre le serveur
import { createApp } from './app.js';

const PORT = process.env.PORT ?? 3000;
createApp().listen(PORT, () => console.log(`API sur http://localhost:${PORT}/api`));