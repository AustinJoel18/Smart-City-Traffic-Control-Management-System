import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleViolations, sampleVehicles, sampleLocations, sampleDevices } from '../data/sampleData';
import './Management.css';

const Violations = () => {
  const { user } = useAuth();
  const demoUser = { role: 'officer', id: 1 };
  const displayUser = user || demoUser;
  const [violations, setViolations] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [locations, setLocations] = useState([]);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    violation_type: '',
    fine_amount: '',
    date_time: new Date().toISOString().slice(0, 16),
    device_captured: '',
    captured_by_device: '',
    vehicle_id: '',
    location_id: '',
    officer_id: '',
    payment_status: 'Pending'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchViolations();
    fetchVehicles();
    fetchLocations();
    fetchDevices();
  }, []);

  const fetchViolations = async () => {
    try {
      const response = await api.get('/violations').catch(() => null);
      if (response && response.data) {
        setViolations(response.data);
      } else {
        setViolations(sampleViolations);
      }
    } catch (error) {
      console.error('Error fetching violations:', error);
      setViolations(sampleViolations);
    } finally {
      setLoading(false);
    }
  };

  const fetchVehicles = async () => {
    try {
      const response = await api.get('/vehicles').catch(() => null);
      if (response && response.data) {
        setVehicles(response.data);
      } else {
        setVehicles(sampleVehicles);
      }
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      setVehicles(sampleVehicles);
    }
  };

  const fetchLocations = async () => {
    try {
      const response = await api.get('/locations').catch(() => null);
      if (response && response.data) {
        setLocations(response.data);
      } else {
        setLocations(sampleLocations);
      }
    } catch (error) {
      console.error('Error fetching locations:', error);
      setLocations(sampleLocations);
    }
  };

  const fetchDevices = async () => {
    try {
      const response = await api.get('/devices').catch(() => null);
      if (response && response.data) {
        setDevices(response.data);
      } else {
        setDevices(sampleDevices);
      }
    } catch (error) {
      console.error('Error fetching devices:', error);
      setDevices(sampleDevices);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      violation_type: '',
      fine_amount: '',
      date_time: new Date().toISOString().slice(0, 16),
      device_captured: '',
      captured_by_device: '',
      vehicle_id: '',
      location_id: '',
      officer_id: '',
      payment_status: 'Pending'
    });
    setError('');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await api.post('/violations', formData).catch(() => null);
      if (response) {
        setSuccess('Violation created successfully');
        handleCloseModal();
        fetchViolations();
        fetchVehicles();
      } else {
        // Simulate adding to local data
        const selectedVehicle = vehicles.find(v => v.vehicle_id === parseInt(formData.vehicle_id));
        const selectedLocation = locations.find(l => l.location_id === parseInt(formData.location_id));
        const selectedDevice = devices.find(d => d.device_id === parseInt(formData.device_id));
        const newViolation = {
          violation_id: violations.length + 1,
          ...formData,
          fine_amount: parseFloat(formData.fine_amount),
          payment_status: formData.payment_status || 'Pending',
          registration_number: selectedVehicle?.registration_number || '-',
          road_name: selectedLocation?.road_name || '-',
          captured_by_device: selectedDevice?.device_id || null,
          officer_name: formData.officer_id ? `Officer #${formData.officer_id}` : '-'
        };
        setViolations([...violations, newViolation]);
        setSuccess('Violation reported successfully (Demo Mode)');
        handleCloseModal();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create violation');
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>🚨 Traffic Violations</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Report Violation
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        {violations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No violations found</p>
            <p>Click "Report Violation" to report a new traffic violation</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Violation ID (PK)</th>
                <th>Vehicle ID (FK)</th>
                <th>Vehicle Reg No</th>
                <th>Violation Type</th>
                <th>Fine Amount</th>
                <th>Date/Time</th>
                <th>Payment Status</th>
                <th>Location ID (FK)</th>
                <th>Location</th>
                <th>Captured By Device (FK)</th>
                <th>Officer ID (FK)</th>
              </tr>
            </thead>
            <tbody>
              {violations.map((violation) => (
                <tr key={violation.violation_id}>
                  <td><strong>{violation.violation_id}</strong></td>
                  <td>{violation.vehicle_id || '-'}</td>
                  <td>{violation.registration_number || '-'}</td>
                  <td>{violation.violation_type}</td>
                  <td>₹{violation.fine_amount}</td>
                  <td>{new Date(violation.date_time).toLocaleString()}</td>
                  <td>
                    <span className={`badge ${violation.payment_status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>
                      {violation.payment_status}
                    </span>
                  </td>
                  <td>{violation.location_id || '-'}</td>
                  <td>{violation.road_name || '-'}</td>
                  <td>{violation.captured_by_device || violation.device_id || '-'}</td>
                  <td>{violation.officer_id || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>🚨 Report Traffic Violation</h2>
              <span className="close" onClick={handleCloseModal}>&times;</span>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Violation Type *</label>
                <select name="violation_type" value={formData.violation_type} onChange={handleChange} required>
                  <option value="">Select Type</option>
                  <option value="Speeding">Speeding</option>
                  <option value="Red Light Violation">Red Light Violation</option>
                  <option value="Parking Violation">Parking Violation</option>
                  <option value="No Helmet">No Helmet</option>
                  <option value="No Seatbelt">No Seatbelt</option>
                  <option value="Wrong Lane">Wrong Lane</option>
                  <option value="Illegal U-Turn">Illegal U-Turn</option>
                  <option value="No Parking">No Parking</option>
                  <option value="Overspeeding">Overspeeding</option>
                </select>
              </div>
              <div className="form-group">
                <label>Fine Amount *</label>
                <input
                  type="number"
                  name="fine_amount"
                  value={formData.fine_amount}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                  placeholder="Enter fine amount"
                />
              </div>
              <div className="form-group">
                <label>Date/Time *</label>
                <input
                  type="datetime-local"
                  name="date_time"
                  value={formData.date_time}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Vehicle *</label>
                {vehicles.length === 0 ? (
                  <div style={{ padding: '12px', background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', borderRadius: '8px', color: '#92400e', fontWeight: '600' }}>
                    No vehicles available. Please add a vehicle first.
                  </div>
                ) : (
                  <select name="vehicle_id" value={formData.vehicle_id} onChange={handleChange} required>
                    <option value="">Select Vehicle</option>
                    {vehicles.map(vehicle => (
                      <option key={vehicle.vehicle_id} value={vehicle.vehicle_id}>
                        {vehicle.registration_number} {vehicle.model ? `- ${vehicle.model}` : ''}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div className="form-group">
                <label>Location</label>
                <select name="location_id" value={formData.location_id} onChange={handleChange}>
                  <option value="">Select Location</option>
                  {locations.map(location => (
                    <option key={location.location_id} value={location.location_id}>
                      {location.road_name} - {location.area_name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Device Captured</label>
                <input
                  type="text"
                  name="device_captured"
                  value={formData.device_captured}
                  onChange={handleChange}
                  placeholder="e.g., Camera-101, Sensor-A23"
                />
              </div>
              <div className="form-group">
                <label>Captured By Device</label>
                <select name="captured_by_device" value={formData.captured_by_device} onChange={handleChange}>
                  <option value="">Select Device</option>
                  {devices.map(device => (
                    <option key={device.device_id} value={device.device_id}>
                      {device.device_id} - {device.device_type} ({device.status})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Payment Status *</label>
                <select name="payment_status" value={formData.payment_status} onChange={handleChange} required>
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>
              <div className="form-group">
                <label>Officer ID (optional)</label>
                <input
                  type="number"
                  name="officer_id"
                  value={formData.officer_id}
                  onChange={handleChange}
                  min="1"
                  placeholder="Enter Officer ID if applicable"
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={vehicles.length === 0}
              >
                Report Violation
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Violations;

