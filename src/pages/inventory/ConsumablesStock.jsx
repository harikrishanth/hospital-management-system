import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";

const CONSUMABLES = [
  { id: "C-01", name: "Surgical gloves (box)", stock: 480, status: "in stock" },
  { id: "C-02", name: "IV cannulas", stock: 60, status: "low stock" },
  { id: "C-03", name: "Syringes 10ml", stock: 0, status: "out of stock" },
  { id: "C-04", name: "Gauze rolls", stock: 220, status: "in stock" },
];

export default function ConsumablesStock() {
  const columns = [
    { key: "id", label: "SKU" },
    { key: "name", label: "Item" },
    { key: "stock", label: "In stock" },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Consumables stock</h1>
          <p>Non-drug supplies used across departments</p>
        </div>
        <button type="button" className="btn btn-primary">+ Log stock intake</button>
      </div>
      <DataTable columns={columns} data={CONSUMABLES} />
    </>
  );
}
