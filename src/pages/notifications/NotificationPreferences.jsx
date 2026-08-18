import { useState } from "react";

const CHANNELS = ["Email", "SMS", "In-app push"];
const CATEGORIES = ["Appointment reminders", "Lab results ready", "Billing & payments", "Shift & roster updates", "System announcements"];

export default function NotificationPreferences() {
  const [prefs, setPrefs] = useState(() =>
    Object.fromEntries(CATEGORIES.map((cat) => [cat, Object.fromEntries(CHANNELS.map((c) => [c, c !== "SMS"]))]))
  );

  function toggle(cat, channel) {
    setPrefs((prev) => ({ ...prev, [cat]: { ...prev[cat], [channel]: !prev[cat][channel] } }));
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Notification preferences</h1>
          <p>Choose how you'd like to be notified.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Category</th>
                {CHANNELS.map((c) => <th key={c}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((cat) => (
                <tr key={cat}>
                  <td>{cat}</td>
                  {CHANNELS.map((c) => (
                    <td key={c}>
                      <input type="checkbox" checked={prefs[cat][c]} onChange={() => toggle(cat, c)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <button type="button" className="btn btn-primary" style={{ marginTop: 16 }}>Save preferences</button>
    </>
  );
}
