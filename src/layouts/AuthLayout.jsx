import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <span className="mark" style={{ width: 34, height: 34, borderRadius: 8, background: "var(--color-primary)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>H+</span>
          <strong style={{ fontSize: 16 }}>Hospital Management System</strong>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
