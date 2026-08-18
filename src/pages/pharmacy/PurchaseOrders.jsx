import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatCurrency, formatDate } from "../../utils/formatters.js";

const ORDERS = [
  { id: "PO-9001", supplier: "MedSupply Co.", items: 12, total: 4200, placed: "2026-08-01", status: "ordered" },
  { id: "PO-9002", supplier: "PharmaDirect", items: 5, total: 980, placed: "2026-08-10", status: "processing" },
  { id: "PO-9003", supplier: "MedSupply Co.", items: 20, total: 7600, placed: "2026-07-20", status: "completed" },
];

export default function PurchaseOrders() {
  const columns = [
    { key: "id", label: "PO #" },
    { key: "supplier", label: "Supplier" },
    { key: "items", label: "Items" },
    { key: "total", label: "Total", render: (row) => formatCurrency(row.total) },
    { key: "placed", label: "Placed", render: (row) => formatDate(row.placed) },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Purchase orders</h1>
          <p>Restocking orders sent to suppliers</p>
        </div>
        <button type="button" className="btn btn-primary">+ New purchase order</button>
      </div>
      <DataTable columns={columns} data={ORDERS} />
    </>
  );
}
