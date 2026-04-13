const express = require('express');
const authMiddleware = require('../middleware/auth');
const Chef = require('../models/Chef');
const Recipe = require('../models/Recipe');

const router = express.Router();

// GET /api/chefs
router.get('/', async (req, res) => {
  try {
    const chefs = await Chef.find()
      .select('name bio photo_url social_links created_at')
      .sort({ created_at: -1 });
    return res.json(chefs);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/chefs/:id
router.get('/:id', async (req, res) => {
  try {
    const chef = await Chef.findById(req.params.id).select('name bio photo_url social_links created_at');
    if (!chef) return res.status(404).json({ message: 'Chef not found' });
    return res.json(chef);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/chefs/:id/recipes
router.get('/:id/recipes', async (req, res) => {
  try {
    const recipes = await Recipe.find({ chef_id: req.params.id }).sort({ created_at: -1 });
    return res.json(recipes);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/chefs/:id  (protected)
router.put('/:id', authMiddleware, async (req, res) => {
  if (req.params.id !== req.chef.id)
    return res.status(403).json({ message: 'Forbidden' });

  const { name, bio, photo_url } = req.body;
  if (!name)
    return res.status(400).json({ message: 'name is required' });

  try {
    const updatedChef = await Chef.findByIdAndUpdate(
      req.params.id,
      { name, bio: bio || '', photo_url: photo_url || '' },
      { new: true, select: 'name bio photo_url social_links created_at' }
    );
    if (!updatedChef) return res.status(404).json({ message: 'Chef not found' });
    return res.json(updatedChef);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
