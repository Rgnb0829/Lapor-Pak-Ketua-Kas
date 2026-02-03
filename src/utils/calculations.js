// Calculate total income from transactions
export const calculateTotalIncome = (transactions) => {
    return transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
};

// Calculate total expenses from transactions
export const calculateTotalExpense = (transactions) => {
    return transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
};

// Calculate balance
export const calculateBalance = (transactions) => {
    const income = calculateTotalIncome(transactions);
    const expense = calculateTotalExpense(transactions);
    return income - expense;
};

// Calculate totals by category
export const calculateByCategory = (transactions) => {
    const byCategory = {};

    transactions.forEach(transaction => {
        const categoryName = transaction.category_name || 'Uncategorized';
        const amount = parseFloat(transaction.amount || 0);

        if (!byCategory[categoryName]) {
            byCategory[categoryName] = {
                name: categoryName,
                icon: transaction.category_icon,
                color: transaction.category_color,
                total: 0,
                count: 0,
                type: transaction.type
            };
        }

        byCategory[categoryName].total += amount;
        byCategory[categoryName].count += 1;
    });

    return Object.values(byCategory);
};

// Filter transactions by date range
export const filterByDateRange = (transactions, startDate, endDate) => {
    if (!startDate && !endDate) return transactions;

    return transactions.filter(transaction => {
        const transactionDate = new Date(transaction.date);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        if (start && end) {
            return transactionDate >= start && transactionDate <= end;
        } else if (start) {
            return transactionDate >= start;
        } else if (end) {
            return transactionDate <= end;
        }

        return true;
    });
};

// Group transactions by month
export const groupByMonth = (transactions) => {
    const byMonth = {};

    transactions.forEach(transaction => {
        const date = new Date(transaction.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

        if (!byMonth[monthKey]) {
            byMonth[monthKey] = {
                month: monthKey,
                income: 0,
                expense: 0,
                transactions: []
            };
        }

        const amount = parseFloat(transaction.amount || 0);
        if (transaction.type === 'income') {
            byMonth[monthKey].income += amount;
        } else {
            byMonth[monthKey].expense += amount;
        }

        byMonth[monthKey].transactions.push(transaction);
    });

    return Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month));
};
