import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: [
        "order_placed",
        "order_confirmed",
        "order_shipped",
        "order_out_for_delivery",
        "order_delivered",
        "order_cancelled",
        "welcome",
        "password_changed",
      ],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    link: { type: String, default: null },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ✅ Only compile if it doesn't already exist
const Notification =
  mongoose.models.Notification || mongoose.model("Notification", notificationSchema);

export default Notification;