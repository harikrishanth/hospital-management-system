import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatCurrency, formatDate } from "../../utils/formatters.js";

const CLAIMS = [
  { id: "CLM-501", patient: "Tom Harris", insurer: "BlueCare Gold", amount: 1180, submitted: "2026-08-14", status: "processing" },
  { id: "CLM-502", patient: "Alice Novak", insurer: "MedFirst PPO", amount: 540, submitted: "2026-08-10", status: "approved" },
  { id: "CLM-503", patient: "Grace Kim", insurer: "BlueCare Gold", amount: 320, submitted: "2026-08-05", status: "rejected" },
];

export default function InsuranceClaims() {
  const columns = [
    { key: "id", label: "Claim #" },
    { key: "patient", label: "Patient" },
    { key: "insurer", label: "Insurer" },
    { key: "amount", label: "Amount", render: (row) => formatCurrency(row.amount) },
    { key: "submitted", label: "Submitted", render: (row) => formatDate(row.submitted) },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Insurance claims</h1>
          <p>Track submission and approval status</p>
        </div>
      </div>
      <DataTable columns={columns} data={CLAIMS} />
    </>
  );
}
