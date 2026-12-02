import { Cart } from '../models/Cart.js';
import Product from '../models/Product.js';

// Get user's cart
export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.productId', 'name price images');
    if (!cart) {
      cart = { items: [] };
    }
    res.json({ success: true, cart: cart.items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add/update item in cart
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity, orderType = 'purchase' } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingIndex = cart.items.findIndex(item => 
      item.productId.toString() === productId && item.orderType === orderType
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += quantity;
    } else {
      cart.items.push({
        productId,
        name: product.name,
        price: product.cylinderPrice,
        image: product.images?.[0] || '',
        quantity,
        orderType
      });
    }
    cart.updatedAt = Date.now();
    await cart.save();
    res.json({ success: true, cart: cart.items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Remove item
export const removeCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });
    cart.items = cart.items.filter(item => item._id.toString() !== itemId);
    await cart.save();
    res.json({ success: true, cart: cart.items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update quantity
export const updateQuantity = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });
    const item = cart.items.id(itemId);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    item.quantity = quantity;
    await cart.save();
    res.json({ success: true, cart: cart.items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Sync guest cart on login
// controllers/cartController.js
export const syncGuestCart = async (req, res) => {
  try {
    const { guestItems } = req.body;
    if (!guestItems || !guestItems.length) {
      return res.json({ success: true, cart: [] });
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    // Merge logic
    for (const guestItem of guestItems) {
      // Remove the temporary _id if present (optional)
      const { _id, ...cleanItem } = guestItem;

      const existingIndex = cart.items.findIndex(item =>
        item.productId.toString() === cleanItem.productId &&
        item.orderType === cleanItem.orderType
      );

      if (existingIndex > -1) {
        cart.items[existingIndex].quantity += cleanItem.quantity;
      } else {
        cart.items.push(cleanItem);
      }
    }

    await cart.save();
    res.json({ success: true, cart: cart.items });
  } catch (error) {
    console.error('Sync error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};