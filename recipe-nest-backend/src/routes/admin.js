const express = require('express');
const mongoose = require('mongoose');
const authMiddleware = require('../middleware/auth');
const Chef = require('../models/Chef');
const Recipe = require('../models/Recipe');

const router = express.Router();

// Admin-only middleware
const adminOnly = (req, res, next) => {
  if (req.chef.role !== 'admin')
    return res.status(403).json({ message: 'Admin access required' });
  next();
};

// GET /api/admin/users — list all users
router.get('/users', authMiddleware, adminOnly, async (req, res) => {
  try {
    const users = await Chef.find()
      .select('name email role bio photo_url created_at')
      .sort({ created_at: -1 });
    return res.json(users);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/admin/users/:id — delete any user
router.delete('/users/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    await Chef.findByIdAndDelete(req.params.id);
    return res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/admin/users/:id/role — change a user's role
router.put('/users/:id/role', authMiddleware, adminOnly, async (req, res) => {
  const { role } = req.body;
  if (!['admin', 'chef', 'customer'].includes(role))
    return res.status(400).json({ message: 'Invalid role' });
  try {
    await Chef.findByIdAndUpdate(req.params.id, { role });
    return res.json({ message: 'Role updated' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/admin/recipes — list all recipes
router.get('/recipes', authMiddleware, adminOnly, async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .populate('chef_id', 'name')
      .sort({ created_at: -1 });
    const formatted = recipes.map((recipe) => ({
      ...recipe.toObject(),
      chef_name: recipe.chef_id?.name || null,
    }));
    return res.json(formatted);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/admin/recipes/:id — delete any recipe
router.delete('/recipes/:id', authMiddleware, adminOnly, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id))
    return res.status(400).json({ message: 'Invalid recipe id' });

  try {
    await Recipe.findByIdAndDelete(req.params.id);
    return res.json({ message: 'Recipe deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/admin/stats
router.get('/stats', authMiddleware, adminOnly, async (req, res) => {
  try {
    const total_users = await Chef.countDocuments();
    const total_chefs = await Chef.countDocuments({ role: 'chef' });
    const total_customers = await Chef.countDocuments({ role: 'customer' });
    const total_recipes = await Recipe.countDocuments();
    return res.json({ total_users, total_chefs, total_customers, total_recipes });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
