import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: { type: String, required: true },
  quantity: { type: Number, default: 1, min: 1 },
  price: { type: Number, required: true },         
  deliveryCharge: { type: Number, default: 0 },    
  image: { type: String },
  orderType: {
    type: String,
    enum: ['purchase', 'refill', 'exchange'],
    default: 'purchase'
  }
});

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      index: true
    },

    stripeSessionId: {
      type: String,
      unique: true,
      sparse: true
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    shippingAddress: {
      firstName: { type: String, required: true },
      lastName: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true },
      postcode: { type: String },
    },

    items: [orderItemSchema],

    totals: {
      subtotal: { type: Number, required: true },
      deliveryCharge: { type: Number, required: true },  
      grandTotal: { type: Number, required: true },
    },

    payment: {
      method: {
        type: String,
        enum: ["stripe", "cod", "bank_transfer"],
        required: true,
      },
      transactionId: { type: String, default: null },
      status: {
        type: String,
        enum: ["pending", "completed", "failed", "refunded"],
        default: "pending",
      },
      paid: { type: Boolean, default: false },
      paidAt: { type: Date, default: null },
    },

    status: {
      type: String,
      enum: ["pending", "processing", "confirmed", "shipped", "delivered", "cancelled", "returned"],
      default: "pending",
    },

    history: [
      {
        status: String,
        timestamp: { type: Date, default: Date.now },
        comment: String
      }
    ]
  },
  { timestamps: true }
);

orderSchema.pre('save', async function() {
  if (this.isModified('status')) {
    this.history.push({
      status: this.status,
      comment: `Order status updated to ${this.status}`
    });
  }
});

export const Order = mongoose.model("Order", orderSchema);