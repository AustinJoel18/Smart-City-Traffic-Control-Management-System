import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { sampleOfficers } from '../data/sampleData';
import './Management.css';

const Officers = () => {
  const { user } = useAuth();
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOfficers();
  }, []);

  const fetchOfficers = async () => {
    try {
      const response = await api.get('/officers').catch(() => null);
      if (response && response.data) {
        setOfficers(response.data);
      } else {
        setOfficers(sampleOfficers);
      }
    } catch (error) {
      console.error('Error fetching officers:', error);
      setOfficers(sampleOfficers);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>👮 Officers</h1>
      </div>

      <div className="card">
        {officers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No officers found</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Officer ID (PK)</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact Number</th>
                <th>Rank</th>
                <th>Assigned Area</th>
                <th>Assigned Area ID (FK)</th>
                <th>Shift Timing</th>
              </tr>
            </thead>
            <tbody>
              {officers.map((officer) => (
                <tr key={officer.officer_id}>
                  <td><strong>{officer.officer_id}</strong></td>
                  <td>{officer.name}</td>
                  <td>{officer.email}</td>
                  <td>{officer.contact_number || '-'}</td>
                  <td>{officer.rank || '-'}</td>
                  <td>{officer.assigned_area || '-'}</td>
                  <td>{officer.assigned_area_id || '-'}</td>
                  <td>{officer.shift_timing || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Officers;

