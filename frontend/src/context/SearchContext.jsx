import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { vehicleService } from '../services/vehicleService';
import { tripService, driverService } from '../services/tripService';

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({
        vehicles: [],
        trips: [],
        drivers: []
    });
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const performSearch = useCallback(async (searchQuery) => {
        if (!searchQuery || searchQuery.length < 2) {
            setResults({ vehicles: [], trips: [], drivers: [] });
            return;
        }

        setLoading(true);
        try {
            // In a real app, these would be dedicated search endpoints
            // For now, we aggregate results from main fetches
            const [vehicles, trips, driversResponse] = await Promise.all([
                vehicleService.getVehicles(),
                tripService.getTrips(),
                driverService.getDrivers()
            ]);

            const term = searchQuery.toLowerCase();

            const filteredVehicles = vehicles.filter(v =>
                v.licensePlate?.toLowerCase().includes(term) ||
                v.modelName?.toLowerCase().includes(term) ||
                v.vehicleType?.toLowerCase().includes(term)
            ).slice(0, 5);

            const filteredTrips = trips.filter(t =>
                t.tripId?.toLowerCase().includes(term) ||
                t.status?.toLowerCase().includes(term) ||
                t.origin?.toLowerCase().includes(term) ||
                t.destination?.toLowerCase().includes(term)
            ).slice(0, 5);

            const filteredDrivers = (driversResponse.data || driversResponse || []).filter(d =>
                d.fullName?.toLowerCase().includes(term) ||
                d.licenseNumber?.toLowerCase().includes(term) ||
                d.phoneNumber?.includes(term)
            ).slice(0, 5);

            setResults({
                vehicles: filteredVehicles,
                trips: filteredTrips,
                drivers: filteredDrivers
            });
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (query) performSearch(query);
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [query, performSearch]);

    const value = {
        query,
        setQuery,
        results,
        loading,
        isOpen,
        setIsOpen
    };

    return (
        <SearchContext.Provider value={value}>
            {children}
        </SearchContext.Provider>
    );
};

export const useSearch = () => {
    const context = useContext(SearchContext);
    if (!context) {
        throw new Error('useSearch must be used within a SearchProvider');
    }
    return context;
};
