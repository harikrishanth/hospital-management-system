import { useState } from "react";
import FormField from "../../components/forms/FormField.jsx";
import { useAuth } from "../../hooks/useAuth.js";

// Patient-facing read-only + edit contact info view (/portal/me).
export default function MyProfile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState({
    name: user?.name || "Jordan Blake",
    email: user?.email || "patient@hms.dev",
    phone: "555-0177",
    address: "48 Willow Ave, Springfield",
  });

  return (
    <>
      <div className="page-header">
        <div>
          <h1>My profile</h1>
          <p>Keep your contact details up to date.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setEditing((e) => !e)}>
          {editing ? "Cancel" : "Edit contact info"}
        </button>
      </div>

      <div className="card">
        <div className="card-body">
          {editing ? (
            <div className="form-grid">
              <FormField label="Full name" value={values.name} onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))} />
              <FormField label="Email" type="email" value={values.email} onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))} />
              <FormField label="Phone" value={values.phone} onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))} />
              <FormField label="Address" type="textarea" value={values.address} onChange={(e) => setValues((v) => ({ ...v, address: e.target.value }))} />
            </div>
          ) : (
            <div className="form-grid">
              <div><strong>Full name</strong><p>{values.name}</p></div>
              <div><strong>Email</strong><p>{values.email}</p></div>
              <div><strong>Phone</strong><p>{values.phone}</p></div>
              <div><strong>Address</strong><p>{values.address}</p></div>
            </div>
          )}
          {editing && (
            <button type="button" className="btn btn-primary" onClick={() => setEditing(false)}>Save changes</button>
          )}
        </div>
      </div>
    </>
  );
}
