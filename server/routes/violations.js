const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all violations
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT v.*, ve.Registration_Number, ve.Model, o.Name as Owner_Name,
       l.Road_Name, l.Area_Name, off.Name as Officer_Name
       FROM Traffic_Violation v
       LEFT JOIN Vehicle ve ON v.Vehicle_ID = ve.Vehicle_ID
       LEFT JOIN Owner o ON ve.Owner_ID = o.Owner_ID
       LEFT JOIN Location l ON v.Location_ID = l.Location_ID
       LEFT JOIN Officer off ON v.Officer_ID = off.Officer_ID
       ORDER BY v.Date_Time DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching violations:', error);
    res.status(500).json({ error: 'Failed to fetch violations' });
  }
});

// Get violations by vehicle
router.get('/vehicle/:vehicleId', authenticateToken, async (req, res) => {
  try {
    const { vehicleId } = req.params;
    const result = await db.query(
      `SELECT v.*, l.Road_Name, l.Area_Name, off.Name as Officer_Name
       FROM Traffic_Violation v
       LEFT JOIN Location l ON v.Location_ID = l.Location_ID
       LEFT JOIN Officer off ON v.Officer_ID = off.Officer_ID
       WHERE v.Vehicle_ID = $1 ORDER BY v.Date_Time DESC`,
      [vehicleId]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching violations:', error);
    res.status(500).json({ error: 'Failed to fetch violations' });
  }
});

// Get violation by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT v.*, ve.Registration_Number, ve.Model, o.Name as Owner_Name,
       l.Road_Name, l.Area_Name, off.Name as Officer_Name
       FROM Traffic_Violation v
       LEFT JOIN Vehicle ve ON v.Vehicle_ID = ve.Vehicle_ID
       LEFT JOIN Owner o ON ve.Owner_ID = o.Owner_ID
       LEFT JOIN Location l ON v.Location_ID = l.Location_ID
       LEFT JOIN Officer off ON v.Officer_ID = off.Officer_ID
       WHERE v.Violation_ID = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Violation not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching violation:', error);
    res.status(500).json({ error: 'Failed to fetch violation' });
  }
});

// Create violation
router.post('/', authenticateToken, async (req, res) => {
  try {
const { violation_type, fine_amount, date_time, device_captured, captured_by_device, vehicle_id, location_id, officer_id } = req.body;
    const userId = req.user.id;
    const userRole = req.user.role;

    if (!violation_type || !fine_amount || !date_time || !vehicle_id) {
      return res.status(400).json({ error: 'Violation type, fine amount, date/time, and vehicle are required' });
    }

    // If owner is reporting, verify the vehicle belongs to them
    if (userRole === 'owner') {
      const vehicleCheck = await db.query(
        'SELECT Owner_ID FROM Vehicle WHERE Vehicle_ID = $1',
        [vehicle_id]
      );
      if (vehicleCheck.rows.length === 0) {
        return res.status(404).json({ error: 'Vehicle not found' });
      }
      if (vehicleCheck.rows[0].owner_id !== userId) {
        return res.status(403).json({ error: 'You can only report violations for your own vehicles' });
      }
    }

    const finalOfficerId = userRole === 'officer' ? (officer_id || userId) : null;
    const capturedByDevice = captured_by_device ?? null;

    const result = await db.query(
      `INSERT INTO Traffic_Violation (Violation_Type, Fine_Amount, Date_Time, Device_Captured, Captured_By_Device, Vehicle_ID, Location_ID, Officer_ID)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [violation_type, fine_amount, date_time, device_captured || null, capturedByDevice, vehicle_id, location_id || null, finalOfficerId]
    );

    res.status(201).json({ message: 'Violation created successfully', violation: result.rows[0] });
  } catch (error) {
    console.error('Error creating violation:', error);
    res.status(500).json({ error: 'Failed to create violation' });
  }
});

// Update violation
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { violation_type, fine_amount, date_time, payment_status, device_captured } = req.body;

    const result = await db.query(
      `UPDATE Traffic_Violation SET 
       Violation_Type = COALESCE($1, Violation_Type),
       Fine_Amount = COALESCE($2, Fine_Amount),
       Date_Time = COALESCE($3, Date_Time),
       Payment_Status = COALESCE($4, Payment_Status),
       Device_Captured = COALESCE($5, Device_Captured)
       WHERE Violation_ID = $6 RETURNING *`,
      [violation_type, fine_amount, date_time, payment_status, device_captured, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Violation not found' });
    }

    res.json({ message: 'Violation updated successfully', violation: result.rows[0] });
  } catch (error) {
    console.error('Error updating violation:', error);
    res.status(500).json({ error: 'Failed to update violation' });
  }
});

module.exports = router;

