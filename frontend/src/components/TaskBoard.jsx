const STATUS_COLUMNS = [
  { key: 'TODO', label: 'Por hacer' },
  { key: 'IN_PROGRESS', label: 'En progreso' },
  { key: 'DONE', label: 'Completadas' },
];

const NEXT_STATUS = {
  TODO: 'IN_PROGRESS',
  IN_PROGRESS: 'DONE',
  DONE: 'TODO',
};

const STATUS_LABELS = {
  TODO: 'Por hacer',
  IN_PROGRESS: 'En progreso',
  DONE: 'Hecha',
};

function groupTasks(tasks) {
  return STATUS_COLUMNS.reduce((acc, column) => {
    acc[column.key] = tasks.filter((task) => task.status === column.key);
    return acc;
  }, {});
}

export function TaskBoard({ tasks, onAdvanceStatus, statusLoadingId }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No hay tareas para esta vista</h3>
        <p>Crea una tarea nueva o cambia los filtros para ver mas resultados.</p>
      </div>
    );
  }

  const groupedTasks = groupTasks(tasks);

  return (
    <section className="board-layout">
      {STATUS_COLUMNS.map((column) => (
        <div key={column.key} className="board-column card">
          <div className="board-column-header">
            <h3>{column.label}</h3>
            <span>{groupedTasks[column.key].length}</span>
          </div>

          <div className="board-column-body">
            {groupedTasks[column.key].map((task) => (
              <article key={task.id} className="task-card">
                <div className="task-topline">
                  <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
                  <span className="muted">{task.projectName}</span>
                </div>

                <h3>{task.title}</h3>
                <p>{task.description}</p>

                <div className="task-meta">
                  <span>Fecha limite: {task.dueDate || 'Sin fecha'}</span>
                  <span>Estado: {STATUS_LABELS[task.status]}</span>
                </div>

                <button
                  type="button"
                  className="ghost-button"
                  disabled={statusLoadingId === task.id}
                  onClick={() => onAdvanceStatus(task.id, NEXT_STATUS[task.status])}
                >
                  {statusLoadingId === task.id ? 'Actualizando...' : `Mover a ${STATUS_LABELS[NEXT_STATUS[task.status]]}`}
                </button>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

