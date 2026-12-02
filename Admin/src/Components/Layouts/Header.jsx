import React from "react";
import { Menu, ChevronDown, User } from "lucide-react";
import { useAuth } from "../../context/authContext";

const Header = ({ onMenuClick }) => {
  const { currentUser, handleLogout } = useAuth();

  // ─── AVATAR INITIALS LOGIC ─────────────────────────────────────────
  const getAvatarInitials = (fullName) => {
    if (!fullName) return "??";
    const names = fullName.trim().split(/\s+/);
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return fullName.slice(0, 2).toUpperCase();
  };

  const userName = currentUser?.fullName || "User";
  const userRole = currentUser?.role === "admin" ? "Administrator" : "Manager";
  const initials = getAvatarInitials(currentUser?.fullName);
  const profilePhoto = currentUser?.profilePhoto;

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 flex-shrink-0">
      {/* Left – Menu Toggle */}
      <button
        onClick={onMenuClick}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <Menu size={22} className="text-gray-500" />
      </button>

      {/* Right – Profile Only */}
      <div className="relative group">
        <button className="flex items-center gap-3 hover:bg-gray-50 rounded-xl transition-all px-3 py-1.5">
          {/* Avatar */}
          <div className="relative">
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt={userName}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-orange-100"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                {initials}
              </div>
            )}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
          </div>

          {/* User Info */}
          <div className="hidden sm:flex flex-col items-start">
            <span className="text-sm font-semibold text-gray-800 leading-tight">
              {userName}
            </span>
            <span className="text-[11px] text-gray-400 capitalize">{userRole}</span>
          </div>

          <ChevronDown size={16} className="text-gray-400 transition-transform group-hover:rotate-180" />
        </button>

        {/* Dropdown */}
        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-800">{userName}</p>
            <p className="text-xs text-gray-500 mt-0.5">{currentUser?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors rounded-b-xl flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;