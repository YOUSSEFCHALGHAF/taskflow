// config/env.js — toute la configuration lue au même endroit
export const env = {
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  mongoUri: process.env.MONGODB_URI,
};

// Échouer vite si une variable obligatoire manque (JWT_SECRET s'ajoutera au chapitre 5)
export function checkEnv() {
  const manquantes = ['MONGODB_URI'].filter((cle) => !process.env[cle]);
  if (manquantes.length) {
    throw new Error(`Variables manquantes dans .env : ${manquantes.join(', ')}`);
  }
}