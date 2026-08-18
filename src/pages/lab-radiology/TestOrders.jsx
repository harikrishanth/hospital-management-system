import { useNavigate } from "react-router-dom";
import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatDate } from "../../utils/formatters.js";

const ORDERS = [
  { id: "LO-701", patient: "Maria Gomez", test: "CBC", doctor: "Dr. Priya Nair", ordered: "2026-08-16", status: "ordered" },
  { id: "LO-702", patient: "Tom Harris", test: "Chest X-Ray", doctor: "Dr. Owen Park", ordered: "2026-08-15", status: "processing" },
  { id: "LO-703", patient: "Alice Novak", test: "Lipid panel", doctor: "Dr. Priya Nair", ordered: "2026-08-14", status: "reported" },
];

export default function TestOrders() {
  const navigate = useNavigate();

  const columns = [
    { key: "id", label: "Order #" },
    { key: "patient", label: "Patient" },
    { key: "test", label: "Test" },
    { key: "doctor", label: "Ordered by" },
    { key: "ordered", label: "Ordered", render: (row) => formatDate(row.ordered) },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Test orders</h1>
          <p>Lab & radiology orders across all departments</p>
        </div>
        <button type="button" className="btn btn-primary">+ New test order</button>
      </div>
      <DataTable columns={columns} data={ORDERS} onRowClick={(row) => navigate(`/lab/${row.id}/report`)} />
    </>
  );
}
