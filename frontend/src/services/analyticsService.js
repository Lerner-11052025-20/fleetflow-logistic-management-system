import api from './api';

export const analyticsService = {
    getStats: () => api.get('/analytics/stats'),
    getAdvancedAnalytics: () => api.get('/analytics/advanced'),
    getDistribution: () => api.get('/analytics/distribution'),
};
