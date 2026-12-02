import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SmartLink } from "./SmartLink";
import { useAuth } from "../context/authContext.jsx";
import { useCart } from "../context/cartContext.jsx";
import toast from "react-hot-toast";
import econLogo from "../assets/Logo.png";
import SubscriptionModal from "./Modals/SubscriptionModal.jsx";
import SubscriptionDetailsModal from "../Components/Modals/SubscriptionDetail.jsx";
import { createCheckoutSession } from "../API/subscriptionApi.js";
import {
  UserRoundPlus,
  ShoppingBag,
  User,
  FilePen,
  ShoppingCart,
  Wallet,
  Shield,
  HeadphonesIcon,
  Heart,
  Bell,
  LogOut,
  Crown,
  ChevronDown,
} from "lucide-react";
import { fetchUnreadCount } from "../API/notificationApi";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/product" },
  { label: "About", to: "/about" },
  { label: "Location", to: "/location" },
  { label: "Contact", to: "/contact" },
];

const dropdownSections = [
  {
    items: [
      { icon: User, label: "Profile", to: "/profile" },
      { icon: FilePen, label: "Edit Profile", to: "/profile/edit" },
    ],
  },
  {
    items: [
      { icon: ShoppingCart, label: "My Orders", to: "/orders" },
      { icon: Heart, label: "Wishlist", to: "/wishlist" },
      { icon: Bell, label: "Notifications", to: "/notifications" },
    ],
  },
  {
    items: [
      { icon: Crown, label: "Upgrade Plan", to: "/upgrade", isModal: true },
    ],
  },
  {
    items: [
      { icon: Shield, label: "Security", to: "/security" },
      { icon: HeadphonesIcon, label: "Help Center", to: "/contact" },
    ],
  },
];

