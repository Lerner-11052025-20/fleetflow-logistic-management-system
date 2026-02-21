import express from 'express';
import { getDashboardStats, getAdvancedAnalytics } from '../controllers/analyticsController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/stats', getDashboardStats);
router.get('/advanced', getAdvancedAnalytics);

export default router;
