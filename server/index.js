const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/owners', require('./routes/owners'));
app.use('/api/vehicles', require('./routes/vehicles'));
app.use('/api/officers', require('./routes/officers'));
app.use('/api/violations', require('./routes/violations'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/locations', require('./routes/locations'));
app.use('/api/signals', require('./routes/signals'));
app.use('/api/roads', require('./routes/roads'));
app.use('/api/devices', require('./routes/devices'));
app.use('/api/events', require('./routes/events'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});




