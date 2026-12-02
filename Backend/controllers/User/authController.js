import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../models/User.js";
import { generateTokens } from "../../Helper/jwtConfig.js";
import { createNotification } from "../../Helper/createNotification.js";
import Subscription from '../../models/Subscription.js';   

import {
  sendOtpEmail,
  sendResetPasswordEmail,
  sendPasswordChangedEmail,
  sendWelcomeEmail,
  sendAdminOtpEmail,
} from "../../Helper/sendEmail.js";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
);

// ─── CONFIG ─────────────────────────────────────────────────────────
const ADMIN_OTP_EXPIRY_MS = 10 * 60 * 1000;
const ADMIN_OTP_COOLDOWN_MS = 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

// ─── SIGNUP ─────────────────────────────────────────────────────────
export const signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ message: "Account already exists." });

    const hashedPassword = await bcrypt.hash(password, 12);
    const rawOtp = crypto.randomInt(100000, 999999).toString();
    const hashedOtp = await bcrypt.hash(rawOtp, 10);

    const user = await User.create({
      fullName, email, password: hashedPassword, authProvider: "local",
      verification: { otp: hashedOtp, otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000) },
    });

    await sendOtpEmail(email, rawOtp);
    return res.status(201).json({ message: "Account created. Verify your email.", userId: user._id });
  } catch (error) {
    return res.status(500).json({ message: "Signup failed.", error: error.message });
  }
};

// ─── VERIFY OTP ─────────────────────────────────────────────────────
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email }).select("+verification.otp +verification.otpExpiresAt");
    if (!user) return res.status(404).json({ message: "User not found." });
    if (user.isVerified) return res.status(400).json({ message: "Already verified." });

    if (!user.verification?.otp || user.verification.otpExpiresAt < Date.now()) {
      return res.status(400).json({ message: "OTP expired. Request new one." });
    }

    const isMatch = await bcrypt.compare(otp, user.verification.otp);
    if (!isMatch) return res.status(400).json({ message: "Invalid OTP." });

    user.isVerified = true;
    await createNotification({
  userId: user._id,
  type: "welcome",
  title: "Welcome to Our Store!",
  message: `Hi ${user.fullName}, your account has been created successfully. Happy shopping!`,
  link: "/",  
});
    user.verification = undefined;
    await user.save();

    const { accessToken, refreshToken } = await generateTokens(user);
    const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" };
    res.cookie("accessToken", accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
    res.cookie("refreshToken", refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });

    await sendWelcomeEmail(user.email, user.fullName);
    return res.status(200).json({
      message: "Verified.",
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, isVerified: true },
    });
  } catch (error) {
    return res.status(500).json({ message: "Verification failed.", error: error.message });
  }
};

// ─── RESEND OTP ─────────────────────────────────────────────────────
export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email }).select("+verification.otp +verification.otpExpiresAt");
    if (!user) return res.status(404).json({ message: "User not found." });
    if (user.isVerified) return res.status(400).json({ message: "Already verified." });

    const rawOtp = crypto.randomInt(100000, 999999).toString();
    const hashedOtp = await bcrypt.hash(rawOtp, 10);
    user.verification = { otp: hashedOtp, otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000) };
    await user.save();

    await sendOtpEmail(email, rawOtp);
    return res.status(200).json({ message: "New OTP sent." });
  } catch (error) {
    return res.status(500).json({ message: "Failed to resend OTP.", error: error.message });
  }
};

