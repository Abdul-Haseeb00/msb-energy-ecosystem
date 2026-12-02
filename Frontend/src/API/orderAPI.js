import API from './axiosInstance';

export const getUserOrders = async (page = 1, limit = 10) => {
  const response = await API.get(`/myorders/my-orders?page=${page}&limit=${limit}`);
  return response.data;
};

export const getUserOrderById = async (orderId) => {
  const response = await API.get(`/myorders/my-orders/${orderId}`);
  return response.data;
};

export const placeCodOrder = async (orderPayload) => {
  const response = await API.post('myorders', orderPayload);
  return response.data;
};