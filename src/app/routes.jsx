import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import { ROLES } from "../utils/permissions.js";

import AuthLayout from "../layouts/AuthLayout.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import PortalLayout from "../layouts/PortalLayout.jsx";

import Login from "../pages/auth/Login.jsx";
import ForgotPassword from "../pages/auth/ForgotPassword.jsx";

import DashboardRouter from "../pages/dashboard/DashboardRouter.jsx";

import PatientList from "../pages/patients/PatientList.jsx";
import PatientRegister from "../pages/patients/PatientRegister.jsx";
import PatientProfile from "../pages/patients/PatientProfile.jsx";
import MyProfile from "../pages/patients/MyProfile.jsx";

import AppointmentCalendar from "../pages/appointments/AppointmentCalendar.jsx";
import BookAppointment from "../pages/appointments/BookAppointment.jsx";
import QueueDisplay from "../pages/appointments/QueueDisplay.jsx";
import MyAppointments from "../pages/appointments/MyAppointments.jsx";

import StaffDirectory from "../pages/staff/StaffDirectory.jsx";
import StaffProfile from "../pages/staff/StaffProfile.jsx";
import RosterCalendar from "../pages/staff/RosterCalendar.jsx";
import LeaveRequests from "../pages/staff/LeaveRequests.jsx";

import BedOccupancyBoard from "../pages/ipd/BedOccupancyBoard.jsx";
import AdmissionForm from "../pages/ipd/AdmissionForm.jsx";
import VitalsChart from "../pages/ipd/VitalsChart.jsx";
import DischargeSummary from "../pages/ipd/DischargeSummary.jsx";

import ClinicalRecord from "../pages/ehr/ClinicalRecord.jsx";
import PrescriptionWriter from "../pages/ehr/PrescriptionWriter.jsx";
import MyRecords from "../pages/ehr/MyRecords.jsx";

import InvoiceList from "../pages/billing/InvoiceList.jsx";
import InvoiceBuilder from "../pages/billing/InvoiceBuilder.jsx";
import InsuranceClaims from "../pages/billing/InsuranceClaims.jsx";
import MyBills from "../pages/billing/MyBills.jsx";

import DrugInventory from "../pages/pharmacy/DrugInventory.jsx";
import DispenseScreen from "../pages/pharmacy/DispenseScreen.jsx";
import PurchaseOrders from "../pages/pharmacy/PurchaseOrders.jsx";

import TestOrders from "../pages/lab-radiology/TestOrders.jsx";
import SampleKanban from "../pages/lab-radiology/SampleKanban.jsx";
import ReportViewer from "../pages/lab-radiology/ReportViewer.jsx";

import AssetRegister from "../pages/inventory/AssetRegister.jsx";
import MaintenanceCalendar from "../pages/inventory/MaintenanceCalendar.jsx";
import ConsumablesStock from "../pages/inventory/ConsumablesStock.jsx";

import EmployeeRecords from "../pages/hr-payroll/EmployeeRecords.jsx";
import PayrollRun from "../pages/hr-payroll/PayrollRun.jsx";
import PayslipViewer from "../pages/hr-payroll/PayslipViewer.jsx";

import ReportsDashboard from "../pages/reports/ReportsDashboard.jsx";
import DepartmentReport from "../pages/reports/DepartmentReport.jsx";
import DoctorPerformance from "../pages/reports/DoctorPerformance.jsx";

import NotificationCenter from "../pages/notifications/NotificationCenter.jsx";
import NotificationPreferences from "../pages/notifications/NotificationPreferences.jsx";

import UserManagement from "../pages/admin/UserManagement.jsx";
import RolePermissionEditor from "../pages/admin/RolePermissionEditor.jsx";
import AuditLogViewer from "../pages/admin/AuditLogViewer.jsx";
import BranchManagement from "../pages/admin/BranchManagement.jsx";

import NotFound from "../pages/NotFound.jsx";

const CLINICAL = [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.DOCTOR, ROLES.NURSE];
const FRONT_OFFICE = [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.DOCTOR, ROLES.NURSE, ROLES.FRONTDESK];
const ADMIN_ONLY = [ROLES.SUPERADMIN, ROLES.ADMIN];
const HR_TEAM = [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.HR];
const BILLING_TEAM = [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.FRONTDESK, ROLES.BILLING];
const PHARMACY_TEAM = [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.PHARMACIST];
const LAB_TEAM = [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.DOCTOR, ROLES.LABTECH];
const DOCTOR_ONLY = [ROLES.SUPERADMIN, ROLES.ADMIN, ROLES.DOCTOR];

