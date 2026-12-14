// index.js — petite interface en ligne de commande
import { AppError } from './errors.js';
import {
  ajouterTache, listerTaches, filtrerParStatut, changerStatut, progression, statistiques,
} from './tasks.js';
import { chargerTaches, sauvegarderTaches } from './storage.js';
import { recupererTodos } from './api.js';

// node src/index.js ajouter "Titre" doing → commande = 'ajouter', args = ['Titre', 'doing']
const [commande = 'aide', ...args] = process.argv.slice(2);

async function main() {
  let tasks = await chargerTaches();

  switch (commande) {
    case 'ajouter': {
      const [titre, status] = args;
      tasks = ajouterTache(tasks, titre, status);
      await sauvegarderTaches(tasks);
      console.log(`✅ Tâche ajoutée : ${tasks.at(-1).title}`);
      break;
    }
    case 'lister': {
      const [status] = args;
      const liste = status ? filtrerParStatut(tasks, status) : tasks;
      console.log(liste.length ? listerTaches(liste).join('\n') : '(aucune tâche)');
      break;
    }
    case 'statut': {
      const [id, status] = args;
      tasks = changerStatut(tasks, Number(id), status);
      await sauvegarderTaches(tasks);
      console.log(`✅ Tâche #${id} → ${status}`);
      break;
    }
    case 'stats': {
      console.log('Par statut :', statistiques(tasks));
      console.log(`Progression : ${progression(tasks)} %`);
      break;
    }
    case 'importer': {
      const todos = await recupererTodos(5);
      for (const { title, status } of todos) tasks = ajouterTache(tasks, title, status);
      await sauvegarderTaches(tasks);
      console.log(`✅ ${todos.length} tâches importées depuis jsonplaceholder`);
      break;
    }
    default:
      console.log(`Commandes :
  node src/index.js ajouter "<titre>" [todo|doing|done]
  node src/index.js lister [todo|doing|done]
  node src/index.js statut <id> <todo|doing|done>
  node src/index.js stats
  node src/index.js importer`);
  }
}

// Gestion centralisée des erreurs (await au niveau supérieur, permis en ES Modules)
try {
  await main();
} catch (err) {
  if (err instanceof AppError) {
    console.error(`❌ [${err.status}] ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err; // erreur inattendue : on la laisse remonter
  }
}