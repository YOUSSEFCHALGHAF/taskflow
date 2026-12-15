// App.jsx — garde le state et relie tous les composants
import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import Filters from './components/Filters.jsx';
import TaskList from './components/TaskList.jsx';

export default function App() {
  // ---------- State ----------
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  // ---------- Exercice 06 : charger tasks.json au démarrage ----------
  useEffect(() => {
    fetch('/tasks.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`); // fetch ne rejette pas sur 404
        return res.json();
      })
      .then((data) => setTasks(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []); // [] : une seule fois, au premier affichage

  // ---------- Actions (mises à jour immuables) ----------
  function addTask(title, priority) {
    const newTask = { id: Date.now(), title, priority, done: false };
    setTasks([newTask, ...tasks]);
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  // ---------- Exercice 05 : valeurs calculées (pas de state en plus) ----------
  const remaining = tasks.filter((t) => !t.done).length;
  const visibleTasks = tasks
    .filter((t) => (filter === 'todo' ? !t.done : filter === 'done' ? t.done : true))
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  // ---------- Affichage ----------
  if (loading) return <p className="container">Chargement…</p>;
  if (error) return <p className="container error">Impossible de charger : {error}</p>;

  return (
    <main className="container">
      <Header title="Mes tâches" remaining={remaining} total={tasks.length} />
      <TaskForm onAdd={addTask} />
      <Filters filter={filter} onFilterChange={setFilter} search={search} onSearchChange={setSearch} />
      <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
    </main>
  );
}