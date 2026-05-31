export function ProjectOverview({ selectedProject, portfolioSummary, projectSummary }) {
  if (!selectedProject) {
    return (
      <section className="hero card overview-card">
        <p className="eyebrow">Senior Full Stack Challenge</p>
        <h1>Tablero de proyectos y tareas</h1>
        <p>
          Visualiza el estado general de todos los proyectos, detecta carga critica y entra al detalle cuando
          necesites gestionar tareas concretas.
        </p>

        <div className="overview-progress">
          <div>
            <span className="overview-label">Progreso global</span>
            <strong>{portfolioSummary.progress}%</strong>
          </div>
          <div className="progress-bar">
            <span style={{ width: `${portfolioSummary.progress}%` }} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero card overview-card">
      <p className="eyebrow">Proyecto seleccionado</p>
      <h1>{selectedProject.name}</h1>
      <p>{selectedProject.description}</p>

      <div className="overview-meta">
        <span>Responsable: {selectedProject.owner}</span>
        <span>{projectSummary.total} tareas</span>
        <span>{projectSummary.done} completadas</span>
      </div>

      <div className="overview-progress">
        <div>
          <span className="overview-label">Progreso del proyecto</span>
          <strong>{projectSummary.progress}%</strong>
        </div>
        <div className="progress-bar">
          <span style={{ width: `${projectSummary.progress}%` }} />
        </div>
      </div>
    </section>
  );
}

