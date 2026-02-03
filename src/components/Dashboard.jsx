import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Wallet, ArrowRight } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { formatCurrency, formatDate } from '../utils/formatters';
import { calculateTotalIncome, calculateTotalExpense, calculateBalance, groupByMonth } from '../utils/calculations';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Dashboard = ({ transactions, stats, onNavigate }) => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        if (transactions && transactions.length > 0) {
            const monthlyData = groupByMonth(transactions);
            const last6Months = monthlyData.slice(-6);

            setChartData({
                labels: last6Months.map(m => {
                    const [year, month] = m.month.split('-');
                    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
                    return `${monthNames[parseInt(month) - 1]} ${year}`;
                }),
                datasets: [
                    {
                        label: 'Pendapatan',
                        data: last6Months.map(m => m.income),
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        fill: true,
                        tension: 0.4,
                    },
                    {
                        label: 'Pengeluaran',
                        data: last6Months.map(m => m.expense),
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        fill: true,
                        tension: 0.4,
                    },
                ],
            });
        }
    }, [transactions]);

    const totalIncome = stats?.totalIncome || calculateTotalIncome(transactions || []);
    const totalExpense = stats?.totalExpense || calculateTotalExpense(transactions || []);
    const balance = stats?.balance || calculateBalance(transactions || []);

    const recentTransactions = (transactions || []).slice(0, 5);

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            tooltip: {
                callbacks: {
                    label: (context) => {
                        return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
                    },
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: (value) => formatCurrency(value),
                },
            },
        },
    };

    return (
        <div className="fade-in">
            <div className="container">
                <h2 style={{ marginBottom: 'var(--spacing-xl)' }}>Dashboard</h2>

                {/* Stats Cards */}
                <div className="grid grid-3" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
                            <TrendingUp size={24} style={{ color: 'var(--success)' }} />
                        </div>
                        <div className="stat-label">Total Pendapatan</div>
                        <div className="stat-value" style={{ color: 'var(--success)' }}>
                            {formatCurrency(totalIncome)}
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(239, 68, 68, 0.1)' }}>
                            <TrendingDown size={24} style={{ color: 'var(--danger)' }} />
                        </div>
                        <div className="stat-label">Total Pengeluaran</div>
                        <div className="stat-value" style={{ color: 'var(--danger)' }}>
                            {formatCurrency(totalExpense)}
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(102, 126, 234, 0.1)' }}>
                            <Wallet size={24} style={{ color: 'var(--primary-dark)' }} />
                        </div>
                        <div className="stat-label">Saldo</div>
                        <div className="stat-value" style={{ color: balance >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                            {formatCurrency(balance)}
                        </div>
                    </div>
                </div>

                {/* Chart */}
                {chartData && (
                    <div className="card" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                        <div className="card-header">
                            <h3 className="card-title">Trend Keuangan (6 Bulan Terakhir)</h3>
                        </div>
                        <div style={{ height: '300px', padding: 'var(--spacing-md)' }}>
                            <Line data={chartData} options={chartOptions} />
                        </div>
                    </div>
                )}

                {/* Recent Transactions */}
                <div className="card">
                    <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 className="card-title">Transaksi Terbaru</h3>
                        <button className="btn btn-sm btn-secondary" onClick={() => onNavigate('transactions')}>
                            Lihat Semua <ArrowRight size={16} />
                        </button>
                    </div>
                    {recentTransactions.length > 0 ? (
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Tanggal</th>
                                        <th>Deskripsi</th>
                                        <th>Kategori</th>
                                        <th>Jumlah</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentTransactions.map((transaction) => (
                                        <tr key={transaction.id}>
                                            <td>{formatDate(transaction.date, 'dd MMM yyyy')}</td>
                                            <td>{transaction.description || '-'}</td>
                                            <td>
                                                <span style={{ marginRight: '0.5rem' }}>{transaction.category_icon}</span>
                                                {transaction.category_name || 'Uncategorized'}
                                            </td>
                                            <td>
                                                <span className={`badge ${transaction.type === 'income' ? 'badge-success' : 'badge-danger'}`}>
                                                    {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-state-icon">📊</div>
                            <p>Belum ada transaksi. Mulai tambahkan transaksi pertama Anda!</p>
                            <button className="btn btn-primary" onClick={() => onNavigate('transactions')}>
                                Tambah Transaksi
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
