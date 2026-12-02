import express from "express";
import { isAuthenticated } from "../../Middleware/Auth.js";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../../controllers/User/wishListController.js";

const router = express.Router();

router.use(isAuthenticated); // all routes require login
router.get("/", getWishlist);
router.post("/", addToWishlist);
router.delete("/:productId", removeFromWishlist);

export default router;