import { useState } from "react";
import StatusBadge from "../../components/common/StatusBadge.jsx";

const PENDING_RX = [
  { id: "RX-301", patient: "Maria Gomez", drugs: "Cetirizine 10mg x10", doctor: "Dr. Priya Nair", status: "pending" },
  { id: "RX-302", patient: "Ben Ortiz", drugs: "Metformin 500mg x30", doctor: "Dr. Owen Park", status: "pending" },
];

// Dispense screen, linked to incoming prescriptions.
export default function DispenseScreen() {
  const [queue, setQueue] = useState(PENDING_RX);

  function dispense(id) {
    setQueue((prev) => prev.map((rx) => (rx.id === id ? { ...rx, status: "in stock" } : rx)));
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Dispense prescriptions</h1>
          <p>Prescriptions sent from doctors, ready to fulfill.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Rx #</th><th>Patient</th><th>Items</th><th>Prescribed by</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {queue.map((rx) => (
                <tr key={rx.id}>
                  <td>{rx.id}</td>
                  <td>{rx.patient}</td>
                  <td>{rx.drugs}</td>
                  <td>{rx.doctor}</td>
                  <td><StatusBadge status={rx.status === "in stock" ? "completed" : rx.status} /></td>
                  <td>{rx.status === "pending" && <button type="button" className="btn btn-sm btn-primary" onClick={() => dispense(rx.id)}>Dispense</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
