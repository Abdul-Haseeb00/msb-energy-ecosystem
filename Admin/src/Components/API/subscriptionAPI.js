import API from "./axiosInstance";

export const getAllSubscriptions = async () => {
  const response = await API.get("/admin/subscriptions");
  return response.data;
};