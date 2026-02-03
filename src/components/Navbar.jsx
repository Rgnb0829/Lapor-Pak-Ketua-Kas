import React from 'react';
import { LayoutDashboard, Receipt, FolderOpen, BarChart3, Menu, X, Sun, Moon } from 'lucide-react';

const Navbar = ({ activeView, onViewChange, theme, onThemeChange }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'transactions', label: 'Transaksi', icon: Receipt },
        { id: 'categories', label: 'Kategori', icon: FolderOpen },
        { id: 'reports', label: 'Laporan', icon: BarChart3 },
    ];

    const handleNavClick = (viewId) => {
        onViewChange(viewId);
        setMobileMenuOpen(false);
    };

    return (
        <nav style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem 0'
                }}>
                    {/* Logo */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                    }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem'
                        }}>
                            💰
                        </div>
                        <h1 style={{
                            fontSize: '1.25rem',
                            fontWeight: '800',
                            color: 'white',
                            margin: 0
                        }}>
                            Lapor Pak Ketua
                        </h1>
                    </div>

                    {/* Desktop Navigation */}
                    <div style={{
                        display: 'flex',
                        gap: '0.5rem'
                    }} className="hide-mobile">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '0.75rem 1.25rem',
                                    background: activeView === item.id ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: activeView === item.id ? '700' : '500',
                                    transition: 'all 0.2s ease',
                                    fontSize: '0.95rem'
                                }}
                                onMouseEnter={(e) => {
                                    if (activeView !== item.id) {
                                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (activeView !== item.id) {
                                        e.currentTarget.style.background = 'transparent';
                                    }
                                }}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Theme Selector - Radio Buttons */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'rgba(255, 255, 255, 0.15)',
                        padding: '0.25rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}>
                        <label style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '36px',
                            height: '36px',
                            borderRadius: '999px',
                            cursor: 'pointer',
                            background: theme === 'light' ? 'rgba(255, 255, 255, 0.3)' : 'transparent',
                            transition: 'all 0.2s ease',
                            color: 'white'
                        }}>
                            <input
                                type="radio"
                                name="theme"
                                value="light"
                                checked={theme === 'light'}
                                onChange={(e) => onThemeChange(e.target.value)}
                                style={{ display: 'none' }}
                            />
                            <Sun size={18} />
                        </label>
                        <label style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '36px',
                            height: '36px',
                            borderRadius: '999px',
                            cursor: 'pointer',
                            background: theme === 'dark' ? 'rgba(255, 255, 255, 0.3)' : 'transparent',
                            transition: 'all 0.2s ease',
                            color: 'white'
                        }}>
                            <input
                                type="radio"
                                name="theme"
                                value="dark"
                                checked={theme === 'dark'}
                                onChange={(e) => onThemeChange(e.target.value)}
                                style={{ display: 'none' }}
                            />
                            <Moon size={18} />
                        </label>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        style={{
                            display: 'none',
                            background: 'rgba(255, 255, 255, 0.2)',
                            border: 'none',
                            color: 'white',
                            padding: '0.5rem',
                            borderRadius: '8px',
                            cursor: 'pointer'
                        }}
                        className="show-mobile"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        paddingBottom: '1rem'
                    }} className="show-mobile">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem 1rem',
                                    background: activeView === item.id ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: activeView === item.id ? '700' : '500',
                                    fontSize: '1rem',
                                    width: '100%',
                                    textAlign: 'left'
                                }}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
        @media (max-width: 640px) {
          .hide-mobile {
            display: none !important;
          }
          .show-mobile {
            display: flex !important;
          }
        }
        @media (min-width: 641px) {
          .show-mobile {
            display: none !important;
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
