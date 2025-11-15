const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all officers
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT Officer_ID, Name, Contact_Number, Rank, Assigned_Area, Assigned_Area_ID, Shift_Timing, Email FROM Officer ORDER BY Officer_ID'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching officers:', error);
    res.status(500).json({ error: 'Failed to fetch officers' });
  }
});

// Get officer by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      'SELECT Officer_ID, Name, Contact_Number, Rank, Assigned_Area, Assigned_Area_ID, Shift_Timing, Email FROM Officer WHERE Officer_ID = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Officer not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching officer:', error);
    res.status(500).json({ error: 'Failed to fetch officer' });
  }
});

// Update officer
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, contact_number, rank, assigned_area, shift_timing } = req.body;

    const result = await db.query(
      `UPDATE Officer SET Name = COALESCE($1, Name), Contact_Number = COALESCE($2, Contact_Number),
       Rank = COALESCE($3, Rank), Assigned_Area = COALESCE($4, Assigned_Area),
       Shift_Timing = COALESCE($5, Shift_Timing)
       WHERE Officer_ID = $6 RETURNING Officer_ID, Name, Contact_Number, Rank, Assigned_Area, Assigned_Area_ID, Shift_Timing, Email`,
      [name, contact_number, rank, assigned_area, shift_timing, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Officer not found' });
    }

    res.json({ message: 'Officer updated successfully', officer: result.rows[0] });
  } catch (error) {
    console.error('Error updating officer:', error);
    res.status(500).json({ error: 'Failed to update officer' });
  }
});

module.exports = router;




