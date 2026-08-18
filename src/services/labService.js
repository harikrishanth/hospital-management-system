import { api, createCrudService } from "./api.js";

export const labService = {
  orders: createCrudService("lab/orders"),
  getSamples: (params) => api.get("/lab/samples", { params }).then((r) => r.data),
  updateSampleStage: (sampleId, stage) => api.patch(`/lab/samples/${sampleId}`, { stage }).then((r) => r.data),
  getReport: (orderId) => api.get(`/lab/${orderId}/report`).then((r) => r.data),
};
