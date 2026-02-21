import express from 'express';
import { createTrip, getTrips, updateTripStatus } from '../controllers/tripController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getTrips);

// Only Admin and Dispatcher can create or update status
router.post('/', authorize('admin', 'dispatcher'), createTrip);
router.put('/:id/status', authorize('admin', 'dispatcher'), updateTripStatus);

export default router;
