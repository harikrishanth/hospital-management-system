import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatDate } from "../../utils/formatters.js";

const DRUGS = [
  { id: "D-01", name: "Amoxicillin 500mg", stock: 420, reorderAt: 100, expiry: "2027-03-01", status: "in stock" },
  { id: "D-02", name: "Amlodipine 5mg", stock: 60, reorderAt: 80, expiry: "2026-11-15", status: "low stock" },
  { id: "D-03", name: "Cetirizine 10mg", stock: 0, reorderAt: 50, expiry: "2026-09-01", status: "out of stock" },
  { id: "D-04", name: "Ibuprofen 400mg", stock: 310, reorderAt: 100, expiry: "2026-08-25", status: "expired" },
  { id: "D-05", name: "Metformin 500mg", stock: 240, reorderAt: 100, expiry: "2027-06-10", status: "in stock" },
];

export default function DrugInventory() {
  const columns = [
    { key: "id", label: "SKU" },
    { key: "name", label: "Drug" },
    { key: "stock", label: "In stock" },
    { key: "expiry", label: "Expiry", render: (row) => formatDate(row.expiry) },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Drug inventory</h1>
          <p>Track stock levels, reorder points, and expiry</p>
        </div>
        <button type="button" className="btn btn-primary">+ Add drug</button>
      </div>
      <DataTable columns={columns} data={DRUGS} />
    </>
  );
}
