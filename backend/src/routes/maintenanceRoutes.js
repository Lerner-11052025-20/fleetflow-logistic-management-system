import express from 'express';
import { createServiceLog, getServiceLogs, updateServiceLog, deleteServiceLog } from '../controllers/maintenanceController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getServiceLogs);

// Write operations restricted to Admin and Fleet Manager
router.post('/', authorize('admin', 'fleet_manager'), createServiceLog);
router.put('/:id', authorize('admin', 'fleet_manager'), updateServiceLog);
router.delete('/:id', authorize('admin', 'fleet_manager'), deleteServiceLog);

export default router;
