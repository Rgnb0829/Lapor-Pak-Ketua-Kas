import React, { useState, useMemo } from 'react';
import { Pie, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    BarElement,
    CategoryScale,
    LinearScale,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { Download } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters';
import { calculateByCategory, filterByDateRange, groupByMonth } from '../utils/calculations';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

const Reports = ({ transactions }) => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const filteredTransactions = useMemo(() => {
        return filterByDateRange(transactions, startDate, endDate);
    }, [transactions, startDate, endDate]);

    const expenseByCategory = useMemo(() => {
        return calculateByCategory(filteredTransactions.filter(t => t.type === 'expense'));
    }, [filteredTransactions]);

    const incomeByCategory = useMemo(() => {
        return calculateByCategory(filteredTransactions.filter(t => t.type === 'income'));
    }, [filteredTransactions]);

    const monthlyData = useMemo(() => {
        return groupByMonth(filteredTransactions);
    }, [filteredTransactions]);

    const totalIncome = filteredTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const totalExpense = filteredTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const expensePieData = {
        labels: expenseByCategory.map(c => c.name),
        datasets: [{
            data: expenseByCategory.map(c => c.total),
            backgroundColor: expenseByCategory.map(c => c.color || '#6366f1'),
            borderWidth: 2,
            borderColor: '#fff'
        }]
    };

    const incomePieData = {
        labels: incomeByCategory.map(c => c.name),
        datasets: [{
            data: incomeByCategory.map(c => c.total),
            backgroundColor: incomeByCategory.map(c => c.color || '#10b981'),
            borderWidth: 2,
            borderColor: '#fff'
        }]
    };

    const monthlyBarData = {
        labels: monthlyData.map(m => {
            const [year, month] = m.month.split('-');
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
            return `${monthNames[parseInt(month) - 1]} ${year}`;
        }),
        datasets: [
            {
                label: 'Pendapatan',
                data: monthlyData.map(m => m.income),
                backgroundColor: '#10b981'
            },
            {
                label: 'Pengeluaran',
                data: monthlyData.map(m => m.expense),
                backgroundColor: '#ef4444'
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
            },
            tooltip: {
                callbacks: {
                    label: (context) => {
                        return `${context.label}: ${formatCurrency(context.parsed || context.parsed.y)}`;
                    }
                }
            }
        }
    };

    const barChartOptions = {
        ...chartOptions,
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: (value) => formatCurrency(value)
                }
            }
        }
    };

    const handleExportCSV = () => {
        const headers = ['Tanggal', 'Tipe', 'Kategori', 'Deskripsi', 'Jumlah'];
        const rows = filteredTransactions.map(t => [
            t.date,
            t.type === 'income' ? 'Pendapatan' : 'Pengeluaran',
            t.category_name || '-',
            t.description || '-',
            t.amount
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `laporan-keuangan-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    };

    return (
        <div className="fade-in">
            <div className="container">
                <h2 style={{ marginBottom: 'var(--spacing-xl)' }}>Laporan Keuangan</h2>

                {/* Date Filter */}
                <div className="card" style={{ marginBottom: 'var(--spacing-xl)' }}>
                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div style={{ flex: '1', minWidth: '200px' }}>
                            <label className="form-label">Tanggal Mulai</label>
                            <input
                                type="date"
                                className="form-input"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                        </div>
                        <div style={{ flex: '1', minWidth: '200px' }}>
                            <label className="form-label">Tanggal Akhir</label>
                            <input
                                type="date"
                                className="form-input"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>
                        <button className="btn btn-secondary" onClick={() => { setStartDate(''); setEndDate(''); }}>
                            Reset
                        </button>
                        <button className="btn btn-primary" onClick={handleExportCSV}>
                            <Download size={20} />
                            Export CSV
                        </button>
                    </div>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-3" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                    <div className="stat-card">
                        <div className="stat-label">Total Pendapatan</div>
                        <div className="stat-value" style={{ color: 'var(--success)' }}>
                            {formatCurrency(totalIncome)}
                        </div>
                        <div className="stat-change">{filteredTransactions.filter(t => t.type === 'income').length} transaksi</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Total Pengeluaran</div>
                        <div className="stat-value" style={{ color: 'var(--danger)' }}>
                            {formatCurrency(totalExpense)}
                        </div>
                        <div className="stat-change">{filteredTransactions.filter(t => t.type === 'expense').length} transaksi</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Saldo</div>
                        <div className="stat-value" style={{ color: totalIncome - totalExpense >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                            {formatCurrency(totalIncome - totalExpense)}
                        </div>
                        <div className="stat-change">{filteredTransactions.length} total transaksi</div>
                    </div>
                </div>

                {/* Charts */}
                {filteredTransactions.length > 0 ? (
                    <>
                        <div className="grid grid-2" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                            {/* Expense Pie Chart */}
                            {expenseByCategory.length > 0 && (
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">Pengeluaran per Kategori</h3>
                                    </div>
                                    <div style={{ height: '300px', padding: 'var(--spacing-md)' }}>
                                        <Pie data={expensePieData} options={chartOptions} />
                                    </div>
                                </div>
                            )}

                            {/* Income Pie Chart */}
                            {incomeByCategory.length > 0 && (
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">Pendapatan per Kategori</h3>
                                    </div>
                                    <div style={{ height: '300px', padding: 'var(--spacing-md)' }}>
                                        <Pie data={incomePieData} options={chartOptions} />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Monthly Bar Chart */}
                        {monthlyData.length > 0 && (
                            <div className="card" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                                <div className="card-header">
                                    <h3 className="card-title">Perbandingan Bulanan</h3>
                                </div>
                                <div style={{ height: '350px', padding: 'var(--spacing-md)' }}>
                                    <Bar data={monthlyBarData} options={barChartOptions} />
                                </div>
                            </div>
                        )}

                        {/* Category Breakdown Table */}
                        <div className="grid grid-2">
                            {expenseByCategory.length > 0 && (
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">Detail Pengeluaran</h3>
                                    </div>
                                    <div className="table-container">
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th>Kategori</th>
                                                    <th style={{ textAlign: 'right' }}>Jumlah</th>
                                                    <th style={{ textAlign: 'right' }}>Total</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {expenseByCategory.map((cat, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <span style={{ marginRight: '0.5rem' }}>{cat.icon}</span>
                                                            {cat.name}
                                                        </td>
                                                        <td style={{ textAlign: 'right' }}>{cat.count}</td>
                                                        <td style={{ textAlign: 'right', fontWeight: 'bold' }}>
                                                            {formatCurrency(cat.total)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {incomeByCategory.length > 0 && (
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">Detail Pendapatan</h3>
                                    </div>
                                    <div className="table-container">
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th>Kategori</th>
                                                    <th style={{ textAlign: 'right' }}>Jumlah</th>
                                                    <th style={{ textAlign: 'right' }}>Total</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {incomeByCategory.map((cat, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <span style={{ marginRight: '0.5rem' }}>{cat.icon}</span>
                                                            {cat.name}
                                                        </td>
                                                        <td style={{ textAlign: 'right' }}>{cat.count}</td>
                                                        <td style={{ textAlign: 'right', fontWeight: 'bold' }}>
                                                            {formatCurrency(cat.total)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">📊</div>
                        <p>Tidak ada data untuk ditampilkan. Silakan sesuaikan filter tanggal atau tambahkan transaksi.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Reports;
