import { useState, useCallback } from 'react';
import { tripService } from '../services/tripService';

export const useTrips = () => {
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchTrips = useCallback(async () => {
        setLoading(true);
        try {
            const data = await tripService.getTrips();
            setTrips(data);
        } catch (err) {
            setError(err?.message || 'Failed to fetch trips');
        } finally {
            setLoading(false);
        }
    }, []);

    const createTrip = async (data) => {
        try {
            return await tripService.createTrip(data);
        } catch (err) {
            throw err;
        }
    };

    const updateStatus = async (id, status) => {
        try {
            return await tripService.updateStatus(id, status);
        } catch (err) {
            throw err;
        }
    };

    return { trips, loading, error, fetchTrips, createTrip, updateStatus };
};
