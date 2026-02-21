import Vehicle from '../models/Vehicle.js';

/**
 * @desc    Get all vehicles with filtering and searching
 * @route   GET /api/vehicles
 */
export const getVehicles = async (req, res) => {
    try {
        const { search, type, status } = req.query;
        let query = {};

        if (search) {
            query.$or = [
                { licensePlate: { $regex: search, $options: 'i' } },
                { modelName: { $regex: search, $options: 'i' } }
            ];
        }
        if (type && type !== 'All Types') query.vehicleType = type;
        if (status && status !== 'All Status') query.status = status;

        const vehicles = await Vehicle.find(query).sort({ createdAt: -1 });
        res.json(vehicles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Create new vehicle
 * @route   POST /api/vehicles
 */
export const createVehicle = async (req, res) => {
    try {
        const { licensePlate, modelName, vehicleType, maxCapacity, odometer, status } = req.body;

        const exists = await Vehicle.findOne({ licensePlate: licensePlate.toUpperCase() });
        if (exists) return res.status(400).json({ message: 'License plate already registered' });

        const vehicle = await Vehicle.create({
            licensePlate,
            modelName,
            vehicleType,
            maxCapacity,
            odometer,
            status
        });

        res.status(201).json(vehicle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Update vehicle
 * @route   PUT /api/vehicles/:id
 */
export const updateVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

        // Validate odometer doesn't decrease
        if (req.body.odometer && req.body.odometer < vehicle.odometer) {
            return res.status(400).json({ message: 'Odometer cannot be less than current reading' });
        }

        const updatedVehicle = await Vehicle.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json(updatedVehicle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Delete vehicle
 * @route   DELETE /api/vehicles/:id
 */
export const deleteVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

        await vehicle.deleteOne();
        res.json({ message: 'Vehicle removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
