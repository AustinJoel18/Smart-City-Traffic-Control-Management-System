import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleRoads, sampleLocations } from '../data/sampleData';
import './Management.css';

const Roads = () => {
  const { user } = useAuth();
  const [roads, setRoads] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    road_name: '',
    speed_limit: '',
    start_location: '',
    end_location: '',
    start_location_id: '',
    end_location_id: '',
    location_id: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchRoads();
    fetchLocations();
  }, []);

  const fetchRoads = async () => {
    try {
      const response = await api.get('/roads').catch(() => null);
      if (response && response.data) {
        setRoads(response.data);
      } else {
        setRoads(sampleRoads);
      }
    } catch (error) {
      console.error('Error fetching roads:', error);
      setRoads(sampleRoads);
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
      const response = await api.post('/roads', formData).catch(() => null);
      if (response) {
        setSuccess('Road segment added successfully');
        setShowModal(false);
        setFormData({
          road_name: '',
          speed_limit: '',
          start_location: '',
          end_location: '',
          start_location_id: '',
          end_location_id: '',
          location_id: ''
        });
        fetchRoads();
      } else {
        const selectedLocation = locations.find(l => l.location_id === parseInt(formData.location_id));
        const newRoad = {
          road_id: roads.length + 1,
          ...formData,
          speed_limit: formData.speed_limit ? parseInt(formData.speed_limit) : null,
          area_name: selectedLocation?.area_name || '-'
        };
        setRoads([...roads, newRoad]);
        setSuccess('Road segment added successfully (Demo Mode)');
        setShowModal(false);
        setFormData({
          road_name: '',
          speed_limit: '',
          start_location: '',
          end_location: '',
          start_location_id: '',
          end_location_id: '',
          location_id: ''
        });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add road segment');
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>🛣️ Road Segments</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Road Segment
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        {roads.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No road segments found</p>
            <p>Click "Add Road Segment" to add a new road segment</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Road ID (PK)</th>
                <th>Road Name</th>
                <th>Speed Limit (km/h)</th>
                <th>Start Location ID (FK)</th>
                <th>End Location ID (FK)</th>
                <th>Location ID (FK)</th>
                <th>Area</th>
              </tr>
            </thead>
            <tbody>
              {roads.map((road) => (
                <tr key={road.road_id}>
                  <td><strong>{road.road_id}</strong></td>
                  <td>{road.road_name || '-'}</td>
                  <td>{road.speed_limit || '-'}</td>
                  <td>{road.start_location_id || '-'}</td>
                  <td>{road.end_location_id || '-'}</td>
                  <td>{road.location_id || '-'}</td>
                  <td>{road.area_name || '-'}</td>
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
              <h2>Add Road Segment</h2>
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
                <label>Road Name</label>
                <input
                  type="text"
                  name="road_name"
                  value={formData.road_name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Speed Limit (km/h)</label>
                <input
                  type="number"
                  name="speed_limit"
                  value={formData.speed_limit}
                  onChange={handleChange}
                  min="0"
                />
              </div>
              <div className="form-group">
                <label>Start Location</label>
                <select name="start_location_id" value={formData.start_location_id} onChange={handleChange}>
                  <option value="">Select Start Location</option>
                  {locations.map(location => (
                    <option key={location.location_id} value={location.location_id}>
                      {location.road_name} - {location.area_name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Start Location (Text)</label>
                <input
                  type="text"
                  name="start_location"
                  value={formData.start_location}
                  onChange={handleChange}
                  placeholder="e.g., North Entrance"
                />
              </div>
              <div className="form-group">
                <label>End Location</label>
                <select name="end_location_id" value={formData.end_location_id} onChange={handleChange}>
                  <option value="">Select End Location</option>
                  {locations.map(location => (
                    <option key={location.location_id} value={location.location_id}>
                      {location.road_name} - {location.area_name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>End Location (Text)</label>
                <input
                  type="text"
                  name="end_location"
                  value={formData.end_location}
                  onChange={handleChange}
                  placeholder="e.g., South Exit"
                />
              </div>
              <button type="submit" className="btn btn-primary">Add Road Segment</button>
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

export default Roads;

