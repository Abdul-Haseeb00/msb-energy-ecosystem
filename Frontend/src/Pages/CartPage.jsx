import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/cartContext";
import { useAuth } from "../context/authContext";
import LoginModal from "../Components/Modals/LoginModal";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { Helmet } from "react-helmet-async";

// Helper: check premium status (same as CheckoutPage)
const checkIsPremium = (user) => {
  if (!user) return false;
  return (
    user?.subscription?.isActive === true ||
    user?.subscription?.status === "active" ||
    user?.isPremium === true ||
    user?.plan === "premium" ||
    user?.membership === "premium"
  );
};

// Helper: discount per kg based on capacity
const getDiscountPerKg = (capacityKg) => {
  if (!capacityKg) return 0;
  const cap = Number(capacityKg);
  if (cap === 6) return 0.5;
  if (cap === 11.8 || cap === 15 || cap === 45) return 1;
  return 0;
};

export default function CartPage() {
  const { cartItems, loading, updateQuantity, removeItem, loadCart } = useCart();
  const { currentUser, isAuthenticated } = useAuth();
  const [processing, setProcessing] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
  }, []);

  // Premium check
  const isPremium = isAuthenticated && checkIsPremium(currentUser);

  // Compute adjusted items and totals
  const adjustedItems = cartItems.map((item) => {
    const discountPerKg = isPremium ? getDiscountPerKg(item.capacityKg) : 0;
    const discountAmount = discountPerKg * (item.capacityKg || 0);
    const discountedPrice = Math.max(0, item.price - discountAmount);
    return {
      ...item,
      discountedPrice,
      discountAmount,
    };
  });

  const subtotal = adjustedItems.reduce((sum, item) => sum + item.discountedPrice * item.quantity, 0);
  const deliveryCharge = isPremium ? 0 : 250; // flat delivery for non‑subscribers
  const grandTotal = subtotal + deliveryCharge;

  const handleUpdateQuantity = async (itemId, newQty) => {
    if (newQty < 1) return;
    setProcessing(true);
    await updateQuantity(itemId, newQty);
    setProcessing(false);
  };

  const handleRemoveItem = async (itemId) => {
    if (window.confirm("Remove this item from cart?")) {
      setProcessing(true);
      await removeItem(itemId);
      setProcessing(false);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    if (!isAuthenticated) {
      setLoginModalOpen(true);
      return;
    }

    // Pass adjusted data to checkout
    navigate("/checkout", {
      state: {
        fromCart: true,
        cartItems: adjustedItems.map((item) => ({
          productId: item.productId,
          name: item.name,
          quantity: item.quantity,
          price: item.discountedPrice, // already discounted
          orderType: item.orderType || "purchase",
          image: item.image,
          capacityKg: item.capacityKg,
        })),
        subtotal,
        deliveryCharge,
        grandTotal,
      },
    });
  };

  // After login via modal, redirect to checkout
  const handleLoginSuccess = () => {
    setLoginModalOpen(false);
    // slight delay to let auth state update
    setTimeout(() => handleCheckout(), 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-white rounded-3xl shadow-sm p-12">
            <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <h2 className="text-2xl font-black text-gray-800 mb-3">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
            <Link
              to="/product"
              className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition"
            >
              <ArrowLeft size={18} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
    <Helmet>
      <title>MSB Energy - Shopping Cart</title>
      <meta name="description" content={`You have ${cartItems.length} item(s) in your cart. Review your order and proceed to checkout.`} />
    </Helmet>
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-800">Shopping Cart</h1>
          <p className="text-gray-500 mt-1">{cartItems.length} item(s)</p>
          {isPremium && (
            <p className="text-sm text-green-600 font-medium mt-1">🎉 Premium member – free delivery & discounts applied</p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {adjustedItems.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-sm p-4 flex flex-col sm:flex-row gap-4 items-center hover:shadow-md transition"
              >
                <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                  <img
                    src={item.image || "/placeholder.png"}
                    alt={item.name}
                    className="w-full h-full object-contain p-2"
                  />
                </div>

                <div className="flex-1 space-y-1 text-center sm:text-left">
                  <h3 className="font-bold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">Type: {item.orderType || "purchase"}</p>
                  {/* Show original and discounted price if discount applied */}
                  {item.discountAmount > 0 ? (
                    <div className="flex items-center gap-2 justify-center sm:justify-start">
                      <span className="text-gray-400 line-through text-sm">
                        Rs {item.price.toLocaleString()}
                      </span>
                      <span className="text-orange-600 font-bold">
                        Rs {item.discountedPrice.toLocaleString()}
                      </span>
                      <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-semibold">
                        -Rs {item.discountAmount.toLocaleString()}
                      </span>
                    </div>
                  ) : (
                    <p className="text-orange-600 font-bold">Rs {item.price.toLocaleString()}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                    disabled={processing}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-orange-50 disabled:opacity-50"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-10 text-center font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                    disabled={processing}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-orange-50 disabled:opacity-50"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="w-28 text-center sm:text-right">
                  <p className="font-bold text-gray-800">
                    Rs {(item.discountedPrice * item.quantity).toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => handleRemoveItem(item._id)}
                  disabled={processing}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
            <Link
              to="/product"
              className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:underline mt-4"
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:w-96">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="text-xl font-black text-gray-800 mb-4">Order Summary</h2>
              <div className="space-y-3 border-b border-gray-100 pb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rs {subtotal.toLocaleString()}</span>
                </div>
                {isPremium ? (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Delivery</span>
                    <span>Free</span>
                  </div>
                ) : (
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery</span>
                    <span>Rs {deliveryCharge.toLocaleString()}</span>
                  </div>
                )}
                {/* GST removed */}
              </div>
              <div className="flex justify-between text-lg font-black text-gray-800 py-4">
                <span>Total</span>
                <span className="text-orange-600">Rs {grandTotal.toLocaleString()}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={processing || cartItems.length === 0}
                className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Proceed to Checkout
              </button>
              <p className="text-xs text-gray-400 text-center mt-4">
                {isPremium
                  ? "Premium member benefits applied"
                  : "Login for free delivery & discounts"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {loginModalOpen && (
        <LoginModal
          isOpen={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
    </>
  );
}