import { useEffect, useMemo, useState } from 'react';
import { FormField } from './FormField.jsx';

function getInitialState(selectedProjectId = '') {
  return {
    projectId: selectedProjectId,
    title: '',
    description: '',
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: '',
  };
}

function validate(values) {
  const errors = {};

  if (!values.projectId) errors.projectId = 'Selecciona un proyecto';
  if (values.title.trim().length < 3) errors.title = 'Ingresa un titulo valido';
  if (values.description.trim().length < 5) errors.description = 'Describe mejor la tarea';

  return errors;
}

export function TaskForm({ projects, selectedProjectId, onSubmit, loading }) {
  const [values, setValues] = useState(getInitialState(selectedProjectId));
  const [errors, setErrors] = useState({});
  const projectOptions = useMemo(() => projects ?? [], [projects]);

  useEffect(() => {
    setValues((current) => ({
      ...current,
      projectId: selectedProjectId || current.projectId,
    }));
  }, [selectedProjectId]);

  function handleChange(evt) {
    const { name, value } = evt.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(evt) {
    evt.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    await onSubmit(values);
    setValues(getInitialState(selectedProjectId));
    setErrors({});
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <div className="section-heading">
        <div>
          <h2>Nueva tarea</h2>
          <p>Crea trabajo nuevo dentro del proyecto seleccionado o cambia de proyecto si lo necesitas.</p>
        </div>
      </div>

      <FormField id="projectId" label="Proyecto" error={errors.projectId}>
        <select id="projectId" name="projectId" value={values.projectId} onChange={handleChange}>
          <option value="">Selecciona un proyecto</option>
          {projectOptions.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="title" label="Titulo" error={errors.title}>
        <input id="title" name="title" value={values.title} onChange={handleChange} />
      </FormField>

      <FormField id="description" label="Descripcion" error={errors.description}>
        <textarea id="description" name="description" rows="4" value={values.description} onChange={handleChange} />
      </FormField>

      <div className="form-split">
        <FormField id="status" label="Estado">
          <select id="status" name="status" value={values.status} onChange={handleChange}>
            <option value="TODO">Por hacer</option>
            <option value="IN_PROGRESS">En progreso</option>
            <option value="DONE">Hecha</option>
          </select>
        </FormField>

        <FormField id="priority" label="Prioridad">
          <select id="priority" name="priority" value={values.priority} onChange={handleChange}>
            <option value="LOW">Baja</option>
            <option value="MEDIUM">Media</option>
            <option value="HIGH">Alta</option>
            <option value="CRITICAL">Critica</option>
          </select>
        </FormField>
      </div>

      <FormField id="dueDate" label="Fecha limite">
        <input id="dueDate" name="dueDate" type="date" value={values.dueDate} onChange={handleChange} />
      </FormField>

      <button type="submit" className="primary-button" disabled={loading}>
        {loading ? 'Guardando...' : 'Guardar tarea'}
      </button>
    </form>
  );
}

