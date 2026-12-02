import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    // ─── BASIC INFO ─────────────────────────────
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: String,
      enum: ["Domestic", "Commercial"],   // Industrial removed
      required: true,
    },
    capacityKg: {
      type: Number,
      required: true,
      min: 0,
    },

    // ─── PRICING ────────────────────────────────
    cylinderPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    deliveryCharges: {                    // new mandatory field
      type: Number,
      required: true,
      min: 0,
    },
    exchangePrice: {                      // now mandatory, no default
      type: Number,
      required: true,
      min: 0,
    },

    // ─── IDENTIFICATION ─────────────────────────
    sku: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    // ─── INVENTORY ──────────────────────────────
    stockFull: {
      type: Number,
      default: 0,
      min: 0,
    },
    stockEmpty: {
      type: Number,
      default: 0,
      min: 0,
    },
    lowStockThreshold: {
      type: Number,
      default: 10,
      min: 0,
    },

    // ─── FEATURES ───────────────────────────────
    allowRefill: {
      type: Boolean,
      default: true,
    },
    allowExchange: {
      type: Boolean,
      default: true,
    },
    // isSubscriptionAllowed removed

    // ─── MARKETING FLAGS ────────────────────────
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isBestSeller: {
      type: Boolean,
      default: false,
    },
    isNewArrival: {
      type: Boolean,
      default: false,
    },
    isHot: {
      type: Boolean,
      default: false,
    },

    // ─── STATUS ─────────────────────────────────
    status: {
      type: String,
      enum: ["Available", "Out of Stock", "Discontinued"],
      default: "Available",
    },
    isActive: {
      type: Boolean,
      default: true,
    },

    // ─── MEDIA ──────────────────────────────────
    images: [
      {
        type: String, // Cloudinary URLs
      },
    ],

    lastStockUpdatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Prevent duplicate product type (e.g., 11.8kg Domestic twice)
productSchema.index({ category: 1, capacityKg: 1 }, { unique: true });

productSchema.pre("save", async function () {
  if (this.isModified("stockFull") || this.isModified("stockEmpty")) {
    this.lastStockUpdatedAt = new Date();
  }

  if (this.sku) {
    this.sku = this.sku.toUpperCase().trim();
  }
});

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
export default Product;