import DashboardCard from "../../components/common/DashboardCard.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { roleLabel } from "../../utils/permissions.js";

// Fallback dashboard home for roles without a bespoke layout
// (frontdesk, pharmacist, labtech, billing, hr).
export default function GenericDashboard() {
  const { user, role } = useAuth();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Welcome, {user?.name || roleLabel(role)}</h1>
          <p>{roleLabel(role)} overview for {user?.branch || "your branch"}.</p>
        </div>
      </div>
      <div className="kpi-grid">
        <DashboardCard label="Tasks due today" value="5" icon="✅" />
        <DashboardCard label="Open items" value="3" icon="📌" />
        <DashboardCard label="Unread notifications" value="2" icon="🔔" />
      </div>
      <div className="card">
        <div className="card-body">
          <h3>Use the sidebar to get started</h3>
          <p style={{ color: "var(--color-text-muted)" }}>
            Your role has access to the modules listed on the left. This home screen will surface
            role-specific KPIs as those modules go live.
          </p>
        </div>
      </div>
    </>
  );
}
