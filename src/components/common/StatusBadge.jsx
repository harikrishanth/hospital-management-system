const STATUS_MAP = {
  // success
  active: "success", available: "success", paid: "success", completed: "success",
  approved: "success", discharged: "success", "in stock": "success", resolved: "success",
  reported: "success", confirmed: "success",
  // warning
  pending: "warning", cleaning: "warning", "low stock": "warning", processing: "warning",
  collected: "warning", "on leave": "warning", partial: "warning", scheduled: "warning",
  // danger
  occupied: "danger", overdue: "danger", cancelled: "danger", rejected: "danger",
  "out of stock": "danger", critical: "danger", expired: "danger", unpaid: "danger",
  // info
  ordered: "info", admitted: "info", "in progress": "info", draft: "info",
};

export default function StatusBadge({ status, tone }) {
  const key = String(status || "").toLowerCase();
  const resolvedTone = tone || STATUS_MAP[key] || "neutral";
  return <span className={`badge badge-${resolvedTone}`}>{status}</span>;
}
