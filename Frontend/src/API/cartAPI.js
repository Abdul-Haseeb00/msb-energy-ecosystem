import API from './axiosInstance'; // your axios instance with baseURL and withCredentials

export const getCart = async () => {
  const response = await API.get('/cart');
  return response.data; // expected: { success: true, cart: [...] }
};

export const addToCartAPI = async (productId, quantity, orderType = 'purchase') => {
  const response = await API.post('/cart/add', { productId, quantity, orderType });
  return response.data;
};

export const updateCartItemAPI = async (itemId, quantity) => {
  const response = await API.patch(`/cart/item/${itemId}`, { quantity });
  return response.data;
};

export const removeCartItemAPI = async (itemId) => {
  const response = await API.delete(`/cart/item/${itemId}`);
  return response.data;
};

export const syncGuestCartAPI = async (guestItems) => {
  const response = await API.post('/cart/sync', { guestItems });
  return response.data;
};