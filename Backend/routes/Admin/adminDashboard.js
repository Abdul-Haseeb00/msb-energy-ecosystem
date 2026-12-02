import express from "express";
import { isAuthenticated } from "../../Middleware/Auth.js";   // or your actual auth middleware
import { getDashboardStats, getChartData, getRecentOrders } from "../../controllers/Admin/adminDashboardController.js";

const router = express.Router();

// Apply auth + admin check middleware to all routes
router.use(isAuthenticated);
router.use((req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required." });
  }
  next();
});

router.get("/stats", getDashboardStats);
router.get("/chart", getChartData);
router.get("/recent-orders", getRecentOrders);

export default router;