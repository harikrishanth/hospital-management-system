const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const EVENTS_BY_DAY = {
  4: [{ label: "MRI Scanner — calibration" }],
  9: [{ label: "Autoclave — service due" }],
  18: [{ label: "Ventilator — filter replacement" }],
};

export default function MaintenanceCalendar() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Maintenance calendar</h1>
          <p>Scheduled servicing for hospital equipment</p>
        </div>
        <button type="button" className="btn btn-primary">+ Schedule maintenance</button>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="calendar-grid">
            {WEEKDAYS.map((d) => <div key={d} className="calendar-day-head">{d}</div>)}
            {days.map((day) => (
              <div key={day} className="calendar-cell">
                <div className="date-num">{day}</div>
                {(EVENTS_BY_DAY[day] || []).map((e, i) => (
                  <div key={i} className="cal-event">{e.label}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
