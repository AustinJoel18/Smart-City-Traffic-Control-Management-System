const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all payments
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT p.*, v.Violation_Type, v.Fine_Amount, ve.Registration_Number
       FROM Fine_Payment p
       LEFT JOIN Traffic_Violation v ON p.Violation_ID = v.Violation_ID
       LEFT JOIN Vehicle ve ON v.Vehicle_ID = ve.Vehicle_ID
       ORDER BY p.Payment_Date DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching payments:', error);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
});

// Get payment by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT p.*, v.Violation_Type, v.Fine_Amount, ve.Registration_Number
       FROM Fine_Payment p
       LEFT JOIN Traffic_Violation v ON p.Violation_ID = v.Violation_ID
       LEFT JOIN Vehicle ve ON v.Vehicle_ID = ve.Vehicle_ID
       WHERE p.Payment_ID = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching payment:', error);
    res.status(500).json({ error: 'Failed to fetch payment' });
  }
});

// Create payment
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { payment_date, payment_mode, amount, receipt_no, violation_id } = req.body;

    if (!payment_date || !payment_mode || !amount || !violation_id) {
      return res.status(400).json({ error: 'Payment date, mode, amount, and violation ID are required' });
    }

    // Start transaction
    await db.query('BEGIN');

    // Create payment
    const paymentResult = await db.query(
      `INSERT INTO Fine_Payment (Payment_Date, Payment_Mode, Amount, Receipt_No, Violation_ID)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [payment_date, payment_mode, amount, receipt_no || null, violation_id]
    );

    // Update violation payment status
    await db.query(
      'UPDATE Traffic_Violation SET Payment_Status = $1 WHERE Violation_ID = $2',
      ['Paid', violation_id]
    );

    await db.query('COMMIT');

    res.status(201).json({ message: 'Payment created successfully', payment: paymentResult.rows[0] });
  } catch (error) {
    await db.query('ROLLBACK');
    console.error('Error creating payment:', error);
    res.status(500).json({ error: 'Failed to create payment' });
  }
});

module.exports = router;




