import React, { useState, useRef, useEffect } from "react";

export default function AdminOtpModal({
  email,
  onVerify,
  onBack,
  onClose,
  loading: parentLoading,
}) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError("");

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;

    const newOtp = [...otp];
    pasted.split("").forEach((digit, i) => {
      if (i < 6) newOtp[i] = digit;
    });
    setOtp(newOtp);

    // Focus last filled input or first empty
    const focusIndex = Math.min(pasted.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join("");

    if (code.length !== 6) {
      setError("Please enter all 6 digits.");
      return;
    }

    setLoading(true);
    try {
      await onVerify(code);
    } catch (err) {
      setError(err?.message || "Invalid OTP. Please try again.");
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const isComplete = otp.every((d) => d !== "");

  return (
    <div className="flex flex-col flex-1 w-full">
      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-0 left-0 text-gray-400 hover:text-gray-800 text-lg p-4 z-10 transition-colors"
        aria-label="Back to login"
      >
        ←
      </button>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-0 right-0 text-gray-400 hover:text-gray-800 text-lg p-4 z-10 transition-colors"
        aria-label="Close"
      >
        ✕
      </button>

      <div className="flex justify-center mb-5 mt-2">
        <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-200">
          <svg width="30" height="30" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
      </div>

      <h1 className="text-[22px] font-extrabold text-gray-900 leading-tight mb-2 text-center">
        Admin Verification
      </h1>
      <p className="text-[13px] text-gray-500 text-center mb-6 px-2 leading-relaxed">
        Enter the 6-digit OTP sent to <span className="font-semibold text-gray-700">{email}</span>
      </p>

      {error && (
        <div className="mb-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs font-medium text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 space-y-6">
        {/* OTP Inputs */}
        <div className="flex justify-center gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className="w-12 h-14 text-center text-xl font-bold text-gray-900 bg-gray-50 border-2 border-gray-200 rounded-xl outline-none focus:border-orange-500 focus:bg-white transition-all"
            />
          ))}
        </div>

        <p className="text-center text-[12px] text-gray-400">
          Didn't receive the code?{" "}
          <button
            type="button"
            onClick={onBack}
            className="text-orange-500 font-semibold hover:underline"
          >
            Resend
          </button>
        </p>

        <button
          type="submit"
          disabled={!isComplete || loading || parentLoading}
          className="w-full h-12 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-[15px] rounded-xl transition-all flex items-center justify-center gap-2"
        >
          {loading || parentLoading ? <Spinner /> : "Verify & Login"}
        </button>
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