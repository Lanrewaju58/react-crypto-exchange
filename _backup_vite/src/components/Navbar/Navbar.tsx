import React from 'react';
import { useStore } from '../../store/useStore';

// components
import NavbarButton from './NavbarButton';

const Navbar: React.FC = () => {
  const { theme, toggleTheme, user } = useStore();

  return (
    <nav className='navbar no-select' style={{ width: '240px', padding: '20px 12px' }}>
      <div className='flex flex-v-center' style={{ padding: '0 8px 24px', gap: '10px' }}>
        <div style={{ 
          background: 'var(--accent-primary)', 
          width: '32px', 
          height: '32px', 
          borderRadius: '7px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center'
        }}>
          <span style={{ color: '#000', fontWeight: 900, fontSize: '1rem' }}>P</span>
        </div>
        <h1 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: 0, fontWeight: 800 }}>
          PayNa
        </h1>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <h3 className='gray' style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '12px', paddingLeft: '8px' }}>Trading</h3>
        <ul style={{ listStyle: 'none' }}>
          <li><NavbarButton url='/' icon='analytics' title='Exchange' /></li>
          {user && (
            <>
              <li><NavbarButton url='/dashboard' icon='grid_view' title='Overview' /></li>
              <li><NavbarButton url='/capital' icon='account_balance_wallet' title='Wallet' /></li>
              <li><NavbarButton url='/transactions' icon='history' title='History' /></li>
            </>
          )}
        </ul>
      </div>

      {user && (
        <div style={{ marginBottom: '24px' }}>
          <h3 className='gray' style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '12px', paddingLeft: '8px' }}>System</h3>
          <ul style={{ listStyle: 'none' }}>
            <li><NavbarButton url='/members' icon='person_outline' title='Profile' /></li>
            <li><NavbarButton url='/settings' icon='tune' title='Security' /></li>
          </ul>
        </div>
      )}

      {!user && (
        <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(252, 213, 53, 0.03)', border: '1px solid rgba(252, 213, 53, 0.1)', marginBottom: '24px' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center', margin: 0 }}>
            Join <span style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>PayNa</span> to trade securely.
          </p>
        </div>
      )}

      <div className='flex-1'></div>

      <div style={{ padding: '12px 0', borderTop: '1px solid var(--border-color)' }}>
        <button 
          onClick={toggleTheme}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'var(--text-secondary)', 
            cursor: 'pointer', 
            fontSize: '0.75rem', 
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            width: '100%',
            padding: '8px'
          }}
        >
          <i className='material-icons' style={{ fontSize: '18px' }}>
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </i>
          {theme === 'light' ? 'Dark Appearance' : 'Light Appearance'}
        </button>
      </div>

      <div style={{ marginTop: '12px', fontSize: '0.7rem', paddingLeft: '8px' }}>
        <p className='gray' style={{ opacity: 0.6 }}>
          &copy; {new Date().getFullYear()} PayNa Global
        </p>
      </div>
    </nav>
  );
};

export default Navbar;
