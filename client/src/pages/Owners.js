import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleOwners } from '../data/sampleData';
import './Management.css';

const Owners = () => {
  const { user } = useAuth();
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOwners();
  }, []);

  const fetchOwners = async () => {
    try {
      const response = await api.get('/owners').catch(() => null);
      if (response && response.data) {
        setOwners(response.data);
      } else {
        setOwners(sampleOwners);
      }
    } catch (error) {
      console.error('Error fetching owners:', error);
      setOwners(sampleOwners);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>👤 Owners (Citizens)</h1>
      </div>

      <div className="card">
        {owners.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No owners found</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Citizen ID (PK)</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact Number</th>
                <th>License Number</th>
                <th>Address</th>
                <th>DOB</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
              {owners.map((owner) => (
                <tr key={owner.owner_id}>
                  <td><strong>{owner.owner_id}</strong></td>
                  <td>{owner.name}</td>
                  <td>{owner.email}</td>
                  <td>{owner.contact_no || '-'}</td>
                  <td>{owner.license_no || '-'}</td>
                  <td>{owner.address || '-'}</td>
                  <td>{owner.dob || '-'}</td>
                  <td>{owner.gender || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Owners;

