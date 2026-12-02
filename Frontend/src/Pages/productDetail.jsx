import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDetails, getSimilarProducts } from "../API/productApi.js";
import { useAuth } from "../context/authContext.jsx";
import LoginModal from "../Components/Modals/LoginModal.jsx";
import { useCart } from "../context/cartContext.jsx";
import { Helmet } from "react-helmet-async";
// --- ICONS (unchanged) ---
function HeartIcon({ filled }) {
  return (
    

    <svg
      className={`w-5 h-5 transition-all duration-300 ${
        filled ? "text-red-500 fill-red-500 scale-110" : "text-gray-400"
      }`}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      fill={filled ? "currentColor" : "none"}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
  );
}

const PageSkeleton = () => (
  <div className="min-h-screen bg-[#fafaf8] animate-pulse">
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-14">
        <div className="md:w-1/2 h-[480px] bg-gray-200 rounded-3xl" />
        <div className="md:w-1/2 space-y-5 pt-4">
          <div className="h-6 bg-gray-200 rounded-full w-1/3" />
          <div className="h-10 bg-gray-200 rounded-full w-3/4" />
          <div className="h-4 bg-gray-200 rounded-full w-full" />
          <div className="h-4 bg-gray-200 rounded-full w-5/6" />
          <div className="h-12 bg-gray-200 rounded-2xl w-1/3 mt-4" />
          <div className="h-14 bg-gray-200 rounded-2xl mt-6" />
          <div className="h-14 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    </div>
  </div>
);

