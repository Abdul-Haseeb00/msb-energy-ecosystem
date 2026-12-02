import express from 'express';
// import { isAuthenticated } from '../Middleware/authMiddleware.js';
// import { isAdmin } from '../Middleware/adminMiddleware.js';
import { getAllCustomers, toggleCustomerStatus,getCustomerDetails,updateCustomer } from '../../controllers/Admin/customerController.js';

const router = express.Router();

// router.use(isAuthenticated, isAdmin);

router.get('/', getAllCustomers);
router.put('/:id/status', toggleCustomerStatus);
router.get('/:id', getCustomerDetails);
router.put('/:id', updateCustomer);
export default router;