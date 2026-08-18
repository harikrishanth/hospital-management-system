import { useState } from "react";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import ConfirmDialog from "../../components/common/ConfirmDialog.jsx";

const INITIAL = [
  { id: 1, name: "Marco Silva", type: "Sick leave", dates: "Aug 19 – Aug 21", status: "pending" },
  { id: 2, name: "Dana Wu", type: "Annual leave", dates: "Sep 02 – Sep 06", status: "pending" },
  { id: 3, name: "Ines Bauer", type: "Personal", dates: "Aug 12", status: "approved" },
];

export default function LeaveRequests() {
  const [requests, setRequests] = useState(INITIAL);
  const [confirming, setConfirming] = useState(null); // { id, action }

  function applyDecision() {
    setRequests((prev) => prev.map((r) => (r.id === confirming.id ? { ...r, status: confirming.action === "approve" ? "approved" : "rejected" } : r)));
    setConfirming(null);
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Leave requests</h1>
          <p>Approve or reject staff time-off requests.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Staff</th><th>Type</th><th>Dates</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.type}</td>
                  <td>{r.dates}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td>
                    {r.status === "pending" && (
                      <div style={{ display: "flex", gap: 6 }}>
                        <button type="button" className="btn btn-sm btn-primary" onClick={() => setConfirming({ id: r.id, action: "approve" })}>Approve</button>
                        <button type="button" className="btn btn-sm btn-danger" onClick={() => setConfirming({ id: r.id, action: "reject" })}>Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(confirming)}
        title={confirming?.action === "approve" ? "Approve leave request?" : "Reject leave request?"}
        message="This will notify the staff member of the decision."
        confirmLabel={confirming?.action === "approve" ? "Approve" : "Reject"}
        danger={confirming?.action !== "approve"}
        onConfirm={applyDecision}
        onCancel={() => setConfirming(null)}
      />
    </>
  );
}
