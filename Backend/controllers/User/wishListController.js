import Wishlist from "../../models/Wishlist.js";
import Product from "../../models/product.js";

// Get user's wishlist (populated)
export const getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id })
      .populate("items.productId")
      .lean();

    if (!wishlist) {
      wishlist = { items: [] };
    }
    res.status(200).json({ success: true, wishlist: wishlist.items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to fetch wishlist" });
  }
};

// Add product to wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user._id, items: [] });
    }

    const alreadyExists = wishlist.items.some(
      (item) => item.productId.toString() === productId
    );
    if (alreadyExists) {
      return res.status(400).json({ success: false, message: "Product already in wishlist" });
    }

    wishlist.items.push({ productId });
    await wishlist.save();

    res.status(200).json({ success: true, message: "Added to wishlist" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to add to wishlist" });
  }
};

// Remove product from wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      return res.status(404).json({ success: false, message: "Wishlist not found" });
    }

    wishlist.items = wishlist.items.filter(
      (item) => item.productId.toString() !== productId
    );
    await wishlist.save();

    res.status(200).json({ success: true, message: "Removed from wishlist" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to remove from wishlist" });
  }
};