import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { useNotifications } from "../../hooks/useNotifications.js";
import { initials } from "../../utils/formatters.js";
import { roleLabel } from "../../utils/permissions.js";

export default function Topbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onToggleSidebar} aria-label="Toggle sidebar">☰</button>
        <div className="topbar-search">
          <span>🔍</span>
          <input type="text" placeholder="Search patients, appointments, invoices…" />
        </div>
      </div>
      <div className="topbar-actions">
        <div className="branch-switcher">
          <select defaultValue={user?.branch || "Central Campus"}>
            <option>Central Campus</option>
            <option>North Wing</option>
            <option>Riverside Clinic</option>
          </select>
        </div>
        <button type="button" className="bell-btn" onClick={() => navigate("/notifications")} aria-label="Notifications">
          🔔
          {unreadCount > 0 && <span className="bell-dot" />}
        </button>
        <div className="profile-menu">
          <button type="button" className="profile-trigger" onClick={() => setMenuOpen((o) => !o)}>
            <span className="avatar">{initials(user?.name || user?.email || "U")}</span>
            <span style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{user?.name || user?.email}</div>
              <div style={{ fontSize: 11, color: "var(--color-text-muted)" }}>{roleLabel(user?.role)}</div>
            </span>
          </button>
          {menuOpen && (
            <div className="profile-dropdown" onMouseLeave={() => setMenuOpen(false)}>
              <button type="button" onClick={() => navigate("/settings/notifications")}>Notification settings</button>
              <button type="button" onClick={() => navigate("/portal/me")}>My profile</button>
              <button type="button" onClick={logout}>Log out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
