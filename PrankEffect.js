// server/models/PrankEffect.js
const mongoose = require('mongoose');

const prankEffectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  code: { type: String, required: true },
  popularity: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PrankEffect', prankEffectSchema);

// server/routes/prankEffects.js
const express = require('express');
const PrankEffect = require('../models/PrankEffect');
const router = express.Router();

// Get all prank effects
router.get('/', async (req, res) => {
  try {
    const effects = await PrankEffect.find();
    res.json(effects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create new prank effect
router.post('/', async (req, res) => {
  const effect = new PrankEffect({
    name: req.body.name,
    description: req.body.description,
    category: req.body.category,
    code: req.body.code
  });

  try {
    const newEffect = await effect.save();
    res.status(201).json(newEffect);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;