import { useState, useCallback } from 'react';
import { analyticsService } from '../services/analyticsService';

export const useAnalytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchAnalytics = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await analyticsService.getAdvancedAnalytics();
            setData(response);
        } catch (err) {
            setError(err?.message || 'Failed to fetch analytics');
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        data,
        stats: data?.operational || null,
        loading,
        error,
        fetchAnalytics,
        fetchStats: fetchAnalytics
    };
};
