import express from 'express';
import { createExpense, getExpenses, updateExpense, deleteExpense } from '../controllers/expenseController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getExpenses);

// Write operations restricted to Admin and Financial Analyst
router.post('/', authorize('admin', 'financial_analyst'), createExpense);
router.put('/:id', authorize('admin', 'financial_analyst'), updateExpense);
router.delete('/:id', authorize('admin', 'financial_analyst'), deleteExpense);

export default router;
