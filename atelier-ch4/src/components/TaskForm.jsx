// TaskForm.jsx — exercice 04 : formulaire contrôlé avec priorité
import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  function handleSubmit(e) {
    e.preventDefault();                 // pas de rechargement de la page
    if (title.trim() === '') return;    // on refuse un titre vide
    onAdd(title.trim(), priority);      // l'action remonte au parent
    setTitle('');                       // on vide le champ
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nouvelle tâche…"
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="high">Haute</option>
        <option value="medium">Moyenne</option>
        <option value="low">Basse</option>
      </select>
      <button>Ajouter</button>
    </form>
  );
}