import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, '../../database.sqlite');

// Create database connection
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to database:', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

// Initialize database schema
export const initializeDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Create categories table
      db.run(`
        CREATE TABLE IF NOT EXISTS categories (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          type TEXT NOT NULL CHECK(type IN ('income', 'expense')),
          icon TEXT,
          color TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Error creating categories table:', err);
          reject(err);
        }
      });

      // Create transactions table
      db.run(`
        CREATE TABLE IF NOT EXISTS transactions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          type TEXT NOT NULL CHECK(type IN ('income', 'expense')),
          amount REAL NOT NULL,
          category_id INTEGER,
          description TEXT,
          date DATE NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
        )
      `, (err) => {
        if (err) {
          console.error('Error creating transactions table:', err);
          reject(err);
        }
      });

      // Migration: Add payment_method column if it doesn't exist
      db.get("PRAGMA table_info(transactions)", (err, result) => {
        if (err) {
          console.error('Error checking transactions table schema:', err);
          return;
        }

        // Check if payment_method column exists
        db.all("PRAGMA table_info(transactions)", (err, columns) => {
          if (err) {
            console.error('Error reading table info:', err);
            return;
          }

          const hasPaymentMethod = columns.some(col => col.name === 'payment_method');

          if (!hasPaymentMethod) {
            db.run(`
              ALTER TABLE transactions 
              ADD COLUMN payment_method TEXT DEFAULT 'cash' 
              CHECK(payment_method IN ('cash', 'cashless'))
            `, (err) => {
              if (err) {
                console.error('Error adding payment_method column:', err);
              } else {
                console.log('✅ Migration: payment_method column added successfully');
              }
            });
          }
        });
      });

      // Seed default categories
      db.get("SELECT COUNT(*) as count FROM categories", (err, row) => {
        if (err) {
          console.error('Error checking categories:', err);
          reject(err);
          return;
        }

        if (row.count === 0) {
          const defaultCategories = [
            { name: 'Gaji', type: 'income', icon: '💰', color: '#10b981' },
            { name: 'Bonus', type: 'income', icon: '🎁', color: '#3b82f6' },
            { name: 'Investasi', type: 'income', icon: '📈', color: '#8b5cf6' },
            { name: 'Lainnya', type: 'income', icon: '💵', color: '#06b6d4' },
            { name: 'Makanan & Minuman', type: 'expense', icon: '🍔', color: '#ef4444' },
            { name: 'Transport', type: 'expense', icon: '🚗', color: '#f59e0b' },
            { name: 'Belanja', type: 'expense', icon: '🛍️', color: '#ec4899' },
            { name: 'Tagihan', type: 'expense', icon: '📄', color: '#6366f1' },
            { name: 'Kesehatan', type: 'expense', icon: '🏥', color: '#14b8a6' },
            { name: 'Hiburan', type: 'expense', icon: '🎬', color: '#a855f7' },
            { name: 'Pendidikan', type: 'expense', icon: '📚', color: '#0ea5e9' },
            { name: 'Lainnya', type: 'expense', icon: '💸', color: '#64748b' }
          ];

          const stmt = db.prepare("INSERT INTO categories (name, type, icon, color) VALUES (?, ?, ?, ?)");
          defaultCategories.forEach(cat => {
            stmt.run(cat.name, cat.type, cat.icon, cat.color);
          });
          stmt.finalize();

          console.log('Default categories seeded');
        }

        resolve();
      });
    });
  });
};

export default db;
