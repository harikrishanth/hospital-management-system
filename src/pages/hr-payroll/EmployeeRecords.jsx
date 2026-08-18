import { useNavigate } from "react-router-dom";
import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";

const EMPLOYEES = [
  { id: "E-101", name: "Dr. Priya Nair", dept: "Cardiology", designation: "Consultant", status: "active" },
  { id: "E-102", name: "Sam Okafor", dept: "ICU", designation: "Staff Nurse", status: "active" },
  { id: "E-103", name: "Nadia Rossi", dept: "HR", designation: "HR Manager", status: "active" },
  { id: "E-104", name: "Marco Silva", dept: "Pharmacy", designation: "Pharmacist", status: "on leave" },
];

export default function EmployeeRecords() {
  const navigate = useNavigate();

  const columns = [
    { key: "id", label: "Employee ID" },
    { key: "name", label: "Name" },
    { key: "dept", label: "Department" },
    { key: "designation", label: "Designation" },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Employee records</h1>
          <p>{EMPLOYEES.length} employees</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => navigate("/hr/payroll")}>Run payroll</button>
      </div>
      <DataTable columns={columns} data={EMPLOYEES} onRowClick={(row) => navigate(`/hr/payslips/${row.id}`)} />
    </>
  );
}
