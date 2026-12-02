import { Link, useNavigate } from "react-router-dom";
import { forwardRef, useCallback } from "react";

// ─── Instant scroll helper ───
const instantScroll = () => {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

// ─── SmartLink: scrolls to top BEFORE React Router navigates ───
export const SmartLink = forwardRef(({ to, onClick, children, ...props }, ref) => {
  const handleClick = useCallback((e) => {
    instantScroll();        // ← scroll FIRST
    if (onClick) onClick(e);
  }, [onClick]);

  return (
    <Link ref={ref} to={to} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
});

SmartLink.displayName = "SmartLink";

export const useSmartNavigate = () => {
  const navigate = useNavigate();

  return useCallback((to, options) => {
    instantScroll();        
    navigate(to, options);  
  }, [navigate]);
};