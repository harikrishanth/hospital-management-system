import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "../../components/forms/FormField.jsx";

const DOCTORS = ["Dr. Priya Nair — Cardiology", "Dr. Owen Park — Orthopedics", "Dr. Ines Bauer — Dermatology"];
const SLOTS = ["09:00 AM", "09:30 AM", "10:00 AM", "11:15 AM", "02:00 PM", "03:30 PM"];

// Doctor → slot wizard: pick a doctor, then a date, then an open slot.
export default function BookAppointment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [doctor, setDoctor] = useState(DOCTORS[0]);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(null);
  const [patient, setPatient] = useState("");

  function confirm() {
    // In production: appointmentService.create({...})
    navigate("/appointments");
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Book appointment</h1>
          <p>Step {step} of 3</p>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          {step === 1 && (
            <>
              <FormField label="Patient name or ID" value={patient} onChange={(e) => setPatient(e.target.value)} placeholder="Search patient…" />
              <FormField label="Doctor" type="select" value={doctor} onChange={(e) => setDoctor(e.target.value)} options={DOCTORS} />
              <button type="button" className="btn btn-primary" disabled={!patient} onClick={() => setStep(2)}>Continue</button>
            </>
          )}
          {step === 2 && (
            <>
              <FormField label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              <p style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}>Available slots</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                {SLOTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`btn btn-sm${slot === s ? " btn-primary" : ""}`}
                    onClick={() => setSlot(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button type="button" className="btn" onClick={() => setStep(1)}>Back</button>
                <button type="button" className="btn btn-primary" disabled={!date || !slot} onClick={() => setStep(3)}>Continue</button>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h3>Confirm appointment</h3>
              <p><strong>Patient:</strong> {patient}</p>
              <p><strong>Doctor:</strong> {doctor}</p>
              <p><strong>When:</strong> {date} at {slot}</p>
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <button type="button" className="btn" onClick={() => setStep(2)}>Back</button>
                <button type="button" className="btn btn-primary" onClick={confirm}>Confirm booking</button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
