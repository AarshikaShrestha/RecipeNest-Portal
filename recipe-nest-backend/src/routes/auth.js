const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Chef = require('../models/Chef');

const router = express.Router();

const signToken = (chef) =>
  jwt.sign({ id: chef._id.toString(), email: chef.email, role: chef.role }, process.env.JWT_SECRET, { expiresIn: '24h' });

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, password, bio, role, age, gender } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: 'name, email and password are required' });

  const assignedRole = role === 'customer' ? 'customer' : 'chef';
  const chefBio = bio || (assignedRole === 'customer' ? 'Food lover' : 'Chef');

  try {
    const existing = await Chef.findOne({ email: email.toLowerCase().trim() });
    if (existing)
      return res.status(409).json({ message: 'Email already registered' });

    const password_hash = await bcrypt.hash(password, 10);
    const newChef = await Chef.create({
      name,
      email: email.toLowerCase().trim(),
      password_hash,
      bio: chefBio,
      role: assignedRole,
      age: age || undefined,
      gender: gender || undefined,
    });

    const chef = {
      id: newChef._id.toString(),
      name: newChef.name,
      email: newChef.email,
      role: newChef.role,
    };
    return res.status(201).json({ token: signToken(newChef), chef });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: 'email and password are required' });

  try {
    const chef = await Chef.findOne({ email: email.toLowerCase().trim() });
    if (!chef)
      return res.status(401).json({ message: 'Invalid email or password' });

    const valid = await bcrypt.compare(password, chef.password_hash);
    if (!valid)
      return res.status(401).json({ message: 'Invalid email or password' });

    const safeChef = chef.toObject();
    delete safeChef.password_hash;
    safeChef.id = safeChef._id.toString();
    return res.status(200).json({ token: signToken(chef), chef: safeChef });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
