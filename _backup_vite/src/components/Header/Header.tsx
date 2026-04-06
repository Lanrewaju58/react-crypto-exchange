import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';

const Header: React.FC = () => {
  const { user, wallet, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className='flex flex-v-center flex-space-between glass' style={{ 
      padding: '12px 24px', 
      borderBottom: '1px solid var(--border-color)',
      height: '60px',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: 'rgba(11, 14, 17, 0.95)',
      backdropFilter: 'blur(8px)'
    }}>
      <div className='flex flex-v-center' style={{ gap: '32px' }}>
        <Link to='/' style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '30px', height: '30px', background: 'var(--accent-primary)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#000', fontWeight: 900, fontSize: '1.1rem' }}>P</span>
          </div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0, letterSpacing: '-0.03em' }}>PayNa</h2>
        </Link>

        <nav className='flex' style={{ gap: '24px', fontSize: '0.9rem', fontWeight: 600 }}>
          <Link to='/' className='gray pointer' style={{ textDecoration: 'none', color: 'var(--accent-primary)' }}>Buy Crypto</Link>
          <Link to='/' className='gray pointer' style={{ textDecoration: 'none' }}>Markets</Link>
          <Link to='/' className='gray pointer' style={{ textDecoration: 'none' }}>Trade</Link>
        </nav>
      </div>

      <div className='flex flex-v-center' style={{ gap: '20px' }}>
        {user ? (
          <>
            <div className='flex flex-column' style={{ alignItems: 'flex-end', gap: '2px' }}>
              <span className='gray' style={{ fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase' }}>Assets</span>
              <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                {wallet.balance.toLocaleString('en-US', { style: 'currency', currency: wallet.currency })}
              </span>
            </div>

            <div className='flex flex-v-center' style={{ gap: '16px', borderLeft: '1px solid var(--border-color)', paddingLeft: '20px' }}>
              <div className='flex flex-v-center' style={{ gap: '12px', cursor: 'pointer' }}>
                 <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--accent-primary)', overflow: 'hidden' }}>
                    <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%' }} />
                 </div>
                 <span className='gray' style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</span>
              </div>
              <button 
                onClick={handleLogout}
                style={{ 
                  background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600
                }}
              >
                Sign Out
              </button>
            </div>
          </>
        ) : (
          <div className='flex' style={{ gap: '12px' }}>
            <Link to='/login' style={{ textDecoration: 'none' }}>
              <button className='button button-outline' style={{ padding: '6px 16px', fontSize: '0.8rem', borderRadius: '4px' }}>Log In</button>
            </Link>
            <Link to='/members/signup' style={{ textDecoration: 'none' }}>
              <button className='button button-brand' style={{ padding: '6px 16px', fontSize: '0.8rem', borderRadius: '4px' }}>Register</button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
