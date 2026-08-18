import { Link } from "react-router-dom";

function makeBeds(ward, count, occupiedRatio) {
  return Array.from({ length: count }, (_, i) => {
    const roll = Math.random();
    const status = roll < occupiedRatio ? "occupied" : roll < occupiedRatio + 0.15 ? "cleaning" : "available";
    return { id: `${ward}${i + 1}`, status, patient: status === "occupied" ? `Patient ${i + 1}` : null };
  });
}

const WARDS = [
  { name: "General Ward", beds: makeBeds("G-", 12, 0.6) },
  { name: "ICU", beds: makeBeds("ICU-", 8, 0.75) },
  { name: "Maternity", beds: makeBeds("M-", 6, 0.4) },
];

export default function BedOccupancyBoard() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Bed occupancy</h1>
          <p>Visual ward overview — click an available bed to admit</p>
        </div>
        <Link to="/ipd/admit" className="btn btn-primary">+ New admission</Link>
      </div>

      {WARDS.map((ward) => (
        <div key={ward.name} className="card" style={{ marginBottom: 16 }}>
          <div className="card-body">
            <h3>{ward.name}</h3>
            <div className="bed-grid" style={{ marginTop: 12 }}>
              {ward.beds.map((bed) => (
                <div key={bed.id} className={`bed-cell ${bed.status}`}>
                  <div className="bed-id">{bed.id}</div>
                  <div>{bed.patient || bed.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
