import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/authContext";
import { useCart } from "../../context/cartContext";
import { fetchWishlist, removeFromWishlist } from "../../API/wishlistAPI";
import { Link } from "react-router-dom";
import { Trash2, ShoppingCart, X, Check } from "lucide-react";

/* ─── Delete Confirmation Modal ─── */
const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm, productName }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={18} />
        </button>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Remove item?</h3>
        <p className="text-sm text-gray-500 mb-4">
          Are you sure you want to remove <strong>{productName}</strong> from your
          wishlist?
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-semibold"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

const Wishlist = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { addToCart } = useCart();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState(null); // { id, name }

  useEffect(() => {
    if (isAuthenticated) loadWishlist();
  }, [isAuthenticated]);

  const loadWishlist = async () => {
    try {
      setLoading(true);
      const data = await fetchWishlist();
      setItems(data);
    } catch (err) {
      console.error("Wishlist load error:", err);
      setError("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveClick = (product) => {
    setDeleteTarget({ id: product._id, name: product.name || "this product" });
  };

  const confirmRemove = async () => {
    if (!deleteTarget) return;
    try {
      await removeFromWishlist(deleteTarget.id);
      setItems(items.filter((item) => item.productId._id !== deleteTarget.id));
    } catch (err) {
      alert("Failed to remove from wishlist");
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleAddToCart = async (product) => {
    try {
      await addToCart(product, 1, "purchase"); // default order type
      // Optionally show a toast or visual feedback
    } catch (err) {
      console.error("Add to cart failed", err);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-orange-500" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="text-center mt-10">
        Please log in to view your wishlist.
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16 text-red-500">
        <p>{error}</p>
        <button
          onClick={loadWishlist}
          className="mt-4 text-orange-500 underline"
        >
          Try again
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl text-gray-500">Your wishlist is empty</h2>
        <Link
          to="/products"
          className="text-orange-500 underline mt-2 inline-block"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <>      <Helmet>
        <title>My Wishlist - MSB Energy</title>
        <meta name="description" content="View and manage your wishlist on MSB Energy. See your saved products, add them to cart, or remove them from your wishlist." />
      </Helmet>
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">My Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map(({ productId }) => {
          // Safety: skip deleted products
          if (!productId) return null;

          return (
            <div
              key={productId._id}
              className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <Link
                to={`/product/${productId._id}`}
                className="relative block w-full h-52 overflow-hidden"
              >
                <div className="w-full h-full bg-gray-50">
                  {productId.images && productId.images.length > 0 ? (
                    <img
                      src={productId.images[0]}
                      alt={productId.name || "Product"}
                      className="h-full w-full object-contain hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs font-medium">
                      No Image
                    </div>
                  )}
                </div>
              </Link>

              {/* Content */}
              <div className="px-5 py-5 flex flex-col flex-1">
                <Link to={`/product/${productId._id}`} className="block mb-3">
                  <h3 className="text-gray-800 font-bold text-base line-clamp-1 hover:text-[#ff7a21] transition-colors">
                    {productId.name || "Unnamed Product"}
                  </h3>
                  {productId.description && (
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-snug">
                      {productId.description}
                    </p>
                  )}
                </Link>

                <div className="mt-auto flex items-center justify-between">
                  <span className="text-base font-black text-gray-900">
                    PKR {productId.cylinderPrice?.toLocaleString() || "0"}
                  </span>
                  {/* Remove button (replaces wishlist heart) */}
                  <button
                    onClick={() => handleRemoveClick({ _id: productId._id, name: productId.name })}
                    className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  onClick={() => handleAddToCart(productId)}
                  className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmRemove}
        productName={deleteTarget?.name}
      />
    </div>
    </>
  );
};

export default Wishlist;