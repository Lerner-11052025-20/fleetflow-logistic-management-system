import Vehicle from '../models/Vehicle.js';
// import Trip from '../models/Trip.js'; // Future module

/**
 * @desc    Get global fleet statistics
 * @route   GET /api/analytics/stats
 * @access  Private
 */
export const getDashboardStats = async (req, res) => {
    try {
        const totalVehicles = await Vehicle.countDocuments({ status: { $ne: 'Retired' } });
        const activeVehicles = await Vehicle.countDocuments({ status: 'On Trip' });
        const maintenanceVehicles = await Vehicle.countDocuments({ status: 'In Shop' });

        // Simple utilization calculation
        const utilizationRate = totalVehicles > 0
            ? Math.round((activeVehicles / totalVehicles) * 100)
            : 0;

        // Mocking pending cargo/trips until that module is implemented
        const pendingCargo = 0;

        res.json({
            activeFleet: activeVehicles,
            maintenanceAlerts: maintenanceVehicles,
            utilizationRate,
            pendingCargo,
            totalActiveAssets: totalVehicles
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Get fleet distribution by type
 * @route   GET /api/analytics/distribution
 * @access  Private
 */
export const getFleetDistribution = async (req, res) => {
    try {
        const stats = await Vehicle.aggregate([
            { $match: { status: { $ne: 'Retired' } } },
            { $group: { _id: '$vehicleType', count: { $sum: 1 } } }
        ]);
        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
