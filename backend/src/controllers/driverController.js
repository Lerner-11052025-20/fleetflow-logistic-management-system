import Driver from '../models/Driver.js';

/**
 * @desc    Get all drivers with filters
 * @route   GET /api/drivers
 * @access  Private
 */
export const getDrivers = async (req, res) => {
    try {
        const { search, dutyStatus, compliance } = req.query;
        let query = {};

        if (search) {
            query.$or = [
                { fullName: { $regex: search, $options: 'i' } },
                { licenseNumber: { $regex: search, $options: 'i' } }
            ];
        }

        if (dutyStatus && dutyStatus !== 'All') {
            query.dutyStatus = dutyStatus;
        }

        if (req.query.isAssigned !== undefined) {
            query.isAssigned = req.query.isAssigned === 'true';
        }

        let drivers = await Driver.find(query).sort({ safetyScore: -1 });

        // Filter by virtual field compliance if requested
        if (compliance && compliance !== 'All') {
            drivers = drivers.filter(d => d.complianceStatus === compliance);
        }

        res.json(drivers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Create a new driver
 * @route   POST /api/drivers
 * @access  Private (Admin, Safety Officer)
 */
export const createDriver = async (req, res) => {
    try {
        const driver = await Driver.create(req.body);
        res.status(201).json(driver);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Update driver details
 * @route   PUT /api/drivers/:id
 * @access  Private (Admin, Safety Officer)
 */
export const updateDriver = async (req, res) => {
    try {
        const driver = await Driver.findById(req.params.id);
        if (!driver) return res.status(404).json({ message: 'Driver not found' });

        // Update fields
        Object.assign(driver, req.body);
        await driver.save();

        res.json(driver);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Delete driver
 * @route   DELETE /api/drivers/:id
 * @access  Private (Admin)
 */
export const deleteDriver = async (req, res) => {
    try {
        const driver = await Driver.findById(req.params.id);
        if (!driver) return res.status(404).json({ message: 'Driver not found' });

        if (driver.isAssigned) {
            return res.status(400).json({ message: 'Cannot delete driver currently assigned to a trip' });
        }

        await driver.deleteOne();
        res.json({ message: 'Driver removed from system' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
