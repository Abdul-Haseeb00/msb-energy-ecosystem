// API/ authAPI.js
import API from './axiosInstance';

export const refreshAccessToken = async () => {
  const response = await API.post('/auth/refresh');
  return response.data; // { success: true }
};