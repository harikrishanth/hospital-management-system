const SHIFT_COLORS = { Morning: "info", Evening: "warning", Night: "neutral", Off: "success" };

const STAFF_ROWS = [
  { name: "Sam Okafor", shifts: ["Morning", "Morning", "Off", "Evening", "Evening", "Night", "Off"] },
  { name: "Dana Wu", shifts: ["Evening", "Evening", "Morning", "Morning", "Off", "Off", "Night"] },
  { name: "Priya Nair", shifts: ["Morning", "Off", "Morning", "Morning", "Evening", "Off", "Off"] },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function RosterCalendar() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Shift roster</h1>
          <p>Color-coded weekly schedule</p>
        </div>
        <button type="button" className="btn btn-primary">+ Add shift</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Staff</th>
                {DAYS.map((d) => <th key={d}>{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {STAFF_ROWS.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  {row.shifts.map((shift, i) => (
                    <td key={i}><span className={`badge badge-${SHIFT_COLORS[shift]}`}>{shift}</span></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
