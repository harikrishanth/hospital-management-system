import { Link } from "react-router-dom";
import EmptyState from "../components/common/EmptyState.jsx";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <EmptyState
        icon="🧭"
        title="Page not found"
        message="The page you're looking for doesn't exist or has moved."
        action={<Link to="/dashboard" className="btn btn-primary">Back to dashboard</Link>}
      />
    </div>
  );
}
