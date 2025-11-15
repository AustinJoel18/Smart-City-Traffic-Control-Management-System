const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all locations
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM Location ORDER BY Location_ID');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching locations:', error);
    res.status(500).json({ error: 'Failed to fetch locations' });
  }
});

// Get location by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT * FROM Location WHERE Location_ID = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Location not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching location:', error);
    res.status(500).json({ error: 'Failed to fetch location' });
  }
});

// Create location
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { road_name, latitude, longitude, zone_type, area_name } = req.body;

    const result = await db.query(
      `INSERT INTO Location (Road_Name, Latitude, Longitude, Zone_Type, Area_Name)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [road_name || null, latitude || null, longitude || null, zone_type || null, area_name || null]
    );

    res.status(201).json({ message: 'Location created successfully', location: result.rows[0] });
  } catch (error) {
    console.error('Error creating location:', error);
    res.status(500).json({ error: 'Failed to create location' });
  }
});

// Update location
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { road_name, latitude, longitude, zone_type, area_name } = req.body;

    const result = await db.query(
      `UPDATE Location SET Road_Name = COALESCE($1, Road_Name), Latitude = COALESCE($2, Latitude),
       Longitude = COALESCE($3, Longitude), Zone_Type = COALESCE($4, Zone_Type),
       Area_Name = COALESCE($5, Area_Name) WHERE Location_ID = $6 RETURNING *`,
      [road_name, latitude, longitude, zone_type, area_name, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Location not found' });
    }

    res.json({ message: 'Location updated successfully', location: result.rows[0] });
  } catch (error) {
    console.error('Error updating location:', error);
    res.status(500).json({ error: 'Failed to update location' });
  }
});

module.exports = router;




