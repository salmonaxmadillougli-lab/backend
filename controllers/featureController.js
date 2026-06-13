const { Feature } = require('../models');

// @desc    Get all features
// @route   GET /api/features
// @access  Public
const getFeatures = async (req, res) => {
  try {
    const features = await Feature.findAll();
    res.json(features);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create or update a feature (upsert based on position)
// @route   POST /api/features
// @access  Private/Admin
const upsertFeature = async (req, res) => {
  try {
    const { title, description, link, image, position } = req.body;
    
    // Check if feature at this position exists
    let feature = await Feature.findOne({ where: { position } });
    if (feature) {
      feature.title = title || feature.title;
      feature.description = description || feature.description;
      feature.link = link || feature.link;
      feature.image = image || feature.image;
      await feature.save();
    } else {
      feature = await Feature.create({ title, description, link, image, position });
    }
    
    res.status(201).json(feature);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a feature
// @route   DELETE /api/features/:id
// @access  Private/Admin
const deleteFeature = async (req, res) => {
  try {
    const feature = await Feature.findByPk(req.params.id);
    if (feature) {
      await feature.destroy();
      res.json({ message: 'Feature removed' });
    } else {
      res.status(404).json({ message: 'Feature not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getFeatures,
  upsertFeature,
  deleteFeature,
};
