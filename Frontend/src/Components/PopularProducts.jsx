import React, { useState, useContext, useEffect } from "react";
import { Heart, ArrowUpRight, ShoppingCart } from "lucide-react";
import { ProductContext } from "../context/productContext.jsx";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { useCart } from "../context/cartContext";
import { fetchWishlist, addToWishlist, removeFromWishlist } from "../API/wishlistApi";
import LoginModal from "../Components/Modals/LoginModal.jsx";   // ✅ import login modal

/* ── WishlistButton – now triggers login modal if guest ── */
const WishlistButton = ({ productId, isInitiallyInWishlist, onLoginRequired }) => {
  const { isAuthenticated } = useAuth();
  const [inWishlist, setInWishlist] = useState(isInitiallyInWishlist);
  const [loading, setLoading] = useState(false);

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      onLoginRequired?.();         // ✅ open login modal instead of alert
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
      className="text-gray-400 hover:text-red-500 transition-colors p-1"
      aria-label="Wishlist"
    >
      <Heart
        size={20}
        fill={inWishlist ? "#ef4444" : "none"}
        stroke={inWishlist ? "#ef4444" : "currentColor"}
        strokeWidth={1.5}
      />
    </button>
  );
};

/* ── ProductCard – receives onLoginRequired and passes to WishlistButton ── */
const ProductCard = ({ product, wishlistIds, onLoginRequired }) => {
  const [imgError, setImgError] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const isInWishlist = wishlistIds.includes(product._id);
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
    <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden transition-all duration-300 group flex flex-col">
      <Link to={`/product/${product._id}`} className="relative block w-full h-52 overflow-hidden">
        {product.badge && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-[#ff7a21] text-white text-[10px] font-bold px-3 py-1 rounded shadow-sm uppercase tracking-wide">
              {product.badge}
            </span>
          </div>
        )}
        <div className="w-full h-full bg-gray-50 group-hover:scale-105 transition-transform duration-500">
          {product.images && product.images.length > 0 && !imgError ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs font-medium">
              No Image
            </div>
          )}
        </div>
      </Link>

      <div className="px-5 py-5 flex flex-col flex-1">
        <Link to={`/product/${product._id}`} className="block mb-3">
          <h3 className="text-gray-800 font-bold text-base line-clamp-1 hover:text-[#ff7a21] transition-colors">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-snug">
              {product.description}
            </p>
          )}
        </Link>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-base font-black text-gray-900">
              Rs {product.cylinderPrice?.toLocaleString() || "0"}.00
            </span>
          </div>
          <div className="flex gap-2 items-center">
            <WishlistButton
              productId={product._id}
              isInitiallyInWishlist={isInWishlist}
              onLoginRequired={onLoginRequired}    // ✅ pass callback
            />
            <Link
              to={`/product/${product._id}`}
              className="w-9 h-9 rounded-full bg-[#ff7a21] hover:bg-[#e66a1a] flex items-center justify-center text-white transition-all active:scale-90 shadow-md shadow-orange-200"
            >
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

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

/* ── MostPopularProducts – manages login modal ── */
const MostPopularProducts = () => {
  const { products, loading } = useContext(ProductContext);
  const { isAuthenticated, user } = useAuth();
  const [wishlistIds, setWishlistIds] = useState([]);
  const [fetchingWishlist, setFetchingWishlist] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);   // ✅ modal state

  // Load wishlist IDs if user is authenticated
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

  // After login, refresh wishlist (called by LoginModal's onSuccess)
  const handleLoginSuccess = () => {
    setLoginModalOpen(false);
    // re-run loadWishlist indirectly by triggering effect (will run on next render)
    // We can force by calling loadWishlist, but easier to rely on auth state change.
    // Since isAuthenticated changes when login success, useEffect will re-run automatically.
  };

  if (loading || fetchingWishlist) {
    return <div className="py-20 text-center font-bold">Loading cylinders...</div>;
  }

  return (
    <section className="bg-white py-16 px-6">
      <div className="text-center mb-14">
        <h2 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">
          Most Popular Products
        </h2>
        <div className="flex justify-center mb-4">
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-green-400 rounded-full" />
        </div>
        <p className="text-gray-500 text-sm font-medium">
          Purchase Your CYLINDER Now And Safe Your Home.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            wishlistIds={wishlistIds}
            onLoginRequired={() => setLoginModalOpen(true)}   // ✅ triggers modal
          />
        ))}
      </div>

      {/* Login Modal – shown when guest clicks wishlist */}
      {loginModalOpen && (
        <LoginModal
          isOpen={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </section>
  );
};

export default MostPopularProducts;