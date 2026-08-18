import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";

const MOCK_STAFF = [
  { id: "S-201", name: "Dr. Priya Nair", dept: "Cardiology", role: "Doctor", status: "active" },
  { id: "S-202", name: "Sam Okafor", dept: "ICU", role: "Nurse", status: "active" },
  { id: "S-203", name: "Lena Cho", dept: "Front Desk", role: "Front Desk", status: "active" },
  { id: "S-204", name: "Marco Silva", dept: "Pharmacy", role: "Pharmacist", status: "on leave" },
  { id: "S-205", name: "Ines Bauer", dept: "Lab", role: "Lab Technician", status: "active" },
];

const DEPTS = ["All departments", "Cardiology", "ICU", "Front Desk", "Pharmacy", "Lab"];

export default function StaffDirectory() {
  const navigate = useNavigate();
  const [dept, setDept] = useState(DEPTS[0]);

  const filtered = dept === DEPTS[0] ? MOCK_STAFF : MOCK_STAFF.filter((s) => s.dept === dept);

  const columns = [
    { key: "id", label: "Staff ID" },
    { key: "name", label: "Name" },
    { key: "dept", label: "Department" },
    { key: "role", label: "Role" },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Staff directory</h1>
          <p>{filtered.length} staff members</p>
        </div>
        <select value={dept} onChange={(e) => setDept(e.target.value)} style={{ border: "1px solid var(--color-border)", borderRadius: 6, padding: "8px 12px" }}>
          {DEPTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>
      <DataTable columns={columns} data={filtered} onRowClick={(row) => navigate(`/staff/${row.id}`)} />
    </>
  );
}
