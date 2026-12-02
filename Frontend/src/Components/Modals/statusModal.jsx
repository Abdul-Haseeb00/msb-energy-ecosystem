import React from "react";

export default function StatusModal({
  type = "info",
  title,
  message,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
  onClose,
}) {
  const iconConfig = {
    success: {
      bg: "bg-green-50",
      iconBg: "bg-green-500",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ),
    },
    error: {
      bg: "bg-red-50",
      iconBg: "bg-red-500",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      ),
    },
    warning: {
      bg: "bg-amber-50",
      iconBg: "bg-amber-500",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
    },
    email: {
      bg: "bg-blue-50",
      iconBg: "bg-blue-500",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
    info: {
      bg: "bg-gray-50",
      iconBg: "bg-gray-500",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      ),
    },
  };

  const config = iconConfig[type] || iconConfig.info;

  return (
    <div className={`flex flex-col flex-1 justify-center items-center text-center ${config.bg} rounded-2xl p-6`}>
      <div className={`w-16 h-16 ${config.iconBg} rounded-full flex items-center justify-center shadow-lg mb-5`}>
        {config.icon}
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-sm text-gray-600 mb-8 leading-relaxed max-w-[280px]">{message}</p>

      <div className="w-full space-y-3">
        {actionLabel && (
          <button
            onClick={onAction}
            className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-bold text-[15px] rounded-xl transition-all active:scale-[0.98]"
          >
            {actionLabel}
          </button>
        )}
        {secondaryLabel && (
          <button
            onClick={onSecondary || onClose}
            className="w-full h-12 bg-transparent hover:bg-gray-100 text-gray-500 font-semibold text-[14px] rounded-xl transition-all border border-gray-200"
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}