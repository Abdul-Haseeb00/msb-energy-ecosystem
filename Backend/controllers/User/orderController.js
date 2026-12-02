import { Order } from "../../models/Order.js";
import Product from '../../models/product.js';

export const createOrder = async (req, res) => {
  try {
    const { userId, email, items, shippingAddress, totals, paymentMethod } = req.body;

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city) {
      return res.status(400).json({ message: 'Shipping address is required.' });
    }

    const dbItems = [];
    let subtotal = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }

      const unitPrice = item.price;

      dbItems.push({
        productId: product._id,
        name: product.name,
        quantity: item.quantity,
        price: unitPrice,
        orderType: item.orderType,
        image: product.images?.[0] || '', 
      });

      subtotal += unitPrice * item.quantity;
    }

    const deliveryCharge = totals?.deliveryCharge || 0;
    const grandTotal = subtotal + deliveryCharge;

    const order = await Order.create({
      orderNumber: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      user: userId,
      shippingAddress,
      items: dbItems,
      totals: {
        subtotal,
        deliveryCharge,         
        grandTotal,
      },
      payment: {
        method: paymentMethod || 'cod',
        status: 'pending',
      },
      status: 'pending',
      history: [{ status: 'pending', comment: 'Order placed via COD' }],
    });

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    console.error('COD order creation error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { user: userId };

    const [orders, total] = await Promise.all([
      Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(query)
    ]);

    // Format orders for frontend display
    const formattedOrders = orders.map(order => ({
      _id: order._id,
      orderNumber: order.orderNumber,
      date: order.createdAt,
      status: order.status,
      total: order.totals.grandTotal,
      itemsCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
      firstItemName: order.items[0]?.name || 'Order',
      image: order.items[0]?.image || null,
      paymentStatus: order.payment.status,
    }));

    res.json({
      success: true,
      orders: formattedOrders,
      total,
      page,
      hasMore: skip + limit < total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to fetch orders' });
  }
};
export const getUserOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    }).lean();

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Transform to frontend-friendly format
    const formattedOrder = {
      id: order._id,
      orderNumber: order.orderNumber,
      status: order.status,
      createdAt: order.createdAt,
      paymentMethod: order.payment.method,
      paymentStatus: order.payment.status,
      shippingAddress: order.shippingAddress,
      items: order.items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity,
        image: item.image,
        orderType: item.orderType,
      })),
      subtotal: order.totals.subtotal,
      shippingCharge: order.totals.deliveryCharge,
      grandTotal: order.totals.grandTotal,
      statusHistory: order.history || [],
    };

    res.json({ success: true, order: formattedOrder });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to fetch order details' });
  }
};
