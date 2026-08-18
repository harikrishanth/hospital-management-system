import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "../../components/forms/FormField.jsx";
import { required, validate } from "../../components/forms/validators.js";

const WARDS = ["General Ward", "ICU", "Maternity"];
const RULES = { patient: [required()], ward: [required()], bed: [required()], reason: [required()] };

export default function AdmissionForm() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ patient: "", ward: WARDS[0], bed: "", doctor: "", reason: "" });
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(values, RULES);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // In production: ipdService.create(values)
    navigate("/ipd/beds");
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>New admission</h1>
          <p>Assign a bed and record the reason for admission.</p>
        </div>
      </div>

      <form className="card" onSubmit={handleSubmit}>
        <div className="card-body form-grid">
          <FormField label="Patient name or ID" value={values.patient} onChange={(e) => update("patient", e.target.value)} error={errors.patient} />
          <FormField label="Attending doctor" value={values.doctor} onChange={(e) => update("doctor", e.target.value)} />
          <FormField label="Ward" type="select" value={values.ward} onChange={(e) => update("ward", e.target.value)} options={WARDS} error={errors.ward} />
          <FormField label="Bed number" value={values.bed} onChange={(e) => update("bed", e.target.value)} error={errors.bed} />
          <FormField label="Reason for admission" type="textarea" value={values.reason} onChange={(e) => update("reason", e.target.value)} error={errors.reason} />
        </div>
        <div className="modal-footer">
          <button type="button" className="btn" onClick={() => navigate(-1)}>Cancel</button>
          <button type="submit" className="btn btn-primary">Admit patient</button>
        </div>
      </form>
    </>
  );
}
