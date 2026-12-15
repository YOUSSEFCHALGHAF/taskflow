// TaskCard.jsx — exercices 02, 03 et 04 : afficher une tâche, la terminer, la supprimer
const LIBELLES = { high: 'Haute', medium: 'Moyenne', low: 'Basse' };

export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <li className={`task priority-${task.priority} ${task.done ? 'done' : ''}`}>
      <span className="task-title">{task.title}</span>
      <span className="badge">{LIBELLES[task.priority]}</span>
      <button onClick={() => onToggle(task.id)}>
        {task.done ? 'Rouvrir' : 'Terminer'}
      </button>
      <button className="danger" onClick={() => onDelete(task.id)}>
        Supprimer
      </button>
    </li>
  );
}