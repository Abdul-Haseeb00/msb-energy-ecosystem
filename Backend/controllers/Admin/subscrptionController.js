import  Subscription from "../../models/Subscription.js";

export const getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find()
      .populate("user", "fullName email phone") // select fields you want
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      count: subscriptions.length,
      data: subscriptions,
    });
  } catch (error) {
    console.error("Error fetching subscriptions:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};