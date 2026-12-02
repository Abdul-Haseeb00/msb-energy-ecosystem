import API from "./axiosInstance"

// ─── PUBLIC REQUESTS (No changes needed, no token) ───────────────────────────
export const AllProducts = async () => {
  try {
    const res = await API.get("/product/products")
    return res.data
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch featured products"
  }
}

export const getDetails = async (id) => {
  try {
    const res = await API.get(`/product/${id}`)
    return res.data
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch product"
  }
}

export const getSimilarProducts = async (category, excludeId) => {
  try {
    const res = await API.get(`/product/similar`, {
      params: { category, excludeId }
    })
    return res.data
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch similar products"
  }
}

// ─── SENSITIVE REQUEST (Checkout) ─────────────────────────────────────────────
export const createCheckoutSession = async (payload) => {
    try {
        // ✅ Manual headers ki zaroorat nahi agar cookie httpOnly hai.
        // ✅ Bas withCredentials: true browser ko signal deta hai cookie bhejny ka.
        const { data } = await API.post("/payment/create-session", payload, {
            withCredentials: true 
        });

        return data; 
    } catch (error) {
        // Backend ka isAuthenticated middleware yahan 401 throw karega agar cookie missing ho
        throw error.response?.data?.message || "Checkout failed";
    }
};