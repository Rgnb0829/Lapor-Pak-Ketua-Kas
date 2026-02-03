import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import Modal from './Modal';

const CategoryManager = ({ categories, onAdd, onUpdate, onDelete }) => {
    const [showModal, setShowModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        type: 'expense',
        icon: '📁',
        color: '#6366f1'
    });

    const commonIcons = ['💰', '💵', '💸', '🏦', '💳', '🍔', '🚗', '🏠', '🛍️', '📄', '🏥', '🎬', '📚', '✈️', '☕', '🎮', '👕', '⚡'];

    const handleAdd = () => {
        setEditingCategory(null);
        setFormData({ name: '', type: 'expense', icon: '📁', color: '#6366f1' });
        setShowModal(true);
    };

    const handleEdit = (category) => {
        setEditingCategory(category);
        setFormData({
            name: category.name,
            type: category.type,
            icon: category.icon || '📁',
            color: category.color || '#6366f1'
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            alert('Nama kategori harus diisi');
            return;
        }

        try {
            if (editingCategory) {
                await onUpdate(editingCategory.id, formData);
            } else {
                await onAdd(formData);
            }
            setShowModal(false);
            setEditingCategory(null);
        } catch (error) {
            alert('Gagal menyimpan kategori: ' + error.message);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus kategori ini? Transaksi dengan kategori ini tidak akan dihapus.')) {
            try {
                await onDelete(id);
            } catch (error) {
                alert('Gagal menghapus kategori: ' + error.message);
            }
        }
    };

    const incomeCategories = categories.filter(c => c.type === 'income');
    const expenseCategories = categories.filter(c => c.type === 'expense');

    return (
        <div className="fade-in">
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
                    <h2>Kategori</h2>
                    <button className="btn btn-primary" onClick={handleAdd}>
                        <Plus size={20} />
                        Tambah Kategori
                    </button>
                </div>

                <div className="grid grid-2">
                    {/* Income Categories */}
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title" style={{ color: 'var(--success)' }}>Kategori Pendapatan</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                            {incomeCategories.length > 0 ? (
                                incomeCategories.map(category => (
                                    <div
                                        key={category.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: 'var(--spacing-md)',
                                            background: 'var(--bg-secondary)',
                                            borderRadius: 'var(--border-radius-sm)',
                                            border: '2px solid transparent',
                                            transition: 'all 0.2s ease'
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                            <div
                                                style={{
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '8px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '1.25rem',
                                                    background: category.color ? `${category.color}20` : 'rgba(16, 185, 129, 0.1)'
                                                }}
                                            >
                                                {category.icon}
                                            </div>
                                            <span style={{ fontWeight: '600' }}>{category.name}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                className="btn btn-sm btn-secondary"
                                                onClick={() => handleEdit(category)}
                                                title="Edit"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(category.id)}
                                                title="Hapus"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state">
                                    <p>Belum ada kategori pendapatan</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Expense Categories */}
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title" style={{ color: 'var(--danger)' }}>Kategori Pengeluaran</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                            {expenseCategories.length > 0 ? (
                                expenseCategories.map(category => (
                                    <div
                                        key={category.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: 'var(--spacing-md)',
                                            background: 'var(--bg-secondary)',
                                            borderRadius: 'var(--border-radius-sm)',
                                            border: '2px solid transparent',
                                            transition: 'all 0.2s ease'
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                            <div
                                                style={{
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '8px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '1.25rem',
                                                    background: category.color ? `${category.color}20` : 'rgba(239, 68, 68, 0.1)'
                                                }}
                                            >
                                                {category.icon}
                                            </div>
                                            <span style={{ fontWeight: '600' }}>{category.name}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                className="btn btn-sm btn-secondary"
                                                onClick={() => handleEdit(category)}
                                                title="Edit"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(category.id)}
                                                title="Hapus"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state">
                                    <p>Belum ada kategori pengeluaran</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Category Form Modal */}
                <Modal
                    isOpen={showModal}
                    onClose={() => {
                        setShowModal(false);
                        setEditingCategory(null);
                    }}
                    title={editingCategory ? 'Edit Kategori' : 'Tambah Kategori'}
                >
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Nama Kategori</label>
                            <input
                                type="text"
                                className="form-input"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                placeholder="Contoh: Makanan, Transport"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Tipe</label>
                            <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                <label style={{ flex: 1 }}>
                                    <input
                                        type="radio"
                                        name="type"
                                        value="income"
                                        checked={formData.type === 'income'}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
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
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        style={{ marginRight: '0.5rem' }}
                                    />
                                    Pengeluaran
                                </label>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Icon</label>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.5rem' }}>
                                {commonIcons.map(icon => (
                                    <button
                                        key={icon}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, icon })}
                                        style={{
                                            padding: '0.75rem',
                                            fontSize: '1.5rem',
                                            background: formData.icon === icon ? 'var(--primary-light)' : 'var(--bg-secondary)',
                                            border: formData.icon === icon ? '2px solid var(--primary-dark)' : '2px solid transparent',
                                            borderRadius: 'var(--border-radius-sm)',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease'
                                        }}
                                    >
                                        {icon}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Warna</label>
                            <input
                                type="color"
                                className="form-input"
                                value={formData.color}
                                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'flex-end' }}>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => {
                                    setShowModal(false);
                                    setEditingCategory(null);
                                }}
                            >
                                Batal
                            </button>
                            <button type="submit" className="btn btn-primary">
                                {editingCategory ? 'Update' : 'Simpan'}
                            </button>
                        </div>
                    </form>
                </Modal>
            </div>
        </div>
    );
};

export default CategoryManager;
