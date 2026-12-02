import mongoose from "mongoose";

const verificationSchema = new mongoose.Schema(
  {
    otp: { type: String, select: false },
    otpExpiresAt: { type: Date, select: false },
  },
  { _id: false }
);

const passwordResetSchema = new mongoose.Schema(
  {
    token: { type: String, select: false },
    tokenExpiresAt: { type: Date, select: false },
  },
  { _id: false }
);

const adminOtpSchema = new mongoose.Schema(
  {
    code: { type: String, select: false },
    expiresAt: { type: Date, select: false },
    attempts: { type: Number, default: 0, select: false },
    lastSentAt: { type: Date, select: false },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    recoveryEmail: { type: String, trim: true, lowercase: true, sparse: true }, // fixed
    password: { type: String, minlength: 8, select: false },
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    phone: { type: String, trim: true },
    profilePhoto: { type: String, default: null },
    googleId: { type: String, unique: true, sparse: true },
    authProvider: { type: String, enum: ["local", "google"], default: "local" },
    isVerified: { type: Boolean, default: false },
    verification: verificationSchema,
    passwordReset: passwordResetSchema,
    adminOtp: adminOtpSchema,
    isActive: { type: Boolean, default: true },
    isSubscribed: { type: Boolean, default: false },
    subscription: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription', default: null, sparse: true }, // optional
    lastLoginAt: { type: Date },
    address: {
      street: { type: String, trim: true },
      city: { type: String, trim: true },
      country: { type: String, trim: true },
    },
    notificationPrefs: {
      loginAlerts: { type: Boolean, default: true },
      passwordChangeAlerts: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);