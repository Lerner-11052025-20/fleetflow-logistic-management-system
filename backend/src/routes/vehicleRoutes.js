import express from 'express';
import { getVehicles, createVehicle, updateVehicle, deleteVehicle } from '../controllers/vehicleController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// All vehicle routes protected by auth
router.use(protect);

// Admin & Manager: Full CRUD | Dispatcher: View Only
router.get('/', authorize('admin', 'fleet_manager', 'dispatcher'), getVehicles);
router.post('/', authorize('admin', 'fleet_manager'), createVehicle);
router.put('/:id', authorize('admin', 'fleet_manager'), updateVehicle);
router.delete('/:id', authorize('admin', 'fleet_manager'), deleteVehicle);

export default router;
