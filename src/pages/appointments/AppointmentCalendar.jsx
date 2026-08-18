import { useState } from "react";
import { Link } from "react-router-dom";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const EVENTS_BY_DAY = {
  3: [{ time: "09:00", label: "Maria Gomez — Dr. Nair" }],
  5: [{ time: "10:30", label: "Tom Harris — Dr. Park" }, { time: "14:00", label: "Jin Park — Dr. Nair" }],
  12: [{ time: "11:00", label: "Grace Kim — Dr. Nair" }],
};

export default function AppointmentCalendar() {
  const [view, setView] = useState("week");
  const daysInMonth = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Appointment calendar</h1>
          <p>Drag to reschedule · click a slot to view details</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div className="tabs" style={{ marginBottom: 0, borderBottom: "none" }}>
            <button type="button" className={`tab-btn${view === "day" ? " active" : ""}`} onClick={() => setView("day")}>Day</button>
            <button type="button" className={`tab-btn${view === "week" ? " active" : ""}`} onClick={() => setView("week")}>Week</button>
          </div>
          <Link to="/appointments/book" className="btn btn-primary">+ Book appointment</Link>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="calendar-grid">
            {WEEKDAYS.map((d) => (
              <div key={d} className="calendar-day-head">{d}</div>
            ))}
            {daysInMonth.map((day) => (
              <div key={day} className="calendar-cell">
                <div className="date-num">{day}</div>
                {(EVENTS_BY_DAY[day] || []).map((e, i) => (
                  <div key={i} className="cal-event">{e.time} {e.label}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
