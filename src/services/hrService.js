import { api, createCrudService } from "./api.js";

export const hrService = {
  employees: createCrudService("hr/employees"),
  runPayroll: (payload) => api.post("/hr/payroll/run", payload).then((r) => r.data),
  getPayslip: (employeeId) => api.get(`/hr/payslips/${employeeId}`).then((r) => r.data),
};
