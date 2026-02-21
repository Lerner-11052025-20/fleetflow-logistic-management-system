import express from 'express';
import { getDrivers, createDriver, updateDriver, deleteDriver } from '../controllers/driverController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getDrivers);

// Write operations restricted to Admin and Safety Officer
router.post('/', authorize('admin', 'safety_officer'), createDriver);
router.put('/:id', authorize('admin', 'safety_officer'), updateDriver);

// Delete restricted to Admin and Safety Officer
router.delete('/:id', authorize('admin', 'safety_officer'), deleteDriver);

export default router;
