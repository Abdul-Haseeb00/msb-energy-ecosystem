import express from "express";
import {
  signup,
  verifyOtp,
  resendOtp,
  login,
  googleAuth,
  forgotPassword,
  resetPassword,
  updateProfile,
  getMe,
  logout,
  verifyAdminOtp,      // NEW: replaces verifyAdminLogin
  resendAdminOtp,    // NEW
  refreshToken
} from "../../controllers/User/authController.js";
import {
  signupValidator,
  verifyOtpValidator,
  loginValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
  
} from "../../validator/userValidator.js";
import { uploadProfile } from "../../Middleware/uploadMiddleware.js";
import validate from "../../Middleware/validate.js";
import { isAuthenticated } from "../../Middleware/Auth.js";

const router = express.Router();

// ─── PUBLIC ROUTES ────────────────────────────────────────────────────

router.post("/signup", signupValidator, validate, signup);
router.post("/verify-otp", verifyOtpValidator, validate, verifyOtp);
router.post("/resend-otp", forgotPasswordValidator, validate, resendOtp);

router.post("/login", loginValidator, validate, login);
router.post("/google", googleAuth);

router.post("/forgot-password", forgotPasswordValidator, validate, forgotPassword);
router.post("/reset-password", resetPasswordValidator, validate, resetPassword);

// ─── ADMIN OTP ROUTES (NEW) ───────────────────────────────────────────
router.post("/admin/verify-otp", verifyAdminOtp);    // NEW: replaces /admin/verify-login
router.post("/admin/resend-otp", resendAdminOtp);     // NEW

router.post("/logout", logout);

// ─── PROTECTED ROUTES ─────────────────────────────────────────────────
router.get("/me", isAuthenticated, getMe);
router.patch(
  "/profile",
  isAuthenticated,
  uploadProfile.single("profilePhoto"),
  updateProfile
);
router.post("/refresh-token", refreshToken);

export default router;