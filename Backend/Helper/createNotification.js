import Notification from "../models/Notification.js";

/**
 * @param {Object} options
 * @param {string} options.userId
 * @param {string} options.type   - must be one of the enum values
 * @param {string} options.title
 * @param {string} options.message
 * @param {string} [options.link] - optional link (e.g., to order details)
 */
export const createNotification = async ({
  userId,
  type,
  title,
  message,
  link = null,
}) => {
  try {
    await Notification.create({ userId, type, title, message, link });
  } catch (error) {
    console.error("Failed to create notification:", error.message);
  }
};