// Header.jsx — exercice 01 : premier composant avec des props
export default function Header({ title, remaining, total }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <p>
        {remaining === 0
          ? 'Tout est terminé 🎉'
          : `${remaining} tâche(s) restante(s) sur ${total}`}
      </p>
    </header>
  );
}