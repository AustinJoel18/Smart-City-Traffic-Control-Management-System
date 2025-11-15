import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleLocations } from '../data/sampleData';
import './Management.css';

const Locations = () => {
  const { user } = useAuth();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    road_name: '',
    latitude: '',
    longitude: '',
    zone_type: '',
    area_name: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchLocations();
  }, []);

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
    } finally {
      setLoading(false);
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
      const response = await api.post('/locations', formData).catch(() => null);
      if (response) {
        setSuccess('Location added successfully');
        setShowModal(false);
        setFormData({
          road_name: '',
          latitude: '',
          longitude: '',
          zone_type: '',
          area_name: ''
        });
        fetchLocations();
      } else {
        const newLocation = {
          location_id: locations.length + 1,
          ...formData,
          latitude: formData.latitude ? parseFloat(formData.latitude) : null,
          longitude: formData.longitude ? parseFloat(formData.longitude) : null
        };
        setLocations([...locations, newLocation]);
        setSuccess('Location added successfully (Demo Mode)');
        setShowModal(false);
        setFormData({
          road_name: '',
          latitude: '',
          longitude: '',
          zone_type: '',
          area_name: ''
        });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add location');
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>📍 Locations</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Location
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        {locations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No locations found</p>
            <p>Click "Add Location" to add a new location</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Location ID (PK)</th>
                <th>Road Name</th>
                <th>Area Name</th>
                <th>Zone Type</th>
                <th>Latitude</th>
                <th>Longitude</th>
              </tr>
            </thead>
            <tbody>
              {locations.map((location) => (
                <tr key={location.location_id}>
                  <td><strong>{location.location_id}</strong></td>
                  <td>{location.road_name || '-'}</td>
                  <td>{location.area_name || '-'}</td>
                  <td>{location.zone_type || '-'}</td>
                  <td>{location.latitude || '-'}</td>
                  <td>{location.longitude || '-'}</td>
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
              <h2>Add Location</h2>
              <span className="close" onClick={() => setShowModal(false)}>&times;</span>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Road Name</label>
                <input
                  type="text"
                  name="road_name"
                  value={formData.road_name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Area Name</label>
                <input
                  type="text"
                  name="area_name"
                  value={formData.area_name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Zone Type</label>
                <select name="zone_type" value={formData.zone_type} onChange={handleChange}>
                  <option value="">Select Zone</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Residential">Residential</option>
                  <option value="Highway">Highway</option>
                  <option value="Industrial">Industrial</option>
                </select>
              </div>
              <div className="form-group">
                <label>Latitude</label>
                <input
                  type="number"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  step="any"
                />
              </div>
              <div className="form-group">
                <label>Longitude</label>
                <input
                  type="number"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  step="any"
                />
              </div>
              <button type="submit" className="btn btn-primary">Add Location</button>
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

export default Locations;

