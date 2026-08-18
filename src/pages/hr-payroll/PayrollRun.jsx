import { useState } from "react";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import { formatCurrency } from "../../utils/formatters.js";

const EMPLOYEES = [
  { id: "E-101", name: "Dr. Priya Nair", base: 9200, deductions: 1150, net: 8050, status: "pending" },
  { id: "E-102", name: "Sam Okafor", base: 4300, deductions: 480, net: 3820, status: "pending" },
  { id: "E-103", name: "Nadia Rossi", base: 5100, deductions: 610, net: 4490, status: "pending" },
];

export default function PayrollRun() {
  const [rows, setRows] = useState(EMPLOYEES);
  const [processed, setProcessed] = useState(false);

  function runPayroll() {
    setRows((prev) => prev.map((r) => ({ ...r, status: "completed" })));
    setProcessed(true);
  }

  const total = rows.reduce((sum, r) => sum + r.net, 0);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Run payroll</h1>
          <p>August 2026 pay cycle · {rows.length} employees</p>
        </div>
        <button type="button" className="btn btn-primary" disabled={processed} onClick={runPayroll}>
          {processed ? "Payroll completed" : "Run payroll"}
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Employee</th><th>Base pay</th><th>Deductions</th><th>Net pay</th><th>Status</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{formatCurrency(r.base)}</td>
                  <td>{formatCurrency(r.deductions)}</td>
                  <td>{formatCurrency(r.net)}</td>
                  <td><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} style={{ textAlign: "right", fontWeight: 700 }}>Total payout</td>
                <td style={{ fontWeight: 700 }}>{formatCurrency(total)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </>
  );
}
