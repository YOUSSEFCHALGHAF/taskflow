// smoke.js — rejoue tout le scénario de l'API et vérifie chaque code de statut
// Usage : serveur lancé (npm run dev) puis, dans un 2e terminal : npm run smoke
const API = process.env.API_URL ?? 'http://localhost:3000/api';
let ok = 0;
let ko = 0;

async function appel(methode, chemin, attendu, corps) {
  const res = await fetch(API + chemin, {
    method: methode,
    headers: corps ? { 'Content-Type': 'application/json' } : {},
    body: corps ? JSON.stringify(corps) : undefined,
  });
  const data = res.status === 204 ? null : await res.json();
  const bon = res.status === attendu;
  bon ? ok++ : ko++;
  console.log(`${bon ? '✅' : '❌'} ${methode.padEnd(6)} ${chemin.padEnd(48)} ${res.status} (attendu ${attendu})`);
  if (!bon) console.log('   →', JSON.stringify(data));
  return data;
}

await appel('GET', '/health', 200);
const projet = await appel('POST', '/projects', 201, { name: 'Projet smoke', deadline: '2027-01-01' });
await appel('POST', '/projects', 422, { name: 'ab' });
await appel('GET', '/projects?q=smoke', 200);
await appel('GET', `/projects/${projet._id}`, 200);
await appel('GET', '/projects/123', 422);
await appel('GET', '/projects/000000000000000000000000', 404);
await appel('PATCH', `/projects/${projet._id}`, 200, { status: 'archived' });

const tache = await appel('POST', `/projects/${projet._id}/tasks`, 201, { title: 'Tâche smoke', priority: 'high' });
await appel('POST', `/projects/${projet._id}/tasks`, 422, { title: 'ab', status: 'fini' });
await appel('GET', `/projects/${projet._id}/tasks?status=todo`, 200);
await appel('PATCH', `/tasks/${tache._id}`, 200, { status: 'done' });
await appel('GET', `/tasks/${tache._id}`, 200);
await appel('DELETE', `/tasks/${tache._id}`, 204);
await appel('GET', `/tasks/${tache._id}`, 404);
await appel('DELETE', `/projects/${projet._id}`, 204);
await appel('GET', '/inconnu', 404);

console.log(`\n${ok} réussis, ${ko} échoués`);
process.exitCode = ko ? 1 : 0;