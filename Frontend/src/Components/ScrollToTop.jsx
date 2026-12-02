import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const isFirstMount = useRef(true);

  useLayoutEffect(() => {
    // Skip on first mount — let the initial page load naturally
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    // Back/Forward button — let browser restore its own scroll position
    if (navigationType === "POP") {
      return;
    }

    // Hash anchor (#section) — scroll to that element
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id) || document.querySelector(`[name="${id}"]`);
      if (el) {
        el.scrollIntoView({ block: "start", behavior: "auto" });
        return;
      }
    }

    // Normal link click — INSTANT scroll to top (before paint)
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, hash, navigationType]);

  return null;
};

export default ScrollToTop;