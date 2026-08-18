import { Link } from "react-router-dom";
import DashboardCard from "../../components/common/DashboardCard.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { useAuth } from "../../hooks/useAuth.js";

const QUEUE = [
  { token: "A-12", patient: "Maria Gomez", time: "09:30", status: "waiting" },
  { token: "A-13", patient: "Tom Harris", time: "09:45", status: "waiting" },
  { token: "A-14", patient: "Jin Park", time: "10:00", status: "confirmed" },
];

const PENDING_REPORTS = [
  { patient: "Alice Novak", test: "CBC", status: "processing" },
  { patient: "Ben Ortiz", test: "Chest X-Ray", status: "reported" },
];

export default function DoctorDashboard() {
  const { user } = useAuth();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Good morning, {user?.name || "Doctor"}</h1>
          <p>Your queue and pending reports for today.</p>
        </div>
        <Link to="/appointments/queue" className="btn btn-primary">Open queue board</Link>
      </div>

      <div className="kpi-grid">
        <DashboardCard label="Patients in queue" value={QUEUE.length} icon="🧑‍🤝‍🧑" />
        <DashboardCard label="Appointments today" value="14" icon="📅" />
        <DashboardCard label="Pending reports" value={PENDING_REPORTS.length} icon="🧪" />
        <DashboardCard label="Admitted (my patients)" value="6" icon="🛏️" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="card-body">
            <h3>Today's queue</h3>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Token</th><th>Patient</th><th>Time</th><th>Status</th></tr></thead>
              <tbody>
                {QUEUE.map((q) => (
                  <tr key={q.token}><td>{q.token}</td><td>{q.patient}</td><td>{q.time}</td><td><StatusBadge status={q.status} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <h3>Pending reports</h3>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Patient</th><th>Test</th><th>Status</th></tr></thead>
              <tbody>
                {PENDING_REPORTS.map((r, i) => (
                  <tr key={i}><td>{r.patient}</td><td>{r.test}</td><td><StatusBadge status={r.status} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
