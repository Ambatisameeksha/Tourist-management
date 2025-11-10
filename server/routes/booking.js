const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// JWT Auth Middleware
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, 'your_jwt_secret_key');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Create booking
router.post('/', auth, (req, res) => {
  const { package_id, booking_date } = req.body;
  const user_id = req.user.id;

  const query = 'INSERT INTO bookings (user_id, package_id, booking_date) VALUES (?, ?, ?)';
  req.app.locals.db.query(query, [user_id, package_id, booking_date], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json({ id: results.insertId, message: 'Booking created successfully' });
  });
});

// Get user's bookings
router.get('/my-bookings', auth, (req, res) => {
  const query = `
    SELECT b.*, p.title, p.description, p.price, p.duration, p.location, p.image_url
    FROM bookings b
    JOIN packages p ON b.package_id = p.id
    WHERE b.user_id = ?
    ORDER BY b.created_at DESC
  `;

  req.app.locals.db.query(query, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json(results);
  });
});

// Cancel booking
router.put('/:id/cancel', auth, (req, res) => {
  const query = 'UPDATE bookings SET status = "cancelled" WHERE id = ? AND user_id = ?';
  req.app.locals.db.query(query, [req.params.id, req.user.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    if (results.affectedRows === 0) return res.status(404).json({ message: 'Booking not found' });
    res.json({ message: 'Booking cancelled successfully' });
  });
});

module.exports = router;
