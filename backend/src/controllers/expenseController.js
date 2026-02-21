import Expense from '../models/Expense.js';
import Trip from '../models/Trip.js';
import Vehicle from '../models/Vehicle.js';
import { updateVehicleOperationalCost } from '../utils/operationalCost.js';

/**
 * @desc    Add new expense record
 * @route   POST /api/expenses
 * @access  Private (Admin, Financial Analyst)
 */
export const createExpense = async (req, res) => {
    try {
        const { trip: tripId } = req.body;

        // 1. Verify Trip status
        const trip = await Trip.findById(tripId);
        if (!trip) return res.status(404).json({ message: 'Trip not found' });
        if (trip.status !== 'Completed') {
            return res.status(400).json({ message: 'Expenses can only be recorded for completed trips' });
        }

        // 2. Check if expense already exists for this trip
        const existing = await Expense.findOne({ trip: tripId });
        if (existing) return res.status(400).json({ message: 'Expense already recorded for this trip' });

        // 3. Create expense
        const expenseData = {
            ...req.body,
            vehicle: trip.vehicle,
            driver: trip.driver
        };
        const expense = await Expense.create(expenseData);

        // 4. Update vehicle operational cost
        await updateVehicleOperationalCost(trip.vehicle);

        res.status(201).json(expense);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Get all expenses
 * @route   GET /api/expenses
 * @access  Private
 */
export const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find()
            .populate('trip', 'tripId')
            .populate('vehicle', 'licensePlate modelName')
            .populate('driver', 'fullName')
            .sort({ date: -1 });
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Update expense record
 * @route   PUT /api/expenses/:id
 * @access  Private (Admin, Financial Analyst)
 */
export const updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if (!expense) return res.status(404).json({ message: 'Expense record not found' });

        Object.assign(expense, req.body);
        await expense.save();

        await updateVehicleOperationalCost(expense.vehicle);

        res.json(expense);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

/**
 * @desc    Delete expense record
 * @route   DELETE /api/expenses/:id
 * @access  Private (Admin, Financial Analyst)
 */
export const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if (!expense) return res.status(404).json({ message: 'Expense record not found' });

        const vehicleId = expense.vehicle;
        await expense.deleteOne();

        await updateVehicleOperationalCost(vehicleId);

        res.json({ message: 'Expense record removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
