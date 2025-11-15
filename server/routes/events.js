const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all traffic events
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT e.*, l.Road_Name, l.Area_Name, o.Name as Officer_Name
       FROM Traffic_Event e
       LEFT JOIN Location l ON e.Location_ID = l.Location_ID
       LEFT JOIN Officer o ON e.Officer_ID = o.Officer_ID
       ORDER BY e.Date_Time DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get event by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT e.*, l.Road_Name, l.Area_Name, o.Name as Officer_Name
       FROM Traffic_Event e
       LEFT JOIN Location l ON e.Location_ID = l.Location_ID
       LEFT JOIN Officer o ON e.Officer_ID = o.Officer_ID
       WHERE e.Event_ID = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// Create event
router.post('/', authenticateToken, async (req, res) => {
  try {
const { event_type, date_time, status, severity_level, reported_by, location_id, officer_id } = req.body;
    const severityLevel = severity_level ?? req.body.security_level ?? null;

    if (!event_type || !date_time) {
      return res.status(400).json({ error: 'Event type and date/time are required' });
    }

    const result = await db.query(
      `INSERT INTO Traffic_Event (Event_Type, Date_Time, Status, Severity_Level, Reported_By, Location_ID, Officer_ID)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [event_type, date_time, status || null, severityLevel, reported_by || null, location_id || null, officer_id || null]
    );

    res.status(201).json({ message: 'Event created successfully', event: result.rows[0] });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// Update event
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
const { event_type, date_time, status, severity_level } = req.body;
    const severityLevel = severity_level ?? req.body.security_level ?? null;

    const result = await db.query(
      `UPDATE Traffic_Event SET Event_Type = COALESCE($1, Event_Type),
       Date_Time = COALESCE($2, Date_Time),
       Status = COALESCE($3, Status),
       Severity_Level = COALESCE($4, Severity_Level)
       WHERE Event_ID = $5 RETURNING *`,
      [event_type, date_time, status, severityLevel, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({ message: 'Event updated successfully', event: result.rows[0] });
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({ error: 'Failed to update event' });
  }
});

module.exports = router;




