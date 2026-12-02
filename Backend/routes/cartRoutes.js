import express from 'express';
import { isAuthenticated } from '../Middleware/Auth.js';
import {
  getCart,
  addToCart,
  removeCartItem,
  updateQuantity,
  syncGuestCart
} from '../controllers/cartController.js';

const router = express.Router();

router.use(isAuthenticated); // all routes require login

router.get('/', getCart);
router.post('/add', addToCart);
router.delete('/item/:itemId', removeCartItem);
router.patch('/item/:itemId', updateQuantity);
router.post('/sync', isAuthenticated, syncGuestCart);

export default router;