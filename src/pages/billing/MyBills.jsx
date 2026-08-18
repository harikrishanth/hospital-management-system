import { useState } from "react";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import ConfirmDialog from "../../components/common/ConfirmDialog.jsx";
import { formatCurrency, formatDate } from "../../utils/formatters.js";

const BILLS = [
  { id: "INV-1039", date: "2026-07-20", amount: 180, status: "paid" },
  { id: "INV-1042", date: "2026-08-15", amount: 220, status: "unpaid" },
];

export default function MyBills() {
  const [bills, setBills] = useState(BILLS);
  const [paying, setPaying] = useState(null);

  function confirmPay() {
    setBills((prev) => prev.map((b) => (b.id === paying.id ? { ...b, status: "paid" } : b)));
    setPaying(null);
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>My bills</h1>
          <p>View and pay your outstanding invoices.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Invoice #</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {bills.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{formatDate(b.date)}</td>
                  <td>{formatCurrency(b.amount)}</td>
                  <td><StatusBadge status={b.status} /></td>
                  <td>{b.status !== "paid" && <button type="button" className="btn btn-sm btn-primary" onClick={() => setPaying(b)}>Pay now</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(paying)}
        title="Confirm payment"
        message={paying ? `Pay ${formatCurrency(paying.amount)} for invoice ${paying.id} using your saved payment method?` : ""}
        confirmLabel="Pay"
        danger={false}
        onConfirm={confirmPay}
        onCancel={() => setPaying(null)}
      />
    </>
  );
}
