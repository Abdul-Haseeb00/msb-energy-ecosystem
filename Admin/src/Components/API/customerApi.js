import API from './axiosInstance';

export const getCustomers = async (page, limit, search) => {
  const response = await API.get('/customers', {
    params: { page, limit, search }
  });
  return response.data;
};

export const toggleCustomerStatus = async (userId) => {
  const response = await API.put(`/customers/${userId}/status`);
  return response.data;
};
export const getCustomerDetails = async (id) => {
  const response = await API.get(`/customers/${id}`);
  return response.data;
};
export const updateCustomer = async (id, data) => {
  const response = await API.put(`/customers/${id}`, data);
  return response.data;
};