import express from 'express';
import cors from 'cors';
import { initializeDatabase } from './config/database.js';
import transactionRoutes from './routes/transactions.js';
import categoryRoutes from './routes/categories.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

// Routes
app.get('/', (req, res) => {
    res.json({
        message: 'API Manajemen Kas dan Keuangan',
        version: '1.0.0',
        endpoints: {
            transactions: '/api/transactions',
            categories: '/api/categories'
        }
    });
});

app.use('/api/transactions', transactionRoutes);
app.use('/api/categories', categoryRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, error: 'Endpoint not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: err.message
    });
});

// Initialize database and start server
initializeDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`✅ Server running on http://localhost:${PORT}`);
            console.log(`📊 Database initialized successfully`);
        });
    })
    .catch((err) => {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    });

export default app;
