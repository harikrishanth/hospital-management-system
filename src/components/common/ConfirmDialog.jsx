import FormModal from "./FormModal.jsx";

// Delete / irreversible action confirmation.
export default function ConfirmDialog({ open, title = "Are you sure?", message, confirmLabel = "Delete", danger = true, onConfirm, onCancel }) {
  return (
    <FormModal
      open={open}
      title={title}
      onClose={onCancel}
      footer={
        <>
          <button type="button" className="btn" onClick={onCancel}>Cancel</button>
          <button type="button" className={danger ? "btn btn-danger" : "btn btn-primary"} onClick={onConfirm}>
            {confirmLabel}
          </button>
        </>
      }
    >
      <p style={{ margin: 0, color: "var(--color-text-muted)" }}>{message}</p>
    </FormModal>
  );
}
