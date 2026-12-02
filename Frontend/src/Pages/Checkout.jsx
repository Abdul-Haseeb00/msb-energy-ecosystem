import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { createCheckoutSession } from "../API/productApi.js";
import { Helmet } from "react-helmet-async";

/* ─── Shared Progress Bar ─── */
export const steps = [
  { id: 1, label: "Cart", sub: "Items selected" },
  { id: 2, label: "Billing", sub: "Details & payment" },
  { id: 3, label: "Confirm", sub: "Review & place" },
];

export const ProgressBar = ({ current = 2 }) => (
  <div className="w-full bg-white border-b border-stone-100">
    <div className="max-w-5xl mx-auto px-6 py-5">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-4 left-0 right-0 h-px bg-stone-200 z-0" />
        <div
          className="absolute top-4 left-0 h-px bg-orange-500 z-0 transition-all duration-500"
          style={{ width: `${((current - 1) / (steps.length - 1)) * 100}%` }}
        />
        {steps.map((step) => {
          const done = step.id < current;
          const active = step.id === current;
          return (
            <div key={step.id} className="flex flex-col items-center gap-1.5 z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-all duration-300 ${
                  done
                    ? "bg-orange-500 border-orange-500 text-white"
                    : active
                    ? "bg-white border-orange-500 text-orange-500"
                    : "bg-white border-stone-200 text-stone-300"
                }`}
              >
                {done ? (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.id
                )}
              </div>
              <div className="text-center">
                <p
                  className={`text-[11px] font-semibold tracking-wide uppercase ${
                    active ? "text-orange-500" : done ? "text-stone-400" : "text-stone-300"
                  }`}
                >
                  {step.label}
                </p>
                <p className={`text-[10px] hidden sm:block ${active ? "text-stone-500" : "text-stone-300"}`}>
                  {step.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

/* ─── Reusable UI pieces ─── */
const inputCls =
  "w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 placeholder-stone-300 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/10 transition-all bg-stone-50 focus:bg-white";

const Field = ({ label, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest">{label}</label>
    {children}
  </div>
);

const PayOption = ({ id, title, desc, badge, badgeCls, selected, onChange }) => (
  <label
    htmlFor={id}
    className={`flex items-start gap-3 border rounded-lg px-4 py-3 cursor-pointer transition-all ${
      selected ? "border-orange-400 bg-orange-50/60" : "border-stone-200 bg-white hover:border-stone-300"
    }`}
  >
    <input
      type="radio"
      id={id}
      name="paymentMethod"
      value={id}
      checked={selected}
      onChange={onChange}
      className="mt-0.5 accent-orange-500"
    />
    <div className="flex-1">
      <p className="text-sm font-semibold text-stone-800">{title}</p>
      <p className="text-xs text-stone-400 mt-0.5">{desc}</p>
    </div>
    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wide ${badgeCls}`}>{badge}</span>
  </label>
);

const LineItem = ({ label, value, className = "" }) => (
  <div className={`flex justify-between text-stone-500 text-sm ${className}`}>
    <span>{label}</span>
    <span className="font-medium text-stone-700">{value}</span>
  </div>
);

// ─── Helper: Detect premium membership ───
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

/* ─── Main Component ─── */
const CheckoutPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { currentUser, loading } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postcode: "",
    paymentMethod: "stripe",
  });

  // Auto-fill email
  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({ ...prev, email: currentUser.email || "" }));
    }
  }, [currentUser]);

  // ─── HANDLE MISSING STATE ───
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-orange-500" />
      </div>
    );
  if (!currentUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p>Please login to continue.</p>
        <button onClick={() => navigate("/login")} className="bg-orange-500 text-white px-4 py-2 rounded">
          Login
        </button>
      </div>
    );
  }
  if (!state) return <div className="p-10 text-center">Product data missing!</div>;

  // ✅ SAFE USER ID
  const userId = currentUser?._id || currentUser?.id;

  // ─── EXTRACT STATE ───
  const {
    productId,
    name,
    orderType,
    quantity = 1,
    basePrice = 0,
    capacityKg = 0,
    deliveryCharges: productDeliveryCharges = 0,
  } = state;

  // ─── SUBSCRIPTION DISCOUNT ───
  const hasSubscription = checkIsPremium(currentUser);

  let discountPerKg = 0;
  if (hasSubscription && capacityKg) {
    if (capacityKg === 6) discountPerKg = 0.5;
    else if (capacityKg === 11.8) discountPerKg = 1;
    else if (capacityKg === 15) discountPerKg = 1;
    else if (capacityKg === 45) discountPerKg = 1;
  }

  const discountAmountPerUnit = discountPerKg * capacityKg;
  const effectivePricePerUnit = Math.max(0, basePrice - discountAmountPerUnit);
  const subtotal = effectivePricePerUnit * quantity;
  const shippingCharge = hasSubscription ? 0 : (productDeliveryCharges || 100);
  const grandTotal = subtotal + shippingCharge;
  const totalDiscount = discountAmountPerUnit * quantity;

  // ─── FORM HANDLING ───
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId) return alert("User session expired. Please login again.");

    const orderPayload = {
      userId: userId,
      email: formData.email || currentUser.email,
      items: [
        {
          productId,
          name,
          price: effectivePricePerUnit,
          orderType,
          quantity,
        },
      ],
      shippingAddress: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email || currentUser.email,
        phone: formData.phone,
        street: formData.address,
        city: formData.city,
        postcode: formData.postcode,
      },
      totals: {
        subtotal: subtotal,
        deliveryCharge: shippingCharge,
        grandTotal: grandTotal,
      },
      paymentMethod: formData.paymentMethod,
    };

    try {
      if (formData.paymentMethod === "stripe") {
        const response = await createCheckoutSession(orderPayload);
        if (response.url) {
          window.location.href = response.url;
        } else {
          alert("Stripe URL error.");
        }
      } else {
        navigate("/order-confirm", { state: { orderPayload, product: state } });
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Error processing order.");
    }
  };

  return (
    <>
    <Helmet>
      <title>MSB Energy - Checkout</title>
      <meta name="description" content={`Checkout page for ${name}. Enter your billing details and complete your purchase securely.`} />
    </Helmet>
    <div className="min-h-screen bg-stone-50 font-sans">
      {/* Top brand strip */}
      <div className="bg-white border-b border-stone-100 px-6 py-3 flex items-center justify-between">
        <span className="text-orange-500 font-bold text-sm tracking-widest uppercase">
          Checkout
        </span>
        <span className="text-[11px] text-stone-400 tracking-wide">
          Secure &amp; encrypted
        </span>
      </div>

      <ProgressBar current={2} />

      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-6">
        {/* ── LEFT: Billing Form ── */}
        <div className="flex-1 bg-white rounded-xl border border-stone-100 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-stone-100 flex items-baseline justify-between">
            <h2 className="text-[11px] font-semibold text-stone-500 uppercase tracking-widest">
              Billing details
            </h2>
            <p className="text-[10px] text-stone-300">* required</p>
          </div>

          <form className="px-6 py-6 space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <Field label="First name *">
                <input
                  name="firstName"
                  value={formData.firstName}
                  placeholder="Ali"
                  required
                  onChange={handleChange}
                  className={inputCls}
                />
              </Field>
              <Field label="Last name *">
                <input
                  name="lastName"
                  value={formData.lastName}
                  placeholder="Khan"
                  required
                  onChange={handleChange}
                  className={inputCls}
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Email *">
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  placeholder="ali@example.com"
                  required
                  onChange={handleChange}
                  className={inputCls}
                />
              </Field>
              <Field label="Phone *">
                <input
                  name="phone"
                  value={formData.phone}
                  placeholder="+92 300 0000000"
                  required
                  onChange={handleChange}
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Street address *">
              <input
                name="address"
                value={formData.address}
                placeholder="House #5, Street 12, Sector G-9"
                required
                onChange={handleChange}
                className={inputCls}
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="City *">
                <input
                  name="city"
                  value={formData.city}
                  placeholder="Rawalpindi"
                  required
                  onChange={handleChange}
                  className={inputCls}
                />
              </Field>
              <Field label="Postcode">
                <input
                  name="postcode"
                  value={formData.postcode}
                  placeholder="46000"
                  onChange={handleChange}
                  className={inputCls}
                />
              </Field>
            </div>

            {/* Payment options */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-400 mb-2.5">
                Payment method
              </p>
              <div className="grid grid-cols-2 gap-3">
                <PayOption
                  id="cod"
                  title="Cash on delivery"
                  desc="Pay when it arrives"
                  badge="COD"
                  badgeCls="bg-green-50 text-green-700"
                  selected={formData.paymentMethod === "cod"}
                  onChange={handleChange}
                />
                <PayOption
                  id="stripe"
                  title="Card / Stripe"
                  desc="Secure online payment"
                  badge="CARD"
                  badgeCls="bg-indigo-50 text-indigo-700"
                  selected={formData.paymentMethod === "stripe"}
                  onChange={handleChange}
                />
              </div>
            </div>

            {formData.paymentMethod === "cod" && (
              <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-100 rounded-lg px-4 py-3">
                <svg className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <p className="text-xs text-amber-700 leading-relaxed">
                  You'll review your full order on the next screen before it's confirmed.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-2 py-3.5 bg-orange-500 hover:bg-orange-600 active:scale-[0.99] transition-all text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 tracking-wide"
            >
              {formData.paymentMethod === "cod" ? "Review order" : "Pay with card"}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </form>
        </div>

        {/* ── RIGHT: Order Summary ── */}
        <div className="w-full md:w-[320px] space-y-3">
          <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-stone-100">
              <h2 className="text-[11px] font-semibold text-stone-500 uppercase tracking-widest">
                Order summary
              </h2>
            </div>
            <div className="px-5 py-4">
              <div className="flex items-center gap-3 bg-stone-50 rounded-lg px-4 py-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-stone-800 truncate">{name}</p>
                  <p className="text-[10px] font-semibold text-orange-500 uppercase tracking-widest mt-0.5">
                    {orderType}
                  </p>
                </div>
                <span className="text-[10px] font-semibold text-stone-500 bg-white border border-stone-100 rounded-md px-2 py-1 font-mono">
                  ×{String(quantity).padStart(2, "0")}
                </span>
              </div>

              <div className="space-y-2">
                <LineItem label="Unit price" value={`PKR ${basePrice.toLocaleString()}`} />
                <LineItem label="Qty" value={`× ${quantity}`} />
                {totalDiscount > 0 && (
                  <LineItem
                    label="Subscription discount"
                    value={`-PKR ${totalDiscount.toLocaleString()}`}
                    className="text-green-600"
                  />
                )}
                <LineItem label="Subtotal" value={`PKR ${subtotal.toLocaleString()}`} />
                <LineItem
                  label={hasSubscription ? "Delivery (free)" : "Delivery"}
                  value={hasSubscription ? "FREE" : `PKR ${shippingCharge.toLocaleString()}`}
                />
              </div>

              <div className="border-t border-dashed border-stone-100 my-4" />
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-widest">
                  Total
                </span>
                <span className="text-xl font-bold text-orange-500 font-mono tracking-tight">
                  PKR {grandTotal.toLocaleString()}
                </span>
              </div>

              {hasSubscription && (
                <div className="mt-3 flex items-center gap-2 bg-purple-50 border border-purple-100 rounded-lg px-3 py-2 text-xs text-purple-700">
                  <span className="font-semibold">🎉 Subscriber benefit</span>
                  <span className="text-purple-500">
                    {totalDiscount > 0 && `-Rs ${totalDiscount.toLocaleString()}`}
                    {totalDiscount > 0 && shippingCharge === 0 && " + "}
                    {shippingCharge === 0 && "Free delivery"}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-stone-100 shadow-sm px-5 py-4 flex gap-3 items-start">
            <svg className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M1 3h15v13H1z" />
              <path d="M16 8h4l3 4v5h-7V8z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <p className="text-xs text-stone-400 leading-relaxed">
              Estimated delivery in{" "}
              <span className="font-semibold text-stone-600">2–4 business days</span>{" "}
              after order is confirmed.
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default CheckoutPage;