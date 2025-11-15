import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleDevices, sampleLocations } from '../data/sampleData';
import './Management.css';

const Devices = () => {
  const { user } = useAuth();
  const [devices, setDevices] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    device_type: '',
    status: '',
    installation_date: '',
    location_id: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchDevices();
    fetchLocations();
  }, []);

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
    } finally {
      setLoading(false);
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await api.post('/devices', formData).catch(() => null);
      if (response) {
        setSuccess('Sensor device added successfully');
        setShowModal(false);
        setFormData({
          device_type: '',
          status: '',
          installation_date: '',
          location_id: ''
        });
        fetchDevices();
      } else {
        const selectedLocation = locations.find(l => l.location_id === parseInt(formData.location_id));
        const newDevice = {
          device_id: devices.length + 1,
          ...formData,
          road_name: selectedLocation?.road_name || '-'
        };
        setDevices([...devices, newDevice]);
        setSuccess('Sensor device added successfully (Demo Mode)');
        setShowModal(false);
        setFormData({
          device_type: '',
          status: '',
          installation_date: '',
          location_id: ''
        });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add device');
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>📡 Sensor Devices</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Device
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        {devices.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No sensor devices found</p>
            <p>Click "Add Device" to add a new sensor device</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Device ID (PK)</th>
                <th>Location ID (FK)</th>
                <th>Location</th>
                <th>Device Type</th>
                <th>Status</th>
                <th>Installation Date</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device.device_id}>
                  <td><strong>{device.device_id}</strong></td>
                  <td>{device.location_id || '-'}</td>
                  <td>{device.road_name || '-'}</td>
                  <td>{device.device_type || '-'}</td>
                  <td>{device.status || '-'}</td>
                  <td>{device.installation_date || '-'}</td>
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
              <h2>Add Sensor Device</h2>
              <span className="close" onClick={() => setShowModal(false)}>&times;</span>
            </div>
            <form onSubmit={handleSubmit}>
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
                <label>Device Type</label>
                <select name="device_type" value={formData.device_type} onChange={handleChange}>
                  <option value="">Select Type</option>
                  <option value="Speed Camera">Speed Camera</option>
                  <option value="Traffic Camera">Traffic Camera</option>
                  <option value="Sensor">Sensor</option>
                  <option value="Radar">Radar</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
              <div className="form-group">
                <label>Installation Date</label>
                <input
                  type="date"
                  name="installation_date"
                  value={formData.installation_date}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary">Add Device</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Devices;

