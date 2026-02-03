import db from '../config/database.js';

class Transaction {
    // Get all transactions
    static getAll() {
        return new Promise((resolve, reject) => {
            const query = `
        SELECT 
          t.id, t.type, t.amount, t.description, t.date, t.payment_method, t.created_at,
          c.id as category_id, c.name as category_name, c.icon as category_icon, c.color as category_color
        FROM transactions t
        LEFT JOIN categories c ON t.category_id = c.id
        ORDER BY t.date DESC, t.created_at DESC
      `;

            db.all(query, [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    // Get transaction by ID
    static getById(id) {
        return new Promise((resolve, reject) => {
            const query = `
        SELECT 
          t.id, t.type, t.amount, t.description, t.date, t.payment_method, t.created_at,
          c.id as category_id, c.name as category_name, c.icon as category_icon, c.color as category_color
        FROM transactions t
        LEFT JOIN categories c ON t.category_id = c.id
        WHERE t.id = ?
      `;

            db.get(query, [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    // Create new transaction
    static create(data) {
        return new Promise((resolve, reject) => {
            const { type, amount, category_id, description, date, payment_method } = data;
            const query = `
        INSERT INTO transactions (type, amount, category_id, description, date, payment_method)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

            db.run(query, [type, amount, category_id, description, date, payment_method || 'cash'], function (err) {
                if (err) reject(err);
                else resolve({ id: this.lastID });
            });
        });
    }

    // Update transaction
    static update(id, data) {
        return new Promise((resolve, reject) => {
            const { type, amount, category_id, description, date, payment_method } = data;
            const query = `
        UPDATE transactions
        SET type = ?, amount = ?, category_id = ?, description = ?, date = ?, payment_method = ?
        WHERE id = ?
      `;

            db.run(query, [type, amount, category_id, description, date, payment_method || 'cash', id], function (err) {
                if (err) reject(err);
                else resolve({ changes: this.changes });
            });
        });
    }

    // Delete transaction
    static delete(id) {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM transactions WHERE id = ?';

            db.run(query, [id], function (err) {
                if (err) reject(err);
                else resolve({ changes: this.changes });
            });
        });
    }

    // Get transactions by date range
    static getByDateRange(startDate, endDate) {
        return new Promise((resolve, reject) => {
            const query = `
        SELECT 
          t.id, t.type, t.amount, t.description, t.date, t.payment_method, t.created_at,
          c.id as category_id, c.name as category_name, c.icon as category_icon, c.color as category_color
        FROM transactions t
        LEFT JOIN categories c ON t.category_id = c.id
        WHERE t.date BETWEEN ? AND ?
        ORDER BY t.date DESC, t.created_at DESC
      `;

            db.all(query, [startDate, endDate], (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    // Get statistics
    static getStats() {
        return new Promise((resolve, reject) => {
            const query = `
        SELECT 
          type,
          SUM(amount) as total,
          COUNT(*) as count
        FROM transactions
        GROUP BY type
      `;

            db.all(query, [], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    const stats = {
                        totalIncome: 0,
                        totalExpense: 0,
                        balance: 0,
                        transactionCount: 0
                    };

                    rows.forEach(row => {
                        if (row.type === 'income') {
                            stats.totalIncome = row.total || 0;
                        } else if (row.type === 'expense') {
                            stats.totalExpense = row.total || 0;
                        }
                        stats.transactionCount += row.count || 0;
                    });

                    stats.balance = stats.totalIncome - stats.totalExpense;
                    resolve(stats);
                }
            });
        });
    }
}

export default Transaction;
