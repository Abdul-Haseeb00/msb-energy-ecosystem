import express from 'express';
import {
  createSubscriptionCheckout,
  verifySubscriptionSession,
  getSubscriptionStatus,
  cancelSubscription,
  createPortalSession,                // ← added
} from '../controllers/User/subscriptionController.js';
import { isAuthenticated } from '../Middleware/Auth.js';

const router = express.Router();

// Protected routes
router.post('/create-checkout-session', isAuthenticated, createSubscriptionCheckout);
router.get('/status', isAuthenticated, getSubscriptionStatus);
router.post('/cancel', isAuthenticated, cancelSubscription);
router.post('/portal', isAuthenticated, createPortalSession);    // ← added

// Public route (called from success page without auth header, uses session_id)
router.get('/verify-session', verifySubscriptionSession);

export default router;