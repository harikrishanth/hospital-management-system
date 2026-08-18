import { useState } from "react";

const TABS = ["Diagnoses", "Prescriptions", "Allergies", "Lab reports"];

const DATA = {
  Diagnoses: ["Seasonal allergic rhinitis (Aug 2026)", "Essential hypertension (May 2026)"],
  Prescriptions: ["Cetirizine 10mg — once daily", "Amlodipine 5mg — once daily"],
  Allergies: ["Penicillin — severe", "Shellfish — moderate"],
  "Lab reports": ["CBC — Aug 11, 2026 (normal)", "Lipid panel — Jun 1, 2026 (LDL elevated)"],
};

// Patient read-only view of their EHR (/portal/records).
export default function MyRecords() {
  const [tab, setTab] = useState(TABS[0]);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>My records</h1>
          <p>Read-only view of your clinical history.</p>
        </div>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t} type="button" className={`tab-btn${t === tab ? " active" : ""}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      <div className="card">
        <div className="card-body">
          <ul style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {DATA[tab].map((item, i) => (
              <li key={i} style={{ padding: "10px 14px", background: "var(--color-bg)", borderRadius: 8 }}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
