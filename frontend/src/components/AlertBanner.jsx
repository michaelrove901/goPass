export function AlertBanner({ type = 'info', message, onClose }) {
  return (
    <div className={`alert alert-${type}`}>
      <span>{message}</span>
      <button type="button" className="ghost-button" onClick={onClose}>
        Cerrar
      </button>
    </div>
  );
}

