import { Link } from "react-router-dom";
import DashboardCard from "../../components/common/DashboardCard.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { formatCurrency, formatDate } from "../../utils/formatters.js";

const UPCOMING = [{ doctor: "Dr. Priya Nair", dept: "Cardiology", date: "2026-08-22T10:30:00" }];
const RECENT_BILLS = [{ id: "INV-1042", amount: 220, status: "unpaid" }];

export default function PatientDashboard() {
  const { user } = useAuth();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Hi {user?.name || "there"} 👋</h1>
          <p>A quick look at your upcoming care and bills.</p>
        </div>
      </div>

      <div className="kpi-grid">
        <DashboardCard label="Upcoming appointments" value={UPCOMING.length} icon="📅" />
        <DashboardCard label="Unpaid bills" value={RECENT_BILLS.length} icon="💳" />
        <DashboardCard label="Active prescriptions" value="2" icon="💊" />
        <DashboardCard label="Reports ready" value="1" icon="🧪" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="card-body">
            <h3>Next appointment</h3>
            {UPCOMING.map((a, i) => (
              <p key={i} style={{ color: "var(--color-text-muted)" }}>
                {a.doctor} · {a.dept} · {formatDate(a.date, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
            ))}
            <Link to="/portal/appointments" className="btn btn-sm">View all</Link>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <h3>Recent bill</h3>
            {RECENT_BILLS.map((b) => (
              <p key={b.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>{b.id} — {formatCurrency(b.amount)}</span>
                <StatusBadge status={b.status} />
              </p>
            ))}
            <Link to="/portal/bills" className="btn btn-sm">Pay now</Link>
          </div>
        </div>
      </div>
    </>
  );
}
