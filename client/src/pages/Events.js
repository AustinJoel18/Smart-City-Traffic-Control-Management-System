import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleEvents, sampleLocations } from '../data/sampleData';
import './Management.css';

const Events = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    event_type: '',
    date_time: new Date().toISOString().slice(0, 16),
    status: '',
    severity_level: '',
    reported_by: '',
    location_id: '',
    officer_id: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchEvents();
    fetchLocations();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await api.get('/events').catch(() => null);
      if (response && response.data) {
        setEvents(response.data);
      } else {
        setEvents(sampleEvents);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents(sampleEvents);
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
      const response = await api.post('/events', formData).catch(() => null);
      if (response) {
        setSuccess('Traffic event reported successfully');
        setShowModal(false);
        setFormData({
          event_type: '',
          date_time: new Date().toISOString().slice(0, 16),
          status: '',
          severity_level: '',
          reported_by: '',
          location_id: '',
          officer_id: ''
        });
        fetchEvents();
      } else {
        // Simulate adding event
        const selectedLocation = locations.find(l => l.location_id === parseInt(formData.location_id));
        const newEvent = {
          event_id: events.length + 1,
          ...formData,
          road_name: selectedLocation?.road_name || '-',
          officer_name: formData.reported_by || '-'
        };
        setEvents([...events, newEvent]);
        setSuccess('Traffic event reported successfully (Demo Mode)');
        setShowModal(false);
        setFormData({
          event_type: '',
          date_time: new Date().toISOString().slice(0, 16),
          status: '',
          security_level: '',
          reported_by: '',
          location_id: '',
          officer_id: ''
        });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to report event');
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>⚠️ Traffic Events</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Report Event
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        {events.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No traffic events found</p>
            <p>Click "Report Event" to report a new traffic event</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Event ID (PK)</th>
                <th>Event Type</th>
                <th>Date/Time</th>
                <th>Status</th>
                <th>Severity Level</th>
                <th>Reported By</th>
                <th>Location ID (FK)</th>
                <th>Location</th>
                <th>Officer ID (FK)</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.event_id}>
                  <td><strong>{event.event_id}</strong></td>
                  <td>{event.event_type}</td>
                  <td>{new Date(event.date_time).toLocaleString()}</td>
                  <td>{event.status || '-'}</td>
                  <td>{event.severity_level || event.security_level || '-'}</td>
                  <td>{event.reported_by || '-'}</td>
                  <td>{event.location_id || '-'}</td>
                  <td>{event.road_name || '-'}</td>
                  <td>{event.officer_id || '-'}</td>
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
              <h2>Report Traffic Event</h2>
              <span className="close" onClick={() => setShowModal(false)}>&times;</span>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Event Type *</label>
                <select name="event_type" value={formData.event_type} onChange={handleChange} required>
                  <option value="">Select Type</option>
                  <option value="Accident">Accident</option>
                  <option value="Traffic Jam">Traffic Jam</option>
                  <option value="Road Block">Road Block</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Construction">Construction</option>
                </select>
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
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Ongoing">Ongoing</option>
                </select>
              </div>
              <div className="form-group">
                <label>Severity Level</label>
                <select name="severity_level" value={formData.severity_level} onChange={handleChange}>
                  <option value="">Select Level</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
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
                <label>Reported By</label>
                <input
                  type="text"
                  name="reported_by"
                  value={formData.reported_by}
                  onChange={handleChange}
                  placeholder="Name or Citizen ID"
                />
              </div>
              <div className="form-group">
                <label>Officer ID</label>
                <input
                  type="number"
                  name="officer_id"
                  value={formData.officer_id}
                  onChange={handleChange}
                  placeholder="Officer ID"
                />
              </div>
              <button type="submit" className="btn btn-primary">Report Event</button>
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

export default Events;

