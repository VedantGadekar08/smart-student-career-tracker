import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiLogOut, FiBell } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onMenuToggle }) => {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-left">
        <button className="menu-toggle" onClick={onMenuToggle} aria-label="Toggle menu">
          <FiMenu />
        </button>
        <Link to="/dashboard" className="navbar-brand">
          CareerTrack
        </Link>
      </div>

      <div className="navbar-right">
        <span className="navbar-user">
          Welcome, <span>{user?.name || 'User'}</span>
        </span>
        <button className="btn btn-icon btn-ghost" aria-label="Notifications">
          <FiBell />
        </button>
        <button className="btn btn-ghost btn-sm" onClick={logout} style={{ gap: '6px' }}>
          <FiLogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;