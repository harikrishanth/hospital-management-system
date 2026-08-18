import { api } from "./api.js";

export const ehrService = {
  getRecord: (patientId) => api.get(`/ehr/${patientId}`).then((r) => r.data),
  updateRecord: (patientId, payload) => api.put(`/ehr/${patientId}`, payload).then((r) => r.data),
  prescribe: (patientId, payload) => api.post(`/ehr/${patientId}/prescriptions`, payload).then((r) => r.data),
  searchDrugs: (query) => api.get("/ehr/drugs/search", { params: { q: query } }).then((r) => r.data),
};
