const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all owners (protected)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query('SELECT Owner_ID, Name, Email, Address, DOB, Gender, Contact_No, License_No FROM Owner ORDER BY Owner_ID');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching owners:', error);
    res.status(500).json({ error: 'Failed to fetch owners' });
  }
});

// Get owner by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      'SELECT Owner_ID, Name, Email, Address, DOB, Gender, Contact_No, License_No FROM Owner WHERE Owner_ID = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Owner not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching owner:', error);
    res.status(500).json({ error: 'Failed to fetch owner' });
  }
});

// Update owner
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, dob, gender, contact_no, license_no } = req.body;

    const result = await db.query(
      `UPDATE Owner SET Name = COALESCE($1, Name), Address = COALESCE($2, Address), 
       DOB = COALESCE($3, DOB), Gender = COALESCE($4, Gender), 
       Contact_No = COALESCE($5, Contact_No), License_No = COALESCE($6, License_No)
       WHERE Owner_ID = $7 RETURNING Owner_ID, Name, Email, Address, DOB, Gender, Contact_No, License_No`,
      [name, address, dob, gender, contact_no, license_no, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Owner not found' });
    }

    res.json({ message: 'Owner updated successfully', owner: result.rows[0] });
  } catch (error) {
    console.error('Error updating owner:', error);
    res.status(500).json({ error: 'Failed to update owner' });
  }
});

module.exports = router;




