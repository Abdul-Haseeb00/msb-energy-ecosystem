import React, { useState, useEffect, useCallback } from "react";
import { Search, Download, Filter, Eye, Edit, Ban, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { getCustomers, toggleCustomerStatus, updateCustomer } from "../API/customerApi";
import ConfirmModal from "../../Modal/ConfirmModal";
import EditCustomerModal from "../../Modal/EditCustomerModal";

const CustomerList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    userId: null,
    userName: "",
    currentStatus: "",
  });
  const [editCustomer, setEditCustomer] = useState(null); // for edit modal

  const LIMIT = 8;

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const fetchCustomers = useCallback(async (targetPage, isAppending = false) => {
    setLoading(true);
    setError("");
    try {
      const data = await getCustomers(targetPage, LIMIT, debouncedSearch);
      if (data.success) {
        setCustomers(prev => isAppending ? [...prev, ...data.customers] : data.customers);
        setHasMore(data.hasMore);
        setPage(targetPage);
      } else {
        setError("Failed to load customers");
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    fetchCustomers(1, false);
  }, [fetchCustomers]);

  const loadMore = () => {
    if (!loading && hasMore) {
      fetchCustomers(page + 1, true);
    }
  };

  const handleToggleClick = (customer) => {
    setConfirmModal({
      isOpen: true,
      userId: customer._id,
      userName: customer.name,
      currentStatus: customer.status,
    });
  };

  const handleToggleConfirm = async () => {
    const { userId } = confirmModal;
    setProcessingId(userId);
    try {
      await toggleCustomerStatus(userId);
      fetchCustomers(1, false);
    } catch (err) {
      alert("Failed to update status");
    } finally {
      setProcessingId(null);
      setConfirmModal({ isOpen: false, userId: null, userName: "", currentStatus: "" });
    }
  };

  const handleEditClick = (customer) => setEditCustomer(customer);

  const handleEditUpdate = (updatedCustomer) => {
    setCustomers(prev =>
      prev.map(c => c._id === updatedCustomer._id
        ? { ...c, name: updatedCustomer.name, email: updatedCustomer.email }
        : c
      )
    );
  };

  const handleExport = () => {
    if (customers.length === 0) return;
    const headers = ["Customer Name", "Email", "Phone", "Orders", "Balance", "Status", "Joined"];
    const csvData = customers.map(c => [
      c.name,
      c.email,
      c.phone,
      c.orders,
      `PKR ${c.balance.toLocaleString()}`,
      c.status,
      c.joined
    ]);
    const csv = [headers.join(","), ...csvData.map(row => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "customers.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status) => {
    return status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700";
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Customer</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-orange-500">Customer List</span>
          </div>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors"
        >
          <Download size={18} />
          Export
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter size={18} className="text-gray-600" />
          <span className="text-sm text-gray-700">Filters</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Customers Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {customers.map((customer) => (
                <tr key={customer._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-500 text-sm font-medium">
                          {customer.name.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                        <div className="text-sm text-gray-500">{customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{customer.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{customer.orders}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    PKR {customer.balance.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(customer.status)}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{customer.joined}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/customers/${customer._id}`} className="p-1 hover:bg-gray-100 rounded" title="View">
                        <Eye size={18} className="text-gray-600" />
                      </Link>
                      {/* Edit button now opens modal */}
                      <button
                        onClick={() => handleEditClick(customer)}
                        className="p-1 hover:bg-gray-100 rounded"
                        title="Edit"
                      >
                        <Edit size={18} className="text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleToggleClick(customer)}
                        disabled={processingId === customer._id}
                        className="p-1 hover:bg-red-100 rounded transition-colors"
                        title={customer.status === 'Active' ? 'Block' : 'Activate'}
                      >
                        {customer.status === 'Active' ? (
                          <Ban size={18} className="text-gray-600 hover:text-red-500" />
                        ) : (
                          <CheckCircle size={18} className="text-green-600 hover:text-green-500" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && !loading && (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-gray-500">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>

          {loading && (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
            </div>
          )}

          {!loading && hasMore && customers.length > 0 && (
            <div className="flex justify-center py-6">
              <button onClick={loadMore} className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
                Load More
              </button>
            </div>
          )}

          {!hasMore && customers.length > 0 && (
            <div className="text-center py-6 text-gray-500 text-sm">All customers loaded</div>
          )}
        </div>
      </div>

      {/* Block/Unblock Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={handleToggleConfirm}
        title={`${confirmModal.currentStatus === 'Active' ? 'Block' : 'Activate'} Customer`}
        message={`Are you sure you want to ${confirmModal.currentStatus === 'Active' ? 'block' : 'activate'} ${confirmModal.userName}?`}
        confirmText={confirmModal.currentStatus === 'Active' ? 'Block' : 'Activate'}
        confirmColor={confirmModal.currentStatus === 'Active' ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}
      />

      {/* Edit Customer Modal */}
      {editCustomer && (
        <EditCustomerModal
          customer={editCustomer}
          onClose={() => setEditCustomer(null)}
          onUpdate={handleEditUpdate}
        />
      )}
    </div>
  );
};

export default CustomerList;