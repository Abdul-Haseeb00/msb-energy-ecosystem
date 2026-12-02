import React, { useState } from "react";
import { createCheckoutSession } from "../../API/subscriptionAPI";
import toast from "react-hot-toast";
import subscriptionImg from "../../assets/SubscriptionModal.png";

export default function SubscriptionModal({ onClose, isLoggedIn = false, onLoginRequired }) {
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!isLoggedIn) {
      onLoginRequired?.();
      onClose?.();
      toast.error("Please login to subscribe");
      return;
    }

    setLoading(true);
    try {
      const checkoutUrl = await createCheckoutSession();
      window.location.href = checkoutUrl;
    } catch (err) {
      console.error("Subscription error:", err);
      const msg = err?.response?.data?.message || "Failed to start checkout. Try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-[640px] min-h-[460px] bg-white rounded-[24px] shadow-2xl overflow-hidden flex">
        
        {/* LEFT PANEL – image covers entire background */}
        <div className="relative w-[42%] bg-[#0f1b3a] flex flex-col p-6 overflow-hidden">
          {/* Full-cover background image */}
          <img
            src={subscriptionImg}
            alt="1 Year Subscription"
            className="absolute inset-0 w-full h-full object-contain opacity-80"
            draggable={false}
          />

          {/* Text content – relative to stay above image */}
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-1.5 bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-md w-fit tracking-wide">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              BEST VALUE
            </div>

            <div className="mt-4">
              <h2 className="text-orange-500 text-[32px] font-black leading-[0.95] tracking-tight">1 YEAR</h2>
              <h2 className="text-white text-[22px] font-bold leading-tight tracking-wide mt-1">SUBSCRIPTION</h2>
              <div className="flex items-center gap-1 mt-2">
                <div className="w-8 h-[2px] bg-orange-500 rounded-full" />
                <div className="w-2 h-[2px] bg-orange-500/50 rounded-full" />
              </div>
            </div>

            <p className="text-gray-300 text-[12px] leading-relaxed mt-3">
              More Benefits. More Savings.<br />Peace of mind all year long.
            </p>

            <div className="flex-1" />
          </div>
        </div>

        {/* RIGHT PANEL – unchanged */}
        <div className="flex-1 bg-white p-6 flex flex-col relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:text-gray-600 hover:border-gray-300 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <h1 className="text-[24px] font-bold text-[#0f172a] leading-tight pr-6">1 Year Subscription Plan</h1>
          <p className="text-gray-500 text-[13px] mt-1.5 leading-relaxed">
            Enjoy exclusive benefits and great savings with our 1 year subscription.
          </p>

          <div className="mt-4 flex justify-center">
            <div className="bg-orange-500 text-white text-[12px] font-semibold px-4 py-1.5 rounded-full">Your Benefits</div>
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="flex items-start gap-3 p-2.5 rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13" rx="2" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <div>
                <h3 className="text-[14px] font-bold text-[#0f172a]">Free Delivery Service</h3>
                <p className="text-gray-500 text-[12px] mt-0.5">Get free delivery on all your orders.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  <line x1="4.93" y1="4.95" x2="19.07" y2="19.09" stroke="#f97316" strokeWidth="2.5" />
                  <line x1="14.5" y1="9.5" x2="14.5" y2="9.5" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
                  <line x1="9.5" y1="14.5" x2="9.5" y2="14.5" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-[14px] font-bold text-[#0f172a]">0.5 PKR Discount per kg</h3>
                <p className="text-gray-500 text-[12px] mt-0.5">On 6 kg cylinder.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  <line x1="4.93" y1="4.95" x2="19.07" y2="19.09" stroke="#f97316" strokeWidth="2.5" />
                  <line x1="14.5" y1="9.5" x2="14.5" y2="9.5" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
                  <line x1="9.5" y1="14.5" x2="9.5" y2="14.5" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-[14px] font-bold text-[#0f172a]">1 PKR Discount per kg</h3>
                <p className="text-gray-500 text-[12px] mt-0.5">On 11.8 kg cylinder.</p>
              </div>
            </div>
          </div>

          {/* Price & Subscribe */}
          <div className="mt-auto pt-3">
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3.5">
              <div>
                <p className="text-gray-500 text-[12px]">Price</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-orange-500 text-[28px] font-bold">PKR 2000</span>
                  <span className="text-gray-400 text-[12px]">/ year</span>
                </div>
              </div>
              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 disabled:cursor-not-allowed text-white font-semibold text-[13px] px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors shadow-lg shadow-orange-200"
              >
                {loading ? (
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 4l2 16h16l2-16H2z" />
                    <path d="M12 2v4" />
                    <path d="M8 2v4" />
                    <path d="M16 2v4" />
                  </svg>
                )}
                {loading ? "Processing..." : "Subscribe Now"}
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 mt-3 text-gray-400 text-[11px]">
              <div className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                Secure Payment
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">Cancel Anytime</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}