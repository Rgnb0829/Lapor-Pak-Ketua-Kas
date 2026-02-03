import Transaction from '../models/Transaction.js';

// Get all transactions
export const getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.getAll();
        res.json({ success: true, data: transactions });
    } catch (error) {
        console.error('Error getting transactions:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch transactions' });
    }
};

// Get transaction by ID
export const getTransactionById = async (req, res) => {
    try {
        const { id } = req.params;
        const transaction = await Transaction.getById(id);

        if (!transaction) {
            return res.status(404).json({ success: false, error: 'Transaction not found' });
        }

        res.json({ success: true, data: transaction });
    } catch (error) {
        console.error('Error getting transaction:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch transaction' });
    }
};

// Create new transaction
export const createTransaction = async (req, res) => {
    try {
        const { type, amount, category_id, description, date, payment_method } = req.body;

        // Validation
        if (!type || !amount || !date) {
            return res.status(400).json({
                success: false,
                error: 'Type, amount, and date are required'
            });
        }

        if (type !== 'income' && type !== 'expense') {
            return res.status(400).json({
                success: false,
                error: 'Type must be either "income" or "expense"'
            });
        }

        if (amount <= 0) {
            return res.status(400).json({
                success: false,
                error: 'Amount must be greater than 0'
            });
        }

        if (payment_method && payment_method !== 'cash' && payment_method !== 'cashless') {
            return res.status(400).json({
                success: false,
                error: 'Payment method must be either "cash" or "cashless"'
            });
        }

        const result = await Transaction.create({ type, amount, category_id, description, date, payment_method });
        const newTransaction = await Transaction.getById(result.id);

        res.status(201).json({ success: true, data: newTransaction });
    } catch (error) {
        console.error('Error creating transaction:', error);
        res.status(500).json({ success: false, error: 'Failed to create transaction' });
    }
};

// Update transaction
export const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const { type, amount, category_id, description, date, payment_method } = req.body;

        // Validation
        if (!type || !amount || !date) {
            return res.status(400).json({
                success: false,
                error: 'Type, amount, and date are required'
            });
        }

        if (type !== 'income' && type !== 'expense') {
            return res.status(400).json({
                success: false,
                error: 'Type must be either "income" or "expense"'
            });
        }

        if (amount <= 0) {
            return res.status(400).json({
                success: false,
                error: 'Amount must be greater than 0'
            });
        }

        if (payment_method && payment_method !== 'cash' && payment_method !== 'cashless') {
            return res.status(400).json({
                success: false,
                error: 'Payment method must be either "cash" or "cashless"'
            });
        }

        const result = await Transaction.update(id, { type, amount, category_id, description, date, payment_method });

        if (result.changes === 0) {
            return res.status(404).json({ success: false, error: 'Transaction not found' });
        }

        const updatedTransaction = await Transaction.getById(id);
        res.json({ success: true, data: updatedTransaction });
    } catch (error) {
        console.error('Error updating transaction:', error);
        res.status(500).json({ success: false, error: 'Failed to update transaction' });
    }
};

// Delete transaction
export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Transaction.delete(id);

        if (result.changes === 0) {
            return res.status(404).json({ success: false, error: 'Transaction not found' });
        }

        res.json({ success: true, message: 'Transaction deleted successfully' });
    } catch (error) {
        console.error('Error deleting transaction:', error);
        res.status(500).json({ success: false, error: 'Failed to delete transaction' });
    }
};

// Get transaction statistics
export const getTransactionStats = async (req, res) => {
    try {
        const stats = await Transaction.getStats();
        res.json({ success: true, data: stats });
    } catch (error) {
        console.error('Error getting stats:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch statistics' });
    }
};
