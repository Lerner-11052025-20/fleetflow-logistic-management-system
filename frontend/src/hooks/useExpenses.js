import { useState, useCallback } from 'react';
import { expenseService } from '../services/expenseService';

export const useExpenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchExpenses = useCallback(async () => {
        setLoading(true);
        try {
            const data = await expenseService.getExpenses();
            setExpenses(data);
        } catch (err) {
            setError(err?.message || 'Failed to fetch expenses');
        } finally {
            setLoading(false);
        }
    }, []);

    const createExpense = async (data) => {
        try {
            return await expenseService.createExpense(data);
        } catch (err) {
            throw err;
        }
    };

    const updateExpense = async (id, data) => {
        try {
            return await expenseService.updateExpense(id, data);
        } catch (err) {
            throw err;
        }
    };

    const deleteExpense = async (id) => {
        try {
            return await expenseService.deleteExpense(id);
        } catch (err) {
            throw err;
        }
    };

    return { expenses, loading, error, fetchExpenses, createExpense, updateExpense, deleteExpense };
};
