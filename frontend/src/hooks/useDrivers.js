import { useState, useCallback } from 'react';
import { driverService } from '../services/tripService';

export const useDrivers = () => {
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchDrivers = useCallback(async (params) => {
        setLoading(true);
        try {
            const data = await driverService.getDrivers(params);
            setDrivers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    return { drivers, loading, fetchDrivers };
};
