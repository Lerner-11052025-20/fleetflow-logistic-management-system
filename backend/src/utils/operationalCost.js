import mongoose from 'mongoose';
import Vehicle from '../models/Vehicle.js';
import Expense from '../models/Expense.js';
import Maintenance from '../models/Maintenance.js';

/**
 * @desc    Updates the vehicle's total operational cost by aggregating
 *          all trip expenses (fuel/misc) and maintenance costs.
 */
export const updateVehicleOperationalCost = async (vehicleId) => {
    try {
        const vId = new mongoose.Types.ObjectId(vehicleId);

        // 1. Aggregate Fuel Costs (Specifically summing fuelCost per user request)
        const fuelAgg = await Expense.aggregate([
            { $match: { vehicle: vId } },
            { $group: { _id: null, total: { $sum: '$fuelCost' } } }
        ]);

        // 2. Aggregate Maintenance Costs
        const maintenanceAgg = await Maintenance.aggregate([
            { $match: { vehicle: vId } },
            { $group: { _id: null, total: { $sum: '$estimatedCost' } } }
        ]);

        const totalFuel = fuelAgg.length > 0 ? fuelAgg[0].total : 0;
        const totalMaintenance = maintenanceAgg.length > 0 ? maintenanceAgg[0].total : 0;

        await Vehicle.findByIdAndUpdate(vehicleId, {
            totalFuelCost: totalFuel,
            totalOperationalCost: totalFuel + totalMaintenance
        });
    } catch (err) {
        console.error(`[OperationalCostSync] Failed for vehicle ${vehicleId}:`, err);
    }
};
