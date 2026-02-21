import Trip from '../models/Trip.js';
import Vehicle from '../models/Vehicle.js';
import Driver from '../models/Driver.js';

/**
 * @desc    Create new trip
 * @route   POST /api/trips
 * @access  Private (Admin, Dispatcher)
 */
export const createTrip = async (req, res) => {
    try {
        const { vehicle: vehicleId, driver: driverId, cargoWeight } = req.body;

        // 1. Validate Vehicle
        const vehicle = await Vehicle.findById(vehicleId);
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
        if (vehicle.status !== 'Available') {
            return res.status(400).json({ message: 'Vehicle is currently unavailable' });
        }
        if (cargoWeight > vehicle.maxCapacity) {
            return res.status(400).json({ message: `Cargo weight (${cargoWeight}kg) exceeds vehicle capacity (${vehicle.maxCapacity}kg)` });
        }

        // 2. Validate Driver
        const driver = await Driver.findById(driverId);
        if (!driver) return res.status(404).json({ message: 'Driver not found' });
        if (driver.dutyStatus !== 'On Duty' || driver.isAssigned) {
            return res.status(400).json({ message: 'Driver is currently unavailable or assigned to another trip' });
        }

        // 3. Create Trip
        const trip = await Trip.create(req.body);

        // 4. Sync Resource Status (Atomic-ish)
        await Vehicle.findByIdAndUpdate(vehicleId, { status: 'On Trip' });
        await Driver.findByIdAndUpdate(driverId, { isAssigned: true, currentTrip: trip._id });

        res.status(201).json(trip);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Get all trips with population
 * @route   GET /api/trips
 * @access  Private
 */
export const getTrips = async (req, res) => {
    try {
        const trips = await Trip.find()
            .populate('vehicle', 'licensePlate modelName vehicleType maxCapacity')
            .populate('driver', 'fullName phone')
            .sort({ createdAt: -1 });
        res.json(trips);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Update trip status
 * @route   PUT /api/trips/:id/status
 * @access  Private
 */
export const updateTripStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const trip = await Trip.findById(req.params.id);
        if (!trip) return res.status(404).json({ message: 'Trip not found' });

        trip.status = status;
        if (req.body.revenue !== undefined) trip.revenue = req.body.revenue;
        await trip.save();

        // If completed or cancelled, release resources
        if (['Completed', 'Cancelled'].includes(status)) {
            await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'Available' });
            await Driver.findByIdAndUpdate(trip.driver, { isAssigned: false, currentTrip: null });
        }

        res.json(trip);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
