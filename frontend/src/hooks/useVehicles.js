import { useState, useCallback, useEffect } from 'react';
import { vehicleService } from '../services/vehicleService';

export const useVehicles = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchVehicles = useCallback(async (filters = {}) => {
        setLoading(true);
        setError(null);
        try {
            const data = await vehicleService.getVehicles(filters);
            setVehicles(data);
        } catch (err) {
            setError(err?.message || 'Failed to fetch vehicles');
        } finally {
            setLoading(false);
        }
    }, []);

    const addVehicle = async (data) => {
        try {
            const newVehicle = await vehicleService.createVehicle(data);
            // Optimistic update handled by caller or simple re-fetch
            return newVehicle;
        } catch (err) {
            throw err;
        }
    };

    const editVehicle = async (id, data) => {
        try {
            const updated = await vehicleService.updateVehicle(id, data);
            return updated;
        } catch (err) {
            throw err;
        }
    };

    const removeVehicle = async (id) => {
        try {
            await vehicleService.deleteVehicle(id);
        } catch (err) {
            throw err;
        }
    };

    return {
        vehicles,
        loading,
        error,
        fetchVehicles,
        addVehicle,
        editVehicle,
        removeVehicle
    };
};
