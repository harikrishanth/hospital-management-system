// Role → allowed routes/actions map.
// Drives Sidebar nav filtering and ProtectedRoute role checks.

export const ROLES = {
  SUPERADMIN: "superadmin",
  ADMIN: "admin",
  DOCTOR: "doctor",
  NURSE: "nurse",
  FRONTDESK: "frontdesk",
  PHARMACIST: "pharmacist",
  LABTECH: "labtech",
  BILLING: "billing",
  HR: "hr",
  PATIENT: "patient",
};

export const ALL_STAFF_ROLES = Object.values(ROLES).filter((r) => r !== ROLES.PATIENT);

// Primary sidebar navigation, filtered per role. `path` is the default
// landing route for that module.
export const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", path: "/dashboard", icon: "🏠", roles: ALL_STAFF_ROLES },
  { key: "patients", label: "Patients", path: "/patients", icon: "🧑‍🤝‍🧑", roles: [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.DOCTOR, ROLES.NURSE, ROLES.FRONTDESK] },
  { key: "appointments", label: "Appointments", path: "/appointments", icon: "📅", roles: [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.DOCTOR, ROLES.NURSE, ROLES.FRONTDESK] },
  { key: "staff", label: "Staff", path: "/staff", icon: "🪪", roles: [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.HR] },
  { key: "ipd", label: "IPD / Beds", path: "/ipd/beds", icon: "🛏️", roles: [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.DOCTOR, ROLES.NURSE] },
  { key: "billing", label: "Billing", path: "/billing/invoices", icon: "💳", roles: [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.FRONTDESK, ROLES.BILLING] },
  { key: "pharmacy", label: "Pharmacy", path: "/pharmacy/inventory", icon: "💊", roles: [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.PHARMACIST] },
  { key: "lab", label: "Lab & Radiology", path: "/lab/orders", icon: "🧪", roles: [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.DOCTOR, ROLES.LABTECH] },
  { key: "inventory", label: "Inventory / Assets", path: "/inventory/assets", icon: "📦", roles: [ROLES.SUPERADMIN, ROLES.ADMIN] },
  { key: "hr", label: "HR & Payroll", path: "/hr/employees", icon: "🧾", roles: [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.HR] },
  { key: "reports", label: "Reports", path: "/reports", icon: "📊", roles: [ROLES.SUPERADMIN, ROLES.ADMIN] },
  { key: "notifications", label: "Notifications", path: "/notifications", icon: "🔔", roles: ALL_STAFF_ROLES },
  { key: "admin", label: "Admin & Security", path: "/admin/users", icon: "🛡️", roles: [ROLES.SUPERADMIN, ROLES.ADMIN] },
];

// Simplified nav for the patient-facing portal (PortalLayout).
export const PORTAL_NAV_ITEMS = [
  { key: "portal-dashboard", label: "Dashboard", path: "/dashboard" },
  { key: "portal-appointments", label: "Appointments", path: "/portal/appointments" },
  { key: "portal-records", label: "My Records", path: "/portal/records" },
  { key: "portal-bills", label: "My Bills", path: "/portal/bills" },
  { key: "portal-profile", label: "My Profile", path: "/portal/me" },
];

export function navItemsForRole(role) {
  return NAV_ITEMS.filter((item) => item.roles.includes(role));
}

export function hasAccess(role, allowedRoles) {
  if (!allowedRoles || allowedRoles.length === 0) return true;
  return allowedRoles.includes(role);
}

export function roleLabel(role) {
  const labels = {
    [ROLES.SUPERADMIN]: "Super Admin",
    [ROLES.ADMIN]: "Admin",
    [ROLES.DOCTOR]: "Doctor",
    [ROLES.NURSE]: "Nurse",
    [ROLES.FRONTDESK]: "Front Desk",
    [ROLES.PHARMACIST]: "Pharmacist",
    [ROLES.LABTECH]: "Lab Technician",
    [ROLES.BILLING]: "Billing",
    [ROLES.HR]: "HR",
    [ROLES.PATIENT]: "Patient",
  };
  return labels[role] || role;
}
