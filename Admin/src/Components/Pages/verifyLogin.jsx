import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { verifyLoginToken } from "../API/authAPI";
import { useAuth } from "../../context/authContext";

export default function VerifyLogin() {
  const [searchParams] = useSearchParams();
  const rawToken = searchParams.get("token");
  const navigate = useNavigate();
  const { login } = useAuth();

  const [status, setStatus] = useState("verifying");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!rawToken) {
      setStatus("error");
      setErrorMessage("No verification token provided.");
      return;
    }

    let isMounted = true;

    const verify = async () => {
      try {
        const response = await verifyLoginToken(rawToken);

        if (!isMounted) return;

        await login(response.user);

        setStatus("success");

        setTimeout(() => {
          if (isMounted) {
            navigate(response.redirectTo || "/admin/dashboard");
          }
        }, 1500);
      } catch (error) {
        if (isMounted) {
          setStatus("error");
          setErrorMessage(
            error.response?.data?.message ||
              error.message ||
              "Token verification failed. It may have expired."
          );
        }
      }
    };

    verify();

    return () => {
      isMounted = false;
    };
  }, [rawToken, login, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        {status === "verifying" && (
          <>
            <div className="animate-spin w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h2 className="text-xl font-bold text-gray-800">Verifying your login...</h2>
            <p className="text-gray-500 mt-2">Please wait a moment.</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-green-700">Login Successful!</h2>
            <p className="text-gray-500 mt-2">Redirecting to dashboard...</p>
          </>
        )}

        {status === "error" && (
          <>
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-red-700">Verification Failed</h2>
            <p className="text-gray-500 mt-2">{errorMessage}</p>
            <button
              onClick={() => navigate("/login")}
              className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-xl transition"
            >
              Go to Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}