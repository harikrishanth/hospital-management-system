import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatDateTime } from "../../utils/formatters.js";

const LOGS = [
  { id: 1, actor: "Ava Reyes", action: "Updated role permissions", target: "Role: frontdesk", at: "2026-08-17T14:22:00", result: "completed" },
  { id: 2, actor: "Dr. Priya Nair", action: "Prescribed medication", target: "Patient P-1001", at: "2026-08-17T11:05:00", result: "completed" },
  { id: 3, actor: "System", action: "Failed login attempt", target: "billing@hms.dev", at: "2026-08-17T09:41:00", result: "rejected" },
  { id: 4, actor: "Nadia Rossi", action: "Ran payroll", target: "August 2026 cycle", at: "2026-08-16T17:00:00", result: "completed" },
];

export default function AuditLogViewer() {
  const columns = [
    { key: "at", label: "Timestamp", render: (row) => formatDateTime(row.at) },
    { key: "actor", label: "Actor" },
    { key: "action", label: "Action" },
    { key: "target", label: "Target" },
    { key: "result", label: "Result", render: (row) => <StatusBadge status={row.result} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Audit log</h1>
          <p>Searchable history of system and user actions</p>
        </div>
      </div>
      <DataTable columns={columns} data={LOGS} searchPlaceholder="Search by actor, action, or target…" />
    </>
  );
}
