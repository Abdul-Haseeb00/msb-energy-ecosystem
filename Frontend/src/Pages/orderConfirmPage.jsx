import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { placeCodOrder } from "../API/orderAPI";  
import { Helmet } from "react-helmet-async";

const steps = [
  { id: 1, label: "Cart", sub: "Items selected" },
  { id: 2, label: "Billing", sub: "Details & payment" },
  { id: 3, label: "Confirm", sub: "Review & place" },
];

const ProgressBar = ({ current = 3 }) => (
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

const SectionCard = ({ title, children }) => (
  <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
    <div className="px-5 py-3.5 border-b border-stone-100">
      <h3 className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest">{title}</h3>
    </div>
    <div className="px-5 py-4">{children}</div>
  </div>
);

const Row = ({ label, value, accent }) => (
  <div className="flex justify-between items-baseline py-1.5 border-b border-stone-50 last:border-0">
    <span className="text-xs text-stone-400">{label}</span>
    <span className={`text-sm font-medium ${accent ? "text-orange-500 font-semibold" : "text-stone-700"}`}>
      {value !== undefined && value !== null ? value : "—"}
    </span>
  </div>
);

const OrderConfirmPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Guard: if no payload
  if (!state?.orderPayload) {
    return (
      <>
        <Helmet>
          <title>MSB Energy - Order Confirmation</title>
          <meta name="description" content="Review and confirm your order details before placing your order with MSB Energy." />
        </Helmet>
        
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center space-y-3">
          <p className="text-stone-400 text-sm">No order found.</p>
          <button
            onClick={() => navigate("/checkout")}
            className="text-orange-500 text-sm font-semibold underline underline-offset-2"
          >
            Return to checkout
          </button>
        </div>
      </div>
    );
  }

  const { orderPayload } = state;

  // Extract shipping address (always present) and optional customer object
  const shippingAddress = orderPayload.shippingAddress || {};
  const customer = orderPayload.customer || null;

  // Use customer if available, otherwise fall back to shippingAddress
  const customerName =
    customer
      ? `${customer.firstName || ""} ${customer.lastName || ""}`.trim() || "—"
      : `${shippingAddress.firstName || ""} ${shippingAddress.lastName || ""}`.trim() || "—";
  const customerEmail = customer?.email || shippingAddress.email || "—";
  const customerPhone = customer?.phone || shippingAddress.phone || "—";

  // Delivery address is always from shippingAddress
  const addressStreet = shippingAddress.street || "—";
  const addressCity = shippingAddress.city || "—";
  const addressPostcode = shippingAddress.postcode || "";
  const addressPhone = shippingAddress.phone || "—";

  // Items & totals
  const items = orderPayload.items || [];
  const totals = orderPayload.totals || {};
  const paymentMethod = orderPayload.paymentMethod || "cod";

  const item = items[0] || {};
  const itemName = item.name || "Product";
  const itemPrice = item.price ?? 0;
  const itemQuantity = item.quantity ?? 0;
  const orderType = item.orderType || "purchase";

  const subtotal = totals.subtotal ?? 0;
  const shippingCharge = totals.shippingCharge ?? totals.deliveryCharge ?? 0;
  const grandTotal = totals.grandTotal ?? 0;

  // ─── PLACE ORDER HANDLER ────────────────────────────────────────
  const handleConfirm = async () => {
    setLoading(true);
    try {
      const response = await placeCodOrder(orderPayload);   // ⬅️ calls the new API
      if (response.success) {
        navigate("/success", { replace: true });
      } else {
        alert(response.message || "Failed to place order.");
      }
    } catch (err) {
      console.error("Order placement failed", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      {/* Top brand strip */}
      <div className="bg-white border-b border-stone-100 px-6 py-3 flex items-center justify-between">
        <span className="text-orange-500 font-bold text-sm tracking-widest uppercase">Checkout</span>
        <span className="text-[11px] text-stone-400 tracking-wide">Secure &amp; encrypted</span>
      </div>

      <ProgressBar current={3} />

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-4">
        <div className="mb-6">
          <h1 className="text-lg font-semibold text-stone-800">Review your order</h1>
          <p className="text-xs text-stone-400 mt-1">
            Please confirm everything looks correct before placing your order.
          </p>
        </div>

        {/* Product section */}
        <SectionCard title="Item ordered">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-stone-800 truncate">{itemName}</p>
              <span className="inline-block mt-1 text-[10px] font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full uppercase tracking-widest">
                {orderType}
              </span>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-stone-400 mb-0.5">Qty</p>
              <p className="text-sm font-semibold text-stone-700 font-mono">
                ×{String(itemQuantity).padStart(2, "0")}
              </p>
            </div>
            <div className="text-right shrink-0 pl-4 border-l border-stone-100">
              <p className="text-xs text-stone-400 mb-0.5">Unit price</p>
              <p className="text-sm font-semibold text-stone-700">PKR {itemPrice.toLocaleString()}</p>
            </div>
          </div>
        </SectionCard>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Customer details */}
          <SectionCard title="Customer details">
            <div className="space-y-0.5">
              <Row label="Name" value={customerName} />
              <Row label="Email" value={customerEmail} />
              <Row label="Phone" value={customerPhone} />
            </div>
          </SectionCard>

          {/* Delivery address */}
          <SectionCard title="Delivery address">
            <div className="space-y-0.5">
              <Row label="Street" value={addressStreet} />
              <Row label="City" value={addressCity} />
              {addressPostcode && <Row label="Postcode" value={addressPostcode} />}
              <Row label="Phone" value={addressPhone} />
            </div>
          </SectionCard>
        </div>

        {/* Payment & totals */}
        <SectionCard title="Payment & totals">
          <div className="space-y-0.5 mb-4">
            <Row label="Payment method" value="Cash on delivery" />
            <Row label="Subtotal" value={`PKR ${subtotal.toLocaleString()}`} />
            <Row label="Shipping" value={`PKR ${shippingCharge.toLocaleString()}`} />
          </div>
          <div className="flex items-baseline justify-between bg-stone-50 rounded-lg px-4 py-3">
            <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-widest">Grand total</span>
            <span className="text-2xl font-bold text-orange-500 font-mono tracking-tight">
              PKR {grandTotal.toLocaleString()}
            </span>
          </div>
        </SectionCard>

        {/* COD notice */}
        <div className="flex items-start gap-3 bg-green-50 border border-green-100 rounded-xl px-5 py-4">
          <svg className="w-4 h-4 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <div>
            <p className="text-xs font-semibold text-green-700 mb-0.5">Cash on delivery selected</p>
            <p className="text-xs text-green-600 leading-relaxed">
              You won't be charged now. Payment of{" "}
              <span className="font-semibold">PKR {grandTotal.toLocaleString()}</span>{" "}
              is collected when your order arrives.
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 py-3 border border-stone-200 rounded-lg text-sm font-semibold text-stone-500 hover:bg-stone-50 hover:border-stone-300 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Edit details
          </button>

          <button
            onClick={handleConfirm}
            disabled={loading}
            className="flex-[2] py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 active:scale-[0.99] transition-all text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 tracking-wide"
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Placing order…
              </>
            ) : (
              <>
                Place order — COD
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </>
            )}
          </button>
        </div>

        <p className="text-center text-[11px] text-stone-300 pt-1">
          By placing your order you agree to our terms &amp; conditions.
        </p>
      </div>
    </div>
    </>
  );
};

export default OrderConfirmPage;