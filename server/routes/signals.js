const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all traffic signals
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT s.*, l.Road_Name, l.Area_Name
       FROM Traffic_Signal s
       LEFT JOIN Location l ON s.Location_ID = l.Location_ID
       ORDER BY s.Signal_ID`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching signals:', error);
    res.status(500).json({ error: 'Failed to fetch signals' });
  }
});

// Get signal by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT s.*, l.Road_Name, l.Area_Name
       FROM Traffic_Signal s
       LEFT JOIN Location l ON s.Location_ID = l.Location_ID
       WHERE s.Signal_ID = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Signal not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching signal:', error);
    res.status(500).json({ error: 'Failed to fetch signal' });
  }
});

// Create signal
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { cycle_time, current_status, last_maintenance_date, location_id } = req.body;

    const result = await db.query(
      `INSERT INTO Traffic_Signal (Cycle_Time, Current_Status, Last_Maintenance_Date, Location_ID)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [cycle_time || null, current_status || null, last_maintenance_date || null, location_id || null]
    );

    res.status(201).json({ message: 'Signal created successfully', signal: result.rows[0] });
  } catch (error) {
    console.error('Error creating signal:', error);
    res.status(500).json({ error: 'Failed to create signal' });
  }
});

// Update signal
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { cycle_time, current_status, last_maintenance_date } = req.body;

    const result = await db.query(
      `UPDATE Traffic_Signal SET Cycle_Time = COALESCE($1, Cycle_Time),
       Current_Status = COALESCE($2, Current_Status),
       Last_Maintenance_Date = COALESCE($3, Last_Maintenance_Date)
       WHERE Signal_ID = $4 RETURNING *`,
      [cycle_time, current_status, last_maintenance_date, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Signal not found' });
    }

    res.json({ message: 'Signal updated successfully', signal: result.rows[0] });
  } catch (error) {
    console.error('Error updating signal:', error);
    res.status(500).json({ error: 'Failed to update signal' });
  }
});

module.exports = router;

