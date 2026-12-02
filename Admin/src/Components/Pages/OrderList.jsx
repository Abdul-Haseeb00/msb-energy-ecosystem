import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Search, Download, Eye, Edit, X } from "lucide-react";
import { getAdminOrders, updateOrderStatus, updatePaymentStatus } from "../API/orderApi";

/* ─── Helper: safe date display ─── */
const displayDate = (dateStr) => {
  if (!dateStr) return "—";
  // If it's already a relative string like "2 days ago", return it directly
  const parsed = new Date(dateStr);
  return isNaN(parsed.getTime()) ? dateStr : parsed.toLocaleDateString();
};

/* ─── Edit Modal ─── */
const EditModal = ({ order, onClose, onSave }) => {
  // payment status from order.payment (e.g., "Card", "Cash on Delivery") is not the actual payment status
  // but the transformed order only has `payment` as a display string.
  // For the modal, we'll default to 'pending' and let the admin select.
  const [status, setStatus] = useState(order.status);
  const [paymentStatus, setPaymentStatus] = useState("pending"); // fallback
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(order._id, status, paymentStatus);
      onClose();
    } catch (err) {
      alert("Update failed");
    } finally {
      setSaving(false);
    }
  };

  const orderStatuses = ["pending", "processing", "confirmed", "shipped", "delivered", "cancelled", "returned"];
  const paymentStatuses = ["pending", "completed", "failed", "refunded"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>
        <h2 className="text-lg font-bold text-gray-800 mb-4">Edit Order #{order.id || order._id}</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Order Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              {orderStatuses.map((s) => (
                <option key={s} value={s}>{s.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Payment Status</label>
            <select
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              {paymentStatuses.map((s) => (
                <option key={s} value={s}>{s.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ─── Order List ─── */
const OrderList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [editOrder, setEditOrder] = useState(null);

  const filters = [
    { value: "all", label: "All" },
    { value: "pending", label: "Pending" },
    { value: "processing", label: "Processing" },
    { value: "confirmed", label: "Confirmed" },
    { value: "shipped", label: "Shipped" },
    { value: "delivered", label: "Delivered" },
    { value: "cancelled", label: "Cancelled" },
    { value: "returned", label: "Returned" },
  ];
  const LIMIT = 8;

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const fetchOrders = useCallback(async (targetPage, isAppending = false) => {
    setLoading(true);
    setError("");
    try {
      const statusParam = activeFilter === "all" ? "" : activeFilter;
      const data = await getAdminOrders(targetPage, LIMIT, debouncedSearch, statusParam);
      console.log("Admin orders response:", data);
      if (data.success) {
        setOrders(prev => (isAppending ? [...prev, ...data.orders] : data.orders));
        setHasMore(data.hasMore);
        setPage(targetPage);
      } else {
        setError(data.message || "Failed to load orders");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, activeFilter]);

  useEffect(() => {
    fetchOrders(1, false);
  }, [fetchOrders]);

  const loadMore = () => {
    if (!loading && hasMore) fetchOrders(page + 1, true);
  };

  const handleExport = () => {
    if (orders.length === 0) return;
    const headers = ["Order ID", "Product", "Date", "Customer", "Total", "Payment", "Status"];
    const csvData = orders.map((o) => [
      o.id,
      o.product,
      displayDate(o.date),
      o.customer,
      `PKR ${o.total.toLocaleString()}`,
      o.payment,
      o.status,
    ]);
    const csv = [headers.join(","), ...csvData.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "orders.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleEditSave = async (orderId, newStatus, newPaymentStatus) => {
    await updateOrderStatus(orderId, newStatus);
    await updatePaymentStatus(orderId, newPaymentStatus);
    fetchOrders(page, false);
  };

  const getStatusColor = (status) => {
    const colors = {
      delivered: "bg-green-100 text-green-700",
      pending: "bg-gray-100 text-gray-700",
      processing: "bg-orange-100 text-orange-700",
      confirmed: "bg-blue-100 text-blue-700",
      shipped: "bg-indigo-100 text-indigo-700",
      cancelled: "bg-red-100 text-red-700",
      returned: "bg-purple-100 text-purple-700",
    };
    return colors[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Order List</h1>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 border border-orange-500 text-orange-500 px-4 py-2 rounded-lg hover:bg-orange-50 transition"
        >
          <Download size={18} /> Export
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition ${
                activeFilter === filter.value
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by order ID or customer..."
            className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">{error}</div>
      )}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Product</th>
                <th className="p-4">Date</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition">
                  <td className="p-4 font-medium text-orange-600">
                    <Link to={`/admin/orders/${order._id}`}>{order.id}</Link>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                        {order.image ? (
                          <img src={order.image} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-gray-400">IMG</span>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{order.product}</div>
                        {order.variant && <div className="text-xs text-gray-500">{order.variant}</div>}
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-600 text-sm">
                    {displayDate(order.date)}
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-gray-800">{order.customer}</div>
                    <div className="text-xs text-gray-500">{order.email}</div>
                  </td>
                  <td className="p-4 font-bold text-gray-900">
                    PKR {order.total.toLocaleString()}
                  </td>
                  <td className="p-4 text-sm text-gray-600">{order.payment}</td>
                  <td className="p-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Link to={`/admin/orders/${order._id}`} className="p-2 hover:bg-gray-100 rounded" title="View">
                        <Eye size={16} className="text-gray-600" />
                      </Link>
                      <button
                        onClick={() => setEditOrder(order)}
                        className="p-2 hover:bg-gray-100 rounded"
                        title="Edit"
                      >
                        <Edit size={16} className="text-gray-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && !loading && (
                <tr>
                  <td colSpan="8" className="p-10 text-center text-gray-500">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {loading && (
          <div className="p-10 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 inline-block"></div>
            <span className="ml-2 text-gray-500">Loading...</span>
          </div>
        )}

        {!loading && hasMore && orders.length > 0 && (
          <div className="p-4 text-center">
            <button onClick={loadMore} className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
              Load More
            </button>
          </div>
        )}

        {!hasMore && orders.length > 0 && (
          <div className="text-center p-4 text-gray-500 text-sm">No more orders</div>
        )}
      </div>

      {editOrder && (
        <EditModal
          order={editOrder}
          onClose={() => setEditOrder(null)}
          onSave={handleEditSave}
        />
      )}
    </div>
  );
};

export default OrderList;