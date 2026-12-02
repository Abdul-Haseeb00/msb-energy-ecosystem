import express from 'express'
import {changePassword,updatePrimaryEmail,addRecoveryEmail,removeRecoveryEmail,updateNotificationPrefs,deleteAccount} from '../../controllers/User/securityController.js'
import { isAuthenticated } from '../../Middleware/Auth.js';
const router=express.Router();

// routes/User/Auth.js (add these routes)
router.patch('/change-password', isAuthenticated, changePassword);
router.patch('/update-primary-email', isAuthenticated, updatePrimaryEmail);
router.post('/add-recovery-email', isAuthenticated, addRecoveryEmail);
router.delete('/remove-recovery-email', isAuthenticated, removeRecoveryEmail);
router.patch('/notification-preferences', isAuthenticated, updateNotificationPrefs);
router.delete('/delete-account', isAuthenticated, deleteAccount);

export default router