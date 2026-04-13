const express = require('express');
const mongoose = require('mongoose');
const authMiddleware = require('../middleware/auth');
const Recipe = require('../models/Recipe');

const router = express.Router();

// GET /api/recipes
router.get('/', async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : null;
    const query = Recipe.find().sort({ created_at: -1 });
    if (limit) query.limit(limit);
    const recipes = await query;
    return res.json(recipes);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/recipes/:id
router.get('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id))
    return res.status(400).json({ message: 'Invalid recipe id' });

  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    return res.json(recipe);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/recipes (protected)
router.post('/', authMiddleware, async (req, res) => {
  const { title, description, image_url, ingredients, instructions } = req.body;
  if (!title || !ingredients || !instructions)
    return res.status(400).json({ message: 'title, ingredients and instructions are required' });

  try {
    const recipe = await Recipe.create({
      chef_id: req.chef.id,
      title,
      description: description || '',
      image_url: image_url || '',
      ingredients,
      instructions,
    });
    return res.status(201).json(recipe);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/recipes/:id (protected)
router.put('/:id', authMiddleware, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id))
    return res.status(400).json({ message: 'Invalid recipe id' });

  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    if (recipe.chef_id.toString() !== req.chef.id) return res.status(403).json({ message: 'Forbidden' });

    const { title, description, image_url, ingredients, instructions } = req.body;
    if (!title || !ingredients || !instructions)
      return res.status(400).json({ message: 'title, ingredients and instructions are required' });

    recipe.title = title;
    recipe.description = description || '';
    recipe.image_url = image_url || '';
    recipe.ingredients = ingredients;
    recipe.instructions = instructions;
    await recipe.save();

    return res.json(recipe);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/recipes/:id (protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id))
    return res.status(400).json({ message: 'Invalid recipe id' });

  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    if (recipe.chef_id.toString() !== req.chef.id) return res.status(403).json({ message: 'Forbidden' });

    await recipe.deleteOne();
    return res.status(200).json({ message: 'Recipe deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
