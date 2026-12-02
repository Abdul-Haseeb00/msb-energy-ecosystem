import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useRef,
  useCallback,
} from "react";
import API from "../API/axiosInstance";
import OrangeDotsLoader from "../Components/Loaders/Loaders.jsx"; 
const ADMIN_URL = "http://localhost:5174";
const CLIENT_URL = "http://localhost:5173";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Refresh token deduplication
  const isRefreshing = useRef(false);
  const refreshPromise = useRef(null);

  // Prevent duplicate logout / redirect loops
  const isLoggingOut = useRef(false);

  // Safety timeout for initial auth check
  const authCheckTimeout = useRef(null);

  // ─── Logout ─────────────────────────────────────────
  const logout = useCallback(async (options = {}) => {
    const { silent = false, redirect = true } = options;

    // Prevent concurrent logout calls
    if (isLoggingOut.current) return;
    isLoggingOut.current = true;

    try {
      if (!silent) {
        // Fire‑and‑forget logout API – ignore result
        await API.post("/auth/logout", {}, { withCredentials: true });
      }
    } catch (err) {
      // Logout can fail silently – we still clear state
    } finally {
      setCurrentUser(null);

      if (redirect) {
        const target = window.location.origin === ADMIN_URL ? CLIENT_URL : "/";
        // Only redirect if we're not already at the target (prevents reload loops)
        const currentPath = window.location.origin + window.location.pathname;
        const targetPath = target.startsWith("http") ? target : window.location.origin + target;

        if (currentPath !== targetPath) {
          window.location.href = target;
        }
      }

      isLoggingOut.current = false;
    }
  }, []);

  // ─── Refresh Access Token ──────────────────────────
  const refreshAccessToken = useCallback(async () => {
    // If refresh already in progress, return the existing promise
    if (isRefreshing.current && refreshPromise.current) {
      return refreshPromise.current;
    }

    isRefreshing.current = true;
    refreshPromise.current = API.post(
      "/auth/refresh-token",
      {},
      { withCredentials: true }
    )
      .then((res) => res)
      .catch((err) => {
        throw err;
      })
      .finally(() => {
        isRefreshing.current = false;
        refreshPromise.current = null;
      });

    return refreshPromise.current;
  }, []);

  // ─── Axios Response Interceptor ────────────────────
  useEffect(() => {
    const interceptor = API.interceptors.response.use(
      (response) => response,

      async (error) => {
        const originalRequest = error.config;

        // Network error – no response (backend unreachable) → just reject
        if (!error.response) {
          return Promise.reject(error);
        }

        // If this request was marked to skip refresh (e.g. initial auth check)
        // just reject immediately – the caller handles 401 itself
        if (originalRequest?.skipRefresh) {
          return Promise.reject(error);
        }

        // If refresh endpoint itself fails → log out immediately
        if (originalRequest?.url?.includes("/auth/refresh-token")) {
          await logout({ silent: true });
          return Promise.reject(error);
        }

        // If logout endpoint fails → already logging out, no further action
        if (originalRequest?.url?.includes("/auth/logout")) {
          return Promise.reject(error);
        }

        // For other 401s, try to refresh ONCE
        if (
          error.response.status === 401 &&
          !originalRequest._retry
        ) {
          originalRequest._retry = true;

          try {
            await refreshAccessToken();
            // Retry the original request with the new access token
            return API(originalRequest);
          } catch (refreshError) {
            // Refresh token also expired → force logout
            console.error("Refresh token expired, logging out");
            await logout({ silent: true });
            return Promise.reject(refreshError);
          }
        }

        // All other errors just pass through
        return Promise.reject(error);
      }
    );

    return () => {
      API.interceptors.response.eject(interceptor);
    };
  }, [logout, refreshAccessToken]);

  // ─── Initial Session Check ─────────────────────────
  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      try {
        // Add timeout so the app never hangs forever on first load
        const res = await API.get("/auth/me", {
          withCredentials: true,
          skipRefresh: true,   // Don't let interceptor auto-refresh here
          timeout: 8000,       // 8s max – fail fast if backend is down
        });

        if (!isMounted) return;

        const userData = res.data?.user;

        if (userData) {
          // If admin accidentally on customer site → redirect to admin
          if (
            userData.role === "admin" &&
            window.location.origin === CLIENT_URL
          ) {
            window.location.replace(ADMIN_URL);
            return;
          }

          setCurrentUser(userData);
        } else {
          setCurrentUser(null);
        }
      } catch (err) {
        // Expected 401 = no active session → just stay logged out, no loop
        if (err.response?.status === 401) {
          if (isMounted) setCurrentUser(null);
        } else {
          // Network / timeout / server error
          if (err.code === "ECONNABORTED" || err.code === "ERR_NETWORK") {
            console.warn("Auth check timed out or network error");
          } else if (err.response?.status !== 401) {
            console.error("Auth check failed:", err);
          }
          if (isMounted) setCurrentUser(null);
        }
      } finally {
        if (isMounted) {
          setIsAuthLoading(false);
        }
        // Clear safety timeout if set
        if (authCheckTimeout.current) {
          clearTimeout(authCheckTimeout.current);
          authCheckTimeout.current = null;
        }
      }
    };

    // Safety net: force loading off after 10s no matter what
    authCheckTimeout.current = setTimeout(() => {
      if (isMounted) {
        setIsAuthLoading(false);
      }
    }, 10000);

    verifySession();

    return () => {
      isMounted = false;
      if (authCheckTimeout.current) {
        clearTimeout(authCheckTimeout.current);
      }
    };
  }, []);

  // ─── Login ─────────────────────────────────────────
  const login = useCallback((userData) => {
    setCurrentUser(userData);
  }, []);

  // ─── Update User ───────────────────────────────────
  const updateCurrentUser = useCallback((updatedData) => {
    setCurrentUser((prev) => (prev ? { ...prev, ...updatedData } : null));
  }, []);

  // ─── Context Value ─────────────────────────────────
  const contextValue = {
    currentUser,
    login,
    logout,
    updateCurrentUser,
    isAuthenticated: !!currentUser,
    isAdmin: currentUser?.role === "admin",
    isAuthLoading,
  };

  // ─── Full‑screen Loader ────────────────────────────
  if (isAuthLoading) {
    return (
      <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
  <OrangeDotsLoader size="lg" />
          <p className="text-sm text-gray-500">Checking session…</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// ─── useAuth Hook ────────────────────────────────────
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};