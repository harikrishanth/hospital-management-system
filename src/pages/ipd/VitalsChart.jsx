import { useParams } from "react-router-dom";
import LineChartWrapper from "../../components/charts/LineChartWrapper.jsx";

const VITALS_SERIES = [
  { time: "06:00", heartRate: 78, spo2: 97, temp: 98.2 },
  { time: "09:00", heartRate: 82, spo2: 96, temp: 98.6 },
  { time: "12:00", heartRate: 88, spo2: 95, temp: 99.1 },
  { time: "15:00", heartRate: 84, spo2: 97, temp: 98.7 },
  { time: "18:00", heartRate: 80, spo2: 98, temp: 98.4 },
  { time: "21:00", heartRate: 76, spo2: 98, temp: 98.1 },
];

export default function VitalsChart() {
  const { id } = useParams();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Vitals — admission {id}</h1>
          <p>Time-series readings over the last 24 hours</p>
        </div>
        <button type="button" className="btn btn-primary">+ Record vitals</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="card-body">
            <h3>Heart rate & SpO₂</h3>
            <LineChartWrapper
              data={VITALS_SERIES}
              xKey="time"
              lines={[
                { key: "heartRate", label: "Heart rate (bpm)", color: "#e5484d" },
                { key: "spo2", label: "SpO₂ (%)", color: "#3b9ee2" },
              ]}
            />
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <h3>Temperature (°F)</h3>
            <LineChartWrapper data={VITALS_SERIES} xKey="time" lines={[{ key: "temp", label: "Temp", color: "#e2a63b" }]} />
          </div>
        </div>
      </div>
    </>
  );
}
