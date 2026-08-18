import { useState } from "react";
import { useParams } from "react-router-dom";
import FormField from "../../components/forms/FormField.jsx";

// Discharge summary builder + PDF export. `window.print()` stands in for a
// real export pipeline until a PDF service is wired up.
export default function DischargeSummary() {
  const { id } = useParams();
  const [values, setValues] = useState({
    diagnosis: "Community-acquired pneumonia, resolved",
    treatment: "IV antibiotics (5 days), supportive care",
    followUp: "Follow-up with pulmonology in 2 weeks",
    medications: "Amoxicillin 500mg — 7 days",
  });

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Discharge summary — admission {id}</h1>
          <p>Complete the summary before discharging the patient.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>Export PDF</button>
      </div>

      <div className="card">
        <div className="card-body">
          <FormField label="Final diagnosis" type="textarea" value={values.diagnosis} onChange={(e) => setValues((v) => ({ ...v, diagnosis: e.target.value }))} />
          <FormField label="Treatment summary" type="textarea" value={values.treatment} onChange={(e) => setValues((v) => ({ ...v, treatment: e.target.value }))} />
          <FormField label="Discharge medications" type="textarea" value={values.medications} onChange={(e) => setValues((v) => ({ ...v, medications: e.target.value }))} />
          <FormField label="Follow-up instructions" type="textarea" value={values.followUp} onChange={(e) => setValues((v) => ({ ...v, followUp: e.target.value }))} />
          <button type="button" className="btn btn-primary">Complete discharge</button>
        </div>
      </div>
    </>
  );
}
