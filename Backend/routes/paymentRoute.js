import express from "express";
import { createCheckoutSession } from '../controllers/paymentController.js';
// Webhook yahan se nikal diya kyunke index.js mein direct handle karenge

const router = express.Router();

// User jab checkout button dabaye
router.post("/create-session", createCheckoutSession);

export default router;