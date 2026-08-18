import { useParams } from "react-router-dom";
import StatusBadge from "../../components/common/StatusBadge.jsx";

// PDF/DICOM viewer stub — swap the placeholder for an <iframe src={report.fileUrl}>
// (PDF) or a DICOM viewer widget once the lab service returns real files.
export default function ReportViewer() {
  const { id } = useParams();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Report — {id}</h1>
          <p>Chest X-Ray · Tom Harris · <StatusBadge status="reported" /></p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>Download / print</button>
      </div>

      <div className="card">
        <div
          className="card-body"
          style={{ minHeight: 420, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", color: "var(--color-text-muted)" }}
        >
          <div style={{ fontSize: 42 }}>🩻</div>
          <p>Report preview will render here (PDF or DICOM viewer).</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-body">
          <h3>Findings</h3>
          <p style={{ color: "var(--color-text-muted)" }}>
            No acute cardiopulmonary abnormality. Heart size within normal limits. No pleural effusion.
          </p>
        </div>
      </div>
    </>
  );
}
