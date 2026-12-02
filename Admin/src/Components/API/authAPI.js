import API from "./axiosInstance";

export const verifyLoginToken = async (token) => {
  const response = await API.get(`/auth/admin/verify-login`, {
    params: { token }, 
    withCredentials: true,
  });
  return response.data;
};