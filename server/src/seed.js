// seed.js — remplit la base avec 2 projets et 6 tâches (npm run seed)
import mongoose from 'mongoose';
import { checkEnv, env } from './config/env.js';
import { connectDB } from './config/db.js';
import { Project } from './models/Project.js';
import { Task } from './models/Task.js';

try {
  checkEnv();
  await connectDB(env.mongoUri);

  // 1) Vider les collections
  await Promise.all([Task.deleteMany({}), Project.deleteMany({})]);

  // 2) Créer 2 projets
  const [site, mobile] = await Project.create([
    { name: 'Refonte du site', description: 'Nouveau site vitrine', deadline: '2026-12-21' },
    { name: 'Application mobile', description: 'Version Android et iOS', deadline: '2027-02-15' },
  ]);

  // 3) Créer 6 tâches (3 par projet)
  await Task.insertMany([
    { title: "Maquetter l'accueil", project: site._id, status: 'done', priority: 'high' },
    { title: 'Intégrer le header', project: site._id, status: 'doing' },
    { title: 'Optimiser les images', project: site._id, priority: 'low', dueDate: '2026-12-01' },
    { title: 'Choisir le framework', project: mobile._id, status: 'done' },
    { title: 'Écran de connexion', project: mobile._id, status: 'doing', priority: 'high' },
    { title: 'Notifications push', project: mobile._id, dueDate: '2027-01-30' },
  ]);

  console.log('✅ Seed terminé : 2 projets, 6 tâches');
  console.log(`   projectId (Refonte du site)    = ${site.id}`);
  console.log(`   projectId (Application mobile) = ${mobile.id}`);
} catch (err) {
  console.error('❌ Seed impossible :', err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}