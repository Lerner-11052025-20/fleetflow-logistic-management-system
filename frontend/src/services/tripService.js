import api from './api';

export const tripService = {
    getTrips: () => api.get('/trips'),
    createTrip: (data) => api.post('/trips', data),
    updateStatus: (id, status) => api.put(`/trips/${id}/status`, { status }),
};

export const driverService = {
    getDrivers: (params) => api.get('/drivers', { params }),
};
