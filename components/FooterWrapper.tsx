"use client";

import { useCallback } from "react";
import Footer from "./Footer";

export default function FooterWrapper() {
  const handleNavigate = useCallback((section: string) => {
    window.location.hash = section;
  }, []);

  return <Footer onNavigate={handleNavigate} />;
}
