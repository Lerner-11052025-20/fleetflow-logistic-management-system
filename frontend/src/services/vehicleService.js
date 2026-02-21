import api from './api';

export const vehicleService = {
    getVehicles: (params) => api.get('/vehicles', { params }),
    createVehicle: (data) => api.post('/vehicles', data),
    updateVehicle: (id, data) => api.put(`/vehicles/${id}`, data),
    deleteVehicle: (id) => api.delete(`/vehicles/${id}`),
};
