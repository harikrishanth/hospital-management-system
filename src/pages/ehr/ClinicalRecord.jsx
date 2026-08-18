import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../../components/common/StatusBadge.jsx";

const TABS = ["Diagnoses", "Rx", "Allergies", "Labs"];

const DATA = {
  Diagnoses: [
    { date: "2026-08-10", label: "Seasonal allergic rhinitis", doctor: "Dr. Priya Nair" },
    { date: "2026-05-22", label: "Essential hypertension", doctor: "Dr. Priya Nair" },
  ],
  Rx: [
    { date: "2026-08-10", label: "Cetirizine 10mg — once daily, 10 days", doctor: "Dr. Priya Nair" },
    { date: "2026-05-22", label: "Amlodipine 5mg — once daily, ongoing", doctor: "Dr. Priya Nair" },
  ],
  Allergies: [
    { date: "—", label: "Penicillin — severe (anaphylaxis)", doctor: "Recorded 2019" },
    { date: "—", label: "Shellfish — moderate", doctor: "Recorded 2022" },
  ],
  Labs: [
    { date: "2026-08-11", label: "CBC — within normal range", doctor: "reported" },
    { date: "2026-06-01", label: "Lipid panel — LDL elevated", doctor: "reported" },
  ],
};

export default function ClinicalRecord() {
  const { patientId } = useParams();
  const [tab, setTab] = useState("Diagnoses");

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Clinical record</h1>
          <p>Patient {patientId}</p>
        </div>
        <Link to={`/ehr/${patientId}/prescribe`} className="btn btn-primary">+ New prescription</Link>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t} type="button" className={`tab-btn${t === tab ? " active" : ""}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Date</th><th>{tab === "Labs" ? "Result" : "Detail"}</th><th>{tab === "Labs" ? "Status" : "Recorded by"}</th></tr></thead>
            <tbody>
              {DATA[tab].map((row, i) => (
                <tr key={i}>
                  <td>{row.date}</td>
                  <td>{row.label}</td>
                  <td>{tab === "Labs" ? <StatusBadge status={row.doctor} /> : row.doctor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
