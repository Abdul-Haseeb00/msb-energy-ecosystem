import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, User, Mail, Phone, MapPin, CreditCard, Package, Award,
  ShoppingCart, Calendar, SlidersHorizontal, Upload
} from 'lucide-react';
import { getCustomerDetails } from '../API/customerApi.js';

const CustomerDetails = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const res = await getCustomerDetails(id);
        if (res.success) {
          setCustomer(res.customer);
        } else {
          setError('Customer not found');
        }
      } catch (err) {
        setError('Failed to load customer details');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const getStatusBadge = (status) => {
    const styles = {
      Processing: 'bg-orange-50 text-orange-600 border border-orange-200',
      Shipped:    'bg-blue-50 text-blue-600 border border-blue-200',
      Delivered:  'bg-green-50 text-green-600 border border-green-200',
      Cancelled:  'bg-red-50 text-red-600 border border-red-200',
    };
    return styles[status] || 'bg-gray-100 text-gray-600 border border-gray-200';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500" />
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl">
        {error || 'Customer not found'}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">

      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link
            to="/customer"
            className="p-2 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl transition-colors shadow-sm"
          >
            <ArrowLeft size={18} className="text-gray-600" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Customer Details</h1>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5">
              <span>Dashboard</span>
              <span>›</span>
              <Link to="/admin/customers" className="hover:text-orange-500 transition-colors">
                Customer List
              </Link>
              <span>›</span>
              <span className="text-orange-500">Customer Details</span>
            </div>
          </div>
        </div>

        <button className="flex items-center gap-2 bg-orange-50 hover:bg-orange-100 text-orange-500 border border-orange-200 px-4 py-2 rounded-xl text-sm font-semibold transition-colors">
          <Upload size={14} />
          Export
        </button>
      </div>

      {/* ── Main Layout ── */}
      <div className="flex gap-5">

        {/* ── LEFT PANEL ── */}
        <div className="w-64 flex-shrink-0 flex flex-col gap-4">

          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Orange Banner */}
            <div className="h-24 bg-orange-500 relative" />

            {/* Avatar — overlaps banner */}
            <div className="flex flex-col items-center -mt-10 pb-5 px-4">
              <div className="w-20 h-20 rounded-full bg-gray-200 border-4 border-white shadow flex items-center justify-center">
                <User size={36} className="text-gray-400" />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-base font-bold text-gray-900">{customer.name || 'Linda Blair'}</span>
                <span className="bg-orange-50 text-orange-500 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-orange-200">
                  Premium
                </span>
              </div>
              <span className="text-xs text-gray-400 mt-0.5">{customer.handle || '@linda_blair321'}</span>
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-3">

            <InfoRow icon={<User size={14} className="text-gray-500" />} label="User ID" value={`ID-${customer.userId}`} />
            <InfoRow icon={<Mail size={14} className="text-gray-500" />} label="Billing Email" value={customer.billingEmail} />
            <InfoRow icon={<Phone size={14} className="text-gray-500" />} label="Phone Number" value={customer.phone} />
            <InfoRow
              icon={<MapPin size={14} className="text-gray-500" />}
              label="Delivery Address"
              value={customer.deliveryAddress}
            />
            <InfoRow
              icon={<ShoppingCart size={14} className="text-gray-500" />}
              label="Latest Transaction"
              value={customer.latestTransaction}
            />
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="flex-1 flex flex-col gap-5">

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <StatCard
              label="Total Balance"
              value={`$${customer.totalBalance.toFixed(2)}`}
              change="-25%"
              changeType="neg"
              icon={<CreditCard size={20} className="text-orange-500" />}
            />
            <StatCard
              label="Total Orders"
              value={customer.totalOrders.toLocaleString()}
              change="+10%"
              changeType="pos"
              icon={<Package size={20} className="text-orange-500" />}
            />
            <StatCard
              label="Rewards Point"
              value={customer.rewardsPoints.toLocaleString()}
              change="+10%"
              changeType="pos"
              icon={<Award size={20} className="text-orange-500" />}
            />
          </div>

          {/* Transaction Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-900">Transaction History</h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors">
                  <Calendar size={12} />
                  Select Date
                </button>
                <button className="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors">
                  <SlidersHorizontal size={12} />
                  Filters
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    <th className="px-5 py-3 text-left">Order ID</th>
                    <th className="px-5 py-3 text-left">Product</th>
                    <th className="px-5 py-3 text-left">Total</th>
                    <th className="px-5 py-3 text-left">Status</th>
                    <th className="px-5 py-3 text-left">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {customer.transactionHistory.map((tx, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-orange-500">#{tx.orderId}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                            <Package size={14} className="text-gray-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-800 text-xs">{tx.product}</p>
                            {tx.otherProducts && (
                              <p className="text-[10px] text-gray-400">+{tx.otherProducts} other products</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-gray-800">${tx.total.toFixed(2)}</td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex px-3 py-1 text-[11px] font-semibold rounded-full ${getStatusBadge(tx.status)}`}>
                          {tx.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-400 text-xs">{tx.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

/* ── Sub-components ── */

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-2.5">
    <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">{label}</p>
      <p className="text-xs font-semibold text-gray-800 break-words leading-snug mt-0.5">{value}</p>
    </div>
  </div>
);

const StatCard = ({ label, value, change, changeType, icon }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
    <div className="flex items-start justify-between mb-3">
      <p className="text-xs text-gray-400 font-medium">{label}</p>
      <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center">
        {icon}
      </div>
    </div>
    <p className="text-2xl font-bold text-gray-900 tracking-tight">{value}</p>
    <p className={`text-xs font-semibold mt-1 ${changeType === 'pos' ? 'text-green-500' : 'text-red-500'}`}>
      {changeType === 'pos' ? '▲' : '▼'} {change}
    </p>
  </div>
);

export default CustomerDetails;