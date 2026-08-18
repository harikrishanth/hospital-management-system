import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { PORTAL_NAV_ITEMS } from "../utils/permissions.js";

// Simplified layout for patient-facing views under /portal/*.
export default function PortalLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="portal-shell">
      <header className="portal-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <strong>H+ Patient Portal</strong>
          <nav className="portal-nav">
            {PORTAL_NAV_ITEMS.map((item) => (
              <NavLink key={item.key} to={item.path} className={({ isActive }) => (isActive ? "active" : "")}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>{user?.name || user?.email}</span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Log out
          </button>
        </div>
      </header>
      <div className="portal-content">
        <Outlet />
      </div>
    </div>
  );
}
