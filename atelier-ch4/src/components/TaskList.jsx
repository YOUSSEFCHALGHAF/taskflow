// TaskList.jsx — exercice 02 : afficher la liste avec map() et key
import TaskCard from './TaskCard.jsx';

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty">Aucune tâche.</p>;   // cas vide traité en premier
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}