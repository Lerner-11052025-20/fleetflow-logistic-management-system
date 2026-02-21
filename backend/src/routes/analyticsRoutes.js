import express from 'express';
import { getDashboardStats, getFleetDistribution } from '../controllers/analyticsController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/stats', getDashboardStats);
router.get('/distribution', getFleetDistribution);

export default router;