// ─── LOGIN ──────────────────────────────────────────────────────────

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select(
      '+password +adminOtp +adminOtp.code +adminOtp.expiresAt +adminOtp.attempts +adminOtp.lastSentAt'
    );

    if (!user || user.authProvider !== 'local')
      return res.status(401).json({ message: 'Invalid credentials.' });
    if (!user.isVerified)
      return res.status(403).json({ message: 'Email not verified.' });
    if (!user.isActive)
      return res.status(403).json({ message: 'Account deactivated.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: 'Invalid credentials.' });

    // ── ADMIN: Send OTP ─────────────────────────────────────────
    if (user.role === 'admin') {
      return await handleAdminOtpFlow(user, res);
    }

    // ── CUSTOMER: Direct login ──────────────────────────────────
    user.lastLoginAt = new Date();
    await user.save();

    // ── Fetch subscription status (if any) ──────────────────────
    let subscription = null;
    if (user.subscription) {
      subscription = await Subscription.findById(user.subscription).lean();
    }
    // Fallback: if no ref but isSubscribed is true, try finding active subscription
    if (!subscription && user.isSubscribed) {
      subscription = await Subscription.findOne({
        user: user._id,
        status: 'active',
      }).lean();
    }

    const { accessToken, refreshToken } = await generateTokens(user);

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    };
    res.cookie('accessToken', accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });
    res.cookie('refreshToken', refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // ── Build user object with subscription data ─────────────────
    const userObj = {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      profilePhoto: user.profilePhoto,
      isSubscribed:
        subscription?.status === 'active' || user.isSubscribed,   // true only if active
      subscription: subscription
        ? {
            plan: subscription.plan,
            status: subscription.status,
            currentPeriodEnd: subscription.currentPeriodEnd,
            canceledAt: subscription.canceledAt,
          }
        : null,
    };

    return res.status(200).json({
      message: 'Login successful.',
      user: userObj,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed.', error: error.message });
  }
};

// ─── ADMIN OTP FLOW ─────────────────────────────────────────────────
const handleAdminOtpFlow = async (user, res) => {
  const now = Date.now();

  // Cooldown check
  if (user.adminOtp?.lastSentAt) {
    const timeSince = now - new Date(user.adminOtp.lastSentAt).getTime();
    if (timeSince < ADMIN_OTP_COOLDOWN_MS) {
      return res.status(429).json({ message: `Wait ${Math.ceil((ADMIN_OTP_COOLDOWN_MS - timeSince) / 1000)}s.` });
    }
  }

  const rawOtp = crypto.randomInt(100000, 999999).toString();
  const hashedOtp = await bcrypt.hash(rawOtp, 10);

  user.adminOtp = {
    code: hashedOtp,
    expiresAt: new Date(now + ADMIN_OTP_EXPIRY_MS),
    attempts: 0,
    lastSentAt: new Date(),
  };
  await user.save();

  await sendAdminOtpEmail(user.email, rawOtp);
  return res.status(200).json({ requiresAdminOtp: true, email: user.email, message: "OTP sent." });
};

// ─── VERIFY ADMIN OTP ───────────────────────────────────────────────
export const verifyAdminOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ message: "Email and OTP required." });

    const user = await User.findOne({ email, role: "admin" }).select(
      "+adminOtp +adminOtp.code +adminOtp.expiresAt +adminOtp.attempts"
    );
    if (!user) return res.status(404).json({ message: "User not found." });

    if (!user.adminOtp?.code) return res.status(400).json({ message: "No OTP. Login again." });
    if (user.adminOtp.expiresAt < Date.now()) {
      user.adminOtp = undefined;
      await user.save();
      return res.status(400).json({ message: "OTP expired. Login again." });
    }

    // Brute force protection
    user.adminOtp.attempts += 1;
    if (user.adminOtp.attempts > MAX_OTP_ATTEMPTS) {
      user.adminOtp = undefined;
      await user.save();
      return res.status(429).json({ message: "Too many attempts. Login again." });
    }

    const isMatch = await bcrypt.compare(otp, user.adminOtp.code);
    if (!isMatch) {
      await user.save();
      return res.status(400).json({ message: `Invalid OTP. ${MAX_OTP_ATTEMPTS - user.adminOtp.attempts + 1} left.` });
    }

    // Success: clear OTP immediately (prevents replay)
    user.adminOtp = undefined;
    user.lastLoginAt = new Date();
    await user.save();

    const { accessToken, refreshToken } = await generateTokens(user);
    const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" };
    res.cookie("accessToken", accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
    res.cookie("refreshToken", refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });

    return res.status(200).json({
      message: "Admin login successful.",
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, profilePhoto: user.profilePhoto },
    });
  } catch (error) {
    return res.status(500).json({ message: "Verification failed.", error: error.message });
  }
};

