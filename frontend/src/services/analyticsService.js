import api from './api';

export const analyticsService = {
    getStats: () => api.get('/analytics/stats'),
    getDistribution: () => api.get('/analytics/distribution'),
};
