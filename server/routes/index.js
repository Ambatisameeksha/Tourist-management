const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Register user
router.post('/register', async (req, res) => {
  // your existing register code
});

// Login user
router.post('/login', async (req, res) => {
  // your existing login code
});

// Get all packages
router.get('/packages', (req, res) => {
  // your existing package query
});

// Get single package
router.get('/packages/:id', (req, res) => {
  // your existing package by id query
});

module.exports = router;
