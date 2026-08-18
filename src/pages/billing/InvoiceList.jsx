import { useNavigate } from "react-router-dom";
import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatCurrency, formatDate } from "../../utils/formatters.js";

const INVOICES = [
  { id: "INV-1040", patient: "Maria Gomez", date: "2026-08-10", amount: 320, status: "paid" },
  { id: "INV-1041", patient: "Tom Harris", date: "2026-08-14", amount: 1180, status: "partial" },
  { id: "INV-1042", patient: "Jin Park", date: "2026-08-15", amount: 220, status: "unpaid" },
  { id: "INV-1043", patient: "Alice Novak", date: "2026-08-16", amount: 540, status: "overdue" },
];

export default function InvoiceList() {
  const navigate = useNavigate();

  const columns = [
    { key: "id", label: "Invoice #" },
    { key: "patient", label: "Patient" },
    { key: "date", label: "Date", render: (row) => formatDate(row.date) },
    { key: "amount", label: "Amount", render: (row) => formatCurrency(row.amount) },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Invoices</h1>
          <p>{INVOICES.length} invoices this month</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => navigate("/billing/invoices/new")}>+ New invoice</button>
      </div>
      <DataTable columns={columns} data={INVOICES} />
    </>
  );
}
