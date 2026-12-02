import express from 'express';
import { isAuthenticated } from '../../Middleware/Auth.js';
import { getUserOrders, getUserOrderById,createOrder } from '../../controllers/User/orderController.js';

const router = express.Router();

// All routes require authentication
router.use(isAuthenticated);

router.get('/my-orders', getUserOrders);
router.get('/my-orders/:id', getUserOrderById);
router.post('/', isAuthenticated, createOrder);


export default router;