import { useNotifications } from "../../hooks/useNotifications.js";

// Renders the in-app toast queue driven by NotificationContext.
export default function ToastStack() {
  const { toasts, removeToast } = useNotifications();
  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.variant}`} onClick={() => removeToast(toast.id)}>
          {toast.message}
        </div>
      ))}
    </div>
  );
}
