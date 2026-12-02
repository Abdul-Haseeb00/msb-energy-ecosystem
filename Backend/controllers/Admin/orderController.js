import { Order } from '../../models/Order.js';
import { createNotification } from "../../Helper/createNotification.js";
export const getAllOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 8;
    const search = req.query.search?.trim() || '';
    const statusFilter = req.query.status || ''; // 👈 new status filter
    const skip = (page - 1) * limit;

    let filter = {};

    // 1. Search filter (orderNumber, customer name, email)
    if (search) {
      filter.$or = [
        { orderNumber: { $regex: search, $options: 'i' } },
        { 'shippingAddress.firstName': { $regex: search, $options: 'i' } },
        { 'shippingAddress.lastName': { $regex: search, $options: 'i' } },
        { 'shippingAddress.email': { $regex: search, $options: 'i' } },
      ];
    }

    // 2. Status filter (replaces dateFilter)
    const allowedStatuses = ['pending', 'processing', 'confirmed', 'shipped', 'delivered', 'cancelled', 'returned'];
    if (statusFilter && allowedStatuses.includes(statusFilter.toLowerCase())) {
      filter.status = statusFilter.toLowerCase();
    }

    // 3. Parallel: fetch orders + total count
    const [orders, totalOrders] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(filter)
    ]);

    // 4. Transform data for frontend (unchanged)
    const transformed = orders.map(order => ({
      _id: order._id,
      id: order.orderNumber,
      product: order.items[0]?.name || 'N/A',
      variant: order.items[0]?.orderType === 'refill' ? 'Refill' : (order.items[0]?.orderType === 'exchange' ? 'Exchange' : 'New Cylinder'),
      date: formatRelativeDate(order.createdAt),
      customer: `${order.shippingAddress?.firstName || ''} ${order.shippingAddress?.lastName || ''}`.trim() || '—',
      email: order.shippingAddress?.email || '—',
      total: order.totals.grandTotal,
      payment: order.payment.method === 'stripe' ? 'Card' : (order.payment.method === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'),
      status: order.status,
      image: order.items[0]?.image || null,
    }));

    res.json({
      success: true,
      orders: transformed,
      hasMore: skip + limit < totalOrders,
      total: totalOrders,
      page,
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch orders' });
  }
};

// Helper: simplified relative date
function formatRelativeDate(date) {
  const diffMs = Date.now() - new Date(date);
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Date(date).toLocaleDateString();
}
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'fullName email')
      .lean();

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
      shippingMethod: 'Flat Shipping', // default or from your logic
      customer: order.shippingAddress?.firstName + ' ' + order.shippingAddress?.lastName,
      email: order.shippingAddress?.email,
      phone: order.shippingAddress?.phone,
      invoiceNumber: `INV-${order.orderNumber.slice(1)}`,
      shippingNumber: `SHP-${order.orderNumber.slice(1)}`,
      rewardsPoints: 0, // implement if you have loyalty points
      items: order.items.map(item => ({
        name: item.name,
        sku: item.productId,  // or actual SKU from product
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity,
      })),
      subtotal: order.totals.subtotal,
      vat: 0, // or compute if needed
      shippingCharge: order.totals.shippingCharge,
      grandTotal: order.totals.grandTotal,
      billingAddress: order.shippingAddress, // same for now
      shippingAddress: order.shippingAddress,
      statusHistory: order.history || [],
    };

    res.json({ success: true, order: formattedOrder });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to fetch order' });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['pending', 'processing', 'confirmed', 'shipped', 'delivered', 'cancelled', 'returned'];
    
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Update order
    order.status = status;
    order.history.push({
      status,
      comment: `Order status updated to ${status} by admin`,
    });
    await order.save();

    // ── Send notification based on new status ──
    const notificationMap = {
      confirmed: {
        type: "order_confirmed",
        title: "Order Confirmed",
        message: `Your order #${order._id} has been confirmed and is being processed.`,
      },
      shipped: {
        type: "order_shipped",
        title: "Order Shipped",
        message: `Your order #${order._id} has been shipped and is on its way.`,
      },
      delivered: {
        type: "order_delivered",
        title: "Order Delivered",
        message: `Your order #${order._id} has been delivered. Enjoy your purchase!`,
      },
      cancelled: {
        type: "order_cancelled",
        title: "Order Cancelled",
        message: `Your order #${order._id} has been cancelled.`,
      },
    };

    const config = notificationMap[status];
    if (config) {
      await createNotification({
        userId: order.user,          // or order.userId, depending on your schema
        type: config.type,
        title: config.title,
        message: config.message,
        link: `/orders/${order._id}`,
      });
    }

    res.json({ success: true, message: 'Order status updated', status });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to update status' });
  }
}
export const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const allowed = ['pending', 'completed', 'failed', 'refunded'];
    if (!allowed.includes(paymentStatus)) {
      return res.status(400).json({ success: false, message: 'Invalid payment status' });
    }
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    order.payment.status = paymentStatus;
    await order.save();
    res.json({ success: true, message: 'Payment status updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to update payment status' });
  }
};