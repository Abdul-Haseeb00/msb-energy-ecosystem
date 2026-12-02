import API from './axiosInstance.js';

export const fetchNotifications = (page = 1, limit = 20) =>
  API.get(`/notifications?page=${page}&limit=${limit}`).then((res) => res.data);

export const markNotificationRead = (id) =>
  API.patch(`/notifications/${id}/read`).then((res) => res.data);

export const markAllNotificationsRead = () =>
  API.patch("/notifications/read-all").then((res) => res.data);
export const fetchUnreadCount = () =>
  API.get("/notifications/unread-count").then((res) => res.data);