// ─── RESEND ADMIN OTP ───────────────────────────────────────────────
export const resendAdminOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email, role: "admin" }).select("+adminOtp +adminOtp.lastSentAt");
    if (!user) return res.status(404).json({ message: "User not found." });

    const now = Date.now();
    if (user.adminOtp?.lastSentAt) {
      const timeSince = now - new Date(user.adminOtp.lastSentAt).getTime();
      if (timeSince < ADMIN_OTP_COOLDOWN_MS) {
        return res.status(429).json({ message: `Wait ${Math.ceil((ADMIN_OTP_COOLDOWN_MS - timeSince) / 1000)}s.` });
      }
    }

    const rawOtp = crypto.randomInt(100000, 999999).toString();
    const hashedOtp = await bcrypt.hash(rawOtp, 10);
    user.adminOtp = { code: hashedOtp, expiresAt: new Date(now + ADMIN_OTP_EXPIRY_MS), attempts: 0, lastSentAt: new Date() };
    await user.save();

    await sendAdminOtpEmail(user.email, rawOtp);
    return res.status(200).json({ message: "New OTP sent." });
  } catch (error) {
    return res.status(500).json({ message: "Failed to resend.", error: error.message });
  }
};

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        console.log("[forgotPassword] Received email:", email);

        const user = await User.findOne({ email });
        console.log("[forgotPassword] User found:", user ? "YES" : "NO", user ? `(${user.role}, ${user.authProvider})` : "");

        // Generic response for non‑existent or non‑local users (prevents enumeration)
        if (!user || user.authProvider !== "local") {
            console.log("[forgotPassword] Sending generic response (no user or non-local)");
            return res.status(200).json({ message: "If account exists, reset link sent." });
        }

        // Admin accounts cannot reset password through this endpoint
        if (user.role === "admin") {
    console.log("[forgotPassword] Admin account blocked");

    return res.status(200).json({
        success: true,
        isAdmin: true,
        message:
            "For security reasons, admin password resets are handled manually. Please contact our support team for assistance.",
    });
}

        const rawToken = crypto.randomBytes(32).toString("hex");
        const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");
        user.passwordReset = {
            token: hashedToken,
            tokenExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
        };
        await user.save();
        console.log("[forgotPassword] Reset token saved for user");

        const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${rawToken}`;
        await sendResetPasswordEmail(email, resetUrl);
        console.log("[forgotPassword] Email sent to:", email);

        return res.status(200).json({ message: "If account exists, reset link sent." });
    } catch (error) {
        console.error("[forgotPassword] Error:", error.message);
        return res.status(500).json({ message: "Request failed.", error: error.message });
    }
};

// ─── RESET PASSWORD ─────────────────────────────────────────────────
export const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({ "passwordReset.token": hashedToken, "passwordReset.tokenExpiresAt": { $gt: Date.now() } });
    if (!user) return res.status(400).json({ message: "Invalid or expired link." });

    user.password = await bcrypt.hash(newPassword, 12);
    user.passwordReset = undefined;
    await user.save();

    await createNotification({
      userId: user._id,
      type: "password_reset",
      title: "Password Reset Successful",
      message: "Your password has been reset successfully.",
      link: "/profile"
    });

    await sendPasswordChangedEmail(user.email);
    return res.status(200).json({ message: "Password reset." });
  } catch (error) {
    return res.status(500).json({ message: "Reset failed.", error: error.message });
  }
};

// ─── UPDATE PROFILE ─────────────────────────────────────────────────
export const updateProfile = async (req, res) => {
  try {
    const { fullName, phone, address } = req.body;
    let profilePhotoUrl = req.file?.path;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found." });

    if (fullName !== undefined) user.fullName = fullName;
    if (phone !== undefined) user.phone = phone;
    if (profilePhotoUrl) user.profilePhoto = profilePhotoUrl;
    if (address && typeof address === "object") {
      if (!user.address) user.address = {};
      if (address.street !== undefined) user.address.street = address.street;
      if (address.city !== undefined) user.address.city = address.city;
      if (address.country !== undefined) user.address.country = address.country;
    }

    await user.save();
    const updatedUser = user.toObject();
    delete updatedUser.password;
    delete updatedUser.verification;
    delete updatedUser.passwordReset;
    delete updatedUser.googleId;
    delete updatedUser.authProvider;
    delete updatedUser.adminOtp;
    delete updatedUser.__v;

    return res.status(200).json({ message: "Profile updated.", user: updatedUser });
  } catch (error) {
    return res.status(500).json({ message: "Update failed.", error: error.message });
  }
};

// ─── GET ME ─────────────────────────────────────────────────────────
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('fullName email phone profilePhoto role isVerified isSubscribed lastLoginAt address subscription')
      .lean();

    if (!user) return res.status(404).json({ message: 'User not found.' });

    // Build subscription info
    let subData = null;
    if (user.subscription) {
      const sub = await Subscription.findById(user.subscription).lean();
      if (sub) {
        subData = {
          plan: sub.plan,
          status: sub.status,
          currentPeriodEnd: sub.currentPeriodEnd,
          canceledAt: sub.canceledAt,
        };
      }
    }
    // Fallback: if isSubscribed is true but no ref (edge case)
    if (!subData && user.isSubscribed) {
      const activeSub = await Subscription.findOne({ user: user._id, status: 'active' }).lean();
      if (activeSub) {
        subData = {
          plan: activeSub.plan,
          status: activeSub.status,
          currentPeriodEnd: activeSub.currentPeriodEnd,
          canceledAt: activeSub.canceledAt,
        };
      }
    }

    const userResponse = {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      profilePhoto: user.profilePhoto,
      role: user.role,
      isVerified: user.isVerified,
      isSubscribed: subData?.status === 'active',   // boolean
      lastLoginAt: user.lastLoginAt,
      address: user.address,
      subscription: subData,                        // full plan object (null if none)
    };

    return res.status(200).json({ user: userResponse });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch user.', error: error.message });
  }
};
// ─── GOOGLE AUTH ────────────────────────────────────────────────────
export const googleAuth = async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ message: "Auth code required." });

    const { tokens } = await client.getToken({ code: idToken, redirect_uri: "postmessage" });
    const ticket = await client.verifyIdToken({ idToken: tokens.id_token, audience: process.env.GOOGLE_CLIENT_ID });
    const { sub: googleId, email, name: fullName, picture: profilePhoto } = ticket.getPayload();

    let user = await User.findOne({ email });
    if (user && user.authProvider === "local") {
      return res.status(409).json({ message: "Email registered with password. Login manually." });
    }

    if (!user) {
      user = await User.create({ fullName, email, googleId, profilePhoto, authProvider: "google", isVerified: true, role: "customer" });
    }

    user.lastLoginAt = new Date();
    await user.save();

    const { accessToken, refreshToken } = await generateTokens(user);
    const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" };
    res.cookie("accessToken", accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
    res.cookie("refreshToken", refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });

    return res.status(200).json({
      message: "Google login successful.",
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, profilePhoto: user.profilePhoto },
    });
  } catch (error) {
    return res.status(500).json({ message: "Google auth failed." });
  }
};

// ─── LOGOUT ─────────────────────────────────────────────────────────
export const logout = async (req, res) => {
  try {
    const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/" };
    res.clearCookie("accessToken", cookieOptions);
    res.clearCookie("refreshToken", cookieOptions);
    res.clearCookie("token", cookieOptions);
    return res.status(200).json({ message: "Logged out." });
  } catch (error) {
    return res.status(500).json({ message: "Logout failed.", error: error.message });
  }
};
export const refreshToken = async (req, res) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ message: "No refresh token provided" });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const newAccessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }  
    );

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,  
    });

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Refresh token error:", error);
    res.status(401).json({ message: "Invalid refresh token" });
  }
};