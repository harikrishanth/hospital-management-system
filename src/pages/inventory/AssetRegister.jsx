import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatDate } from "../../utils/formatters.js";

const ASSETS = [
  { id: "AST-01", name: "MRI Scanner — GE Signa", dept: "Radiology", purchased: "2022-04-10", status: "active" },
  { id: "AST-02", name: "Ventilator — Puritan Bennett", dept: "ICU", purchased: "2023-01-15", status: "active" },
  { id: "AST-03", name: "Autoclave — Tuttnauer", dept: "Sterilization", purchased: "2020-09-02", status: "pending" },
  { id: "AST-04", name: "Ultrasound — Philips Lumify", dept: "OPD", purchased: "2021-11-20", status: "active" },
];

export default function AssetRegister() {
  const columns = [
    { key: "id", label: "Asset ID" },
    { key: "name", label: "Asset" },
    { key: "dept", label: "Department" },
    { key: "purchased", label: "Purchased", render: (row) => formatDate(row.purchased) },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Asset register</h1>
          <p>Equipment and fixed assets across departments</p>
        </div>
        <button type="button" className="btn btn-primary">+ Register asset</button>
      </div>
      <DataTable columns={columns} data={ASSETS} />
    </>
  );
}
