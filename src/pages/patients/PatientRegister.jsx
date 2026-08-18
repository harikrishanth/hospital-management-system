import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "../../components/forms/FormField.jsx";
import { validate, required, email, phone } from "../../components/forms/validators.js";

const STEPS = ["Basic info", "Contact & address", "Medical background"];

const RULES = {
  firstName: [required()],
  lastName: [required()],
  dob: [required()],
  phoneNumber: [required(), phone()],
  email: [email()],
};

export default function PatientRegister() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ firstName: "", lastName: "", dob: "", gender: "female", phoneNumber: "", email: "", address: "", allergies: "", conditions: "" });
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function next() {
    if (step === 0) {
      const errs = validate(values, { firstName: RULES.firstName, lastName: RULES.lastName, dob: RULES.dob });
      setErrors(errs);
      if (Object.keys(errs).length) return;
    }
    if (step === 1) {
      const errs = validate(values, { phoneNumber: RULES.phoneNumber, email: RULES.email });
      setErrors(errs);
      if (Object.keys(errs).length) return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // In production: patientService.create(values) then navigate to the new profile.
    navigate("/patients");
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Register patient</h1>
          <p>Step {step + 1} of {STEPS.length} — {STEPS[step]}</p>
        </div>
      </div>

      <div className="tabs">
        {STEPS.map((label, i) => (
          <button key={label} type="button" className={`tab-btn${i === step ? " active" : ""}`} onClick={() => setStep(i)}>
            {i + 1}. {label}
          </button>
        ))}
      </div>

      <form className="card" onSubmit={handleSubmit}>
        <div className="card-body">
          {step === 0 && (
            <div className="form-grid">
              <FormField label="First name" name="firstName" value={values.firstName} onChange={(e) => update("firstName", e.target.value)} error={errors.firstName} />
              <FormField label="Last name" name="lastName" value={values.lastName} onChange={(e) => update("lastName", e.target.value)} error={errors.lastName} />
              <FormField label="Date of birth" name="dob" type="date" value={values.dob} onChange={(e) => update("dob", e.target.value)} error={errors.dob} />
              <FormField label="Gender" name="gender" type="select" value={values.gender} onChange={(e) => update("gender", e.target.value)} options={["female", "male", "other"]} />
            </div>
          )}
          {step === 1 && (
            <div className="form-grid">
              <FormField label="Phone" name="phoneNumber" value={values.phoneNumber} onChange={(e) => update("phoneNumber", e.target.value)} error={errors.phoneNumber} />
              <FormField label="Email" name="email" type="email" value={values.email} onChange={(e) => update("email", e.target.value)} error={errors.email} />
              <FormField label="Address" name="address" type="textarea" value={values.address} onChange={(e) => update("address", e.target.value)} />
            </div>
          )}
          {step === 2 && (
            <div className="form-grid">
              <FormField label="Known allergies" name="allergies" type="textarea" value={values.allergies} onChange={(e) => update("allergies", e.target.value)} />
              <FormField label="Existing conditions" name="conditions" type="textarea" value={values.conditions} onChange={(e) => update("conditions", e.target.value)} />
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button type="button" className="btn" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</button>
          {step < STEPS.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={next}>Continue</button>
          ) : (
            <button type="submit" className="btn btn-primary">Register patient</button>
          )}
        </div>
      </form>
    </>
  );
}
