const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5000', // match frontend port
  credentials: true
}));
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Sami',              // ← your MySQL password (if any)
  database: 'travel_ease'    // ← your DB name
});

db.connect((err) => {
  if (err) {
    console.error('Failed to connect to MySQL:', err.message);
  } else {
    console.log('✅ Connected to MySQL');
  }
});

// Attach DB to app
app.locals.db = db;

// Routes
const authAndPackagesRoutes = require('./routes/index');   // ← your auth/packages file
const bookingRoutes = require('./routes/booking');         // ← your bookings file

app.use('/api', authAndPackagesRoutes);
app.use('/api/bookings', bookingRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});