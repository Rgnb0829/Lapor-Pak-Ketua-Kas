import React, { useState, useEffect } from 'react';

const TransactionForm = ({ transaction, categories, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        type: 'expense',
        amount: '',
        category_id: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        payment_method: 'cash'
    });

    useEffect(() => {
        if (transaction) {
            setFormData({
                type: transaction.type,
                amount: transaction.amount,
                category_id: transaction.category_id || '',
                description: transaction.description || '',
                date: transaction.date.split('T')[0],
                payment_method: transaction.payment_method || 'cash'
            });
        }
    }, [transaction]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            alert('Jumlah harus lebih dari 0');
            return;
        }
        onSubmit({
            ...formData,
            amount: parseFloat(formData.amount)
        });
    };

    const filteredCategories = categories.filter(cat => cat.type === formData.type);

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label className="form-label">Tipe</label>
                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                    <label style={{ flex: 1 }}>
                        <input
                            type="radio"
                            name="type"
                            value="income"
                            checked={formData.type === 'income'}
                            onChange={handleChange}
                            style={{ marginRight: '0.5rem' }}
                        />
                        Pendapatan
                    </label>
                    <label style={{ flex: 1 }}>
                        <input
                            type="radio"
                            name="type"
                            value="expense"
                            checked={formData.type === 'expense'}
                            onChange={handleChange}
                            style={{ marginRight: '0.5rem' }}
                        />
                        Pengeluaran
                    </label>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">Jumlah (IDR)</label>
                <input
                    type="number"
                    name="amount"
                    className="form-input"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                    placeholder="Masukkan jumlah"
                />
            </div>

            <div className="form-group">
                <label className="form-label">Metode Pembayaran</label>
                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                    <label style={{
                        flex: 1,
                        padding: '0.75rem',
                        border: '2px solid var(--border-color)',
                        borderRadius: 'var(--border-radius-sm)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        background: formData.payment_method === 'cash' ? 'var(--primary-gradient)' : 'var(--bg-primary)',
                        color: formData.payment_method === 'cash' ? 'white' : 'var(--text-primary)',
                        fontWeight: formData.payment_method === 'cash' ? '600' : '500',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}>
                        <input
                            type="radio"
                            name="payment_method"
                            value="cash"
                            checked={formData.payment_method === 'cash'}
                            onChange={handleChange}
                            style={{ display: 'none' }}
                        />
                        <span>💵</span> Cash (Tunai)
                    </label>
                    <label style={{
                        flex: 1,
                        padding: '0.75rem',
                        border: '2px solid var(--border-color)',
                        borderRadius: 'var(--border-radius-sm)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        background: formData.payment_method === 'cashless' ? 'var(--primary-gradient)' : 'var(--bg-primary)',
                        color: formData.payment_method === 'cashless' ? 'white' : 'var(--text-primary)',
                        fontWeight: formData.payment_method === 'cashless' ? '600' : '500',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}>
                        <input
                            type="radio"
                            name="payment_method"
                            value="cashless"
                            checked={formData.payment_method === 'cashless'}
                            onChange={handleChange}
                            style={{ display: 'none' }}
                        />
                        <span>💳</span> Cashless (Non-tunai)
                    </label>
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">Kategori</label>
                <select
                    name="category_id"
                    className="form-select"
                    value={formData.category_id}
                    onChange={handleChange}
                >
                    <option value="">Pilih kategori</option>
                    {filteredCategories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                            {cat.icon} {cat.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label className="form-label">Tanggal</label>
                <input
                    type="date"
                    name="date"
                    className="form-input"
                    value={formData.date}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label className="form-label">Deskripsi</label>
                <textarea
                    name="description"
                    className="form-textarea"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Deskripsi transaksi (opsional)"
                />
            </div>

            <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                    Batal
                </button>
                <button type="submit" className="btn btn-primary">
                    {transaction ? 'Update' : 'Simpan'}
                </button>
            </div>
        </form>
    );
};

export default TransactionForm;
