import React from 'react';
import Navbar from '../components/Navbar/Navbar';

interface IProps {
  children: React.ReactNode;
  fullWidth?: boolean;
}

const SiteLayout: React.FC<IProps> = ({ children, fullWidth = false }) => (
  <div className='flex full-height' style={{ background: 'var(--bg-primary)', overflow: 'hidden' }}>
    {!fullWidth && <Navbar />}
    <div className={`flex-1 fade-in ${fullWidth ? '' : 'content'}`} style={{ 
      overflow: 'hidden',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {children}
    </div>
  </div>
);

export default SiteLayout;
