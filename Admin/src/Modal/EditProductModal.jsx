import { useState, useEffect } from "react";
import { X, Save } from "lucide-react";
import { getProductById, updateProduct } from "../Components/API/productApi";

const EditProductModal = ({ product, onClose, onUpdate }) => {
  const [form, setForm] = useState({
    cylinderPrice: "",
    deliveryCharges: "",
    exchangePrice: "",
    stockFull: "",
    stockEmpty: "",
    status: "Available",
    isActive: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!product) return;
    // Fetch full product details if not already available
    (async () => {
      try {
        const res = await getProductById(product._id);
        if (res.success) {
          const p = res.data;
          setForm({
            cylinderPrice: p.cylinderPrice || 0,
            deliveryCharges: p.deliveryCharges || 0,
            exchangePrice: p.exchangePrice || 0,
            stockFull: p.stockFull || 0,
            stockEmpty: p.stockEmpty || 0,
            status: p.status || "Available",
            isActive: p.isActive !== false, // default true
          });
        }
      } catch (err) {
        setError("Failed to load product details.");
      }
    })();
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await updateProduct(product._id, {
        cylinderPrice: Number(form.cylinderPrice),
        deliveryCharges: Number(form.deliveryCharges),
        exchangePrice: Number(form.exchangePrice),
        stockFull: Number(form.stockFull),
        stockEmpty: Number(form.stockEmpty),
        status: form.status,
        isActive: form.isActive,
      });
      if (res.success) {
        onUpdate(res.data); // update the list item
        onClose();
      } else {
        setError(res.message || "Update failed");
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          Edit Product – {product.name}
        </h2>
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">
                Cylinder Price *
              </label>
              <input
                name="cylinderPrice"
                type="number"
                value={form.cylinderPrice}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">
                Delivery Charges *
              </label>
              <input
                name="deliveryCharges"
                type="number"
                value={form.deliveryCharges}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">
                Exchange Price *
              </label>
              <input
                name="exchangePrice"
                type="number"
                value={form.exchangePrice}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">
                Stock (Full)
              </label>
              <input
                name="stockFull"
                type="number"
                value={form.stockFull}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">
                Stock (Empty)
              </label>
              <input
                name="stockEmpty"
                type="number"
                value={form.stockEmpty}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              >
                <option value="Available">Available</option>
                <option value="Out of Stock">Out of Stock</option>
                <option value="Discontinued">Discontinued</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="isActive"
                checked={form.isActive}
                onChange={handleChange}
                className="accent-orange-500"
              />
              <span className="text-sm text-gray-700">Active (visible to customers)</span>
            </label>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? "Saving..." : <><Save size={16} /> Save Changes</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProductModal;