import { api, createCrudService } from "./api.js";

export const ipdService = {
  ...createCrudService("ipd/admissions"),
  getBeds: (params) => api.get("/ipd/beds", { params }).then((r) => r.data),
  getVitals: (admissionId) => api.get(`/ipd/${admissionId}/vitals`).then((r) => r.data),
  recordVitals: (admissionId, payload) => api.post(`/ipd/${admissionId}/vitals`, payload).then((r) => r.data),
  discharge: (admissionId, payload) => api.post(`/ipd/${admissionId}/discharge`, payload).then((r) => r.data),
};
