import express from "express";
import { isAuthenticated } from "../middleware/auth.js";    // your existing auth middleware
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  getUnreadCount
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", isAuthenticated, getNotifications);
router.patch("/:id/read", isAuthenticated, markAsRead);
router.patch("/read-all", isAuthenticated, markAllAsRead);
router.get("/unread-count", isAuthenticated, getUnreadCount);

export default router;