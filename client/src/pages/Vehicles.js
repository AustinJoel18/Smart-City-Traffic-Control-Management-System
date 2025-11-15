import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleVehicles, sampleOwners } from '../data/sampleData';
import { toast } from 'react-toastify';
import { FaSearch, FaCar, FaTrash, FaPlus } from 'react-icons/fa';
import './Management.css';

const Vehicles = () => {
  const { user } = useAuth();
  const demoUser = { role: 'officer', id: 1 };
  const displayUser = user || demoUser;
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    registration_number: '',
    model: '',
    vehicle_type: '',
    colour: '',
    pollution_status: '',
    insurance_expiry_date: '',
    owner_id: (user && user.role === 'owner') ? user.id : ''
  });
  const [owners, setOwners] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchVehicles();
    fetchOwners();
  }, []);

  const fetchVehicles = async () => {
    try {
      const response = await api.get('/vehicles').catch(() => null);
      if (response && response.data) {
        setVehicles(response.data);
      } else {
        // Use sample data if API fails
        setVehicles(sampleVehicles);
      }
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      setVehicles(sampleVehicles);
    } finally {
      setLoading(false);
    }
  };

  const fetchOwners = async () => {
    try {
      const response = await api.get('/owners').catch(() => null);
      if (response && response.data) {
        setOwners(response.data);
      } else {
        // Use sample data if API fails
        setOwners(sampleOwners);
      }
    } catch (error) {
      console.error('Error fetching owners:', error);
      setOwners(sampleOwners);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      registration_number: '',
      model: '',
      vehicle_type: '',
      colour: '',
      pollution_status: '',
      insurance_expiry_date: '',
      owner_id: (user && user.role === 'owner') ? user.id : ''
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
      const response = await api.post('/vehicles', formData).catch(() => null);
      if (response) {
        toast.success('Vehicle added successfully!');
        handleCloseModal();
        fetchVehicles();
      } else {
        // Simulate adding to local data
        const newVehicle = {
          vehicle_id: vehicles.length + 1,
          ...formData,
          owner_name: owners.find(o => o.owner_id === parseInt(formData.owner_id))?.name || '-'
        };
        setVehicles([...vehicles, newVehicle]);
        toast.success('Vehicle added successfully (Demo Mode)');
        handleCloseModal();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add vehicle');
      setError(err.response?.data?.error || 'Failed to add vehicle');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    
    try {
      const response = await api.delete(`/vehicles/${id}`).catch(() => null);
      if (response) {
        toast.success('Vehicle deleted successfully!');
        fetchVehicles();
      } else {
        // Simulate deletion from local data
        setVehicles(vehicles.filter(v => v.vehicle_id !== id));
        toast.success('Vehicle deleted successfully (Demo Mode)');
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete vehicle');
      setError(err.response?.data?.error || 'Failed to delete vehicle');
    }
  };

  // Filter and paginate
  const filteredVehicles = vehicles.filter(vehicle =>
    (vehicle.registration_number?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (vehicle.model?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (vehicle.owner_name?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedVehicles = filteredVehicles.slice(startIndex, startIndex + itemsPerPage);

  if (loading) return (
    <div className="container">
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    </div>
  );

  return (
    <div className="container">
      <div className="page-header">
        <h1><FaCar style={{ marginRight: '10px' }} />Vehicle Management</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FaPlus style={{ marginRight: '8px' }} />
          Add Vehicle
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by registration number, model, or owner name..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {filteredVehicles.length === 0 ? (
          <div className="empty-state">
            <FaCar style={{ fontSize: '80px', opacity: '0.3', marginBottom: '20px' }} />
            <h3>No vehicles found</h3>
            <p>Click "Add Vehicle" to register your first vehicle</p>
          </div>
        ) : (
          <>
            <table className="table">
              <thead>
                <tr>
                  <th>Vehicle ID (PK)</th>
                  <th>Owner ID (FK)</th>
                  <th>Registration Number</th>
                  <th>Model</th>
                  <th>Vehicle Type</th>
                  <th>Colour</th>
                  <th>Pollution Status</th>
                  <th>Insurance Expiry</th>
                  <th>Owner Name</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedVehicles.map((vehicle) => (
                  <tr key={vehicle.vehicle_id}>
                    <td><strong>{vehicle.vehicle_id}</strong></td>
                    <td>{vehicle.owner_id || '-'}</td>
                    <td><strong>{vehicle.registration_number}</strong></td>
                    <td>{vehicle.model || '-'}</td>
                    <td>{vehicle.vehicle_type || '-'}</td>
                    <td>{vehicle.colour || '-'}</td>
                    <td>
                      <span className={`badge ${
                        vehicle.pollution_status === 'Valid' ? 'badge-success' :
                        vehicle.pollution_status === 'Expired' ? 'badge-danger' :
                        'badge-warning'
                      }`}>
                        {vehicle.pollution_status || '-'}
                      </span>
                    </td>
                    <td>{vehicle.insurance_expiry_date || '-'}</td>
                    <td>{vehicle.owner_name || '-'}</td>
                    <td className="table-actions">
                      <button
                        className="btn btn-danger btn-sm icon-btn"
                        onClick={() => handleDelete(vehicle.vehicle_id)}
                      >
                        <FaTrash /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span style={{ margin: '0 15px', fontWeight: '500' }}>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add Vehicle</h2>
              <span className="close" onClick={handleCloseModal}>&times;</span>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Owner *</label>
                <select name="owner_id" value={formData.owner_id} onChange={handleChange} required>
                  <option value="">Select Owner</option>
                  {owners.map(owner => (
                    <option key={owner.owner_id} value={owner.owner_id}>
                      {owner.name} ({owner.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Registration Number *</label>
                <input
                  type="text"
                  name="registration_number"
                  value={formData.registration_number}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Model</label>
                <input
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Vehicle Type</label>
                <select name="vehicle_type" value={formData.vehicle_type} onChange={handleChange}>
                  <option value="">Select Type</option>
                  <option value="Car">Car</option>
                  <option value="Motorcycle">Motorcycle</option>
                  <option value="Truck">Truck</option>
                  <option value="Bus">Bus</option>
                </select>
              </div>
              <div className="form-group">
                <label>Colour</label>
                <input
                  type="text"
                  name="colour"
                  value={formData.colour}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Pollution Status</label>
                <select name="pollution_status" value={formData.pollution_status} onChange={handleChange}>
                  <option value="">Select Status</option>
                  <option value="Valid">Valid</option>
                  <option value="Expired">Expired</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
              <div className="form-group">
                <label>Insurance Expiry Date</label>
                <input
                  type="date"
                  name="insurance_expiry_date"
                  value={formData.insurance_expiry_date}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary">Add Vehicle</button>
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

export default Vehicles;

