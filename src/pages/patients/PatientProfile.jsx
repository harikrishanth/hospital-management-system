import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import FileUploader from "../../components/common/FileUploader.jsx";
import { initials } from "../../utils/formatters.js";

const TABS = ["Overview", "History", "Documents"];

export default function PatientProfile() {
  const { id } = useParams();
  const [tab, setTab] = useState("Overview");

  return (
    <>
      <div className="page-header">
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <span className="avatar" style={{ width: 48, height: 48, fontSize: 16 }}>{initials("Maria Gomez")}</span>
          <div>
            <h1>Maria Gomez</h1>
            <p>Patient ID {id} · 34 / F · <StatusBadge status="active" /></p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link to={`/ehr/${id}`} className="btn">View clinical record</Link>
          <Link to="/appointments/book" className="btn btn-primary">Book appointment</Link>
        </div>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t} type="button" className={`tab-btn${t === tab ? " active" : ""}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      {tab === "Overview" && (
        <div className="card">
          <div className="card-body">
            <div className="form-grid">
              <div><strong>Phone</strong><p>555-0142</p></div>
              <div><strong>Email</strong><p>maria.gomez@example.com</p></div>
              <div><strong>Blood group</strong><p>O+</p></div>
              <div><strong>Address</strong><p>221B Oak Street, Springfield</p></div>
              <div><strong>Emergency contact</strong><p>Carlos Gomez · 555-0199</p></div>
              <div><strong>Insurance</strong><p>BlueCare Gold Plan</p></div>
            </div>
          </div>
        </div>
      )}

      {tab === "History" && (
        <div className="card">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Date</th><th>Visit type</th><th>Doctor</th><th>Diagnosis</th></tr></thead>
              <tbody>
                <tr><td>2026-08-10</td><td>OPD Consultation</td><td>Dr. Priya Nair</td><td>Seasonal allergy</td></tr>
                <tr><td>2026-05-22</td><td>Follow-up</td><td>Dr. Priya Nair</td><td>Hypertension review</td></tr>
                <tr><td>2026-02-03</td><td>Emergency</td><td>Dr. Owen Park</td><td>Minor fracture — left wrist</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "Documents" && (
        <div className="card">
          <div className="card-body">
            <FileUploader hint="Upload lab reports, scans, or consent forms" />
          </div>
        </div>
      )}
    </>
  );
}
