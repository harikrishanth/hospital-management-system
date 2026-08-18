import { useParams } from "react-router-dom";
import { formatCurrency } from "../../utils/formatters.js";

export default function PayslipViewer() {
  const { id } = useParams();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Payslip — {id}</h1>
          <p>August 2026</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>Download PDF</button>
      </div>

      <div className="card">
        <div className="card-body form-grid">
          <div><strong>Base pay</strong><p>{formatCurrency(9200)}</p></div>
          <div><strong>Allowances</strong><p>{formatCurrency(400)}</p></div>
          <div><strong>Tax deduction</strong><p>-{formatCurrency(950)}</p></div>
          <div><strong>Insurance deduction</strong><p>-{formatCurrency(200)}</p></div>
          <div><strong>Net pay</strong><p style={{ fontWeight: 700, fontSize: 18 }}>{formatCurrency(8450)}</p></div>
          <div><strong>Payment date</strong><p>Aug 31, 2026</p></div>
        </div>
      </div>
    </>
  );
}
