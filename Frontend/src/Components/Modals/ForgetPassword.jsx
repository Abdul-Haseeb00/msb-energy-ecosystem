import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "../../hooks/useIsMobile";
import { forgetPassword } from "../../API/authApi.js";

export default function ForgotPasswordModal({
  onClose,
  onBack,
  isPage = false,
  noOverlay = false,
  onStatus, 
}) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);
   try {
  const data = await forgetPassword(trimmedEmail);

  const msg =
    data.message ||
    `If an account exists for ${trimmedEmail}, a password reset link has been sent. Please check your inbox.`;

  // NEW: direct backend flag
  const isAdmin = data.isAdmin;

  if (isAdmin) {
    onStatus?.({
      type: "warning",
      title: "Admin Account",
      message: msg,
      actionLabel: "Back to Login",
      onAction: () => onBack?.(),
      secondaryLabel: "Close",
      onSecondary: () => onClose?.(),
    });
  } else {
    // Regular user success flow
    onStatus?.({
      type: "success",
      title: "Check Your Email",
      message: msg,
      actionLabel: isMobile ? "Continue" : "Back to Login",
      onAction: () => {
        if (isMobile) {
          navigate("/reset-password", {
            state: { email: trimmedEmail },
          });
        } else {
          onBack?.();
        }
      },
      secondaryLabel: "Close",
      onSecondary: () => onClose?.(),
    });
  }
} catch (err) {
      console.error("Forgot Password Error:", err);
      const errMsg = typeof err === "string" ? err : err?.message || "Something went wrong.";
      onStatus?.({
        type: "error",
        title: "Request Failed",
        message: errMsg,
        actionLabel: "Try Again",
        onAction: () => {
          // Stay on forgot password form, just clear error
        },
        secondaryLabel: "Close",
        onSecondary: () => onClose?.(),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 w-full">
      {!isPage && !noOverlay && (
        <button
          onClick={onClose}
          className="absolute top-0 right-0 text-gray-400 hover:text-gray-800 text-lg p-4 z-10 transition-colors"
        >
          ✕
        </button>
      )}

      <div className="flex justify-center mb-5 mt-2">
        <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-200">
          <svg width="30" height="30" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        </div>
      </div>

      <h1 className="text-[22px] font-extrabold text-gray-900 leading-tight mb-2 text-center">
        Forgot Your Password?
      </h1>
      <p className="text-[13px] text-gray-500 text-center mb-6 px-2 leading-relaxed">
        Please enter your email address to receive a password reset link.
      </p>

      {error && (
        <div className="mb-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 space-y-4">
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            placeholder="Enter your email address"
            className={`w-full h-12 pl-10 pr-4 rounded-xl border bg-gray-50 text-sm text-gray-900 placeholder-gray-300 outline-none focus:bg-white transition-all ${
              error ? "border-red-400" : "border-gray-200 focus:border-orange-400"
            }`}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] disabled:opacity-70 text-white font-bold text-[15px] rounded-xl transition-all flex items-center justify-center gap-2"
        >
          {loading ? <Spinner /> : "Confirm"}
        </button>

        <div className="flex-1" />

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="w-full text-[13px] text-gray-500 hover:text-orange-500 font-semibold transition-colors text-center"
          >
            ← Back to Login
          </button>
        )}
      </form>
    </div>
  );
}

const Spinner = () => (
  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
    <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);