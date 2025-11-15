const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all sensor devices
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT d.*, l.Road_Name, l.Area_Name
       FROM Sensor_Device d
       LEFT JOIN Location l ON d.Location_ID = l.Location_ID
       ORDER BY d.Device_ID`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching devices:', error);
    res.status(500).json({ error: 'Failed to fetch devices' });
  }
});

// Get device by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT d.*, l.Road_Name, l.Area_Name
       FROM Sensor_Device d
       LEFT JOIN Location l ON d.Location_ID = l.Location_ID
       WHERE d.Device_ID = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Device not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching device:', error);
    res.status(500).json({ error: 'Failed to fetch device' });
  }
});

// Create device
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { device_type, status, installation_date, location_id } = req.body;

    const result = await db.query(
      `INSERT INTO Sensor_Device (Device_Type, Status, Installation_Date, Location_ID)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [device_type || null, status || null, installation_date || null, location_id || null]
    );

    res.status(201).json({ message: 'Device created successfully', device: result.rows[0] });
  } catch (error) {
    console.error('Error creating device:', error);
    res.status(500).json({ error: 'Failed to create device' });
  }
});

// Update device
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { device_type, status, installation_date } = req.body;

    const result = await db.query(
      `UPDATE Sensor_Device SET Device_Type = COALESCE($1, Device_Type),
       Status = COALESCE($2, Status),
       Installation_Date = COALESCE($3, Installation_Date)
       WHERE Device_ID = $4 RETURNING *`,
      [device_type, status, installation_date, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Device not found' });
    }

    res.json({ message: 'Device updated successfully', device: result.rows[0] });
  } catch (error) {
    console.error('Error updating device:', error);
    res.status(500).json({ error: 'Failed to update device' });
  }
});

module.exports = router;




