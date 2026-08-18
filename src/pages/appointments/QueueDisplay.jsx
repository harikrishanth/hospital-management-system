import { useEffect, useState } from "react";

// Live token board. In production this subscribes to a WebSocket
// (e.g. `new WebSocket(import.meta.env.VITE_WS_URL + "/queue")`) and
// updates `tokens` on each message; this stub simulates that with mock data.
const INITIAL_TOKENS = [
  { token: "A-10", patient: "R. Fields", status: "done" },
  { token: "A-11", patient: "M. Gomez", status: "done" },
  { token: "A-12", patient: "T. Harris", status: "current" },
  { token: "A-13", patient: "J. Park", status: "waiting" },
  { token: "A-14", patient: "A. Novak", status: "waiting" },
  { token: "A-15", patient: "B. Ortiz", status: "waiting" },
];

export default function QueueDisplay() {
  const [tokens] = useState(INITIAL_TOKENS);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setConnected(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Live queue board</h1>
          <p>
            <span className={`badge ${connected ? "badge-success" : "badge-neutral"}`}>
              {connected ? "● Live" : "Connecting…"}
            </span>
          </p>
        </div>
      </div>

      <div className="queue-board">
        {tokens.map((t) => (
          <div key={t.token} className={`queue-token${t.status === "current" ? " current" : ""}`}>
            <div className="token-no">{t.token}</div>
            <div style={{ fontSize: 12.5, color: "var(--color-text-muted)", marginTop: 6 }}>{t.patient}</div>
            <div style={{ marginTop: 8 }}>
              <span className={`badge badge-${t.status === "current" ? "info" : t.status === "done" ? "success" : "neutral"}`}>
                {t.status === "current" ? "Now serving" : t.status === "done" ? "Completed" : "Waiting"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
