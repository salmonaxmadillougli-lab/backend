const { User, Product } = require('../models');

const getWishlist = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{
        model: Product,
        through: { attributes: [] } // omit junction table attributes
      }]
    });
    res.json(user.Products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findByPk(req.user.id);
    const product = await Product.findByPk(productId);
    
    if (user && product) {
      await user.addProduct(product);
      res.json({ message: 'Added to wishlist' });
    } else {
      res.status(404).json({ message: 'User or Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const user = await User.findByPk(req.user.id);
    const product = await Product.findByPk(productId);
    
    if (user && product) {
      await user.removeProduct(product);
      res.json({ message: 'Removed from wishlist' });
    } else {
      res.status(404).json({ message: 'User or Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
