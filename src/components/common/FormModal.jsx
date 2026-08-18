// Generic create/edit modal wrapper. Pass `footer` for custom actions, or
// `onSubmit` to get a default Cancel/Save footer.
export default function FormModal({ open, title, onClose, children, footer, onSubmit, submitLabel = "Save" }) {
  if (!open) return null;

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose?.();
  }

  return (
    <div className="modal-overlay" onMouseDown={handleBackdropClick}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-footer">
          {footer || (
            <>
              <button type="button" className="btn" onClick={onClose}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={onSubmit}>{submitLabel}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
