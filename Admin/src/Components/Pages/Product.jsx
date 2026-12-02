import React, { useState, useEffect } from "react";
import { Search, Download, Plus, Eye, EyeOff, Edit, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  AllProducts,
  DeleteProduct,
  updateProduct,
  toggleProductStatus,
} from "../api/productApi";
import DeleteConfirmModal from "../../Modal/DeleteConfirmModal.jsx";
import DeleteSuccessModal from "../../Modal/DeleteSuccessModal.jsx";
import EditProductModal from "../../Modal/EditProductModal.jsx";   // adjust path
import ToggleVisibilityModal from "../../Modal/ToggleVisibility.jsx"; // adjust path

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Delete modals
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Edit modal
  const [editingProduct, setEditingProduct] = useState(null);

  // Visibility toggle modal
  const [visibilityProduct, setVisibilityProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await AllProducts();
        const data = Array.isArray(res)
          ? res
          : res.products || res.data || [];
        setProducts(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Delete handlers
  const handleDeleteClick = (product) => {
    setSelectedProduct(product);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedProduct?._id) return;
    try {
      await DeleteProduct(selectedProduct._id);
      setProducts((prev) => prev.filter((p) => p._id !== selectedProduct._id));
      setIsConfirmModalOpen(false);
      setTimeout(() => setIsSuccessModalOpen(true), 300);
    } catch (err) {
      console.error("Delete failed:", err);
      alert(err);
    }
  };

  // Edit handlers
  const handleEditClick = (product) => setEditingProduct(product);

  const handleEditUpdate = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) =>
        p._id === updatedProduct._id ? { ...p, ...updatedProduct } : p
      )
    );
  };

  // Visibility toggle
  const handleVisibilityClick = (product) => setVisibilityProduct(product);

  const confirmToggleVisibility = async (productId, nextActive) => {
    try {
      await toggleProductStatus(productId, nextActive);
      setProducts((prev) =>
        prev.map((p) =>
          p._id === productId ? { ...p, isActive: nextActive } : p
        )
      );
    } catch (err) {
      alert("Failed to update visibility.");
    } finally {
      setVisibilityProduct(null);
    }
  };

  // Search filter
  const filteredProducts = Array.isArray(products)
    ? products.filter(
        (p) =>
          p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  // Export CSV
  const handleExport = () => {
    const headers = ["Product", "SKU", "Category", "Full Stock", "Price", "Status", "Date"];
    const csvData = filteredProducts.map((p) => [
      p.name,
      p.sku,
      p.category,
      p.stockFull,
      `PKR ${p.cylinderPrice}`,
      p.status,
      new Date(p.createdAt).toLocaleDateString(),
    ]);
    const csv = [headers.join(","), ...csvData.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products.csv";
    a.click();
  };

  const getStatusColor = (status) => {
    if (status === "Available") return "bg-green-100 text-green-700";
    if (status === "Out of Stock") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Product Inventory</h1>
        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-orange-500">Product List</span>
        </div>
      </div>

      {/* Actions bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name, SKU or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors"
          >
            <Download size={18} /> Export
          </button>
          <button
            onClick={() => navigate("/add-product")}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-3 text-left">Product</th>
                <th className="px-6 py-3 text-left">SKU</th>
                <th className="px-6 py-3 text-left">Category</th>
                <th className="px-6 py-3 text-left">Stock (Full)</th>
                <th className="px-6 py-3 text-left">Price</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-10 text-center">
                    Loading...
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                          {product.images?.[0] ? (
                            <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-gray-400 text-[10px]">NO IMG</span>
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{product.name}</div>
                          <div className="text-xs text-gray-500">{product.capacityKg}kg</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-orange-500 font-medium">{product.sku}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{product.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{product.stockFull}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      PKR {product.cylinderPrice?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(product.status)}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {/* Visibility toggle – dynamic icon */}
                        <button
                          onClick={() => handleVisibilityClick(product)}
                          className="p-1 hover:bg-gray-100 rounded text-gray-600"
                          title={product.isActive ? "Deactivate" : "Activate"}
                        >
                          {product.isActive ? (
                            <Eye size={18} />
                          ) : (
                            <EyeOff size={18} className="text-gray-400" />
                          )}
                        </button>

                        {/* Edit button */}
                        <button
                          onClick={() => handleEditClick(product)}
                          className="p-1 hover:bg-gray-100 rounded text-gray-600"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>

                        {/* Delete button */}
                        <button
                          onClick={() => handleDeleteClick(product)}
                          className="p-1 hover:bg-red-50 rounded transition-colors group"
                          title="Delete"
                        >
                          <Trash size={18} className="text-gray-600 group-hover:text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirm Modal */}
      <DeleteConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName={selectedProduct?.name}
      />

      {/* Delete Success Modal */}
      <DeleteSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />

      {/* Edit Product Modal */}
      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onUpdate={handleEditUpdate}
        />
      )}

      {/* Visibility Toggle Modal */}
      {visibilityProduct && (
        <ToggleVisibilityModal
          product={visibilityProduct}
          onClose={() => setVisibilityProduct(null)}
          onConfirm={confirmToggleVisibility}
        />
      )}
    </div>
  );
};

export default ProductList;