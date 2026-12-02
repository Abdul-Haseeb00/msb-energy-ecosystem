import Product from "../models/product.js";
import { v2 as cloudinary } from "cloudinary";

export const addProduct = async (req, res, next) => {
  console.log("🔥 API HIT: addProduct controller");
  try {
    const {
      // ─── BASIC INFO ──────────────────────────
      name,
      description,
      category,
      capacityKg,

      // ─── PRICING ────────────────────────────
      cylinderPrice,
      deliveryCharges,    // ← new, mandatory
      exchangePrice,      // ← now mandatory

      // ─── IDENTIFICATION ─────────────────────
      sku,

      // ─── INVENTORY ──────────────────────────
      stockFull,
      stockEmpty,
      lowStockThreshold,

      // ─── FEATURES ───────────────────────────
      allowRefill,
      allowExchange,
      // isSubscriptionAllowed removed

      // ─── MARKETING FLAGS ────────────────────
      isFeatured,
      isBestSeller,
      isNewArrival,
      isHot,

      // ─── STATUS ─────────────────────────────
      status,
      isActive,
    } = req.body;

    // ── Validate required fields ──────────────────────────────────────────
    if (
      !name ||
      !category ||
      !capacityKg ||
      !cylinderPrice ||
      !exchangePrice ||
      !deliveryCharges ||
      !sku
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Name, category, capacity, cylinder price, exchange price, delivery charges, and SKU are required.",
      });
    }

    // ── 1. SKU uniqueness check ──────────────────────────────────────────
    const existingProduct = await Product.findOne({
      sku: sku?.toUpperCase().trim(),
    });
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "A product with this SKU already exists.",
      });
    }

    // ── 2. Category + Capacity uniqueness check ──────────────────────────
    const duplicateType = await Product.findOne({
      category,
      capacityKg: Number(capacityKg),
    });
    if (duplicateType) {
      return res.status(400).json({
        success: false,
        message: `A ${category} ${capacityKg}kg cylinder already exists.`,
      });
    }

    // ── 3. Create product (images uploaded later) ────────────────────────
    const product = await Product.create({
      name,
      description,
      category,
      capacityKg: Number(capacityKg),

      cylinderPrice: Number(cylinderPrice),
      deliveryCharges: Number(deliveryCharges),   // mandatory
      exchangePrice: Number(exchangePrice),       // mandatory, no fallback

      sku,

      stockFull: Number(stockFull) || 0,
      stockEmpty: Number(stockEmpty) || 0,
      lowStockThreshold: Number(lowStockThreshold) || 10,

      allowRefill: allowRefill === "true" || allowRefill === true,
      allowExchange: allowExchange === "true" || allowExchange === true,
      // isSubscriptionAllowed is no longer stored

      isFeatured: isFeatured === "true" || isFeatured === true,
      isBestSeller: isBestSeller === "true" || isBestSeller === true,
      isNewArrival: isNewArrival === "true" || isNewArrival === true,
      isHot: isHot === "true" || isHot === true,

      status: status || "Available",
      isActive: isActive === "false" || isActive === false ? false : true,

      images: [],
      lastStockUpdatedAt: new Date(),
    });

    // ── 4. Respond to client immediately ─────────────────────────────────
    res.status(201).json({
      success: true,
      message:
        "Product added successfully. Images are being uploaded in the background.",
      data: product,
    });

    // ── 5. Background image upload ───────────────────────────────────────
    if (req.files && req.files.length > 0) {
      setImmediate(async () => {
        try {
          const uploadPromises = req.files.map((file) =>
            cloudinary.uploader.upload(file.path, {
              folder: "lpg-products",
              resource_type: "image",
            })
          );

          const results = await Promise.allSettled(uploadPromises);

          const successfulUrls = results
            .filter((r) => r.status === "fulfilled")
            .map((r) => r.value.secure_url);

          const failedCount = results.filter(
            (r) => r.status === "rejected"
          ).length;
          if (failedCount > 0) {
            console.error(
              `[addProduct] ${failedCount} image(s) failed to upload for product ${product._id}`
            );
          }

          // Update product with Cloudinary URLs
          await Product.findByIdAndUpdate(product._id, {
            $set: { images: successfulUrls },
          });

          console.log(
            `[addProduct] Images uploaded for product ${product._id}: ${successfulUrls.length} succeeded, ${failedCount} failed`
          );
        } catch (uploadError) {
          console.error(
            `[addProduct] Background image upload failed for product ${product._id}:`,
            uploadError.message
          );
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Destructure all possible updatable fields (refillPrice removed, deliveryCharges added)
    const {
      cylinderPrice,
      deliveryCharges,
      exchangePrice,
      stockFull,
      stockEmpty,
      status,
      isActive,
      description,
    } = req.body;

    const updates = {
      ...(cylinderPrice !== undefined && {
        cylinderPrice: Number(cylinderPrice),
      }),
      ...(deliveryCharges !== undefined && {
        deliveryCharges: Number(deliveryCharges),
      }),
      ...(exchangePrice !== undefined && {
        exchangePrice: Number(exchangePrice),
      }),
      ...(stockFull !== undefined && { stockFull: Number(stockFull) }),
      ...(stockEmpty !== undefined && { stockEmpty: Number(stockEmpty) }),
      ...(status !== undefined && { status }),
      ...(isActive !== undefined && { isActive }),
      ...(description !== undefined && { description }),
      lastStockUpdatedAt: new Date(),
    };

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const toggleProductStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body; // true or false

    const product = await Product.findByIdAndUpdate(
      id,
      { isActive },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: `Product ${isActive ? "enabled" : "disabled"} successfully`,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database error while fetching products",
      error: error.message,
    });
  }
};

export const getSingleProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving product details",
      error: error.message,
    });
  }
};

export const getSimilarProducts = async (req, res) => {
  try {
    const { category, excludeId } = req.query;

    if (!category) {
      return res
        .status(400)
        .json({ success: false, message: "Category is required" });
    }

    const similar = await Product.find({
      category,
      _id: { $ne: excludeId },
      isActive: true,
      status: "Available",
    }).limit(4);

    res.status(200).json({ success: true, data: similar });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};