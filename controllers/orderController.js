const { Order, OrderItem, Cart, CartItem, Product } = require('../models');

const createOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      where: { userId: req.user.id },
      include: [{ model: CartItem, include: [Product] }]
    });

    if (!cart || cart.CartItems.length === 0) {
      return res.status(400).json({ message: 'No items in cart' });
    }

    // Calculate total price
    const totalPrice = cart.CartItems.reduce((acc, item) => {
      return acc + (item.quantity * item.Product.price);
    }, 0);

    const order = await Order.create({
      userId: req.user.id,
      totalPrice,
      status: 'pending'
    });

    const orderItems = cart.CartItems.map(item => ({
      orderId: order.id,
      productId: item.productId,
      quantity: item.quantity,
      price: item.Product.price
    }));

    await OrderItem.bulkCreate(orderItems);

    // Empty cart
    await CartItem.destroy({ where: { cartId: cart.id } });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [{ model: OrderItem, include: [Product] }]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getOrders };
