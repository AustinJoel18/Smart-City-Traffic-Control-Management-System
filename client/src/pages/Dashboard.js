import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { sampleVehicles, sampleViolations, samplePayments, sampleEvents } from '../data/sampleData';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    vehicles: 0,
    violations: 0,
    payments: 0,
    events: 0,
    locations: 0,
    signals: 0,
    roads: 0,
    devices: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [vehiclesRes, violationsRes, paymentsRes, eventsRes, locationsRes, signalsRes, roadsRes, devicesRes] = await Promise.all([
        api.get('/vehicles').catch(() => null),
        api.get('/violations').catch(() => null),
        api.get('/payments').catch(() => null),
        api.get('/events').catch(() => null),
        api.get('/locations').catch(() => null),
        api.get('/signals').catch(() => null),
        api.get('/roads').catch(() => null),
        api.get('/devices').catch(() => null)
      ]);

      setStats({
        vehicles: vehiclesRes?.data?.length || sampleVehicles.length,
        violations: violationsRes?.data?.length || sampleViolations.length,
        payments: paymentsRes?.data?.length || samplePayments.length,
        events: eventsRes?.data?.length || sampleEvents.length,
        locations: locationsRes?.data?.length || 3,
        signals: signalsRes?.data?.length || 0,
        roads: roadsRes?.data?.length || 0,
        devices: devicesRes?.data?.length || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      setStats({
        vehicles: sampleVehicles.length,
        violations: sampleViolations.length,
        payments: samplePayments.length,
        events: sampleEvents.length,
        locations: 3,
        signals: 0,
        roads: 0,
        devices: 0
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!user) {
    return <div className="container">Please log in</div>;
  }

  // Role-based quick actions
  const getQuickActions = () => {
    if (user.role === 'citizen') {
      return [
        { icon: '🚗', label: 'Manage Vehicles', path: '/vehicles', color: '#3b82f6' },
        { icon: '🚨', label: 'Report Traffic Event', path: '/events', color: '#ef4444' }
      ];
    } else if (user.role === 'officer') {
      return [
        { icon: '🚨', label: 'Report Traffic Event', path: '/events', color: '#ef4444' },
        { icon: '💰', label: 'Record Fine Payment', path: '/payments', color: '#10b981' },
        { icon: '⚠️', label: 'Issue Traffic Violation', path: '/violations', color: '#f59e0b' }
      ];
    } else if (user.role === 'administrator') {
      return [
        { icon: '🚦', label: 'Manage Traffic Signals', path: '/signals', color: '#f59e0b' },
        { icon: '📍', label: 'Manage Locations', path: '/locations', color: '#3b82f6' },
        { icon: '🛣️', label: 'Manage Road Segments', path: '/roads', color: '#6366f1' },
        { icon: '📡', label: 'Manage Sensor Devices', path: '/devices', color: '#8b5cf6' }
      ];
    }
    return [];
  };

  // Role-based stats
  const getRoleStats = () => {
    if (user.role === 'citizen') {
      return [
        { label: 'My Vehicles', value: stats.vehicles, color: '#3b82f6', icon: '🚗' },
        { label: 'Traffic Events', value: stats.events, color: '#ef4444', icon: '🚨' }
      ];
    } else if (user.role === 'officer') {
      return [
        { label: 'Total Violations', value: stats.violations, color: '#f59e0b', icon: '⚠️' },
        { label: 'Payments Processed', value: stats.payments, color: '#10b981', icon: '💰' },
        { label: 'Traffic Events', value: stats.events, color: '#3b82f6', icon: '🚨' },
        { label: 'Total Vehicles', value: stats.vehicles, color: '#6366f1', icon: '🚗' }
      ];
    } else if (user.role === 'administrator') {
      return [
        { label: 'Locations', value: stats.locations, color: '#3b82f6', icon: '📍' },
        { label: 'Traffic Signals', value: stats.signals, color: '#f59e0b', icon: '🚦' },
        { label: 'Road Segments', value: stats.roads, color: '#6366f1', icon: '🛣️' },
        { label: 'Sensor Devices', value: stats.devices, color: '#8b5cf6', icon: '📡' }
      ];
    }
    return [];
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h1>🚦 Smart City Traffic Management Dashboard</h1>
          <p className="welcome-text">Welcome back, <strong>{user.name}</strong>! ({user.role.charAt(0).toUpperCase() + user.role.slice(1)})</p>
        </div>
      </div>

      <div className="stats-grid">
        {getRoleStats().map((stat, index) => (
          <div 
            key={index} 
            className="stat-card" 
            style={{ background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)` }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <p className="stat-label">{stat.label}</p>
              <h3 className="stat-value">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-actions">
        <div className="card">
          <h2>📋 Quick Actions - Enter Details For:</h2>
          <div className="action-grid">
            {getQuickActions().map((action, index) => (
              <button
                key={index}
                className="action-card"
                onClick={() => navigate(action.path)}
                style={{ borderLeft: `4px solid ${action.color}` }}
              >
                <span className="action-icon">{action.icon}</span>
                <span className="action-label">{action.label}</span>
                <span className="action-arrow">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-info">
        <div className="card">
          <h2>📊 System Overview</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">📋 Role:</span>
              <span className="info-value">{user.role.toUpperCase()}</span>
            </div>
            <div className="info-item">
              <span className="info-label">👤 User ID:</span>
              <span className="info-value">{user.id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">📧 Email:</span>
              <span className="info-value">{user.email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

