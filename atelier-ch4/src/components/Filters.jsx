// Filters.jsx — exercice 05 : filtres et recherche
const FILTRES = [
  { value: 'all', label: 'Toutes' },
  { value: 'todo', label: 'À faire' },
  { value: 'done', label: 'Terminées' },
];

export default function Filters({ filter, onFilterChange, search, onSearchChange }) {
  return (
    <div className="filters">
      {FILTRES.map((f) => (
        <button
          key={f.value}
          className={filter === f.value ? 'active' : ''}
          onClick={() => onFilterChange(f.value)}
        >
          {f.label}
        </button>
      ))}
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Rechercher…"
      />
    </div>
  );
}