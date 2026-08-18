import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { hasAccess } from "../utils/permissions.js";

// Auth + role guard. Used two ways:
//  - As a layout route (no children): <Route element={<ProtectedRoute />}> ... </Route>
//  - As a leaf wrapper with a role check: <ProtectedRoute roles={[...]}><Page /></ProtectedRoute>
export default function ProtectedRoute({ roles, children }) {
  const { isAuthenticated, role, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && !hasAccess(role, roles)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children ?? <Outlet />;
}
