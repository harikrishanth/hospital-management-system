import { useParams } from "react-router-dom";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { initials } from "../../utils/formatters.js";

export default function StaffProfile() {
  const { id } = useParams();

  return (
    <>
      <div className="page-header">
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <span className="avatar" style={{ width: 48, height: 48, fontSize: 16 }}>{initials("Priya Nair")}</span>
          <div>
            <h1>Dr. Priya Nair</h1>
            <p>Staff ID {id} · Cardiology · <StatusBadge status="active" /></p>
          </div>
        </div>
        <button type="button" className="btn btn-primary">Edit profile</button>
      </div>

      <div className="card">
        <div className="card-body form-grid">
          <div><strong>Role</strong><p>Doctor</p></div>
          <div><strong>Department</strong><p>Cardiology</p></div>
          <div><strong>Phone</strong><p>555-0155</p></div>
          <div><strong>Email</strong><p>priya.nair@hms.dev</p></div>
          <div><strong>Joined</strong><p>Mar 2021</p></div>
          <div><strong>License no.</strong><p>MD-88213</p></div>
        </div>
      </div>
    </>
  );
}
