import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// interfaces
interface IProps {
  url: string;
  icon: string;
  title: string;
}

const NavbarButton: React.FC<IProps> = ({ url, icon, title }) => {
  const location = useLocation();
  const isActive = location.pathname.toLowerCase() === url.toLowerCase() || 
                   (url !== '/' && location.pathname.toLowerCase().startsWith(url.toLowerCase()));

  return (
    <Link
      to={url}
      className={`navbar-button ${isActive ? 'active' : ''} fade-in`}
      style={{ animationDelay: '0.1s' }}
    >
      <i className='material-icons'>{icon}</i>
      <span>{title}</span>
    </Link>
  );
};

export default NavbarButton;
