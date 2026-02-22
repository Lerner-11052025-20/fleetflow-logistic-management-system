import { useState, useCallback } from 'react';
import { analyticsService } from '../services/analyticsService';

export const useAnalytics = () => {
    const [data, setData] = useState(null);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState(null);
    const [latency, setLatency] = useState(0);

    const fetchAnalytics = useCallback(async (background = false) => {
        const start = performance.now();
        if (background) setIsRefreshing(true);
        else setLoading(true);

        setError(null);
        try {
            const response = await analyticsService.getAdvancedAnalytics();
            setData(response);
            setLatency(Math.round(performance.now() - start));
        } catch (err) {
            setError(err?.message || 'Failed to fetch analytics');
        } finally {
            setLoading(false);
            setIsRefreshing(false);
        }
    }, []);

    const fetchStats = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await analyticsService.getStats();
            setStats(response);
        } catch (err) {
            setError(err?.message || 'Failed to fetch stats');
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        data,
        stats,
        loading,
        isRefreshing,
        error,
        latency,
        fetchAnalytics,
        fetchStats
    };
};