export default function Header({ onRegisterClick }) {
  const location = useLocation();
  const { currentUser, logout, isAuthenticated } = useAuth();
  const { cartItems } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  const [showSubscription, setShowSubscription] = useState(false);
  const [showMyPlan, setShowMyPlan] = useState(false);
  const [subLoading, setSubLoading] = useState(false);

  const itemCount =
    cartItems?.reduce((total, item) => total + (item.quantity || 0), 0) || 0;
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      setUnreadCount(0);
      return;
    }
    const getCount = async () => {
      try {
        const { count } = await fetchUnreadCount();
        setUnreadCount(count);
      } catch (err) {
        console.error("Failed to fetch unread count", err);
      }
    };
    getCount();
  }, [isAuthenticated]);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => { setMenuOpen(false) }, [location.pathname]);

  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  const handleLogout = async () => {
    await logout();
    setDropOpen(false);
  };

  const getUserInitial = () => {
    if (!currentUser) return "?";
    if (currentUser.name?.trim()) return currentUser.name.charAt(0).toUpperCase();
    if (currentUser.email?.trim()) return currentUser.email.charAt(0).toUpperCase();
    return "?";
  };

  const handleUpgradeClick = () => {
    setDropOpen(false);
    setMenuOpen(false);
    setShowSubscription(true);
  };

  const handleMyPlanClick = () => {
    setDropOpen(false);
    setMenuOpen(false);
    setShowMyPlan(true);
  };

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      setShowSubscription(false);
      onRegisterClick?.();
      toast.error("Please login to subscribe", { duration: 3000 });
      return;
    }
    setSubLoading(true);
    const toastId = toast.loading("Redirecting to secure checkout...");
    try {
      const checkoutUrl = await createCheckoutSession();
      toast.dismiss(toastId);
      window.location.href = checkoutUrl;
    } catch (err) {
      toast.dismiss(toastId);
      const msg = err?.response?.data?.message || "Failed to start checkout.";
      toast.error(msg, { duration: 4000 });
      setSubLoading(false);
    }
  };

  const isPremium = currentUser?.isSubscribed === true;

  const renderDropdownItem = (item) => {
    const isNotification = item.label === "Notifications";

    if (item.isModal) {
      if (isPremium) {
        return (
          <button
            key="my-plan"
            onClick={handleMyPlanClick}
            className="w-full flex items-center gap-3.5 px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors group"
          >
            <span className="w-9 h-9 rounded-xl bg-gray-50 group-hover:bg-orange-100 border border-gray-100 group-hover:border-orange-200 flex items-center justify-center transition-colors flex-shrink-0">
              <Crown size={17} strokeWidth={1.7} className="text-orange-500" />
            </span>
            <span className="font-medium">My Plan</span>
          </button>
        );
      } else {
        return (
          <button
            key="upgrade-plan"
            onClick={handleUpgradeClick}
            className="w-full flex items-center gap-3.5 px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors group"
          >
            <span className="w-9 h-9 rounded-xl bg-gray-50 group-hover:bg-orange-100 border border-gray-100 group-hover:border-orange-200 flex items-center justify-center transition-colors flex-shrink-0">
              <Crown size={17} strokeWidth={1.7} className="text-gray-500 group-hover:text-orange-500" />
            </span>
            <span className="font-medium">Upgrade Plan</span>
          </button>
        );
      }
    }

    return (
      <SmartLink
        key={item.to}
        to={item.to}
        onClick={() => setDropOpen(false)}
        className="flex items-center justify-between gap-3.5 px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors group"
      >
        <div className="flex items-center gap-3.5">
          <span className="w-9 h-9 rounded-xl bg-gray-50 group-hover:bg-orange-100 border border-gray-100 group-hover:border-orange-200 flex items-center justify-center transition-colors flex-shrink-0">
            <item.icon size={17} strokeWidth={1.7} className="text-gray-500 group-hover:text-orange-500" />
          </span>
          <span className="font-medium">{item.label}</span>
        </div>
        {isNotification && unreadCount > 0 && (
          <span className="bg-orange-500 text-white text-[10px] font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5 shadow-sm">
            {unreadCount}
          </span>
        )}
      </SmartLink>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1280px] mx-auto px-6 h-[70px] flex items-center justify-between">

          {/* Logo */}
          <SmartLink to="/" className="flex items-center flex-shrink-0">
            <img src={econLogo} alt="ECON LPG" className="h-11 w-auto object-contain" />
          </SmartLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, to }) => (
              <SmartLink
                key={to}
                to={to}
                className={`px-4 py-2 text-[14px] font-bold tracking-widest uppercase transition-colors duration-200
                  ${isActive(to) ? "text-[#f97316]" : "text-gray-800 hover:text-[#f97316]"}`}
              >
                {label}
              </SmartLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Cart */}
            <SmartLink
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-[#f97316] transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={22} strokeWidth={1.8} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#f97316] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </SmartLink>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="relative" ref={dropRef}>
                <button
                  onClick={() => setDropOpen((p) => !p)}
                  className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full border border-gray-200 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
                >
                  {/* 🔥 Improved avatar – gradient, shadow, ring */}
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-md ring-2 ring-orange-100">
                    {getUserInitial()}
                  </div>
                  <span className="text-sm font-semibold text-gray-800 max-w-[100px] truncate">
                    {currentUser?.name || currentUser?.email?.split("@")[0] || "User"}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`text-gray-500 transition-transform duration-200 ${dropOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {dropOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                    {/* ── Dropdown header with Premium badge ── */}
                    <div className="flex items-center gap-3 px-4 py-4 bg-gradient-to-r from-orange-50 to-white border-b border-gray-100">
                      {/* 🔥 Improved large avatar */}
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-base font-bold flex-shrink-0 shadow-md ring-2 ring-orange-100">
                        {getUserInitial()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">
                          {currentUser?.name || currentUser?.email?.split("@")[0] || "User"}
                        </p>
                        <p className="text-xs text-gray-400 truncate">{currentUser?.email}</p>
                        {isPremium && (
                          <span className="inline-block mt-1 text-[10px] font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                            Premium
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="py-1.5 max-h-[420px] overflow-y-auto">
                      {dropdownSections.map((section, sIdx) => (
                        <div key={sIdx}>
                          {sIdx > 0 && <div className="my-1 mx-4 border-t border-gray-100" />}
                          {section.items.map((item) => renderDropdownItem(item))}
                        </div>
                      ))}

                      <div className="mx-4 mt-1 mb-2 border-t border-gray-100" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3.5 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors group"
                      >
                        <span className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
                          <LogOut size={17} strokeWidth={1.7} className="text-red-400" />
                        </span>
                        <span className="font-medium">Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={onRegisterClick}
                className="flex items-center gap-2 bg-[#f97316] hover:bg-orange-600 active:scale-95 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-all duration-200"
              >
                <UserRoundPlus size={18} strokeWidth={2.5} />
                Register
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5"
            onClick={() => setMenuOpen((p) => !p)}
          >
            <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-[700px]" : "max-h-0"}`}>
          <nav className="flex flex-col border-t border-gray-100 px-6 py-3 gap-1 bg-white">
            {navLinks.map(({ label, to }) => (
              <SmartLink
                key={to}
                to={to}
                className={`px-3 py-2.5 text-sm font-bold uppercase tracking-wider rounded-lg transition-colors
                  ${isActive(to) ? "text-[#f97316] bg-orange-50" : "text-gray-700 hover:text-[#f97316] hover:bg-orange-50"}`}
              >
                {label}
              </SmartLink>
            ))}

            <SmartLink
              to="/cart"
              className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm font-bold uppercase tracking-wider rounded-lg text-gray-700 hover:text-[#f97316] hover:bg-orange-50"
              onClick={() => setMenuOpen(false)}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} />
                <span>Cart</span>
              </div>
              {itemCount > 0 && (
                <span className="bg-[#f97316] text-white text-xs font-bold rounded-full px-2 py-0.5 min-w-[20px] text-center">
                  {itemCount}
                </span>
              )}
            </SmartLink>

            {isAuthenticated ? (
              <>
                <div className="mt-2 pt-2 border-t border-gray-100 flex flex-col gap-0.5">
                  {isPremium && (
                    <div className="px-3 py-1 mb-1">
                      <span className="inline-block text-[10px] font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                        Premium Member
                      </span>
                    </div>
                  )}
                  {dropdownSections.flatMap((s) => s.items).map((item) => {
                    const isNotification = item.label === "Notifications";

                    if (item.isModal) {
                      if (isPremium) {
                        return (
                          <button
                            key="my-plan"
                            onClick={handleMyPlanClick}
                            className="flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors text-left"
                          >
                            <Crown size={16} strokeWidth={1.8} className="text-orange-500" />
                            My Plan
                          </button>
                        );
                      } else {
                        return (
                          <button
                            key="upgrade-plan"
                            onClick={handleUpgradeClick}
                            className="flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors text-left"
                          >
                            <Crown size={16} strokeWidth={1.8} />
                            Upgrade Plan
                          </button>
                        );
                      }
                    }

                    return (
                      <SmartLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm font-semibold text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <item.icon size={16} strokeWidth={1.8} />
                          {item.label}
                        </div>
                        {isNotification && unreadCount > 0 && (
                          <span className="bg-orange-500 text-white text-[10px] font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
                            {unreadCount}
                          </span>
                        )}
                      </SmartLink>
                    );
                  })}
                </div>
                <button
                  onClick={handleLogout}
                  className="mt-2 flex items-center justify-center gap-2 bg-red-50 text-red-500 text-sm font-bold px-5 py-2.5 rounded-lg w-full transition-all"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => { setMenuOpen(false); onRegisterClick() }}
                className="mt-2 flex items-center justify-center gap-2 bg-[#f97316] hover:bg-orange-600 active:scale-[0.98] text-white text-sm font-bold px-5 py-2.5 rounded-lg w-full transition-all"
              >
                <UserRoundPlus size={18} strokeWidth={2.5} />
                Register
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Modals remain unchanged */}
      {showSubscription && (
        <SubscriptionModal
          onClose={() => setShowSubscription(false)}
          onSubscribe={handleSubscribe}
          isLoggedIn={isAuthenticated}
          loading={subLoading}
        />
      )}

      {showMyPlan && (
        <SubscriptionDetailsModal
          subscription={currentUser?.subscription || {}}
          onClose={() => setShowMyPlan(false)}
        />
      )}
    </>
  );
}