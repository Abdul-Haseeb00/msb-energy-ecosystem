import express from "express";
import { getAllSubscriptions } from "../../controllers/Admin/subscrptionController.js";
import { isAuthenticated } from "../../Middleware/Auth.js";   // checks login  // checks role === 'admin'

const router = express.Router();

// All routes require admin authentication
router.get("/", isAuthenticated, getAllSubscriptions);

export default router;