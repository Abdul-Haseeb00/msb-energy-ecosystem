import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import LoginModal from "../components/Modals/LoginModal.jsx";
import RegisterModal from "../components/Modals/RegisterModal.jsx";
import { useIsMobile } from "../hooks/useIsMobile";
import { useSmartNavigate } from "../components/SmartLink";

const MainLayout = () => {
  const [modal, setModal] = useState(null);   // "login" | "register" | "forgot" | null
  const isMobile = useIsMobile();
  const smartNavigate = useSmartNavigate();
  const location = useLocation();

  // ── Resize: mobile → desktop → redirect + open modal ──
  useEffect(() => {
    if (!isMobile) {
      const path = location.pathname;
      if (path === "/login") {
        smartNavigate("/", { replace: true });
        setModal("login");
      } else if (path === "/register") {
        smartNavigate("/", { replace: true });
        setModal("register");
      } else if (path === "/forgot-password") {
        smartNavigate("/", { replace: true });
        setModal("forgot");
      }
    }
  }, [isMobile, location.pathname, smartNavigate]);

  const openRegister = () =>
    isMobile ? smartNavigate("/register") : setModal("register");
  const openLogin = () =>
    isMobile ? smartNavigate("/login") : setModal("login");
  const openForgot = () =>
    isMobile ? smartNavigate("/forgot-password") : setModal("forgot");
  const closeModal = () => setModal(null);

  return (
    <div className="flex flex-col min-h-screen">
      <Header onRegisterClick={openRegister} onLoginClick={openLogin} />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />

      {/* ── Desktop Auth Modals ── */}
      {modal && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]"
          onClick={closeModal}
        >
          <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[380px]">
            {/* ── Register modal – direct, no LoginModal wrapper ── */}
            {modal === "register" ? (
              <RegisterModal
                onClose={closeModal}
                isPage={false}
                onSwitchToLogin={() => setModal("login")}
              />
            ) : (
              /* Login and Forgot go through LoginModal */
              <LoginModal
                onClose={closeModal}
                initialView={modal}   // "login" or "forgot"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MainLayout