export default function AppRoutes() {
  return (
    <Routes>
      {/* ---- Public / auth ---- */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* ---- Authenticated: staff dashboard shell ---- */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardRouter />} />

          <Route path="/patients" element={<ProtectedRoute roles={FRONT_OFFICE}><PatientList /></ProtectedRoute>} />
          <Route path="/patients/new" element={<ProtectedRoute roles={FRONT_OFFICE}><PatientRegister /></ProtectedRoute>} />
          <Route path="/patients/:id" element={<ProtectedRoute roles={FRONT_OFFICE}><PatientProfile /></ProtectedRoute>} />

          <Route path="/appointments" element={<ProtectedRoute roles={FRONT_OFFICE}><AppointmentCalendar /></ProtectedRoute>} />
          <Route path="/appointments/book" element={<ProtectedRoute roles={FRONT_OFFICE}><BookAppointment /></ProtectedRoute>} />
          <Route path="/appointments/queue" element={<ProtectedRoute roles={FRONT_OFFICE}><QueueDisplay /></ProtectedRoute>} />

          <Route path="/staff" element={<ProtectedRoute roles={HR_TEAM}><StaffDirectory /></ProtectedRoute>} />
          <Route path="/staff/roster" element={<ProtectedRoute roles={HR_TEAM}><RosterCalendar /></ProtectedRoute>} />
          <Route path="/staff/leave" element={<ProtectedRoute roles={HR_TEAM}><LeaveRequests /></ProtectedRoute>} />
          <Route path="/staff/:id" element={<ProtectedRoute roles={HR_TEAM}><StaffProfile /></ProtectedRoute>} />

          <Route path="/ipd/beds" element={<ProtectedRoute roles={CLINICAL}><BedOccupancyBoard /></ProtectedRoute>} />
          <Route path="/ipd/admit" element={<ProtectedRoute roles={CLINICAL}><AdmissionForm /></ProtectedRoute>} />
          <Route path="/ipd/:id/vitals" element={<ProtectedRoute roles={CLINICAL}><VitalsChart /></ProtectedRoute>} />
          <Route path="/ipd/:id/discharge" element={<ProtectedRoute roles={CLINICAL}><DischargeSummary /></ProtectedRoute>} />

          <Route path="/ehr/:patientId" element={<ProtectedRoute roles={DOCTOR_ONLY.concat(ROLES.NURSE)}><ClinicalRecord /></ProtectedRoute>} />
          <Route path="/ehr/:patientId/prescribe" element={<ProtectedRoute roles={DOCTOR_ONLY}><PrescriptionWriter /></ProtectedRoute>} />

          <Route path="/billing/invoices" element={<ProtectedRoute roles={BILLING_TEAM}><InvoiceList /></ProtectedRoute>} />
          <Route path="/billing/invoices/new" element={<ProtectedRoute roles={BILLING_TEAM}><InvoiceBuilder /></ProtectedRoute>} />
          <Route path="/billing/claims" element={<ProtectedRoute roles={BILLING_TEAM}><InsuranceClaims /></ProtectedRoute>} />

          <Route path="/pharmacy/inventory" element={<ProtectedRoute roles={PHARMACY_TEAM}><DrugInventory /></ProtectedRoute>} />
          <Route path="/pharmacy/dispense" element={<ProtectedRoute roles={PHARMACY_TEAM}><DispenseScreen /></ProtectedRoute>} />
          <Route path="/pharmacy/purchase-orders" element={<ProtectedRoute roles={PHARMACY_TEAM}><PurchaseOrders /></ProtectedRoute>} />

          <Route path="/lab/orders" element={<ProtectedRoute roles={LAB_TEAM}><TestOrders /></ProtectedRoute>} />
          <Route path="/lab/tracking" element={<ProtectedRoute roles={LAB_TEAM}><SampleKanban /></ProtectedRoute>} />
          <Route path="/lab/:id/report" element={<ProtectedRoute roles={LAB_TEAM}><ReportViewer /></ProtectedRoute>} />

          <Route path="/inventory/assets" element={<ProtectedRoute roles={ADMIN_ONLY}><AssetRegister /></ProtectedRoute>} />
          <Route path="/inventory/maintenance" element={<ProtectedRoute roles={ADMIN_ONLY}><MaintenanceCalendar /></ProtectedRoute>} />
          <Route path="/inventory/consumables" element={<ProtectedRoute roles={ADMIN_ONLY}><ConsumablesStock /></ProtectedRoute>} />

          <Route path="/hr/employees" element={<ProtectedRoute roles={HR_TEAM}><EmployeeRecords /></ProtectedRoute>} />
          <Route path="/hr/payroll" element={<ProtectedRoute roles={HR_TEAM}><PayrollRun /></ProtectedRoute>} />
          <Route path="/hr/payslips/:id" element={<ProtectedRoute roles={HR_TEAM}><PayslipViewer /></ProtectedRoute>} />

          <Route path="/reports" element={<ProtectedRoute roles={ADMIN_ONLY}><ReportsDashboard /></ProtectedRoute>} />
          <Route path="/reports/department/:dept" element={<ProtectedRoute roles={ADMIN_ONLY}><DepartmentReport /></ProtectedRoute>} />
          <Route path="/reports/doctor/:id" element={<ProtectedRoute roles={ADMIN_ONLY}><DoctorPerformance /></ProtectedRoute>} />

          <Route path="/notifications" element={<NotificationCenter />} />
          <Route path="/settings/notifications" element={<NotificationPreferences />} />

          <Route path="/admin/users" element={<ProtectedRoute roles={ADMIN_ONLY}><UserManagement /></ProtectedRoute>} />
          <Route path="/admin/roles" element={<ProtectedRoute roles={ADMIN_ONLY}><RolePermissionEditor /></ProtectedRoute>} />
          <Route path="/admin/audit-log" element={<ProtectedRoute roles={ADMIN_ONLY}><AuditLogViewer /></ProtectedRoute>} />
          <Route path="/admin/branches" element={<ProtectedRoute roles={ADMIN_ONLY}><BranchManagement /></ProtectedRoute>} />
        </Route>

        {/* ---- Authenticated: patient-facing portal shell ---- */}
        <Route element={<PortalLayout />}>
          <Route path="/portal/me" element={<MyProfile />} />
          <Route path="/portal/appointments" element={<MyAppointments />} />
          <Route path="/portal/records" element={<MyRecords />} />
          <Route path="/portal/bills" element={<MyBills />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
