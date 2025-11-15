import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  // Role-based visibility
  const visibleLinksByRole = {
    citizen: ['dashboard', 'vehicles', 'events'],
    officer: ['dashboard', 'events', 'payments', 'violations'],
    administrator: ['dashboard', 'signals', 'locations', 'roads', 'devices'],
  };
  
  const isVisible = (key) => (visibleLinksByRole[user.role] || []).includes(key);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          🚦 Smart City Traffic Management
        </Link>
        <div className="navbar-menu">
          {isVisible('dashboard') && <Link to="/dashboard" className="navbar-link">Dashboard</Link>}
          {isVisible('vehicles') && <Link to="/vehicles" className="navbar-link">Vehicles</Link>}
          {isVisible('violations') && <Link to="/violations" className="navbar-link">Violations</Link>}
          {isVisible('payments') && <Link to="/payments" className="navbar-link">Payments</Link>}
          {isVisible('events') && <Link to="/events" className="navbar-link">Events</Link>}
          {isVisible('locations') && <Link to="/locations" className="navbar-link">Locations</Link>}
          {isVisible('signals') && <Link to="/signals" className="navbar-link">Signals</Link>}
          {isVisible('roads') && <Link to="/roads" className="navbar-link">Roads</Link>}
          {isVisible('devices') && <Link to="/devices" className="navbar-link">Devices</Link>}
          <div className="navbar-user">
            <span className="navbar-user-name">{user.name}</span>
            <span className="navbar-user-role">({user.role.charAt(0).toUpperCase() + user.role.slice(1)})</span>
            <button onClick={handleLogout} className="navbar-logout-btn" style={{ marginLeft: '12px' }}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

