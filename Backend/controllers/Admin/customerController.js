import User from '../../models/User.js';
import {Order} from '../../models/Order.js'

// Helper: format date
const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
};

// @desc    Get all customers (users who have placed at least one order)
// @route   GET /api/customers
// @access  Private/Admin
// @desc    Get all customers (users who have placed at least one order)
// @route   GET /api/customers
// @access  Private/Admin
export const getAllCustomers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 8;
    const search = req.query.search?.trim() || '';
    const skip = (page - 1) * limit;

    // 1. Find all users who have orders
    const usersWithOrders = await Order.aggregate([
      { $group: { _id: '$user' } },
      { $project: { userId: '$_id' } }
    ]);
    const userIds = usersWithOrders.map(u => u.userId);

    if (userIds.length === 0) {
      return res.json({
        success: true,
        customers: [],
        hasMore: false,
        total: 0,
        page
      });
    }

    // 2. Build search filter
    let userFilter = { _id: { $in: userIds } };
    if (search) {
      userFilter.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    // 3. Fetch users with pagination
    const users = await User.find(userFilter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    // 4. For each user, get orders and stats, and find the first available phone
    const customerPromises = users.map(async (user) => {
      // Fetch all orders of this user, most recent first
      const orders = await Order.find({ user: user._id })
        .sort({ createdAt: -1 })
        .lean();

      const totalOrders = orders.length;
      const totalSpent = orders.reduce((sum, o) => sum + (o.totals?.grandTotal || 0), 0);
      const mostRecentOrder = orders[0];
      const lastOrderDate = mostRecentOrder ? mostRecentOrder.createdAt : null;

      // --- Robust phone extraction ---
      let phone = '—';
      for (const order of orders) {
        // Look inside shippingAddress (common) and also billingAddress if applicable
        const addr = order.shippingAddress || order.billingAddress;
        if (addr) {
          const foundPhone = addr.phone || addr.phoneNumber || addr.mobile;
          if (foundPhone) {
            phone = foundPhone;
            break; // stop at first valid phone
          }
        }
      }

      return {
        _id: user._id,
        name: user.fullName,
        email: user.email,
        phone: phone,
        orders: totalOrders,
        balance: user.balance || 0,
        status: user.isActive ? 'Active' : 'Blocked',
        joined: formatDate(user.createdAt),
        lastOrder: lastOrderDate ? formatDate(lastOrderDate) : '—'
      };
    });

    const customers = await Promise.all(customerPromises);

    const totalCustomers = await User.countDocuments(userFilter);
    const hasMore = skip + limit < totalCustomers;

    res.json({
      success: true,
      customers,
      hasMore,
      total: totalCustomers,
      page
    });
  } catch (error) {
    console.error('Customer fetch error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch customers' });
  }
};
// @desc    Get single customer details with orders and stats
// @route   GET /api/customers/:id
// @access  Private/Admin
export const getCustomerDetails = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Fetch user
    const user = await User.findById(id).lean();
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // 2. Fetch all orders for this user (sorted newest first)
    const orders = await Order.find({ user: user._id })
      .sort({ createdAt: -1 })
      .lean();

    // If no orders, still return customer info with empty transactions
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, o) => sum + (o.totals?.grandTotal || 0), 0);
    const rewardsPoints = user.rewardsPoints || 0;

    // 3. Extract phone, delivery address, and latest transaction date from orders
    let phone = '—';
    let deliveryAddress = '—';
    let latestTransactionDate = null;

    for (const order of orders) {
      const addr = order.shippingAddress;
      if (addr) {
        // Extract phone – try common field names
        if (!phone || phone === '—') {
          const foundPhone = addr.phone || addr.phoneNumber || addr.mobile;
          if (foundPhone) phone = foundPhone;
        }
        // Extract address – build from available fields
        if (!deliveryAddress || deliveryAddress === '—') {
          const line1 = addr.addressLine1 || addr.address || '';
          const line2 = addr.addressLine2 || '';
          const city = addr.city || '';
          const state = addr.state || '';
          const postalCode = addr.postalCode || addr.zipCode || '';
          const country = addr.country || '';
          
          const parts = [line1, line2, city, state, postalCode, country].filter(p => p && p.trim());
          if (parts.length) {
            deliveryAddress = parts.join(', ');
          }
        }
      }
      // Keep the latest (newest) transaction date
      if (!latestTransactionDate) {
        latestTransactionDate = order.createdAt;
      }
    }

    // 4. Build transaction history for the table
    const transactionHistory = orders.map(order => ({
      orderId: order.orderId || order._id.toString().slice(-6).toUpperCase(),
      product: getProductSummary(order.items),
      total: order.totals?.grandTotal || 0,
      status: order.status || 'Unknown',
      date: formatDate(order.createdAt)
    }));

    // 5. Send response
    res.json({
      success: true,
      customer: {
        _id: user._id,
        name: user.fullName,
        email: user.email,
        phone: phone,
        totalBalance: user.balance || 0,
        totalOrders,
        rewardsPoints,
        transactionHistory,
        userId: user._id.toString().slice(-6).toUpperCase(),
        billingEmail: user.email,
        deliveryAddress,
        latestTransaction: latestTransactionDate ? formatDate(latestTransactionDate) : '—'
      }
    });
  } catch (error) {
    console.error('Error in getCustomerDetails:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch customer details' });
  }
};

// Helper to summarize products from order items
function getProductSummary(items) {
  if (!items || items.length === 0) return '—';
  if (items.length === 1) return items[0].name || 'Product';
  const first = items[0].name || 'Product';
  return `${first} +${items.length - 1} other products`;
}
export const toggleCustomerStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    user.isActive = !user.isActive;
    await user.save();
    res.json({
      success: true,
      message: `User ${user.isActive ? 'activated' : 'blocked'} successfully`,
      isActive: user.isActive
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to update status' });
  }
};
// @desc    Update customer (fullName, email)
// @route   PUT /api/customers/:id
// @access  Private/Admin
export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, email } = req.body;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    if (fullName) user.fullName = fullName;
    if (email) user.email = email;

    await user.save();

    res.json({
      success: true,
      message: 'Customer updated',
      customer: {
        _id: user._id,
        name: user.fullName,
        email: user.email,
        status: user.isActive ? 'Active' : 'Blocked',
      }
    });
  } catch (error) {
    console.error('Update customer error:', error);
    res.status(500).json({ success: false, message: 'Failed to update customer' });
  }
};