import api from './api';

export const maintenanceService = {
    getLogs: () => api.get('/maintenance'),
    createLog: (data) => api.post('/maintenance', data),
    updateLog: (id, data) => api.put(`/maintenance/${id}`, data),
    deleteLog: (id) => api.delete(`/maintenance/${id}`),
};
