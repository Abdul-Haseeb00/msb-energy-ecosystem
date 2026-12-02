import React, { useState, useContext, useEffect } from "react";
import { Heart, ArrowUpRight, ShoppingCart } from "lucide-react";
import { ProductContext } from '../context/productContext.jsx';
import { useAuth } from '../context/authContext';
import { useCart } from '../context/cartContext';
import { fetchWishlist, addToWishlist, removeFromWishlist } from '../API/wishlistAPI.js';
import { Link } from "react-router-dom";
import LoginModal from "../Components/Modals/LoginModal.jsx"; // ✅ import login modal

const filters = ["Cylinder", "Small Cylinder", "Large Cylinder"];

/* ── WishlistButton – now triggers login modal if guest ── */
const WishlistButton = ({ productId, isInitiallyInWishlist, onLoginRequired }) => {
  const { isAuthenticated } = useAuth();
  const [inWishlist, setInWishlist] = useState(isInitiallyInWishlist);
  const [loading, setLoading] = useState(false);

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      onLoginRequired?.(); // ✅ open login modal instead of alert
      return;
    }

    setLoading(true);
    try {
      if (inWishlist) {
        await removeFromWishlist(productId);
        setInWishlist(false);
      } else {
        await addToWishlist(productId);
        setInWishlist(true);
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Action failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className="absolute top-3 right-3 z-10 transition-colors"
      aria-label="Wishlist"
    >
      <Heart
        size={18}
        fill={inWishlist ? "#ef4444" : "none"}
        stroke={inWishlist ? "#ef4444" : "#9ca3af"}
        strokeWidth={1.5}
      />
    </button>
  );
};

// ProductCard – now with description + Add to Cart + receives onLoginRequired
const ProductCard = ({ product, isInWishlist, onLoginRequired }) => {
  const [addingToCart, setAddingToCart] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product) return;
    setAddingToCart(true);
    try {
      await addToCart(product, 1, 'purchase');
    } catch (err) {
      console.error("Add to cart failed", err);
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group transition-all duration-300 hover:shadow-md flex flex-col">
      {/* Image – full width, clipped by card’s rounded corners */}
      <Link
        to={`/product/${product._id}`}
        className="relative block w-full h-52 overflow-hidden"
      >
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-[#ff7a21] text-white text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wide">
            {product.badge}
          </span>
        )}

        <WishlistButton
          productId={product._id}
          isInitiallyInWishlist={isInWishlist}
          onLoginRequired={onLoginRequired} // ✅ pass callback
        />

        <div className="w-full h-full bg-gray-50">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center text-gray-300 text-[10px] uppercase font-bold">
              Image Pending
            </span>
          )}
        </div>
      </Link>

      {/* Product info */}
      <div className="px-4 py-4 flex flex-col flex-1">
        <Link to={`/product/${product._id}`} className="block mb-3">
          <h3 className="text-gray-800 font-semibold text-sm line-clamp-1 hover:text-[#ff7a21] transition-colors">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-snug">
              {product.description}
            </p>
          )}
        </Link>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-sm font-bold text-gray-900">
            Rs {product.cylinderPrice?.toLocaleString() || "0"}.00
          </span>

          <Link
            to={`/product/${product._id}`}
            className="w-8 h-8 rounded-full bg-[#ff7a21] hover:bg-[#e66a1a] flex items-center justify-center text-white transition-all active:scale-90 shadow-md shadow-orange-200"
          >
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Add to Cart button */}
        <button
          onClick={handleAddToCart}
          disabled={addingToCart}
          className="mt-3 w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 disabled:cursor-not-allowed text-white font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
        >
          <ShoppingCart size={16} />
          {addingToCart ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

// MoreProducts – now manages login modal
const MoreProducts = () => {
  const [activeFilter, setActiveFilter] = useState("Cylinder");
  const { products, loading } = useContext(ProductContext);
  const { isAuthenticated, user } = useAuth();
  const [wishlistIds, setWishlistIds] = useState([]);
  const [fetchingWishlist, setFetchingWishlist] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false); // ✅ modal state

  useEffect(() => {
    const loadWishlist = async () => {
      if (!isAuthenticated) {
        setWishlistIds([]);
        return;
      }
      setFetchingWishlist(true);
      try {
        const items = await fetchWishlist();
        const ids = items.map(item => item.productId?._id).filter(Boolean);
        setWishlistIds(ids);
      } catch (err) {
        console.error("Failed to load wishlist", err);
      } finally {
        setFetchingWishlist(false);
      }
    };
    loadWishlist();
  }, [isAuthenticated, user]);

  const safeProducts = products || [];
  const filtered = activeFilter === "Cylinder"
    ? safeProducts
    : safeProducts.filter((p) => p.category === activeFilter);

  if (loading || fetchingWishlist) {
    return <div className="py-20 text-center font-bold text-gray-500">Loading More Products...</div>;
  }

  return (
    <section
      className="bg-white py-14 px-6"
      style={{ fontFamily: "'DM Sans', 'Inter', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight flex items-center justify-center gap-3">
          <span className="text-gray-300 font-light">—</span>
          More Product
          <span className="text-gray-300 font-light">—</span>
        </h2>
      </div>

      <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
              activeFilter === f
                ? "bg-[#ff7a21] text-white border-[#ff7a21] shadow-md shadow-orange-200"
                : "bg-white text-gray-700 border-gray-300 hover:border-[#ff7a21] hover:text-[#ff7a21]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <ProductCard
              key={item._id}
              product={item}
              isInWishlist={wishlistIds.includes(item._id)}
              onLoginRequired={() => setLoginModalOpen(true)} // ✅ triggers modal
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-400 py-10">
            No products found in this category.
          </div>
        )}
      </div>

      {/* Login Modal – shown when guest clicks wishlist */}
      {loginModalOpen && (
        <LoginModal
          isOpen={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          onLoginSuccess={() => {
            setLoginModalOpen(false);
            // wishlist will auto-refresh because isAuthenticated changes
          }}
        />
      )}
    </section>
  );
};

export default MoreProducts;