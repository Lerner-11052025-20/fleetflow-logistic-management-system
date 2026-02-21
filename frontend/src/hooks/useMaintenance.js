import { useState, useCallback } from 'react';
import { maintenanceService } from '../services/maintenanceService';

export const useMaintenance = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchLogs = useCallback(async () => {
        setLoading(true);
        try {
            const data = await maintenanceService.getLogs();
            setLogs(data);
        } catch (err) {
            setError(err?.message || 'Failed to fetch logs');
        } finally {
            setLoading(false);
        }
    }, []);

    const createLog = async (data) => {
        try {
            return await maintenanceService.createLog(data);
        } catch (err) {
            throw err;
        }
    };

    const updateLog = async (id, data) => {
        try {
            return await maintenanceService.updateLog(id, data);
        } catch (err) {
            throw err;
        }
    };

    const deleteLog = async (id) => {
        try {
            return await maintenanceService.deleteLog(id);
        } catch (err) {
            throw err;
        }
    };

    return { logs, loading, error, fetchLogs, createLog, updateLog, deleteLog };
};
