import { useNavigate } from "react-router-dom";
import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";

const MOCK_PATIENTS = [
  { id: "P-1001", name: "Maria Gomez", age: 34, gender: "F", phone: "555-0142", lastVisit: "2026-08-10", status: "active" },
  { id: "P-1002", name: "Tom Harris", age: 58, gender: "M", phone: "555-0198", lastVisit: "2026-08-14", status: "admitted" },
  { id: "P-1003", name: "Jin Park", age: 27, gender: "M", phone: "555-0110", lastVisit: "2026-07-29", status: "active" },
  { id: "P-1004", name: "Alice Novak", age: 45, gender: "F", phone: "555-0176", lastVisit: "2026-08-16", status: "discharged" },
  { id: "P-1005", name: "Ben Ortiz", age: 62, gender: "M", phone: "555-0133", lastVisit: "2026-08-01", status: "active" },
  { id: "P-1006", name: "Grace Kim", age: 19, gender: "F", phone: "555-0121", lastVisit: "2026-08-12", status: "admitted" },
];

const columns = [
  { key: "id", label: "Patient ID" },
  { key: "name", label: "Name" },
  { key: "age", label: "Age" },
  { key: "gender", label: "Gender" },
  { key: "phone", label: "Phone" },
  { key: "lastVisit", label: "Last visit" },
  { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
];

export default function PatientList() {
  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Patients</h1>
          <p>{MOCK_PATIENTS.length} registered patients</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => navigate("/patients/new")}>+ Register patient</button>
      </div>
      <DataTable
        columns={columns}
        data={MOCK_PATIENTS}
        searchPlaceholder="Search by name, ID or phone…"
        onRowClick={(row) => navigate(`/patients/${row.id}`)}
      />
    </>
  );
}
