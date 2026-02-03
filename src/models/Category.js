import db from '../config/database.js';

class Category {
    // Get all categories
    static getAll() {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM categories ORDER BY type, name';

            db.all(query, [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    // Get category by ID
    static getById(id) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM categories WHERE id = ?';

            db.get(query, [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    // Create new category
    static create(data) {
        return new Promise((resolve, reject) => {
            const { name, type, icon, color } = data;
            const query = 'INSERT INTO categories (name, type, icon, color) VALUES (?, ?, ?, ?)';

            db.run(query, [name, type, icon, color], function (err) {
                if (err) reject(err);
                else resolve({ id: this.lastID });
            });
        });
    }

    // Update category
    static update(id, data) {
        return new Promise((resolve, reject) => {
            const { name, type, icon, color } = data;
            const query = 'UPDATE categories SET name = ?, type = ?, icon = ?, color = ? WHERE id = ?';

            db.run(query, [name, type, icon, color, id], function (err) {
                if (err) reject(err);
                else resolve({ changes: this.changes });
            });
        });
    }

    // Delete category
    static delete(id) {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM categories WHERE id = ?';

            db.run(query, [id], function (err) {
                if (err) reject(err);
                else resolve({ changes: this.changes });
            });
        });
    }

    // Get categories by type
    static getByType(type) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM categories WHERE type = ? ORDER BY name';

            db.all(query, [type], (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }
}

export default Category;
