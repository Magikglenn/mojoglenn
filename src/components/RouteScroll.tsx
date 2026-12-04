import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export const RouteScroll = () => {
  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [pathname, hash, key]);
  return null;
};