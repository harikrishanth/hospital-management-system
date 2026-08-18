import { api, createCrudService } from "./api.js";

export const billingService = {
  invoices: createCrudService("billing/invoices"),
  claims: createCrudService("billing/claims"),
  payOnline: (invoiceId, payload) => api.post(`/billing/invoices/${invoiceId}/pay`, payload).then((r) => r.data),
};
