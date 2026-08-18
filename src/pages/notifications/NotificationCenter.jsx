import { useNotifications } from "../../hooks/useNotifications.js";
import EmptyState from "../../components/common/EmptyState.jsx";
import { timeAgo } from "../../utils/formatters.js";

export default function NotificationCenter() {
  const { notifications, markRead, markAllRead } = useNotifications();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Notifications</h1>
          <p>{notifications.filter((n) => !n.read).length} unread</p>
        </div>
        <button type="button" className="btn" onClick={markAllRead}>Mark all as read</button>
      </div>

      {notifications.length === 0 ? (
        <EmptyState icon="🔔" title="You're all caught up" message="New notifications will appear here." />
      ) : (
        <div className="card">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markRead(n.id)}
              style={{
                display: "flex", justifyContent: "space-between", gap: 12, padding: "14px 20px",
                borderBottom: "1px solid var(--color-border)", cursor: "pointer",
                background: n.read ? "transparent" : "var(--color-primary-soft)",
              }}
            >
              <div>
                <strong>{n.title}</strong>
                <p style={{ margin: "4px 0 0", color: "var(--color-text-muted)", fontSize: 13 }}>{n.body}</p>
              </div>
              <span style={{ fontSize: 12, color: "var(--color-text-muted)", whiteSpace: "nowrap" }}>{timeAgo(n.createdAt)}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
