const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all vehicles
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT v.*, o.Name as Owner_Name, o.Email as Owner_Email 
       FROM Vehicle v 
       LEFT JOIN Owner o ON v.Owner_ID = o.Owner_ID 
       ORDER BY v.Vehicle_ID`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({ error: 'Failed to fetch vehicles' });
  }
});

// Get vehicles by owner
router.get('/owner/:ownerId', authenticateToken, async (req, res) => {
  try {
    const { ownerId } = req.params;
    const result = await db.query(
      'SELECT * FROM Vehicle WHERE Owner_ID = $1 ORDER BY Vehicle_ID',
      [ownerId]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({ error: 'Failed to fetch vehicles' });
  }
});

// Get vehicle by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT v.*, o.Name as Owner_Name, o.Email as Owner_Email 
       FROM Vehicle v 
       LEFT JOIN Owner o ON v.Owner_ID = o.Owner_ID 
       WHERE v.Vehicle_ID = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    res.status(500).json({ error: 'Failed to fetch vehicle' });
  }
});

// Create vehicle
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { registration_number, model, vehicle_type, colour, pollution_status, insurance_expiry_date, owner_id } = req.body;

    if (!registration_number || !owner_id) {
      return res.status(400).json({ error: 'Registration number and owner ID are required' });
    }

    const result = await db.query(
      `INSERT INTO Vehicle (Registration_Number, Model, Vehicle_Type, Colour, Pollution_Status, Insurance_Expiry_Date, Owner_ID)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [registration_number, model || null, vehicle_type || null, colour || null, pollution_status || null, insurance_expiry_date || null, owner_id]
    );

    res.status(201).json({ message: 'Vehicle created successfully', vehicle: result.rows[0] });
  } catch (error) {
    console.error('Error creating vehicle:', error);
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Registration number already exists' });
    }
    res.status(500).json({ error: 'Failed to create vehicle' });
  }
});

// Update vehicle
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { model, vehicle_type, colour, pollution_status, insurance_expiry_date } = req.body;

    const result = await db.query(
      `UPDATE Vehicle SET Model = COALESCE($1, Model), Vehicle_Type = COALESCE($2, Vehicle_Type),
       Colour = COALESCE($3, Colour), Pollution_Status = COALESCE($4, Pollution_Status),
       Insurance_Expiry_Date = COALESCE($5, Insurance_Expiry_Date)
       WHERE Vehicle_ID = $6 RETURNING *`,
      [model, vehicle_type, colour, pollution_status, insurance_expiry_date, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    res.json({ message: 'Vehicle updated successfully', vehicle: result.rows[0] });
  } catch (error) {
    console.error('Error updating vehicle:', error);
    res.status(500).json({ error: 'Failed to update vehicle' });
  }
});

// Delete vehicle
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('DELETE FROM Vehicle WHERE Vehicle_ID = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    res.json({ message: 'Vehicle deleted successfully' });
  } catch (error) {
    console.error('Error deleting vehicle:', error);
    res.status(500).json({ error: 'Failed to delete vehicle' });
  }
});

module.exports = router;




