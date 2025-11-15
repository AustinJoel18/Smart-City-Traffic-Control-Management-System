const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { JWT_SECRET } = require('../middleware/auth');

class AuthController {
  // Register Owner (Citizen)
  async registerOwner(req, res) {
    try {
      const { name, email, password, address, dob, gender, contact_no, license_no } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required' });
      }

      // Check if email already exists
      const emailCheck = await db.query('SELECT * FROM Owner WHERE Email = $1', [email]);
      if (emailCheck.rows.length > 0) {
        return res.status(400).json({ error: 'Email already registered' });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Insert owner
      const result = await db.query(
        `INSERT INTO Owner (Name, Email, Password_Hash, Address, DOB, Gender, Contact_No, License_No)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING Owner_ID, Name, Email`,
        [name, email, passwordHash, address || null, dob || null, gender || null, contact_no || null, license_no || null]
      );

      const owner = result.rows[0];
      const token = jwt.sign(
        { id: owner.owner_id, email: owner.email, role: 'citizen' },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.status(201).json({
        message: 'Citizen registered successfully',
        token,
        user: { id: owner.owner_id, name: owner.name, email: owner.email, role: 'citizen' }
      });
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = this.getDBErrorMessage(error);
      res.status(500).json({ error: errorMessage });
    }
  }

  // Register Officer
  async registerOfficer(req, res) {
    try {
      const { name, email, password, contact_number, rank, assigned_area, assigned_area_id, shift_timing } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required' });
      }

      // Check if email already exists
      const emailCheck = await db.query('SELECT * FROM Officer WHERE Email = $1', [email]);
      if (emailCheck.rows.length > 0) {
        return res.status(400).json({ error: 'Email already registered' });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Insert officer
      const result = await db.query(
        `INSERT INTO Officer (Name, Email, Password_Hash, Contact_Number, Rank, Assigned_Area, Assigned_Area_ID, Shift_Timing)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING Officer_ID, Name, Email, Rank`,
        [name, email, passwordHash, contact_number || null, rank || null, assigned_area || null, assigned_area_id || null, shift_timing || null]
      );

      const officer = result.rows[0];
      const token = jwt.sign(
        { id: officer.officer_id, email: officer.email, role: 'officer' },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.status(201).json({
        message: 'Officer registered successfully',
        token,
        user: { id: officer.officer_id, name: officer.name, email: officer.email, role: 'officer' }
      });
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = this.getDBErrorMessage(error);
      res.status(500).json({ error: errorMessage });
    }
  }

  // Register Administrator
  async registerAdmin(req, res) {
    try {
      const { name, email, password, department, access_level } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required' });
      }

      // Check if email already exists
      const emailCheck = await db.query('SELECT * FROM Officer WHERE Email = $1 AND Rank = $2', [email, 'Administrator']);
      if (emailCheck.rows.length > 0) {
        return res.status(400).json({ error: 'Email already registered' });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Insert administrator as special officer
      const result = await db.query(
        `INSERT INTO Officer (Name, Email, Password_Hash, Rank, Assigned_Area, Contact_Number)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING Officer_ID, Name, Email`,
        [name, email, passwordHash, 'Administrator', department || 'System Administration', null]
      );

      const admin = result.rows[0];
      const token = jwt.sign(
        { id: admin.officer_id, email: admin.email, role: 'administrator' },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.status(201).json({
        message: 'Administrator registered successfully',
        token,
        user: { id: admin.officer_id, name: admin.name, email: admin.email, role: 'administrator' }
      });
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = this.getDBErrorMessage(error);
      res.status(500).json({ error: errorMessage });
    }
  }

  // Login
  async login(req, res) {
    try {
      const { email, password, role } = req.body;

      if (!email || !password || !role) {
        return res.status(400).json({ error: 'Email, password, and role are required' });
      }

      let user, tableName, idField, userRole;
      
      if (role === 'citizen') {
        tableName = 'Owner';
        idField = 'Owner_ID';
        userRole = 'citizen';
      } else if (role === 'officer' || role === 'administrator') {
        tableName = 'Officer';
        idField = 'Officer_ID';
        // Check if this is an administrator
        const result = await db.query(
          `SELECT * FROM ${tableName} WHERE Email = $1`,
          [email]
        );
        
        if (result.rows.length === 0) {
          return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        user = result.rows[0];
        userRole = user.rank === 'Administrator' ? 'administrator' : 'officer';
        
        // If user is trying to login as wrong role
        if (role !== userRole) {
          return res.status(401).json({ error: 'Invalid role selected' });
        }
      } else {
        return res.status(400).json({ error: 'Invalid role. Use "citizen", "officer", or "administrator"' });
      }

      // Find user if not already found
      if (!user) {
        const result = await db.query(
          `SELECT * FROM ${tableName} WHERE Email = $1`,
          [email]
        );

        if (result.rows.length === 0) {
          return res.status(401).json({ error: 'Invalid credentials' });
        }

        user = result.rows[0];
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password_hash);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Generate token
      const token = jwt.sign(
        { id: user[idField.toLowerCase()], email: user.email, role: userRole },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user[idField.toLowerCase()],
          name: user.name,
          email: user.email,
          role: userRole
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = this.getDBErrorMessage(error);
      res.status(500).json({ error: errorMessage });
    }
  }

  // Helper method for DB error messages
  getDBErrorMessage(error) {
    if (error.code === '42P01') {
      return 'Database table does not exist. Please run the schema.sql file first.';
    }
    if (error.code === '28P01' || error.code === '3D000') {
      return 'Database connection failed. Please check your database credentials.';
    }
    return error.message || 'Operation failed';
  }
}

module.exports = new AuthController();
