import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllSubscriptions } from "../API/subscriptionApi.js";
import { User, Crown, Calendar, CheckCircle, XCircle } from "lucide-react";

const AdminSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      const res = await getAllSubscriptions();
      if (res.success) setSubscriptions(res.data);
      else setError("Failed to load subscriptions");
    } catch (err) {
      setError("Error loading subscriptions");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Subscriptions</h1>
          <p className="text-xs text-gray-400 mt-1">
            All subscribed members &nbsp;·&nbsp; {subscriptions.length} total
          </p>
        </div>
      </div>

      {/* Subscriptions Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                <th className="px-5 py-3 text-left">Member</th>
                <th className="px-5 py-3 text-left">Plan</th>
                <th className="px-5 py-3 text-left">Start Date</th>
                <th className="px-5 py-3 text-left">End Date</th>
                <th className="px-5 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {subscriptions.map((sub) => (
                <tr key={sub._id} className="hover:bg-gray-50 transition-colors">
                  {/* Member info */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center">
                        <User size={16} className="text-orange-500" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">
                          {sub.user?.fullName || "N/A"}
                        </p>
                        <p className="text-xs text-gray-400">
                          {sub.user?.email || "No email"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Plan */}
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-600 text-xs font-semibold px-2.5 py-1 rounded-full capitalize">
                      <Crown size={12} />
                      {sub.plan}
                    </span>
                  </td>

                  {/* Start Date */}
                  <td className="px-5 py-3.5 text-gray-600 text-xs">
                    {new Date(sub.currentPeriodStart || sub.startDate).toLocaleDateString()}
                  </td>

                  {/* End Date */}
                  <td className="px-5 py-3.5 text-gray-600 text-xs">
                    {new Date(sub.currentPeriodEnd || sub.endDate).toLocaleDateString()}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-3.5">
                    {sub.status === "active" ? (
                      <span className="inline-flex items-center gap-1 bg-green-50 text-green-600 text-xs font-semibold px-2.5 py-1 rounded-full">
                        <CheckCircle size={12} />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-red-50 text-red-500 text-xs font-semibold px-2.5 py-1 rounded-full">
                        <XCircle size={12} />
                        {sub.status || "Inactive"}
                      </span>
                    )}
                  </td>

               
                </tr>
              ))}
              {subscriptions.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">
                    No subscriptions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminSubscriptions;