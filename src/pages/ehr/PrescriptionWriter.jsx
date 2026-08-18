import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormField from "../../components/forms/FormField.jsx";

const DRUG_CATALOG = ["Amoxicillin 500mg", "Amlodipine 5mg", "Cetirizine 10mg", "Ibuprofen 400mg", "Metformin 500mg", "Paracetamol 650mg"];

export default function PrescriptionWriter() {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [items, setItems] = useState([]);
  const [notes, setNotes] = useState("");

  const suggestions = query ? DRUG_CATALOG.filter((d) => d.toLowerCase().includes(query.toLowerCase())) : [];

  function addDrug(drug) {
    setItems((prev) => [...prev, { drug, dosage: "1 tablet", frequency: "Twice daily", duration: "5 days" }]);
    setQuery("");
  }

  function updateItem(i, field, value) {
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, [field]: value } : it)));
  }

  function handleSubmit() {
    // In production: ehrService.prescribe(patientId, { items, notes })
    navigate(`/ehr/${patientId}`);
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Write prescription</h1>
          <p>Patient {patientId}</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-body">
          <FormField label="Search drug" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Start typing a drug name…" />
          {suggestions.length > 0 && (
            <div className="card" style={{ marginTop: -8, marginBottom: 12 }}>
              {suggestions.map((drug) => (
                <div key={drug} className="dropdown-item" style={{ cursor: "pointer", padding: "8px 14px" }} onClick={() => addDrug(drug)}>
                  {drug}
                </div>
              ))}
            </div>
          )}

          {items.length === 0 ? (
            <p style={{ color: "var(--color-text-muted)" }}>No drugs added yet.</p>
          ) : (
            <table className="data-table">
              <thead><tr><th>Drug</th><th>Dosage</th><th>Frequency</th><th>Duration</th></tr></thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={i}>
                    <td>{it.drug}</td>
                    <td><input value={it.dosage} onChange={(e) => updateItem(i, "dosage", e.target.value)} style={{ border: "1px solid var(--color-border)", borderRadius: 4, padding: "4px 8px", width: 100 }} /></td>
                    <td><input value={it.frequency} onChange={(e) => updateItem(i, "frequency", e.target.value)} style={{ border: "1px solid var(--color-border)", borderRadius: 4, padding: "4px 8px", width: 120 }} /></td>
                    <td><input value={it.duration} onChange={(e) => updateItem(i, "duration", e.target.value)} style={{ border: "1px solid var(--color-border)", borderRadius: 4, padding: "4px 8px", width: 100 }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <FormField label="Notes for pharmacist" type="textarea" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <button type="button" className="btn btn-primary" disabled={items.length === 0} onClick={handleSubmit}>Send to pharmacy</button>
        </div>
      </div>
    </>
  );
}
