import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "wouter";
import { runHomeSectionScroll } from "@/lib/scrollToSection";

export function HomeScrollHandler() {
  const [location] = useLocation();

  useLayoutEffect(() => {
    if (location === "/") {
      runHomeSectionScroll();
    }
  }, [location]);

  useEffect(() => {
    if (location !== "/") return;

    runHomeSectionScroll();

    const onLoad = () => runHomeSectionScroll();
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, [location]);

  return null;
}
