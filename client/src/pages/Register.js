import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'citizen',
    // Citizen fields
    address: '',
    dob: '',
    gender: '',
    contact_no: '',
    license_no: '',
    // Officer fields
    contact_number: '',
    rank: '',
    assigned_area: '',
    assigned_area_id: '',
    shift_timing: '',
    // Administrator fields
    department: '',
    access_level: 'full'
  });
  const [locations, setLocations] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const response = await api.get('/locations').catch(() => null);
      console.log(response);
      if (response && response.data) {
        setLocations(response.data);
      }
    } catch (error) {
      console.error('Error fetching locations:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      let endpoint, payload;
      
      if (formData.role === 'citizen') {
        endpoint = '/auth/register/citizen';
        payload = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          address: formData.address,
          dob: formData.dob,
          gender: formData.gender,
          contact_no: formData.contact_no,
          license_no: formData.license_no
        };
      } else if (formData.role === 'officer') {
        endpoint = '/auth/register/officer';
        payload = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          contact_number: formData.contact_number,
          rank: formData.rank,
          assigned_area: formData.assigned_area,
          assigned_area_id: formData.assigned_area_id || null,
          shift_timing: formData.shift_timing
        };
      } else if (formData.role === 'administrator') {
        endpoint = '/auth/register/administrator';
        payload = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          department: formData.department,
          access_level: formData.access_level
        };
      }

      const response = await api.post(endpoint, payload);
      console.log(response);
      login(response.data.token, response.data.user);
      navigate('/dashboard');
    } catch (err) {
      console.log(err)
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        <p className="auth-subtitle">Create your account</p>
        
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Role</label>
            <select name="role" value={formData.role} onChange={handleChange} required>
              <option value="citizen">Citizen</option>
              <option value="officer">Officer</option>
              <option value="administrator">Administrator</option>
            </select>
          </div>

          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {formData.role === 'citizen' && (
            <>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Contact Number</label>
                <input
                  type="tel"
                  name="contact_no"
                  value={formData.contact_no}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>License Number</label>
                <input
                  type="text"
                  name="license_no"
                  value={formData.license_no}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {formData.role === 'officer' && (
            <>
              <div className="form-group">
                <label>Contact Number</label>
                <input
                  type="tel"
                  name="contact_number"
                  value={formData.contact_number}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Rank</label>
                <input
                  type="text"
                  name="rank"
                  value={formData.rank}
                  onChange={handleChange}
                  placeholder="e.g., Inspector, Constable"
                />
              </div>

              <div className="form-group">
                <label>Assigned Area (Text)</label>
                <input
                  type="text"
                  name="assigned_area"
                  value={formData.assigned_area}
                  onChange={handleChange}
                  placeholder="e.g., Downtown, Zone A"
                />
              </div>

              <div className="form-group">
                <label>Assigned Area ID (FK - Location)</label>
                <select name="assigned_area_id" value={formData.assigned_area_id} onChange={handleChange}>
                  <option value="">Select Location (Optional)</option>
                  {locations.map(location => (
                    <option key={location.location_id} value={location.location_id}>
                      {location.road_name} - {location.area_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Shift Timing</label>
                <input
                  type="text"
                  name="shift_timing"
                  value={formData.shift_timing}
                  onChange={handleChange}
                  placeholder="e.g., Morning (6AM-2PM), Evening (2PM-10PM)"
                />
              </div>
            </>
          )}

          {formData.role === 'administrator' && (
            <>
              <div className="form-group">
                <label>Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g., Infrastructure Management"
                />
              </div>

              <div className="form-group">
                <label>Access Level</label>
                <select name="access_level" value={formData.access_level} onChange={handleChange}>
                  <option value="full">Full Access</option>
                  <option value="limited">Limited Access</option>
                </select>
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
};

export default Register;




