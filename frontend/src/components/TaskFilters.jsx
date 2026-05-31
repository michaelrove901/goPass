export function TaskFilters({ filters, onChange, onReset, selectedProject }) {
  return (
    <div className="card filter-panel">
      <div className="section-heading">
        <div>
          <h2>Vista de tareas</h2>
          <p>
            {selectedProject
              ? `Filtra y revisa el trabajo del proyecto ${selectedProject.name}.`
              : 'Selecciona un proyecto para enfocar las tareas o revisa el panorama general.'}
          </p>
        </div>
        <button type="button" className="ghost-button" onClick={onReset}>
          Limpiar filtros
        </button>
      </div>

      <div className="filter-grid">
        <label className="field">
          <span>Estado</span>
          <select value={filters.status} onChange={(evt) => onChange({ ...filters, status: evt.target.value })}>
            <option value="">Todos</option>
            <option value="TODO">Por hacer</option>
            <option value="IN_PROGRESS">En progreso</option>
            <option value="DONE">Hecha</option>
          </select>
        </label>

        <label className="field">
          <span>Prioridad</span>
          <select value={filters.priority} onChange={(evt) => onChange({ ...filters, priority: evt.target.value })}>
            <option value="">Todas</option>
            <option value="LOW">Baja</option>
            <option value="MEDIUM">Media</option>
            <option value="HIGH">Alta</option>
            <option value="CRITICAL">Critica</option>
          </select>
        </label>
      </div>
    </div>
  );
}

