export function TaskTable({ tasks }) {
  if (tasks.length === 0) {
    return null;
  }

  return (
    <section className="card task-table-card">
      <div className="section-heading">
        <div>
          <h2>Listado de tareas</h2>
          <p>Vista detallada para revisar prioridad, estado y vencimiento.</p>
        </div>
      </div>

      <div className="task-table-wrap">
        <table className="task-table">
          <thead>
            <tr>
              <th>Tarea</th>
              <th>Proyecto</th>
              <th>Estado</th>
              <th>Prioridad</th>
              <th>Vencimiento</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>
                  <strong>{task.title}</strong>
                  <p>{task.description}</p>
                </td>
                <td>{task.projectName}</td>
                <td>{task.status}</td>
                <td>{task.priority}</td>
                <td>{task.dueDate || 'Sin fecha'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
