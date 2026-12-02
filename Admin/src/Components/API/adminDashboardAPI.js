import API from "./axiosInstance";

export const fetchDashboardStats = () => API.get("/admin/dashboard/stats").then(res => res.data);
export const fetchChartData = (period) => API.get(`/admin/dashboard/chart?period=${period}`).then(res => res.data);
export const fetchRecentOrders = () => API.get("/admin/dashboard/recent-orders").then(res => res.data);