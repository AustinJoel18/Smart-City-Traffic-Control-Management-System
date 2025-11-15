const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all road segments
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT r.*, l.Road_Name as Location_Road, l.Area_Name
       FROM Road_Segment r
       LEFT JOIN Location l ON r.Location_ID = l.Location_ID
       ORDER BY r.Road_ID`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching roads:', error);
    res.status(500).json({ error: 'Failed to fetch roads' });
  }
});

// Get road by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT r.*, l.Road_Name as Location_Road, l.Area_Name
       FROM Road_Segment r
       LEFT JOIN Location l ON r.Location_ID = l.Location_ID
       WHERE r.Road_ID = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Road not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching road:', error);
    res.status(500).json({ error: 'Failed to fetch road' });
  }
});

// Create road segment
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { road_name, speed_limit, start_location, end_location, start_location_id, end_location_id, location_id } = req.body;

    const result = await db.query(
      `INSERT INTO Road_Segment (Road_Name, Speed_Limit, Start_Location, End_Location, Start_Location_ID, End_Location_ID, Location_ID)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [road_name || null, speed_limit || null, start_location || null, end_location || null, start_location_id || null, end_location_id || null, location_id || null]
    );

    res.status(201).json({ message: 'Road segment created successfully', road: result.rows[0] });
  } catch (error) {
    console.error('Error creating road:', error);
    res.status(500).json({ error: 'Failed to create road segment' });
  }
});

// Update road segment
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { road_name, speed_limit, start_location, end_location, start_location_id, end_location_id } = req.body;

    const result = await db.query(
      `UPDATE Road_Segment SET Road_Name = COALESCE($1, Road_Name),
       Speed_Limit = COALESCE($2, Speed_Limit),
       Start_Location = COALESCE($3, Start_Location),
       End_Location = COALESCE($4, End_Location),
       Start_Location_ID = COALESCE($5, Start_Location_ID),
       End_Location_ID = COALESCE($6, End_Location_ID)
       WHERE Road_ID = $7 RETURNING *`,
      [road_name, speed_limit, start_location, end_location, start_location_id, end_location_id, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Road not found' });
    }

    res.json({ message: 'Road segment updated successfully', road: result.rows[0] });
  } catch (error) {
    console.error('Error updating road:', error);
    res.status(500).json({ error: 'Failed to update road segment' });
  }
});

module.exports = router;




