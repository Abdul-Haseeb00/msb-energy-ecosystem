import API from './axiosInstance';

export const getAdminOrders = async (page, limit, search, status) => {
  const response = await API.get('/orders/admin', {
    params: { page, limit, search, status }, // dateFilter replaced by status
  });
  return response.data;
};
export const getOrderById = async (orderId) => {
  const response = await API.get(`/orders/${orderId}`);
  return response.data;
};

export const updateOrderStatus = async (orderId, status) => {
  const response = await API.put(`/orders/${orderId}/status`, { status });
  return response.data;
};
export const updatePaymentStatus = async (orderId, paymentStatus) => {
  const response = await API.put(`/orders/${orderId}/payment-status`, { paymentStatus });
  return response.data;
};