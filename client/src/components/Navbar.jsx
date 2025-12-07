import React from 'react';
import { Search, Sun, Moon, Wallet, Menu } from 'lucide-react';

const Navbar = ({ isDarkMode, setIsDarkMode, walletConnected, account, connectMetaMask, onLogoClick }) => {
    const formatAddress = (addr) => addr ? `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}` : '';

    return (
        <nav style={{
            position: 'sticky', top: 0, background: 'var(--bg-white)',
            borderBottom: '1px solid var(--border-color)', zIndex: 100,
            height: '64px', display: 'flex', justifyContent: 'center'
        }}>
            <div style={{ width: '100%', maxWidth: '1600px', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div onClick={onLogoClick} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <img src="https://cdn-icons-png.flaticon.com/512/1618/1618910.png" alt="Logo" style={{ width: '32px' }} />
                    <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>Lich</span>
                </div>

                <div style={{ flex: 1, maxWidth: '600px', margin: '0 2rem', position: 'relative' }}>
                    <Search size={20} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-light)' }} />
                    <input
                        type="text"
                        placeholder="Pesquisar..."
                        style={{
                            width: '100%', padding: '10px 10px 10px 40px', borderRadius: '99px',
                            border: '1px solid transparent', background: 'var(--bg-hover)', color: 'var(--text-primary)'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <button onClick={() => setIsDarkMode(!isDarkMode)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)' }}>
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button
                        onClick={connectMetaMask}
                        style={{
                            background: 'var(--brand-color)', color: 'white', border: 'none',
                            padding: '8px 16px', borderRadius: '20px', fontWeight: 600
                        }}
                    >
                        {walletConnected ? formatAddress(account) : 'Conectar Carteira'}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;