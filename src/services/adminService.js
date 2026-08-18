import { createCrudService } from "./api.js";

export const adminService = {
  users: createCrudService("admin/users"),
  roles: createCrudService("admin/roles"),
  branches: createCrudService("admin/branches"),
  auditLog: createCrudService("admin/audit-log"),
};
