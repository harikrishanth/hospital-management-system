const STAGES = ["Ordered", "Collected", "Processing", "Reported"];

const SAMPLES = {
  Ordered: [{ id: "LO-704", patient: "Ben Ortiz", test: "Urinalysis" }],
  Collected: [{ id: "LO-702", patient: "Tom Harris", test: "Chest X-Ray" }],
  Processing: [{ id: "LO-701", patient: "Maria Gomez", test: "CBC" }, { id: "LO-705", patient: "Grace Kim", test: "Blood glucose" }],
  Reported: [{ id: "LO-703", patient: "Alice Novak", test: "Lipid panel" }],
};

// Kanban: ordered → collected → processing → reported.
export default function SampleKanban() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Sample tracking</h1>
          <p>Drag cards as samples move through the lab pipeline</p>
        </div>
      </div>

      <div className="kanban-board">
        {STAGES.map((stage) => (
          <div key={stage} className="kanban-col">
            <h4>{stage} ({SAMPLES[stage].length})</h4>
            {SAMPLES[stage].map((s) => (
              <div key={s.id} className="kanban-card">
                <strong>{s.id}</strong>
                <div>{s.patient}</div>
                <div style={{ color: "var(--color-text-muted)" }}>{s.test}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
