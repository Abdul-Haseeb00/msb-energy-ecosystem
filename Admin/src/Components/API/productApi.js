import API from "./axiosInstance"

// ─── ADD CYLINDER PRODUCT ────────────────────────────────────────────────────
import axios from "axios"

export const addProduct = async (data) => {
  try {
    console.log("🌍 Sending request to backend...")

    const res = await API.post("/product/add", data)

    console.log("📥 Response received:", res.data)

    return res.data
  } catch (error) {
    console.log("💥 API FAILED:", error.response?.data || error.message)
    throw error.response?.data?.message || "API failed"
  }
}

// ─── ADD ACCESSORY ───────────────────────────────────────────────────────────
export const addAccessory = async (formData) => {
  try {
    const response = await API.post("/accessories/add", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  } catch (error) {
    throw error.response?.data?.message || "Something went wrong"
  }
}
export const AllProducts = async () => {
  try {
    const res = await API.get("/product/products")
    return res.data
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch featured products"
  }
}
export const DeleteProduct = async (id) => {
  try {
    const res = await API.delete(`/product/delete-product/${id}`);
    return res.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to delete product";
  }
};
export const getProductById = async (id) => {
  const res = await API.get(`/product/${id}`);
  return res.data;  // { success: true, data: product }
};

// Update product
export const updateProduct = async (id, data) => {
  const res = await API.put(`/product/update-product/${id}`, data);
  return res.data;
};

// Toggle product active status
export const toggleProductStatus = async (id, isActive) => {
  const res = await API.patch(`/product/toggle-product/${id}`, { isActive });
  return res.data;
};