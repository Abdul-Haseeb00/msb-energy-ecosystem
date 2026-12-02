import {Order} from "../../models/Order.js";
import Product from "../../models/product.js";

// ── Helper: start / end of this month ──
const getMonthRange = (date) => {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
  return { start, end };
};

// ── Helper: start / end of this quarter ──
const getQuarterRange = (date) => {
  const quarterStartMonth = Math.floor(date.getMonth() / 3) * 3;
  const start = new Date(date.getFullYear(), quarterStartMonth, 1);
  const end = new Date(start.getFullYear(), start.getMonth() + 3, 0, 23, 59, 59, 999);
  return { start, end };
};

// ── GET /stats ─────────────────────────────────────────────────
export const getDashboardStats = async (req, res) => {
  try {
    const now = new Date();
    const { start: monthStart, end: monthEnd } = getMonthRange(now);
    const { start: quarterStart, end: quarterEnd } = getQuarterRange(now);

    // Total revenue (all time, non‑cancelled)
    const allTimeRevenue = await Order.aggregate([
      { $match: { status: { $ne: "cancelled" } } },
      { $group: { _id: null, total: { $sum: "$totals.grandTotal" } } },
    ]);
    const totalRevenue = allTimeRevenue[0]?.total || 0;

    // Total sales count
    const totalSales = await Order.countDocuments({ status: { $ne: "cancelled" } });

    // Product count
    const productCount = await Product.countDocuments();

    // This month revenue
    const monthRevenue = await Order.aggregate([
      {
        $match: {
          status: { $ne: "cancelled" },
          createdAt: { $gte: monthStart, $lte: monthEnd },
        },
      },
      { $group: { _id: null, total: { $sum: "$totals.grandTotal" } } },
    ]);
    const thisMonthRevenue = monthRevenue[0]?.total || 0;

    // Last month revenue (for change %)
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);
    const lastMonthRevenue = await Order.aggregate([
      {
        $match: {
          status: { $ne: "cancelled" },
          createdAt: { $gte: lastMonthStart, $lte: lastMonthEnd },
        },
      },
      { $group: { _id: null, total: { $sum: "$totals.grandTotal" } } },
    ]);
    const lastMonthTotal = lastMonthRevenue[0]?.total || 0;

    const revenueChange = lastMonthTotal
      ? (((thisMonthRevenue - lastMonthTotal) / lastMonthTotal) * 100).toFixed(1)
      : 0;

    const lastMonthSales = await Order.countDocuments({
      status: { $ne: "cancelled" },
      createdAt: { $gte: lastMonthStart, $lte: lastMonthEnd },
    });
    const salesChange = lastMonthSales
      ? (((totalSales - lastMonthSales) / lastMonthSales) * 100).toFixed(1)
      : 0;

    // Sales progress (quarterly target)
    const quarterlyTarget = parseFloat(process.env.QUARTERLY_TARGET) || 500000;
    const quarterRevenue = await Order.aggregate([
      {
        $match: {
          status: { $ne: "cancelled" },
          createdAt: { $gte: quarterStart, $lte: quarterEnd },
        },
      },
      { $group: { _id: null, total: { $sum: "$totals.grandTotal" } } },
    ]);
    const quarterTotal = quarterRevenue[0]?.total || 0;

    const salesProgress = {
      percentage: Math.min(100, Math.round((quarterTotal / quarterlyTarget) * 100)),
      target: `PKR ${quarterlyTarget.toLocaleString()}`,
      achieved: `PKR ${quarterTotal.toLocaleString()}`,
      remaining: `PKR ${Math.max(0, quarterlyTarget - quarterTotal).toLocaleString()}`,
      description: "Your quarterly target progress",
    };

    const stats = [
      {
        title: "Total Revenue",
        value: `PKR ${totalRevenue.toLocaleString()}`,
        change: `${revenueChange}%`,
        isPositive: revenueChange >= 0,
        icon: "DollarSign",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      },
      {
        title: "Total Sales",
        value: totalSales.toString(),
        change: `${salesChange}%`,
        isPositive: salesChange >= 0,
        icon: "ShoppingCart",
        color: "text-green-600",
        bgColor: "bg-green-50",
      },
      {
        title: "Product SKU",
        value: productCount.toString(),
        change: "0%",
        isPositive: false,
        icon: "Package",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
      },
      {
        title: "Revenue This Month",
        value: `PKR ${thisMonthRevenue.toLocaleString()}`,
        change: `${revenueChange}%`,
        isPositive: revenueChange >= 0,
        icon: "TrendingUp",
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      },
    ];

    res.json({ stats, salesProgress });
  } catch (error) {
    console.error("Dashboard Stats Error:", error.message);
    console.error(error.stack);
    res.status(500).json({
      message: "Failed to fetch dashboard stats",
      error: error.message,
    });
  }
};

// ── GET /chart?period=alltime|12months|30days|7days|24hour ─────
export const getChartData = async (req, res) => {
  try {
    const period = req.query.period || "12months";
    const now = new Date();
    let groupBy, dateFilter = {}, monthLabels = [];

    if (period === "30days" || period === "7days" || period === "24hour") {
      const days = period === "30days" ? 30 : period === "7days" ? 7 : 1;
      const start = new Date(now);
      start.setDate(start.getDate() - days);
      dateFilter.createdAt = { $gte: start };
      groupBy = { $dayOfMonth: "$createdAt" };
      // We'll generate labels for each day in the range
      const temp = new Date(start);
      while (temp <= now) {
        monthLabels.push(temp.getDate());
        temp.setDate(temp.getDate() + 1);
      }
    } else {
      // Default to 12 months of current year
      const startOfYear = new Date(now.getFullYear(), 0, 1);
      const endOfYear = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
      dateFilter.createdAt = { $gte: startOfYear, $lte: endOfYear };
      groupBy = { $month: "$createdAt" };
      monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    }

    const pipeline = [
      { $match: { status: { $ne: "cancelled" }, ...dateFilter } },
      {
        $group: {
          _id: groupBy,
          revenue: { $sum: "$totals.grandTotal" },
          sales: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ];

    const data = await Order.aggregate(pipeline);

    // Map to chart format
    const chartData = monthLabels.map((label, index) => {
      const item = data.find(d => d._id === (period === "30days" || period === "7days" || period === "24hour" ? label : index + 1));
      return {
        month: label.toString(),
        revenue: item?.revenue || 0,
        sales: item?.sales || 0,
      };
    });

    res.json({ chartData });
  } catch (error) {
    console.error("Dashboard Chart Error:", error.message);
    console.error(error.stack);
    res.status(500).json({
      message: "Failed to fetch chart data",
      error: error.message,
    });
  }
};

// ── GET /recent-orders ─────────────────────────────────────────
export const getRecentOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "fullName email")
      .populate("items.productId", "name")   // <-- fix: items.productId not items.product
      .lean();

    const formatted = orders.map(order => ({
      id: order._id,
      product: order.items[0]?.productId?.name || order.items[0]?.name || "N/A",
      variant: order.items[0]?.orderType || "",   // show order type as variant
      date: order.createdAt,
      customer: order.user?.fullName || "Guest",
      email: order.user?.email || "",
      total: order.totals.grandTotal,
      payment: order.payment?.method || "N/A",
      status: order.status,
    }));

    res.json({ recentOrders: formatted });
  } catch (error) {
    console.error("Dashboard Recent Orders Error:", error.message);
    console.error(error.stack);
    res.status(500).json({
      message: "Failed to fetch recent orders",
      error: error.message,
    });
  }
};