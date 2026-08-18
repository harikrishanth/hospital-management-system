import { api, createCrudService } from "./api.js";

export const appointmentService = {
  ...createCrudService("appointments"),
  getSlots: (doctorId, date) => api.get(`/appointments/slots`, { params: { doctorId, date } }).then((r) => r.data),
  getQueue: (department) => api.get(`/appointments/queue`, { params: { department } }).then((r) => r.data),
};
