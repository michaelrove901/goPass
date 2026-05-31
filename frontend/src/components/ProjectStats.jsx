const statItems = [
  { key: 'total', label: 'Tareas totales' },
  { key: 'todo', label: 'Por hacer' },
  { key: 'inProgress', label: 'En progreso' },
  { key: 'done', label: 'Completadas' },
  { key: 'critical', label: 'Criticas' },
];

export function ProjectStats({ summary }) {
  return (
    <section className="stats-grid">
      {statItems.map((item) => (
        <article key={item.key} className="card stat-card">
          <span className="stat-label">{item.label}</span>
          <strong className="stat-value">{summary[item.key]}</strong>
        </article>
      ))}
    </section>
  );
}

