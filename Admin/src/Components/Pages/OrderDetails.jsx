import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrderById, updateOrderStatus } from "../API/OrderApi";
import { Calendar, CreditCard, MapPin, Clock } from "lucide-react";

const safeNum = (val) => (typeof val === "number" ? val : 0);

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getOrderById(id);
      console.log("Order data from API:", data);   // 👈 see exactly what the backend sends
      if (data.success) setOrder(data.order);
      else setError("Order not found");
    } catch (err) {
      setError("Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    if (!window.confirm(`Change order status to "${newStatus}"?`)) return;
    setUpdating(true);
    try {
      await updateOrderStatus(id, newStatus);
      await fetchOrder();
    } catch (err) {
      alert("Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  const handlePrintInvoice = () => {
    const printWindow = window.open("", "_blank");
    if (!order) return;

    const customerName =
      order.customer ||
      `${order.shippingAddress?.firstName || ""} ${order.shippingAddress?.lastName || ""}`.trim() ||
      "—";
    const customerEmail = order.email || order.shippingAddress?.email || "—";
    const customerPhone = order.phone || order.shippingAddress?.phone || "—";
    const addressStr = order.shippingAddress
      ? `${order.shippingAddress.street || ""}, ${order.shippingAddress.city || ""}, ${
          order.shippingAddress.postcode || ""
        }`
      : "—";
    const items = order.items || [];

    printWindow.document.write(`
      <html>
        <head><title>Invoice #${order.orderNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            .invoice-box { max-width: 800px; margin: auto; padding: 20px; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
            .header { text-align: center; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            .total { text-align: right; margin-top: 20px; }
            .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #777; }
          </style>
        </head>
        <body>
          <div class="invoice-box">
            <div class="header">
              <h2>INVOICE</h2>
              <p>Order #${order.orderNumber}</p>
              <p>Date: ${order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "—"}</p>
            </div>
            <div class="order-details">
              <h3>Customer Information</h3>
              <p><strong>Name:</strong> ${customerName}</p>
              <p><strong>Email:</strong> ${customerEmail}</p>
              <p><strong>Phone:</strong> ${customerPhone}</p>
              <p><strong>Address:</strong> ${addressStr}</p>
            </div>
            <h3>Order Items</h3>
            <table>
              <thead><tr><th>Product</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead>
              <tbody>
                ${items
                  .map(
                    (item) => `
                  <tr>
                    <td>${item.name}</td>
                    <td>${item.quantity}</td>
                    <td>PKR ${safeNum(item.price).toLocaleString()}</td>
                    <td>PKR ${(safeNum(item.price) * (item.quantity || 1)).toLocaleString()}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
            <div class="total">
              <p><strong>Subtotal:</strong> PKR ${safeNum(order.subtotal).toLocaleString()}</p>
              <p><strong>Delivery:</strong> PKR ${safeNum(order.shippingCharge).toLocaleString()}</p>
              <p><strong>Grand Total:</strong> PKR ${safeNum(order.grandTotal).toLocaleString()}</p>
            </div>
            <div class="footer">
              <p>Thank you for your business!</p>
              <p>Payment Method: ${order.paymentMethod || "—"}</p>
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div></div>;
  if (error) return <div className="text-center py-12 text-red-500">{error}</div>;
  if (!order) return null;

  const customerName =
    order.customer ||
    `${order.shippingAddress?.firstName || ""} ${order.shippingAddress?.lastName || ""}`.trim() ||
    "—";
  const customerEmail = order.email || order.shippingAddress?.email || "—";
  const customerPhone = order.phone || order.shippingAddress?.phone || "—";
  const addressStr = order.shippingAddress
    ? `${order.shippingAddress.street || ""}, ${order.shippingAddress.city || ""}, ${
        order.shippingAddress.postcode || ""
      }`
    : "—";
  const items = order.items || [];

  const statusOptions = ["pending", "processing", "confirmed", "shipped", "delivered", "cancelled", "returned"];
  const canPrint = ["confirmed", "shipped", "delivered"].includes(order.status);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Order Details</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span>Dashboard</span><span>/</span><span>Order List</span><span>/</span>
            <span className="text-orange-500">Order #{order.orderNumber}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handlePrintInvoice} disabled={!canPrint}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${canPrint ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
            🖨️ Print Invoice
          </button>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
            order.status === "delivered" ? "bg-green-100 text-green-700" :
            order.status === "cancelled" ? "bg-red-100 text-red-700" :
            "bg-orange-100 text-orange-700"}`}>
            {order.status}
          </span>
          <select value={order.status} onChange={(e) => handleStatusChange(e.target.value)} disabled={updating}
            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:border-orange-400">
            {statusOptions.map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg border p-4 flex items-center gap-3">
              <Calendar className="w-8 h-8 text-orange-500" />
              <div>
                <p className="text-xs text-gray-500">Ordered On</p>
                <p className="font-semibold">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "—"}</p>
              </div>
            </div>
            <div className="bg-white rounded-lg border p-4 flex items-center gap-3">
              <CreditCard className="w-8 h-8 text-orange-500" />
              <div>
                <p className="text-xs text-gray-500">Payment Method</p>
                <p className="font-semibold">{order.paymentMethod || "—"}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-5">
            <h3 className="font-semibold text-gray-800 mb-4">Customer</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-gray-500">Name:</span> {customerName}</div>
              <div><span className="text-gray-500">Email:</span> {customerEmail}</div>
              <div><span className="text-gray-500">Phone:</span> {customerPhone}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg border overflow-hidden">
            <div className="px-5 py-3 border-b bg-gray-50">
              <h3 className="font-semibold text-gray-800">Items Ordered</h3>
              <p className="text-xs text-gray-500">{items.length} product(s)</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs">
                  <tr><th className="px-5 py-3 text-left">Product</th><th className="px-5 py-3 text-left">QTY</th><th className="px-5 py-3 text-left">Unit Price</th><th className="px-5 py-3 text-left">Total</th></tr>
                </thead>
                <tbody className="divide-y">
                  {items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-5 py-3 font-medium">{item.name}</td>
                      <td className="px-5 py-3">{item.quantity}</td>
                      <td className="px-5 py-3">PKR {safeNum(item.price).toLocaleString()}</td>
                      <td className="px-5 py-3 font-medium">PKR {(safeNum(item.price) * (item.quantity || 1)).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-5 border-t bg-gray-50">
              <div className="flex justify-end">
                <div className="w-64 space-y-1 text-sm">
                  <div className="flex justify-between"><span>Subtotal:</span><span>PKR {safeNum(order.subtotal).toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Delivery:</span><span>PKR {safeNum(order.shippingCharge).toLocaleString()}</span></div>
                  <div className="flex justify-between font-bold pt-2 border-t"><span>Grand Total:</span><span>PKR {safeNum(order.grandTotal).toLocaleString()}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border p-5">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2"><MapPin size={16} /> Shipping Address</h3>
            <p className="text-sm text-gray-500">{addressStr}</p>
          </div>

          <div className="bg-white rounded-lg border p-5">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2"><Clock size={16} /> Order Status</h3>
            <div className="space-y-4">
              {order.statusHistory && order.statusHistory.length > 0 ? (
                order.statusHistory.map((event, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5"></div>
                    <div>
                      <p className="font-medium text-gray-800 capitalize">{event.status}</p>
                      <p className="text-xs text-gray-500">{new Date(event.timestamp).toLocaleString()}</p>
                      {event.comment && <p className="text-xs text-gray-400 mt-0.5">{event.comment}</p>}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
                  <div>
                    <p className="font-medium">Order Placed</p>
                    <p className="text-xs text-gray-500">{order.createdAt ? new Date(order.createdAt).toLocaleString() : "—"}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;