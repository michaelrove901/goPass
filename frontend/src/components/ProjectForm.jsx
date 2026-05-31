import { useState } from 'react';
import { FormField } from './FormField.jsx';

const initialState = {
  name: '',
  description: '',
  owner: '',
};

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 3) errors.name = 'Ingresa un nombre valido';
  if (values.description.trim().length < 10) errors.description = 'Describe mejor el proyecto';
  if (values.owner.trim().length < 3) errors.owner = 'Ingresa un responsable valido';

  return errors;
}

export function ProjectForm({ onSubmit, loading }) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});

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
    setValues(initialState);
    setErrors({});
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h2>Crear proyecto</h2>

      <FormField id="name" label="Nombre" error={errors.name}>
        <input id="name" name="name" value={values.name} onChange={handleChange} />
      </FormField>

      <FormField id="description" label="Descripcion" error={errors.description}>
        <textarea id="description" name="description" rows="4" value={values.description} onChange={handleChange} />
      </FormField>

      <FormField id="owner" label="Responsable" error={errors.owner}>
        <input id="owner" name="owner" value={values.owner} onChange={handleChange} />
      </FormField>

      <button type="submit" className="primary-button" disabled={loading}>
        {loading ? 'Guardando...' : 'Guardar proyecto'}
      </button>
    </form>
  );
}
