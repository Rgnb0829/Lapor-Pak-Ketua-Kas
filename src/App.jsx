import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import CategoryManager from './components/CategoryManager';
import Reports from './components/Reports';
import { transactionsAPI, categoriesAPI } from './services/api';

function App() {
    const [activeView, setActiveView] = useState('dashboard');
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [theme, setTheme] = useState(() => {
        // Load theme from localStorage, default to 'light'
        return localStorage.getItem('theme') || 'light';
    });

    // Apply theme to document
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Fetch initial data
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            const [transactionsRes, categoriesRes, statsRes] = await Promise.all([
                transactionsAPI.getAll(),
                categoriesAPI.getAll(),
                transactionsAPI.getStats()
            ]);

            setTransactions(transactionsRes.data || []);
            setCategories(categoriesRes.data || []);
            setStats(statsRes.data || null);
        } catch (err) {
            console.error('Error fetching data:', err);
            setError('Gagal memuat data. Pastikan backend server berjalan.');
        } finally {
            setLoading(false);
        }
    };

    // Transaction handlers
    const handleAddTransaction = async (data) => {
        const result = await transactionsAPI.create(data);
        await fetchData(); // Refresh data
        return result;
    };

    const handleUpdateTransaction = async (id, data) => {
        const result = await transactionsAPI.update(id, data);
        await fetchData(); // Refresh data
        return result;
    };

    const handleDeleteTransaction = async (id) => {
        await transactionsAPI.delete(id);
        await fetchData(); // Refresh data
    };

    // Category handlers
    const handleAddCategory = async (data) => {
        const result = await categoriesAPI.create(data);
        await fetchData(); // Refresh data
        return result;
    };

    const handleUpdateCategory = async (id, data) => {
        const result = await categoriesAPI.update(id, data);
        await fetchData(); // Refresh data
        return result;
    };

    const handleDeleteCategory = async (id) => {
        await categoriesAPI.delete(id);
        await fetchData(); // Refresh data
    };

    const renderView = () => {
        if (loading) {
            return (
                <div className="container" style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
                    <div className="loading" style={{ width: '40px', height: '40px', margin: '0 auto' }}></div>
                    <p style={{ marginTop: 'var(--spacing-lg)' }}>Memuat data...</p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="container">
                    <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-2xl)', background: 'rgba(239, 68, 68, 0.1)' }}>
                        <h3 style={{ color: 'var(--danger)' }}>❌ {error}</h3>
                        <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--text-secondary)' }}>
                            Pastikan backend server berjalan di http://localhost:3000
                        </p>
                        <button className="btn btn-primary" onClick={fetchData} style={{ marginTop: 'var(--spacing-lg)' }}>
                            Coba Lagi
                        </button>
                    </div>
                </div>
            );
        }

        switch (activeView) {
            case 'dashboard':
                return (
                    <Dashboard
                        transactions={transactions}
                        stats={stats}
                        onNavigate={setActiveView}
                    />
                );
            case 'transactions':
                return (
                    <TransactionList
                        transactions={transactions}
                        categories={categories}
                        onAdd={handleAddTransaction}
                        onUpdate={handleUpdateTransaction}
                        onDelete={handleDeleteTransaction}
                    />
                );
            case 'categories':
                return (
                    <CategoryManager
                        categories={categories}
                        onAdd={handleAddCategory}
                        onUpdate={handleUpdateCategory}
                        onDelete={handleDeleteCategory}
                    />
                );
            case 'reports':
                return (
                    <Reports transactions={transactions} />
                );
            default:
                return <Dashboard transactions={transactions} stats={stats} onNavigate={setActiveView} />;
        }
    };

    return (
        <div className="app">
            <Navbar activeView={activeView} onViewChange={setActiveView} theme={theme} onThemeChange={setTheme} />
            <main className="main-content">
                {renderView()}
            </main>
            <footer style={{
                background: 'var(--bg-primary)',
                borderTop: '1px solid var(--border-color)',
                padding: 'var(--spacing-lg) 0',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                fontSize: '0.875rem'
            }}>
                <div className="container">
                    <p>© 2026 Lapor Pak Ketua. Dibuat dengan ❤️</p>
                </div>
            </footer>
        </div>
    );
}

export default App;
