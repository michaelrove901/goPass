export function ProjectList({ projects, selectedProjectId, onSelect, taskSummaryByProject }) {
  return (
    <div className="card project-sidebar">
      <div className="section-heading">
        <div>
          <h2>Proyectos</h2>
          <p>Explora todos los proyectos y entra al detalle de cada uno.</p>
        </div>
      </div>

      <button
        type="button"
        className={`project-nav-card${selectedProjectId === '' ? ' project-nav-card-active' : ''}`}
        onClick={() => onSelect('')}
      >
        <div>
          <strong>Vista general</strong>
          <p>Resumen global de progreso y carga operativa.</p>
        </div>
      </button>

      <div className="project-nav-grid">
        {projects.map((project) => {
          const summary = taskSummaryByProject[project.id] || {
            total: 0,
            done: 0,
            inProgress: 0,
            todo: 0,
            critical: 0,
            progress: 0,
          };

          return (
            <button
              key={project.id}
              type="button"
              className={`project-nav-card${selectedProjectId === project.id ? ' project-nav-card-active' : ''}`}
              onClick={() => onSelect(project.id)}
            >
              <div className="project-nav-topline">
                <strong>{project.name}</strong>
                <span>{summary.progress}%</span>
              </div>
              <p>{project.owner}</p>
              <div className="project-nav-meta">
                <span>{summary.total} tareas</span>
                <span>{summary.critical} criticas</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

