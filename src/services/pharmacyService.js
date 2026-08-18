import { api, createCrudService } from "./api.js";

export const pharmacyService = {
  inventory: createCrudService("pharmacy/inventory"),
  purchaseOrders: createCrudService("pharmacy/purchase-orders"),
  dispense: (prescriptionId, payload) => api.post(`/pharmacy/dispense/${prescriptionId}`, payload).then((r) => r.data),
};
