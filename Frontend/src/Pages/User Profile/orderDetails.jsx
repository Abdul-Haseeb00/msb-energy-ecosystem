import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserOrderById } from '../../API/orderAPI';
import { Helmet } from 'react-helmet-async';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const data = await getUserOrderById(id);
      if (data.success) {
        setOrder(data.order);
      } else {
        setError('Order not found');
      }
    } catch (err) {
      setError('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      confirmed: 'bg-indigo-100 text-indigo-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      returned: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-orange-500" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="text-center mt-10 text-red-500">
        {error || 'Order not found'}
      </div>
    );
  }

  return (
    <>      <Helmet>
        <title>Order #{order.orderNumber} Details - MSB Energy</title>
        <meta name="description" content={`View detailed information about your order #${order.orderNumber} on MSB Energy, including items, status, and shipping details.`} />
      </Helmet>
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Order #{order.orderNumber}</h1>
        <Link to="/orders" className="text-orange-500 hover:underline">&larr; Back to Orders</Link>
      </div>

      {/* Status Timeline */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-500">Placed on</p>
            <p className="font-medium">{new Date(order.createdAt).toLocaleString()}</p>
          </div>
          <div className="text-right">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(order.status)}`}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
        </div>
        {/* You can add a timeline component here */}
      </div>

      {/* Items */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Items</h2>
        <div className="divide-y">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex gap-4 py-4 first:pt-0">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
              ) : (
                <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-gray-400">No img</div>
              )}
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                {item.orderType && item.orderType !== 'purchase' && (
                  <p className="text-xs text-gray-400 capitalize">Type: {item.orderType}</p>
                )}
              </div>
              <div className="text-right">
                <p className="font-medium">₨ {item.price.toLocaleString()}</p>
                <p className="text-sm text-gray-500">Total: ₨ {(item.price * item.quantity).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₨ {order.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>₨ {order.shippingCharge.toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-t pt-2 font-bold text-lg">
            <span>Total</span>
            <span>₨ {order.grandTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Payment Method</span>
            <span className="capitalize">{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Payment Status</span>
            <span className="capitalize">{order.paymentStatus}</span>
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="bg-white rounded-lg shadow p-6 mt-6">
        <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
        <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
        <p>{order.shippingAddress.street}</p>
        <p>{order.shippingAddress.city}, {order.shippingAddress.postcode}</p>
        <p>Phone: {order.shippingAddress.phone}</p>
        <p>Email: {order.shippingAddress.email}</p>
      </div>
    </div>
    </>
  );
};

export default OrderDetails;