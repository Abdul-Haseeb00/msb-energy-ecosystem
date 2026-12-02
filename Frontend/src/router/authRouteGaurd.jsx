import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useIsMobile } from "../hooks/useIsMobile";

export default function AuthRouteGuard({ children }) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // only act once we know for sure what the device is
    if (isMobile === null) return;

    if (!isMobile) {
      const authPaths = ["/login", "/register", "/forgot-password"];
      if (authPaths.includes(location.pathname)) {
        navigate("/", { replace: true });
      }
    }
  }, [isMobile, location.pathname, navigate]);

  // if still determining, show nothing (or a simple loader)
  if (isMobile === null) return null;

  // on desktop, we already redirected (if on an auth path), so render nothing
  if (!isMobile) return null;

  return children;
}