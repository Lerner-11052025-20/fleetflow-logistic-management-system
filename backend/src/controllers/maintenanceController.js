import Maintenance from '../models/Maintenance.js';
import Vehicle from '../models/Vehicle.js';
import { updateVehicleOperationalCost } from '../utils/operationalCost.js';

/**
 * @desc    Create new service log
 * @route   POST /api/maintenance
 * @access  Private (Admin, Fleet Manager)
 */
export const createServiceLog = async (req, res) => {
    try {
        const { vehicle: vehicleId, status } = req.body;

        // 1. Create the log
        const log = await Maintenance.create(req.body);

        // 2. Automate Vehicle Status
        // If status is New or In Progress, vehicle must be 'In Shop'
        if (['New', 'In Progress'].includes(status)) {
            await Vehicle.findByIdAndUpdate(vehicleId, { status: 'In Shop' });
        } else if (status === 'Completed') {
            await Vehicle.findByIdAndUpdate(vehicleId, { status: 'Available' });
        }

        await updateVehicleOperationalCost(vehicleId);

        res.status(201).json(log);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Get all service logs
 * @route   GET /api/maintenance
 * @access  Private
 */
export const getServiceLogs = async (req, res) => {
    try {
        const logs = await Maintenance.find()
            .populate('vehicle', 'licensePlate modelName status')
            .sort({ createdAt: -1 });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Update service status
 * @route   PUT /api/maintenance/:id
 * @access  Private (Admin, Fleet Manager)
 */
export const updateServiceLog = async (req, res) => {
    try {
        const { status } = req.body;
        const log = await Maintenance.findById(req.params.id);
        if (!log) return res.status(404).json({ message: 'Log not found' });

        log.status = status;
        // Also update other fields if provided
        if (req.body.serviceType) log.serviceType = req.body.serviceType;
        if (req.body.description !== undefined) log.description = req.body.description;
        if (req.body.estimatedCost !== undefined) log.estimatedCost = req.body.estimatedCost;

        await log.save();

        // Sync Vehicle Status
        if (['New', 'In Progress'].includes(status)) {
            await Vehicle.findByIdAndUpdate(log.vehicle, { status: 'In Shop' });
        } else if (status === 'Completed') {
            await Vehicle.findByIdAndUpdate(log.vehicle, { status: 'Available' });
        }

        await updateVehicleOperationalCost(log.vehicle);

        res.json(log);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Delete service log
 * @route   DELETE /api/maintenance/:id
 * @access  Private (Admin, Fleet Manager)
 */
export const deleteServiceLog = async (req, res) => {
    try {
        const log = await Maintenance.findById(req.params.id);
        if (!log) return res.status(404).json({ message: 'Log not found' });

        // If deleting an active log, we should check if we need to release the vehicle
        // However, a delete is a "hard" action - we'll release back to Available for safety
        if (['New', 'In Progress'].includes(log.status)) {
            await Vehicle.findByIdAndUpdate(log.vehicle, { status: 'Available' });
        }

        const vehicleId = log.vehicle;
        await log.deleteOne();

        await updateVehicleOperationalCost(vehicleId);

        res.json({ message: 'Service log removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
