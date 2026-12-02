import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import ModalCard from "./AuthModalCard.jsx";
import StatusModal from "./StatusModal.jsx";
import AdminOtpModal from "./AdminOTP.jsx";
import { useIsMobile } from "../../hooks/useIsMobile";
import { useAuth } from "../../context/authContext.jsx";
import { loginUser, verifyAdminOtp } from "../../API/authApi";
import ForgotPasswordModal from "../Modals/ForgetPassword.jsx";
import RegisterModal from "./RegisterModal.jsx";
import { useGoogleLogin } from "@react-oauth/google";
import { googleAuthAPI } from "../../API/authApi.js";
import OrangeDotsLoader from "../Loaders/Loaders.jsx"

export default function LoginModal({
  onClose,
  isPage = false,
  checkoutData = null,
  initialView = "login",
}) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  // ── View state: "login" | "register" | "forgot" | "status" | "adminOtp" ──
  const [view, setView] = useState(initialView);

  // ── Admin OTP state ────────────────────────────────────────
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);

  // ── Form state ───────────────────────────────────────────────
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || "http://localhost:5174";

  // ── Status modal state ───────────────────────────────────────
  const [statusConfig, setStatusConfig] = useState({
    type: "info",
    title: "",
    message: "",
    actionLabel: null,
    onAction: null,
    secondaryLabel: null,
    onSecondary: null,
  });

  const openStatus = (config) => {
    setStatusConfig(config);
    setView("status");
  };

  // ── Escape key – disabled while loading ───────────────────────
  useEffect(() => {
    if (isPage) return;
    const handler = (e) => {
      if (e.key === "Escape") {
        if (loading) return;             // ← ignore when login is in progress
        if (view === "status") setView("login");
        else if (view === "forgot") setView("login");
        else if (view === "register") setView("login");
        else if (view === "adminOtp") setView("login");
        else onClose?.();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, isPage, view, loading]); // ← loading added as dependency

  // ── Prevent background scroll ────────────────────────────────
  useEffect(() => {
    if (isPage) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [isPage]);

  // ── Handlers ─────────────────────────────────────────────────
  const handleSuccessRedirect = async (user) => {
    await login(user);
    if (checkoutData) {
      navigate("/checkout", { state: checkoutData });
    } else if (user.role === "admin") {
      window.location.href = ADMIN_URL;
      return;
    } else if (isPage || location.pathname === "/login") {
      navigate("/");
    }
    onClose?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await loginUser({ email: email.trim(), password });

      // ── ADMIN OTP FLOW ─────────────────────────────────────
      if (response.requiresAdminOtp) {
        setAdminEmail(email.trim());
        setAdminPassword(password);
        setView("adminOtp");
        return;
      }

      if (response.user) {
        await handleSuccessRedirect(response.user);
      }
    } catch (err) {
      setError(typeof err === "string" ? err : err?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  // ── Verify Admin OTP ─────────────────────────────────────────
  const handleVerifyOtp = async (otpCode) => {
    setOtpLoading(true);
    try {
      const response = await verifyAdminOtp({
        email: adminEmail,
        password: adminPassword,
        otp: otpCode,
      });

      if (response.user) {
        await handleSuccessRedirect(response.user);
      }
    } catch (err) {
      throw err;
    } finally {
      setOtpLoading(false);
    }
  };

  const loginwithGoogle = useGoogleLogin({
    onSuccess: async (codeResponse) => {
      try {
        setLoading(true);
        const response = await googleAuthAPI(codeResponse.code);
        if (response.user) {
          await handleSuccessRedirect(response.user);
        }
      } catch {
        setError("Google login failed.");
      } finally {
        setLoading(false);
      }
    },
    flow: "auth-code",
  });

  // ── Render content based on view ─────────────────────────────
  const renderContent = () => {
    switch (view) {
      case "adminOtp":
        return (
          <AdminOtpModal
            email={adminEmail}
            onVerify={handleVerifyOtp}
            onBack={() => {
              setView("login");
              setAdminEmail("");
              setAdminPassword("");
            }}
            onClose={onClose}
            loading={otpLoading}
          />
        );

      case "register":
        return (
          <RegisterModal
            noOverlay
            isPage={isPage}
            onSwitchToLogin={() => setView("login")}
            onClose={onClose}
          />
        );

      case "forgot":
        return (
          <ForgotPasswordModal
            noOverlay
            onClose={onClose}
            onBack={() => setView("login")}
            onStatus={(config) => {
              setStatusConfig(config);
              setView("status");
            }}
          />
        );

      case "status":
        return (
          <StatusModal
            type={statusConfig.type}
            title={statusConfig.title}
            message={statusConfig.message}
            actionLabel={statusConfig.actionLabel}
            onAction={statusConfig.onAction}
            secondaryLabel={statusConfig.secondaryLabel}
            onSecondary={statusConfig.onSecondary}
            onClose={() => setView("login")}
          />
        );

      case "login":
      default:
        return (
          <>
            {/* Close button – disabled while loading */}
            {!isPage && (
              <button
                onClick={() => {
                  if (!loading) onClose?.();
                }}
                disabled={loading}
                aria-label="Close"
                className="absolute top-0 right-0 text-gray-400 hover:text-gray-800 text-lg p-4 leading-none transition-colors z-10 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ✕
              </button>
            )}

            <h1 className="text-[26px] font-extrabold text-gray-900 leading-tight mb-1.5">
              Login to<br />your account
            </h1>
            <p className="text-[13.5px] text-gray-500 mb-6">
              Don't have an account?{" "}
              <button onClick={() => setView("register")} className="text-orange-500 font-semibold hover:underline">
                Sign Up
              </button>
            </p>

            {error && (
              <div className="mb-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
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
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder-gray-300 outline-none focus:border-orange-400 focus:bg-white transition-colors"
                />
              </div>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-12 pl-10 pr-11 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder-gray-300 outline-none focus:border-orange-400 focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                >
                  {showPassword ? (
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="login-remember"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 accent-orange-500 cursor-pointer"
                  />
                  <label htmlFor="login-remember" className="text-[13px] text-gray-500 cursor-pointer select-none">
                    Remember me
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() => setView("forgot")}
                  className="text-[13px] text-orange-500 font-semibold hover:underline"
                >
                  Forgot Password
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-[15px] rounded-xl transition-all duration-200 tracking-wide flex items-center justify-center gap-2"
              >
                {loading ? <OrangeDotsLoader size="sm" /> : "Login"}
              </button>
            </form>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-gray-100" />
              <span className="text-xs text-gray-400 whitespace-nowrap">or sign in with</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>

            <button
              type="button"
              onClick={() => loginwithGoogle()}
              className="w-full h-12 flex items-center justify-center gap-2.5 rounded-xl border-[1.5px] border-gray-200 hover:border-orange-400 hover:bg-orange-50 text-[14px] font-semibold text-gray-700 transition-all duration-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Sign in with Google
            </button>
          </>
        );
    }
  };

  return (
    <ModalCard isPage={isPage} onClose={onClose}>
      {renderContent()}
    </ModalCard>
  );
}