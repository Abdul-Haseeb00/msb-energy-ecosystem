import React, { useState } from "react"
import { X, Upload, CheckCircle } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { addProduct } from "../API/productApi.js"

// ─── SUCCESS MODAL (unchanged) ─────────────────────────────────────────────
const SuccessModal = ({ onClose, onAddAnother }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 p-8 flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
        <CheckCircle className="text-green-500" size={36} />
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-2">Product Added!</h2>
      <p className="text-sm text-gray-500 mb-1">
        Your product has been saved successfully.
      </p>
      <p className="text-xs text-gray-400 mb-6">
        Images are being uploaded in the background.
      </p>
      <div className="flex gap-3 w-full">
        <button
          onClick={onAddAnother}
          className="flex-1 px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors text-sm font-medium"
        >
          + Add Another
        </button>
        <button
          onClick={onClose}
          className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
        >
          Go to Products
        </button>
      </div>
    </div>
  </div>
)

// ─── CAPACITY OPTIONS PER CATEGORY ─────────────────────────────────────────
const capacityOptions = {
  Domestic: ["6", "11.8", "15"],
  Commercial: ["45.4"],
}

// ─── ADD PRODUCT PAGE ────────────────────────────────────────────────────────
const AddProduct = () => {
  const navigate = useNavigate()
  const [imagePreviews, setImagePreviews] = useState([])
  const [imageFiles, setImageFiles] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [error, setError] = useState("")

  // ─── form field state ──────────────────────────────────────────────────────
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    capacityKg: "",
    cylinderPrice: "",
    deliveryCharges: "",    // replaced refillPrice
    exchangePrice: "",
    sku: "",
    stockFull: "",
    stockEmpty: "",
    lowStockThreshold: "10",
    allowRefill: true,
    allowExchange: true,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    isHot: false,
    status: "Available",
    isActive: true,
  })

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    // If category changes, reset capacity to empty (or keep if valid)
    if (name === "category") {
      setForm((prev) => ({
        ...prev,
        category: value,
        capacityKg: "",  // reset capacity when category changes
      }))
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }))
    }
  }

  // ─── image handling ────────────────────────────────────────────────────────
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    setImageFiles((prev) => [...prev, ...files])
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreviews((prev) => [
          ...prev,
          { id: Date.now() + Math.random(), src: reader.result },
        ])
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (id, index) => {
    setImagePreviews((prev) => prev.filter((img) => img.id !== id))
    setImageFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleCancel = () => navigate(-1)

  // ─── SUBMIT ────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    // Updated validation – all required fields
    if (!form.name || !form.category || !form.capacityKg || !form.cylinderPrice || !form.exchangePrice || !form.deliveryCharges || !form.sku) {
      setError("Please fill in all required fields.")
      return
    }

    setIsSubmitting(true)

    try {
      const formData = new FormData()

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value)
      })

      imageFiles.forEach((file) => formData.append("images", file))

      const response = await addProduct(formData)
      setShowSuccess(true)
    } catch (err) {
      setError(typeof err === "string" ? err : "Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // ─── modal actions ─────────────────────────────────────────────────────────
  const handleGoToProducts = () => {
    setShowSuccess(false)
    navigate("/products")
  }

  const handleAddAnother = () => {
    setShowSuccess(false)
    // reset form (updated fields)
    setForm({
      name: "",
      description: "",
      category: "",
      capacityKg: "",
      cylinderPrice: "",
      deliveryCharges: "",
      exchangePrice: "",
      sku: "",
      stockFull: "",
      stockEmpty: "",
      lowStockThreshold: "10",
      allowRefill: true,
      allowExchange: true,
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: false,
      isHot: false,
      status: "Available",
      isActive: true,
    })
    setImagePreviews([])
    setImageFiles([])
  }

  // ─── shared toggle switch (unchanged) ──────────────────────────────────────
  const Toggle = ({ name }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        name={name}
        className="sr-only peer"
        checked={form[name]}
        onChange={handleChange}
      />
      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-orange-400 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
    </label>
  )

  return (
    <>
      {showSuccess && (
        <SuccessModal onClose={handleGoToProducts} onAddAnother={handleAddAnother} />
      )}

      <div className="space-y-6">
        {/* Page Header (unchanged) */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Add Product</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <span>Dashboard</span><span>/</span>
              <span>Product List</span><span>/</span>
              <span className="text-orange-500">Add Product</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              ✕ Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Saving...
                </>
              ) : (
                "+ Add Product"
              )}
            </button>
          </div>
        </div>

        {/* Error banner (unchanged) */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError("")}><X size={16} /></button>
          </div>
        )}

        {/* Main Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">

            {/* General Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">General Information</h2>
              <p className="text-xs text-gray-400 mb-4">Fields marked <span className="text-red-500">*</span> are required</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Product Name <span className="text-red-500">*</span></label>
                  <input name="name" value={form.name} onChange={handleChange} type="text" placeholder="e.g. 11.8kg Domestic Cylinder" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description <span className="ml-2 text-xs font-normal text-gray-400">Optional</span></label>
                  <textarea name="description" value={form.description} onChange={handleChange} placeholder="Type product description here..." rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none" />
                </div>
                {/* Capacity – now a select based on category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Capacity (kg) <span className="text-red-500">*</span></label>
                  <select
                    name="capacityKg"
                    value={form.capacityKg}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    disabled={!form.category}
                  >
                    <option value="">Select capacity</option>
                    {form.category &&
                      capacityOptions[form.category].map((cap) => (
                        <option key={cap} value={cap}>{cap} kg</option>
                      ))
                    }
                  </select>
                  <p className="text-xs text-gray-400 mt-1">
                    {form.category
                      ? `Available sizes for ${form.category} cylinders`
                      : "Choose a category first"}
                  </p>
                </div>
              </div>
            </div>

            {/* Media (unchanged) */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">Media</h2>
              <p className="text-xs text-gray-400 mb-4">You can upload multiple product images (stored on Cloudinary)</p>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                {imagePreviews.length > 0 && (
                  <div className="flex flex-wrap gap-3 mb-4">
                    {imagePreviews.map((img, index) => (
                      <div key={img.id} className="relative w-24 h-24">
                        <img src={img.src} alt="Preview" className="w-24 h-24 object-cover rounded-lg border border-gray-200" />
                        <button onClick={() => removeImage(img.id, index)} className="absolute -top-2 -right-2 p-0.5 bg-red-500 text-white rounded-full hover:bg-red-600">
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="text-center">
                  <Upload className="mx-auto text-gray-400 mb-2" size={36} />
                  <p className="text-gray-500 mb-2 text-sm">Drag and drop images here, or click to add</p>
                  <label className="inline-block">
                    <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
                    <span className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg cursor-pointer hover:bg-orange-50 transition-colors inline-block text-sm">Add Images</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Pricing – updated fields and currencies */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">Pricing</h2>
              <p className="text-xs text-gray-400 mb-4">
                Set prices per transaction type. All pricing fields are required.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "Cylinder Price", name: "cylinderPrice", hint: "Full cylinder purchase" },
                  { label: "Delivery Charges", name: "deliveryCharges", hint: "Delivery fee per order" },
                  { label: "Exchange Price", name: "exchangePrice", hint: "Empty-for-full swap" },
                ].map(({ label, name, hint }) => (
                  <div key={name}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {label} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">PKR</span>
                      <input
                        name={name}
                        value={form[name]}
                        onChange={handleChange}
                        type="number"
                        placeholder="0.00"
                        min="0"
                        className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{hint}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inventory (unchanged) */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">Inventory</h2>
              <p className="text-xs text-gray-400 mb-4">LPG tracks <strong className="text-gray-600">full</strong> and <strong className="text-gray-600">empty</strong> cylinders separately.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SKU <span className="text-red-500">*</span></label>
                  <input name="sku" value={form.sku} onChange={handleChange} type="text" placeholder="e.g. DOM-11KG-001" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 uppercase" />
                  <p className="text-xs text-gray-400 mt-1">Must be unique. Auto-uppercased.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Low Stock Threshold</label>
                  <input name="lowStockThreshold" value={form.lowStockThreshold} onChange={handleChange} type="number" placeholder="10" min="0" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  <p className="text-xs text-gray-400 mt-1">Alert fires when full stock drops below this</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Cylinders in Stock</label>
                  <input name="stockFull" value={form.stockFull} onChange={handleChange} type="number" placeholder="0" min="0" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  <p className="text-xs text-gray-400 mt-1">Filled &amp; ready to sell / deliver</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Empty Cylinders in Stock</label>
                  <input name="stockEmpty" value={form.stockEmpty} onChange={handleChange} type="number" placeholder="0" min="0" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  <p className="text-xs text-gray-400 mt-1">Customer returns awaiting refill</p>
                </div>
              </div>
            </div>

            {/* Features – removed Subscription toggle */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">Features</h2>
              <p className="text-xs text-gray-400 mb-4">Control which transaction types are available for this product</p>
              <div className="space-y-3">
                {[
                  { label: "Allow Refill", hint: "Customers can order a gas refill for this cylinder", name: "allowRefill" },
                  { label: "Allow Exchange", hint: "Customers can swap an empty cylinder for a full one", name: "allowExchange" },
                ].map(({ label, hint, name }) => (
                  <div key={name} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-700">{label}</p>
                      <p className="text-xs text-gray-400">{hint}</p>
                    </div>
                    <Toggle name={name} />
                  </div>
                ))}
              </div>
            </div>

            {/* Marketing Flags (unchanged) */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">Marketing Flags</h2>
              <p className="text-xs text-gray-400 mb-4">Highlight this product across storefronts and listings</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: "⭐ Featured", hint: "Show in the featured products section", name: "isFeatured" },
                  { label: "🔥 Best Seller", hint: "Mark as a top-selling product", name: "isBestSeller" },
                  { label: "🆕 New Arrival", hint: "Show in the new arrivals section", name: "isNewArrival" },
                  { label: "♨️ Hot", hint: "Highlight as a currently trending product", name: "isHot" },
                ].map(({ label, hint, name }) => (
                  <div key={name} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-gray-700">{label}</p>
                      <p className="text-xs text-gray-400">{hint}</p>
                    </div>
                    <Toggle name={name} />
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Category (updated options) */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Category</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Category <span className="text-red-500">*</span></label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Select a category</option>
                  <option value="Domestic">Domestic</option>
                  <option value="Commercial">Commercial</option>
                  {/* Industrial removed */}
                </select>
                <p className="text-xs text-gray-400 mt-1">Category + Capacity must be a unique combination</p>
              </div>
            </div>

            {/* Status (unchanged) */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Status</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Product Status</label>
                  <select name="status" value={form.status} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option value="Available">Available</option>
                    <option value="Out of Stock">Out of Stock</option>
                    <option value="Discontinued">Discontinued</option>
                  </select>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Active (isActive)</p>
                    <p className="text-xs text-gray-400">Visible to customers</p>
                  </div>
                  <Toggle name="isActive" />
                </div>
              </div>
            </div>

            {/* Required Fields notice (updated) */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-orange-700 mb-2">Required Fields</h3>
              <ul className="text-xs text-orange-600 space-y-1">
                <li>✓ Product Name</li>
                <li>✓ Category</li>
                <li>✓ Capacity (kg)</li>
                <li>✓ Cylinder Price</li>
                <li>✓ Delivery Charges</li>
                <li>✓ Exchange Price</li>
                <li>✓ SKU</li>
              </ul>
              <p className="text-xs text-orange-500 mt-2">All other fields are optional and can be updated later.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddProduct