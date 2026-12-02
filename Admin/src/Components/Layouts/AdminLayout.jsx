import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/authContext";
import Sidebar from "./Sidebar";
import Header from "./Header";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user, handleLogout } = useAuth();

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "w-64" : "w-0"
        } overflow-hidden flex-shrink-0`}
      >
        <Sidebar user={user} />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header
          onMenuClick={toggleSidebar}
          isSidebarOpen={isSidebarOpen}
          userName={user?.fullName}
          userEmail={user?.email}
          onLogout={handleLogout}
        />

        {/* Page Content – child routes render here via Outlet */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;