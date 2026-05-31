export function FormField({ id, label, error, children }) {
  return (
    <label htmlFor={id} className="field">
      <span>{label}</span>
      {children}
      {error ? <small className="field-error">{error}</small> : null}
    </label>
  );
}

