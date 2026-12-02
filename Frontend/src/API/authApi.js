import API from "./axiosInstance.js";

export const signupUser = async (userData) => {
  try {
    const response = await API.post("/auth/signup", userData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Something went wrong";
  }
};

export const verifyOtp = async (otpData) => {
  try {
    const response = await API.post("/auth/verify-otp", otpData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Invalid OTP";
  }
};

export const resendOtp = async (email) => {
  try {
    const response = await API.post("/auth/resend-otp", { email });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to resend OTP";
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await API.post("/auth/login", credentials, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Login failed. Please try again.";
  }
};

// ─── ADMIN OTP VERIFICATION ────────────────────────────────────────────
export const verifyAdminOtp = async (data) => {
  try {
    const response = await API.post("/auth/admin/verify-otp", data, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "OTP verification failed.";
  }
};

// ─── RESEND ADMIN OTP ──────────────────────────────────────────────────
export const resendAdminOtp = async (email) => {
  try {
    const response = await API.post("/auth/admin/resend-otp", { email }, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to resend OTP.";
  }
};

export const forgetPassword = async (email) => {
  try {
    const response = await API.post("/auth/forgot-password", { email });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to send reset link.";
  }
};

export const resetPassword = async (token, newPassword) => {
  try {
    const response = await API.post("/auth/reset-password", {
      token,
      newPassword,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Password reset failed";
  }
};

export const googleAuthAPI = async (idToken) => {
  try {
    const response = await API.post("/auth/google", { idToken });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Google Authentication failed";
  }
};

export const logoutUser = async () => {
  const response = await API.post('/auth/logout');
  return response.data;
};

export const updateUserProfile = async (formData) => {
  try {
    const response = await API.patch('/auth/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Network error' };
  }
};