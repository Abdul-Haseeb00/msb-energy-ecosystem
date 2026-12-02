import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { fetchNotifications, markNotificationRead, markAllNotificationsRead } from "../API/notificationAPI.js";
import { Helmet } from "react-helmet-async";

const iconMap = {
  order_placed: "📦",
  order_confirmed: "✅",
  order_shipped: "🚚",
  order_out_for_delivery: "📬",
  order_delivered: "🏠",
  order_cancelled: "❌",
  welcome: "👋",
  password_changed: "🔑",
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Load notifications with pagination
  const loadNotifications = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const data = await fetchNotifications(page);
      setNotifications((prev) => [...prev, ...data.notifications]);
      setHasMore(data.pagination.hasMore);
      setPage((prev) => prev + 1);
    } catch (err) {
      console.error("Failed to load notifications:", err);
    } finally {
      setLoading(false);
    }
  }, [page, hasMore, loading]);

  // Initial load
  useEffect(() => {
    loadNotifications();
  }, []);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 200
      ) {
        loadNotifications();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadNotifications]);

  // Click on a notification – mark as read and optionally navigate
  const handleClick = async (notif) => {
    if (!notif.isRead) {
      await markNotificationRead(notif._id);
      setNotifications((prev) =>
        prev.map((n) => (n._id === notif._id ? { ...n, isRead: true } : n))
      );
    }
    if (notif.link) {
      navigate(notif.link);
    }
  };

  // Mark all as read
  const handleMarkAllRead = async () => {
    await markAllNotificationsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <>
      <Helmet>
        <title>MSB Energy - Notifications</title>
        <meta name="description" content="Stay updated with the latest notifications from MSB Energy." />
      </Helmet>
      <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <button
          onClick={handleMarkAllRead}
          className="text-sm text-orange-500 font-semibold hover:underline"
        >
          Mark all as read
        </button>
      </div>

      {notifications.length === 0 && !loading && (
        <div className="text-center py-12 text-gray-400">No notifications yet.</div>
      )}

      <div className="space-y-3">
        {notifications.map((notif) => (
          <div
            key={notif._id}
            onClick={() => handleClick(notif)}
            className={`p-4 rounded-xl border cursor-pointer transition-colors ${
              notif.isRead
                ? "bg-white border-gray-100 hover:bg-gray-50"
                : "bg-orange-50 border-orange-200 hover:bg-orange-100"
            }`}
          >
            <div className="flex gap-3 items-start">
              <span className="text-xl">{iconMap[notif.type] || "🔔"}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className={`font-semibold ${notif.isRead ? "text-gray-700" : "text-gray-900"}`}>
                    {notif.title}
                  </h3>
                  {!notif.isRead && (
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-0.5">{notif.message}</p>
                <span className="text-xs text-gray-400 mt-1 block">
                  {new Date(notif.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {loading && (
        <div className="text-center py-4 text-gray-400">Loading...</div>
      )}
    </div>
    </>
  );
}