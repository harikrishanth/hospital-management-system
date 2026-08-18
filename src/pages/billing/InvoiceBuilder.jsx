import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "../../components/forms/FormField.jsx";
import { formatCurrency } from "../../utils/formatters.js";

export default function InvoiceBuilder() {
  const navigate = useNavigate();
  const [patient, setPatient] = useState("");
  const [items, setItems] = useState([{ label: "Consultation", qty: 1, price: 80 }]);
  const [discountPct, setDiscountPct] = useState(0);

  function updateItem(i, field, value) {
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, [field]: value } : it)));
  }

  function addItem() {
    setItems((prev) => [...prev, { label: "", qty: 1, price: 0 }]);
  }

  function removeItem(i) {
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  }

  const subtotal = items.reduce((sum, it) => sum + Number(it.qty || 0) * Number(it.price || 0), 0);
  const discount = subtotal * (Number(discountPct || 0) / 100);
  const total = subtotal - discount;

  function handleSubmit() {
    // In production: billingService.invoices.create({ patient, items, discountPct })
    navigate("/billing/invoices");
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>New invoice</h1>
          <p>Itemized billing with discount support</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-body">
          <FormField label="Patient" value={patient} onChange={(e) => setPatient(e.target.value)} placeholder="Search patient…" />
          <table className="data-table">
            <thead><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Total</th><th></th></tr></thead>
            <tbody>
              {items.map((it, i) => (
                <tr key={i}>
                  <td><input value={it.label} onChange={(e) => updateItem(i, "label", e.target.value)} style={{ border: "1px solid var(--color-border)", borderRadius: 4, padding: "4px 8px", width: "100%" }} /></td>
                  <td><input type="number" min="1" value={it.qty} onChange={(e) => updateItem(i, "qty", e.target.value)} style={{ border: "1px solid var(--color-border)", borderRadius: 4, padding: "4px 8px", width: 60 }} /></td>
                  <td><input type="number" min="0" value={it.price} onChange={(e) => updateItem(i, "price", e.target.value)} style={{ border: "1px solid var(--color-border)", borderRadius: 4, padding: "4px 8px", width: 90 }} /></td>
                  <td>{formatCurrency(Number(it.qty || 0) * Number(it.price || 0))}</td>
                  <td><button type="button" className="btn btn-sm" onClick={() => removeItem(i)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" className="btn btn-sm" onClick={addItem} style={{ marginTop: 10 }}>+ Add line item</button>
        </div>
      </div>

      <div className="card">
        <div className="card-body" style={{ maxWidth: 320, marginLeft: "auto" }}>
          <FormField label="Discount (%)" type="number" value={discountPct} onChange={(e) => setDiscountPct(e.target.value)} />
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span>Discount</span><strong>-{formatCurrency(discount)}</strong></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, marginBottom: 16 }}><span>Total</span><strong>{formatCurrency(total)}</strong></div>
          <button type="button" className="btn btn-primary" style={{ width: "100%" }} disabled={!patient} onClick={handleSubmit}>Create invoice</button>
        </div>
      </div>
    </>
  );
}
