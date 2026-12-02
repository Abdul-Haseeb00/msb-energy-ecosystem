import { Router } from "express";
import {
  addProduct,
  updateProduct,
  deleteProduct,
  toggleProductStatus,
  getProducts,
  getSingleProduct,
  getSimilarProducts,
} from "../controllers/addProduct.admin.js";
import {
  productValidationRules,
  updateProductValidationRules,
} from "../validator/productValidator.js";
import validate from "../Middleware/validate.js";
import { uploadProduct } from "../Middleware/uploadMiddleware.js"; // ✅ import product upload middleware

const router = Router();

// ✅ Use uploadProduct.array(...) for product images (max 5)
router.post(
  "/add",
  uploadProduct.array("images", 5), // field name must match frontend: "images"
  productValidationRules,
  validate,
  addProduct
);

router.get("/products", getProducts);
router.get("/similar", getSimilarProducts);
router.get("/:id", getSingleProduct);
router.put("/update-product/:id", updateProductValidationRules, validate, updateProduct);
router.delete("/delete-product/:id", deleteProduct);
router.patch("/toggle-product/:id", toggleProductStatus);

export default router;