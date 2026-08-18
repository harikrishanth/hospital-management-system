import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatDate } from "../../utils/formatters.js";

const APPOINTMENTS = [
  { id: 1, doctor: "Dr. Priya Nair", dept: "Cardiology", date: "2026-08-22T10:30:00", status: "confirmed" },
  { id: 2, doctor: "Dr. Owen Park", dept: "Orthopedics", date: "2026-07-30T09:00:00", status: "completed" },
];

export default function MyAppointments() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>My appointments</h1>
          <p>Manage your upcoming and past visits.</p>
        </div>
        <button type="button" className="btn btn-primary">+ Request appointment</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Doctor</th><th>Department</th><th>Date</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {APPOINTMENTS.map((a) => (
                <tr key={a.id}>
                  <td>{a.doctor}</td>
                  <td>{a.dept}</td>
                  <td>{formatDate(a.date, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td>{a.status === "confirmed" && <button type="button" className="btn btn-sm">Reschedule</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
