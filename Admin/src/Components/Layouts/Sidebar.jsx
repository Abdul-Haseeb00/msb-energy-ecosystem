import React, { useState } from "react";
import Logo from "../../assets/Logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  ChevronDown,
  Crown,
} from "lucide-react";
import Button from "../Common/Button";

const Sidebar = () => {
  const [isProductOpen, setIsProductOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // helper to check active path
  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  // shared classes for active/inactive button
  const navButtonClasses = (path) =>
    `w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
      isActive(path)
        ? "bg-orange-500 text-white"
        : "text-gray-700 hover:bg-gray-50"
    }`;

  const submenuParentClasses = (path) =>
    `w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
      isActive(path) ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:bg-gray-50"
    }`;

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          {Logo ? (
            <div className="flex justify-center items-center w-full">
              <img
                src={Logo}
                alt="ECON LPG Logo"
                className="h-20 w-auto object-contain"
              />
            </div>
          ) : (
            <>
              <div className="relative">
                <div className="w-10 h-12 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
                  <div className="w-6 h-8 bg-gradient-to-t from-orange-500 to-yellow-400 rounded-full"></div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-orange-500">ECON</span>
                <span className="text-xs text-gray-500 -mt-1">LPG</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        {/* Dashboard */}
        <button
          className={navButtonClasses("/")}
          onClick={() => navigate("/")}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Dashboard</span>
        </button>

        {/* Product */}
        <div className="mb-2">
          <button
            onClick={() => setIsProductOpen(!isProductOpen)}
            className={submenuParentClasses("/products")}
          >
            <div className="flex items-center gap-3">
              <Package size={20} />
              <span>Product</span>
            </div>
            <ChevronDown
              size={16}
              className={`transition-transform ${isProductOpen ? "rotate-180" : ""}`}
            />
          </button>

          {isProductOpen && (
            <div className="mt-1 ml-4 space-y-1">
              <Button onClick={() => navigate("/products")}>
                Product List
              </Button>
            </div>
          )}
        </div>

        {/* Orders */}
        <button
          className={navButtonClasses("/orders")}
          onClick={() => navigate("/orders")}
        >
          <div className="flex items-center gap-3">
            <ShoppingCart size={20} />
            <span>Orders</span>
          </div>
        </button>

        {/* Customers */}
        <button
          className={navButtonClasses("/customer")}
          onClick={() => navigate("/customer")}
        >
          <Users size={20} />
          <span>Customers</span>
        </button>

        {/* Subscription */}
        <button
          className={navButtonClasses("/subscription")}
          onClick={() => navigate("/subscription")}
        >
          <Crown size={20} />
          <span>Subscription</span>
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;