import React from 'react';
import { Link } from 'react-router-dom';
import './Management.css';

const RoleHub = () => {
  return (
    <div className="container">
      <div className="page-header">
        <h1>👥 Role Hub</h1>
        <p style={{ color: '#9ca3af' }}>Quick access based on your role</p>
      </div>

      <div className="grid grid-3">
        <div className="card">
          <h2>🧑‍💼 Citizen</h2>
          <ul className="action-list">
            <li><Link className="btn btn-success" to="/vehicles">Enter Vehicle Details</Link></li>
            <li><Link className="btn btn-primary" to="/events">Report Traffic Event</Link></li>
          </ul>
        </div>

        <div className="card">
          <h2>👮 Officer</h2>
          <ul className="action-list">
            <li><Link className="btn btn-primary" to="/events">Report Traffic Event</Link></li>
            <li><Link className="btn btn-success" to="/payments">Record Fine Payment</Link></li>
            <li><Link className="btn btn-primary" to="/violations">Issue Traffic Violation</Link></li>
          </ul>
        </div>

        <div className="card">
          <h2>🛠️ Administrator</h2>
          <ul className="action-list">
            <li><Link className="btn btn-primary" to="/signals">Manage Traffic Signals</Link></li>
            <li><Link className="btn btn-primary" to="/locations">Manage Locations</Link></li>
            <li><Link className="btn btn-primary" to="/roads">Manage Road Segments</Link></li>
            <li><Link className="btn btn-primary" to="/devices">Manage Sensor Devices</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RoleHub;


