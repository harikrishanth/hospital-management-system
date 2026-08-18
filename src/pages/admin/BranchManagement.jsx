import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";

const BRANCHES = [
  { id: "B-01", name: "Central Campus", city: "Springfield", beds: 180, status: "active" },
  { id: "B-02", name: "North Wing", city: "Shelbyville", beds: 64, status: "active" },
  { id: "B-03", name: "Riverside Clinic", city: "Capital City", beds: 20, status: "pending" },
];

export default function BranchManagement() {
  const columns = [
    { key: "id", label: "Branch ID" },
    { key: "name", label: "Branch" },
    { key: "city", label: "City" },
    { key: "beds", label: "Beds" },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Branch management</h1>
          <p>{BRANCHES.length} branches</p>
        </div>
        <button type="button" className="btn btn-primary">+ Add branch</button>
      </div>
      <DataTable columns={columns} data={BRANCHES} searchable={false} />
    </>
  );
}
