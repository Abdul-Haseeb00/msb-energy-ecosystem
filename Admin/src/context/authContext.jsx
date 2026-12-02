import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import API from "../Components/API/axiosInstance";
import OrangeDotsLoader from "../Components/Loaders/Loaders.jsx";

const CLIENT_URL = "http://localhost:5173";

const AuthContext = createContext(null);

// ─────────────────────────────────────────────────────────────
// Custom Hook
// ─────────────────────────────────────────────────────────────
export const useAuth = () => {
  const contextValue = useContext(AuthContext);

  if (!contextValue) {
    throw new Error(
      "useAuth must be used within an AuthProvider"
    );
  }

  return contextValue;
};

// ─────────────────────────────────────────────────────────────
// Provider
// ─────────────────────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  // true while checking auth
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Prevent multiple refresh requests
  const isRefreshing = useRef(false);

  // Shared refresh promise
  const refreshPromise = useRef(null);

  // Prevent state updates after unmount
  const isMounted = useRef(true);

  // Prevent concurrent logout / redirect loops
  const isLoggingOut = useRef(false);

  // Safety timeout for initial auth check
  const authCheckTimeout = useRef(null);

  // ───────────────────────────────────────────────────────────
  // Logout Handler
  // ───────────────────────────────────────────────────────────
  const handleLogout = useCallback(async (options = {}) => {
    const { silent = false, redirect = true } = options;

    // Prevent concurrent logout calls
    if (isLoggingOut.current) return;
    isLoggingOut.current = true;

    try {
      if (!silent) {
        await API.post(
          "/auth/logout",
          {},
          { withCredentials: true }
        );
      }
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      if (isMounted.current) {
        setCurrentUser(null);
      }

      if (redirect) {
        const target = `${CLIENT_URL}?showLogin=true`;
        const current = window.location.href;
        // Only redirect if we're not already there (prevents reload loop)
        if (current !== target) {
          window.location.replace(target);
        }
      }

      isLoggingOut.current = false;
    }
  }, []);

  // ───────────────────────────────────────────────────────────
  // Login Handler
  // ───────────────────────────────────────────────────────────
  const handleLogin = useCallback((userData) => {
    const normalizedUser = {
      id: userData.id,
      fullName: userData.fullName,
      email: userData.email,
      role: userData.role,
      profilePhoto: userData.profilePhoto,
    };

    setCurrentUser(normalizedUser);
  }, []);

  // ───────────────────────────────────────────────────────────
  // Update Current User
  // ───────────────────────────────────────────────────────────
  const updateCurrentUser = useCallback((updates) => {
    setCurrentUser((prevUser) =>
      prevUser
        ? {
            ...prevUser,
            ...updates,
          }
        : null
    );
  }, []);

  // ───────────────────────────────────────────────────────────
  // Refresh Access Token
  // ───────────────────────────────────────────────────────────
  const refreshAccessToken = useCallback(async () => {
    // If refresh already running → wait for same promise
    if (
      isRefreshing.current &&
      refreshPromise.current
    ) {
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

  // ───────────────────────────────────────────────────────────
  // Axios Interceptor
  // ───────────────────────────────────────────────────────────
  useEffect(() => {
    const responseInterceptor =
      API.interceptors.response.use(
        (response) => response,

        async (error) => {
          const originalRequest = error.config;

          // No server response
          if (!error.response) {
            return Promise.reject(error);
          }

          // If request was marked to skip refresh (e.g. initial auth check)
          // just reject – the caller handles 401 itself
          if (originalRequest?.skipRefresh) {
            return Promise.reject(error);
          }

          // Ignore refresh endpoint itself
          if (
            originalRequest?.url?.includes(
              "/auth/refresh-token"
            )
          ) {
            return Promise.reject(error);
          }

          // Ignore logout endpoint
          if (
            originalRequest?.url?.includes("/auth/logout")
          ) {
            return Promise.reject(error);
          }

          // Retry only once
          if (
            error.response.status === 401 &&
            !originalRequest._retry
          ) {
            originalRequest._retry = true;

            try {
              // Refresh access token
              await refreshAccessToken();

              // Retry original request
              return API(originalRequest);
            } catch (refreshError) {
              console.error(
                "Refresh token expired"
              );

              await handleLogout({ silent: true });

              return Promise.reject(
                refreshError
              );
            }
          }

          return Promise.reject(error);
        }
      );

    return () => {
      API.interceptors.response.eject(
        responseInterceptor
      );
    };
  }, [
    handleLogout,
    refreshAccessToken,
  ]);

  // ───────────────────────────────────────────────────────────
  // Verify Admin Session
  // ───────────────────────────────────────────────────────────
  useEffect(() => {
    isMounted.current = true;

    const verifyAdminSession = async () => {
      try {
        const response = await API.get(
          "/auth/me",
          {
            withCredentials: true,
            skipRefresh: true,    // ← don't let interceptor auto-refresh
            timeout: 8000,          // ← fail fast if backend is down
          }
        );

        if (!isMounted.current) return;

        const userData = response.data?.user;

        // No user
        if (!userData) {
          if (isMounted.current) setIsAuthLoading(false);
          const target = `${CLIENT_URL}?showLogin=true`;
          if (window.location.href !== target) {
            window.location.replace(target);
          }
          return;
        }

        // Not admin
        if (userData.role !== "admin") {
          if (isMounted.current) setIsAuthLoading(false);
          const target = `${CLIENT_URL}?showLogin=true`;
          if (window.location.href !== target) {
            window.location.replace(target);
          }
          return;
        }

        // Valid admin
        setCurrentUser(userData);

      } catch (error) {
        // Expected 401 = no active session → just redirect once
        if (error.response?.status === 401) {
          // silently handle
        } else if (
          error.code === "ECONNABORTED" ||
          error.code === "ERR_NETWORK"
        ) {
          console.warn(
            "Auth check timed out or network error"
          );
        } else if (error.response?.status !== 401) {
          console.error(
            "Session check failed:",
            error
          );
        }

        if (isMounted.current) {
          setCurrentUser(null);
        }

        const target = `${CLIENT_URL}?showLogin=true`;
        if (window.location.href !== target) {
          window.location.replace(target);
        }

      } finally {
        if (isMounted.current) {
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
      if (isMounted.current) {
        setIsAuthLoading(false);
      }
    }, 10000);

    verifyAdminSession();

    return () => {
      isMounted.current = false;
      if (authCheckTimeout.current) {
        clearTimeout(authCheckTimeout.current);
      }
    };
  }, []);

  // ───────────────────────────────────────────────────────────
  // Derived Values
  // ───────────────────────────────────────────────────────────
  const isAuthenticated =
    !!currentUser;

  const isAdmin =
    currentUser?.role === "admin";

  // ───────────────────────────────────────────────────────────
  // Context Value
  // ───────────────────────────────────────────────────────────
  const contextValue = {
    currentUser,
    isAuthLoading,
    isAuthenticated,
    isAdmin,

    handleLogin,
    handleLogout,
    updateCurrentUser,
  };

  // ───────────────────────────────────────────────────────────
  // Full Screen Loader
  // ───────────────────────────────────────────────────────────
  if (isAuthLoading) {
    return (
      <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <OrangeDotsLoader size="lg" />

          <p className="text-sm text-gray-500">
            Verifying session...
          </p>
        </div>
      </div>
    );
  }

  // ───────────────────────────────────────────────────────────
  // Provider Render
  // ───────────────────────────────────────────────────────────
  return (
    <AuthContext.Provider
      value={contextValue}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;