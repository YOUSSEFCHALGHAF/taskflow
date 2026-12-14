// api.js — importer des todos depuis jsonplaceholder avec fetch
import { AppError } from './errors.js';

const API = 'https://jsonplaceholder.typicode.com';

export async function recupererTodos(limite = 5) {
  let res;
  try {
    res = await fetch(`${API}/todos?_limit=${limite}`, {
      signal: AbortSignal.timeout(5000), // abandonne après 5 s
    });
  } catch (err) {
    // fetch ne rejette QUE pour une erreur réseau (pas d'Internet, DNS, timeout)
    throw new AppError('API injoignable (réseau ou délai dépassé)', 503, { cause: err.message });
  }
  // Piège n°1 du cours : fetch ne rejette PAS sur 404/500 → on vérifie res.ok
  if (!res.ok) throw new AppError(`Erreur HTTP ${res.status}`, res.status);

  const todos = await res.json(); // res.json() est aussi asynchrone
  // On convertit le format de l'API { title, completed } vers le format TaskFlow
  return todos.map(({ title, completed }) => ({ title, status: completed ? 'done' : 'todo' }));
}