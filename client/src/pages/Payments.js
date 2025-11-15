import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { samplePayments, sampleViolations } from '../data/sampleData';
import './Management.css';

const Payments = () => {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [violations, setViolations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    payment_date: new Date().toISOString().slice(0, 16),
    payment_mode: '',
    amount: '',
    receipt_no: '',
    violation_id: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchPayments();
    fetchViolations();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await api.get('/payments').catch(() => null);
      if (response && response.data) {
        setPayments(response.data);
      } else {
        setPayments(samplePayments);
      }
    } catch (error) {
      console.error('Error fetching payments:', error);
      setPayments(samplePayments);
    } finally {
      setLoading(false);
    }
  };

  const fetchViolations = async () => {
    try {
      const response = await api.get('/violations').catch(() => null);
      if (response && response.data) {
        const pendingViolations = response.data.filter(v => v.payment_status === 'Pending');
        setViolations(pendingViolations);
      } else {
        const pendingViolations = sampleViolations.filter(v => v.payment_status === 'Pending');
        setViolations(pendingViolations);
      }
    } catch (error) {
      console.error('Error fetching violations:', error);
      const pendingViolations = sampleViolations.filter(v => v.payment_status === 'Pending');
      setViolations(pendingViolations);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleViolationChange = (e) => {
    const violationId = e.target.value;
    const violation = violations.find(v => v.violation_id === parseInt(violationId));
    setFormData({
      ...formData,
      violation_id: violationId,
      amount: violation ? violation.fine_amount : ''
    });
  };

  const resetForm = () => {
    setFormData({
      payment_date: new Date().toISOString().slice(0, 16),
      payment_mode: '',
      amount: '',
      receipt_no: '',
      violation_id: ''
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
      const response = await api.post('/payments', formData).catch(() => null);
      if (response) {
        setSuccess('Payment processed successfully');
        handleCloseModal();
        fetchPayments();
        fetchViolations();
      } else {
        // Simulate payment processing
        const selectedViolation = violations.find(v => v.violation_id === parseInt(formData.violation_id));
        const newPayment = {
          payment_id: payments.length + 1,
          ...formData,
          amount: parseFloat(formData.amount),
          violation_type: selectedViolation?.violation_type || '-',
          registration_number: selectedViolation?.registration_number || '-'
        };
        setPayments([...payments, newPayment]);
        // Update violation status in local state
        const updatedViolations = violations.map(v => 
          v.violation_id === parseInt(formData.violation_id) 
            ? { ...v, payment_status: 'Paid' }
            : v
        );
        setViolations(updatedViolations);
        setSuccess('Payment processed successfully (Demo Mode)');
        handleCloseModal();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to process payment');
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>💳 Fine Payments</h1>
        {violations.length > 0 && (
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            + Make Payment
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        {payments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>No payments found</p>
            <p>Payments will appear here once processed</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Payment ID (PK)</th>
                <th>Violation ID (FK)</th>
                <th>Payment Date</th>
                <th>Payment Mode</th>
                <th>Amount</th>
                <th>Receipt No</th>
                <th>Violation Type</th>
                <th>Vehicle</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.payment_id}>
                  <td><strong>{payment.payment_id}</strong></td>
                  <td>{payment.violation_id || '-'}</td>
                  <td>{new Date(payment.payment_date).toLocaleString()}</td>
                  <td>{payment.payment_mode}</td>
                  <td>₹{payment.amount}</td>
                  <td>{payment.receipt_no || '-'}</td>
                  <td>{payment.violation_type || '-'}</td>
                  <td>{payment.registration_number || '-'}</td>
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
              <h2>💳 Make Payment</h2>
              <span className="close" onClick={handleCloseModal}>&times;</span>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Violation *</label>
                <select name="violation_id" value={formData.violation_id} onChange={handleViolationChange} required>
                  <option value="">Select Violation</option>
                  {violations.map(violation => (
                    <option key={violation.violation_id} value={violation.violation_id}>
                      {violation.violation_type} - ₹{violation.fine_amount} - {violation.registration_number}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Payment Date *</label>
                <input
                  type="datetime-local"
                  name="payment_date"
                  value={formData.payment_date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Payment Mode *</label>
                <select name="payment_mode" value={formData.payment_mode} onChange={handleChange} required>
                  <option value="">Select Mode</option>
                  <option value="Online">Online</option>
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>
              <div className="form-group">
                <label>Amount *</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="form-group">
                <label>Receipt Number</label>
                <input
                  type="text"
                  name="receipt_no"
                  value={formData.receipt_no}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary">Process Payment</button>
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

export default Payments;

