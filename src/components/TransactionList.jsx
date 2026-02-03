import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import Modal from './Modal';
import TransactionForm from './TransactionForm';
import { formatCurrency, formatDate } from '../utils/formatters';

const TransactionList = ({ transactions, categories, onAdd, onUpdate, onDelete }) => {
    const [showModal, setShowModal] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');

    const handleAdd = () => {
        setEditingTransaction(null);
        setShowModal(true);
    };

    const handleEdit = (transaction) => {
        setEditingTransaction(transaction);
        setShowModal(true);
    };

    const handleFormSubmit = async (data) => {
        try {
            if (editingTransaction) {
                await onUpdate(editingTransaction.id, data);
            } else {
                await onAdd(data);
            }
            setShowModal(false);
            setEditingTransaction(null);
        } catch (error) {
            alert('Gagal menyimpan transaksi: ' + error.message);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
            try {
                await onDelete(id);
            } catch (error) {
                alert('Gagal menghapus transaksi: ' + error.message);
            }
        }
    };

    // Filter transactions
    const filteredTransactions = transactions.filter(t => {
        const matchesSearch = !searchTerm ||
            (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (t.category_name && t.category_name.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesType = filterType === 'all' || t.type === filterType;

        return matchesSearch && matchesType;
    });

    return (
        <div className="fade-in">
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
                    <h2>Transaksi</h2>
                    <button className="btn btn-primary" onClick={handleAdd}>
                        <Plus size={20} />
                        Tambah Transaksi
                    </button>
                </div>

                <div className="card">
                    {/* Filters */}
                    <div style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
                        <div style={{ flex: '1', minWidth: '200px' }}>
                            <div style={{ position: 'relative' }}>
                                <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Cari transaksi..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ paddingLeft: '2.5rem' }}
                                />
                            </div>
                        </div>
                        <select
                            className="form-select"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            style={{ maxWidth: '200px' }}
                        >
                            <option value="all">Semua Tipe</option>
                            <option value="income">Pendapatan</option>
                            <option value="expense">Pengeluaran</option>
                        </select>
                    </div>

                    {/* Transactions Table */}
                    {filteredTransactions.length > 0 ? (
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Tanggal</th>
                                        <th>Tipe</th>
                                        <th>Kategori</th>
                                        <th>Deskripsi</th>
                                        <th>Pembayaran</th>
                                        <th style={{ textAlign: 'right' }}>Jumlah</th>
                                        <th style={{ textAlign: 'center' }}>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredTransactions.map((transaction) => (
                                        <tr key={transaction.id}>
                                            <td>{formatDate(transaction.date, 'dd MMM yyyy')}</td>
                                            <td>
                                                <span className={`badge ${transaction.type === 'income' ? 'badge-success' : 'badge-danger'}`}>
                                                    {transaction.type === 'income' ? 'Pendapatan' : 'Pengeluaran'}
                                                </span>
                                            </td>
                                            <td>
                                                <span style={{ marginRight: '0.5rem' }}>{transaction.category_icon}</span>
                                                {transaction.category_name || 'Uncategorized'}
                                            </td>
                                            <td>{transaction.description || '-'}</td>
                                            <td>
                                                <span style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '0.25rem',
                                                    padding: '0.25rem 0.75rem',
                                                    fontSize: '0.875rem',
                                                    fontWeight: '600',
                                                    borderRadius: '999px',
                                                    background: transaction.payment_method === 'cashless' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(107, 114, 128, 0.1)',
                                                    color: transaction.payment_method === 'cashless' ? '#3b82f6' : '#6b7280'
                                                }}>
                                                    <span>{transaction.payment_method === 'cashless' ? '💳' : '💵'}</span>
                                                    {transaction.payment_method === 'cashless' ? 'Cashless' : 'Cash'}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: 'right', fontWeight: 'bold', color: transaction.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                                                {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                                            </td>
                                            <td style={{ textAlign: 'center' }}>
                                                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                                    <button
                                                        className="btn btn-sm btn-secondary"
                                                        onClick={() => handleEdit(transaction)}
                                                        title="Edit"
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() => handleDelete(transaction.id)}
                                                        title="Hapus"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-state-icon">📝</div>
                            <p>{searchTerm || filterType !== 'all' ? 'Tidak ada transaksi yang cocok dengan filter' : 'Belum ada transaksi'}</p>
                        </div>
                    )}
                </div>

                {/* Transaction Form Modal */}
                <Modal
                    isOpen={showModal}
                    onClose={() => {
                        setShowModal(false);
                        setEditingTransaction(null);
                    }}
                    title={editingTransaction ? 'Edit Transaksi' : 'Tambah Transaksi'}
                >
                    <TransactionForm
                        transaction={editingTransaction}
                        categories={categories}
                        onSubmit={handleFormSubmit}
                        onCancel={() => {
                            setShowModal(false);
                            setEditingTransaction(null);
                        }}
                    />
                </Modal>
            </div>
        </div>
    );
};

export default TransactionList;
