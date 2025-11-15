const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

// Register routes
router.post('/register/citizen', (req, res) => authController.registerOwner(req, res));
router.post('/register/owner', (req, res) => authController.registerOwner(req, res)); // Backward compatibility
router.post('/register/officer', (req, res) => authController.registerOfficer(req, res));
router.post('/register/administrator', (req, res) => authController.registerAdmin(req, res));

// Login route
router.post('/login', (req, res) => authController.login(req, res));

module.exports = router;

