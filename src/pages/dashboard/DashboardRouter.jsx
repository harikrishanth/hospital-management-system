import { useRole } from "../../hooks/useRole.js";
import { ROLES } from "../../utils/permissions.js";
import AdminDashboard from "./AdminDashboard.jsx";
import DoctorDashboard from "./DoctorDashboard.jsx";
import NurseDashboard from "./NurseDashboard.jsx";
import PatientDashboard from "./PatientDashboard.jsx";
import GenericDashboard from "./GenericDashboard.jsx";

// Renders the correct dashboard home for the signed-in role.
export default function DashboardRouter() {
  const { role } = useRole();

  switch (role) {
    case ROLES.SUPERADMIN:
    case ROLES.ADMIN:
      return <AdminDashboard />;
    case ROLES.DOCTOR:
      return <DoctorDashboard />;
    case ROLES.NURSE:
      return <NurseDashboard />;
    case ROLES.PATIENT:
      return <PatientDashboard />;
    default:
      return <GenericDashboard />;
  }
}
