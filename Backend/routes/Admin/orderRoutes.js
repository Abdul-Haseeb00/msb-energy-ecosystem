import express from 'express';
// import { isAuthenticated } from '../Middleware/authMiddleware.js';
// import { isAdmin } from '../Middleware/adminMiddleware.js'; // You need to create this
import { getAllOrders, getOrderById, updateOrderStatus,updatePaymentStatus } from '../../controllers/Admin/orderController.js'



const router = express.Router();

// All routes require authentication and admin role
// router.use(isAuthenticated, isAdmin);

router.get('/admin', getAllOrders);
router.get('/:id', getOrderById);
router.put('/:id/status',updateOrderStatus);
router.put('/:id/payment-status', updatePaymentStatus);
export default router;