const SimilarCard = ({ product }) => {
  const navigate = useNavigate();
  const isUnavailable = product.status !== "Available" || product.stockFull === 0;

  return (
    <div
      onClick={() => !isUnavailable && navigate(`/products/${product._id}`)}
      className={`group relative bg-white rounded-2xl border border-gray-100 p-4 flex flex-col gap-3 transition-all duration-300
        ${isUnavailable ? "opacity-50 cursor-not-allowed" : "hover:shadow-xl hover:shadow-orange-100 hover:-translate-y-1 cursor-pointer"}`}
    >
      {product.isNewArrival && (
        <span className="absolute top-3 left-3 bg-[#ff7a21] text-white text-[9px] font-black px-2 py-0.5 rounded-full tracking-wider uppercase z-10">
          New
        </span>
      )}
      <button className="absolute top-3 right-3 text-gray-300 hover:text-red-400 transition-colors z-10">
        <HeartIcon filled={false} />
      </button>
      <div className="w-full h-40 rounded-xl bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full object-contain group-hover:scale-105 transition-transform duration-500 p-2"
          />
        ) : (
          <span className="text-5xl">🛢️</span>
        )}
      </div>
      <div>
        <p className="text-xs text-gray-400 font-medium">{product.category} · {product.capacityKg}kg</p>
        <h4 className="text-sm font-bold text-gray-800 mt-0.5 line-clamp-2 leading-snug">{product.name}</h4>
      </div>
      <div className="flex items-center justify-between mt-auto">
        <div>
          <p className="text-base font-black text-gray-900">Rs {product.cylinderPrice?.toLocaleString()}</p>
          <p className="text-[10px] text-gray-400 line-through">Rs {(product.cylinderPrice + 350)?.toLocaleString()}</p>
        </div>
        <button
          className={`w-8 h-8 rounded-full flex items-center justify-center text-white transition-all duration-200
            ${isUnavailable ? "bg-gray-300" : "bg-[#ff7a21] group-hover:bg-orange-600 shadow-lg shadow-orange-200"}`}
        >
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, isAuthenticated } = useAuth();
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [similarLoading, setSimilarLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wished, setWished] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();

  const [orderType, setOrderType] = useState("purchase");

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        setImageLoaded(false);
        const result = await getDetails(id);
        if (!result?.success || !result?.data)
          throw new Error(result?.message || "Product not found");
        setProduct(result.data);
        setSelectedImage(0);

        setSimilarLoading(true);
        const sim = await getSimilarProducts(result.data.category, id);
        if (sim?.success && Array.isArray(sim.data)) setSimilar(sim.data);
      } catch (err) {
        setError(typeof err === "string" ? err : err.message || "Something went wrong");
      } finally {
        setLoading(false);
        setSimilarLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const basePrice =
    orderType === "exchange" && product?.exchangePrice != null
      ? product.exchangePrice
      : product?.cylinderPrice ?? 0;

  const isOutOfStock = product?.status === "Out of Stock" || product?.stockFull === 0;
  const isDiscontinued = product?.status === "Discontinued";
  const unavailable = isOutOfStock || isDiscontinued;

  const handleAddToCart = async () => {
    if (!product) return;
    await addToCart(product, quantity, orderType);
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (!currentUser) {
      setLoginModalOpen(true);
      return;
    }
    navigate("/checkout", {
      state: {
        productId: product._id,
        name: product.name,
        orderType: orderType,
        quantity: quantity,
        basePrice: basePrice,
        capacityKg: product.capacityKg ?? 0,
        deliveryCharges: product.deliveryCharges ?? 0,
      },
    });
  };

  if (loading) return <PageSkeleton />;
  if (error)
    return (
      <div className="min-h-screen bg-[#fafaf8] flex flex-col items-center justify-center gap-4">
        <span className="text-5xl">😕</span>
        <p className="text-gray-600 font-semibold">{error}</p>
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 bg-[#ff7a21] text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors"
        >
          ← Go Back
        </button>
      </div>
    );
  if (!product) return null;

  return (
    <>
    <Helmet>
      <title>{product.name} - MSB Energy</title>
      <meta name="description" content={product.description || "Explore detailed information about our products, including pricing, specifications, and customer reviews on MSB Energy."} />
    </Helmet>
    <div className="min-h-screen bg-[#fafaf8] font-sans">
      {/* BREADCRUMB */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center gap-2 text-sm">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-[#ff7a21] transition-colors font-medium flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back
          </button>
          <span className="text-gray-200">/</span>
          <span className="text-gray-400">{product.category}</span>
          <span className="text-gray-200">/</span>
          <span className="text-gray-700 font-semibold truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-14 items-start">
          {/* LEFT — IMAGE GALLERY */}
          <div className="lg:w-[48%] flex flex-col gap-5">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-50 via-white to-orange-50 aspect-square flex items-center justify-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              {unavailable && (
                <div className="absolute inset-0 bg-white/70 z-10 flex items-center justify-center">
                  <span className="bg-gray-800 text-white text-sm font-bold px-5 py-2 rounded-full">
                    {isDiscontinued ? "Discontinued" : "Out of Stock"}
                  </span>
                </div>
              )}
              <div className="absolute inset-6 rounded-full border border-orange-100/60 pointer-events-none" />
              <img
                src={product.images?.[selectedImage] || "/placeholder.png"}
                alt={product.name}
                onLoad={() => setImageLoaded(true)}
                className={`h-4/5 w-4/5 object-contain transition-all duration-700 hover:scale-105 ${
                  imageLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
              />
              <button
                onClick={() => setWished((w) => !w)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-all duration-200 hover:scale-110"
              >
                <HeartIcon filled={wished} />
              </button>
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {product.isNewArrival && (
                  <span className="bg-[#ff7a21] text-white text-[10px] font-black px-2.5 py-1 rounded-full tracking-wider">
                    NEW
                  </span>
                )}
                {product.isBestSeller && (
                  <span className="bg-yellow-400 text-white text-[10px] font-black px-2.5 py-1 rounded-full tracking-wider">
                    BEST SELLER
                  </span>
                )}
                {product.isHot && (
                  <span className="bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full tracking-wider">
                    🔥 HOT
                  </span>
                )}
                {product.isFeatured && (
                  <span className="bg-purple-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full tracking-wider">
                    FEATURED
                  </span>
                )}
              </div>
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedImage(i);
                      setImageLoaded(false);
                    }}
                    className={`shrink-0 w-[72px] h-[72px] rounded-2xl border-2 overflow-hidden transition-all duration-200 bg-white ${
                      selectedImage === i
                        ? "border-[#ff7a21] shadow-md shadow-orange-100 scale-105"
                        : "border-gray-100 hover:border-orange-200"
                    }`}
                  >
                    <img src={img} className="w-full h-full object-contain p-1" alt={`thumb-${i}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — PRODUCT INFO */}
          <div className="lg:w-[52%] flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    unavailable
                      ? "bg-gray-100 text-gray-500"
                      : "bg-orange-50 text-[#ff7a21]"
                  }`}
                >
                  {product.status}
                </span>
                <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-gray-100 text-gray-500 uppercase tracking-widest">
                  {product.sku}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight tracking-tight">
                {product.name}
              </h1>
              <p className="text-sm text-gray-500 mt-1.5 font-medium">
                {product.category} · {product.capacityKg} kg capacity
              </p>
            </div>

            <div className="flex items-end gap-3">
              <span className="text-4xl font-black text-[#ff7a21] tracking-tight">
                Rs {basePrice?.toLocaleString()}
              </span>
            </div>

            {/* Pricing cards */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 grid grid-cols-2 gap-3 shadow-sm">
              {[
                { label: "Cylinder Price", value: product.cylinderPrice, always: true },
                { label: "Delivery Charges", value: product.deliveryCharges || 0, show: true },
                { label: "Exchange Price", value: product.exchangePrice, show: product.allowExchange },
              ]
                .filter((i) => i.always || i.show)
                .map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-0.5">
                      {label}
                    </p>
                    <p className="text-base font-black text-gray-800">
                      Rs {value?.toLocaleString()}
                    </p>
                  </div>
                ))}
            </div>

            {/* Order type radio buttons – single column, no tags */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-700">Choose Order Type</label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:border-orange-300 cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="orderType"
                    value="purchase"
                    checked={orderType === "purchase"}
                    onChange={() => setOrderType("purchase")}
                    className="text-[#ff7a21] focus:ring-[#ff7a21]"
                  />
                  <span className="text-sm font-medium text-gray-700">New Purchase</span>
                </label>
                {product.allowExchange && (
                  <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:border-orange-300 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="orderType"
                      value="exchange"
                      checked={orderType === "exchange"}
                      onChange={() => setOrderType("exchange")}
                      className="text-[#ff7a21] focus:ring-[#ff7a21]"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Exchange (Swap empty cylinder)
                    </span>
                  </label>
                )}
              </div>
              {!product.allowExchange && orderType === "exchange" && (
                <p className="text-xs text-red-500">Exchange is not available for this product.</p>
              )}
            </div>

            <div className="h-px bg-gray-100" />

            {/* Quantity + Actions */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-100 rounded-2xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-11 text-xl font-bold text-gray-500 hover:bg-gray-50 transition-colors flex items-center justify-center"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-black text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    disabled={unavailable}
                    className="w-11 h-11 text-xl font-bold text-gray-500 hover:bg-gray-50 transition-colors flex items-center justify-center disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
                <p className="text-xs text-gray-400">
                  {product.stockFull > 0 ? (
                    <span className="text-green-500 font-semibold">{product.stockFull} in stock</span>
                  ) : (
                    <span className="text-red-400 font-semibold">Out of stock</span>
                  )}
                </p>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={unavailable}
                className="w-full bg-[#ff7a21] text-white font-black rounded-2xl py-4 text-base shadow-xl shadow-orange-200 hover:bg-orange-600 active:scale-[0.98] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {unavailable
                  ? isDiscontinued
                    ? "Discontinued"
                    : "Out of Stock"
                  : "Add to Cart"}
              </button>

              <button
                type="button"
                disabled={unavailable || checkoutLoading}
                onClick={handleBuyNow}
                className="w-full border-2 border-[#ff7a21] text-[#ff7a21] font-black rounded-2xl py-4 text-base hover:bg-orange-50 active:scale-[0.98] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {checkoutLoading ? "Loading..." : "Buy Now"}
              </button>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="mt-16">
          <div className="flex gap-1 border-b border-gray-100 mb-8">
            {["description", "details"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-bold capitalize transition-all duration-200 border-b-2 -mb-px ${
                  activeTab === tab
                    ? "border-[#ff7a21] text-[#ff7a21]"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          {activeTab === "description" && (
            <div className="max-w-2xl">
              <p className="text-gray-600 leading-relaxed text-[15px]">
                {product.description || "No description provided."}
              </p>
            </div>
          )}
          {activeTab === "details" && (
            <div className="max-w-2xl grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: "Category", value: product.category },
                { label: "Capacity", value: `${product.capacityKg} kg` },
                { label: "SKU", value: product.sku },
                { label: "Status", value: product.status },
                { label: "Full Stock", value: product.stockFull },
                { label: "Empty Stock", value: product.stockEmpty },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow transition-shadow"
                >
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
                    {label}
                  </p>
                  <p className="text-sm font-bold text-gray-800">{value ?? "—"}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SIMILAR PRODUCTS */}
        {(similarLoading || similar.length > 0) && (
          <div className="mt-20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-gray-900">
                <span className="text-[#ff7a21]">Similar</span> Products
              </h2>
              <button
                onClick={() => navigate("/products")}
                className="text-sm text-[#ff7a21] font-bold hover:underline"
              >
                View All →
              </button>
            </div>
            {similarLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl h-64 animate-pulse border border-gray-100"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {similar.map((p) => (
                  <SimilarCard key={p._id} product={p} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* LOGIN MODAL */}
      {isLoginModalOpen && (
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          checkoutData={{
            productId: product._id,
            name: product.name,
            price: basePrice,
            orderType: orderType,
            quantity: quantity,
          }}
        />
      )}
    </div>
    </>
  );
}