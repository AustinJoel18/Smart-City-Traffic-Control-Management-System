import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleSignals, sampleLocations } from '../data/sampleData';
import './Management.css';

const Signals = () => {
  const { user } = useAuth();
  const [signals, setSignals] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    cycle_time: '',
    current_status: '',
    last_maintenance_date: '',
    location_id: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSignals();
    fetchLocations();
  }, []);

  const fetchSignals = async () => {
    try {
      const response = await api.get('/signals').catch(() => null);
      if (response && response.data) {
        setSignals(response.data);
      } else {
        setSignals(sampleSignals);
      }
    } catch (error) {
      console.error('Error fetching signals:', error);
      setSignals(sampleSignals);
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
      const response = await api.post('/signals', formData).catch(() => null);
      if (response) {
        setSuccess('Traffic signal added successfully');
        setShowModal(false);
        setFormData({
          cycle_time: '',
          current_status: '',
          last_maintenance_date: '',
          location_id: ''
        });
        fetchSignals();
      } else {
        const selectedLocation = locations.find(l => l.location_id === parseInt(formData.location_id));
        const newSignal = {
          signal_id: signals.length + 1,
          ...formData,
          cycle_time: formData.cycle_time ? parseInt(formData.cycle_time) : null,
          road_name: selectedLocation?.road_name || '-'
        };
        setSignals([...signals, newSignal]);
        setSuccess('Traffic signal added successfully (Demo Mode)');
        setShowModal(false);
        setFormData({
          cycle_time: '',
          current_status: '',
          last_maintenance_date: '',
          location_id: ''
        });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add signal');
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>🚦 Traffic Signals</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Signal
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        {signals.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No traffic signals found</p>
            <p>Click "Add Signal" to add a new traffic signal</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Signal ID (PK)</th>
                <th>Location ID (FK)</th>
                <th>Location</th>
                <th>Cycle Time (seconds)</th>
                <th>Current Status</th>
                <th>Last Maintenance</th>
              </tr>
            </thead>
            <tbody>
              {signals.map((signal) => (
                <tr key={signal.signal_id}>
                  <td><strong>{signal.signal_id}</strong></td>
                  <td>{signal.location_id || '-'}</td>
                  <td>{signal.road_name || '-'}</td>
                  <td>{signal.cycle_time || '-'}</td>
                  <td>{signal.current_status || '-'}</td>
                  <td>{signal.last_maintenance_date || '-'}</td>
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
              <h2>Add Traffic Signal</h2>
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
                <label>Cycle Time (seconds)</label>
                <input
                  type="number"
                  name="cycle_time"
                  value={formData.cycle_time}
                  onChange={handleChange}
                  min="0"
                />
              </div>
              <div className="form-group">
                <label>Current Status</label>
                <select name="current_status" value={formData.current_status} onChange={handleChange}>
                  <option value="">Select Status</option>
                  <option value="Operational">Operational</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Faulty">Faulty</option>
                </select>
              </div>
              <div className="form-group">
                <label>Last Maintenance Date</label>
                <input
                  type="date"
                  name="last_maintenance_date"
                  value={formData.last_maintenance_date}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary">Add Signal</button>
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

export default Signals;

