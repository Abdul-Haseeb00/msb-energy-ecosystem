import React, { useState } from "react";
import { getPortalSession } from "../../API/subscriptionAPI";
import OrangeDotsLoader from "../Loaders/Loaders";

export default function SubscriptionDetailsModal({ subscription, onClose }) {
  const [loading, setLoading] = useState(false);

  const handleManage = async () => {
    setLoading(true);
    try {
      const url = await getPortalSession();
      window.location.href = url;
    } catch (err) {
      console.error("Failed to get portal session", err);
      setLoading(false);
    }
  };

  const isActive = subscription?.status === "active";
  const expiryDate = subscription?.currentPeriodEnd
    ? new Date(subscription.currentPeriodEnd).toLocaleDateString()
    : "—";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 mx-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">
            {isActive ? "My Plan" : "Subscription"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            ✕
          </button>
        </div>

        <div className="rounded-xl bg-orange-50 border border-orange-100 p-5 mb-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-lg">👑</span>
            <div>
              <p className="font-bold text-gray-900 text-lg">Premium Plan</p>
              <p className="text-sm text-orange-600 capitalize">{subscription?.status || "—"}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex justify-between">
              <span className="text-gray-500">Billing</span>
              <span className="font-medium">Yearly (₨2,000)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Expires</span>
              <span className="font-medium">{expiryDate}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleManage}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? <OrangeDotsLoader size="sm" /> : "Manage Subscription"}
          </button>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}