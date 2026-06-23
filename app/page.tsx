"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import QuoteCalculator from "@/components/QuoteCalculator";
import TrackingSection from "@/components/TrackingSection";
import ContactForm from "@/components/ContactForm";

function getHash(): string {
  if (typeof window === "undefined") return "home";
  return window.location.hash.replace("#", "") || "home";
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    setActiveSection(getHash());
    const onHashChange = () => setActiveSection(getHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleNavigate = (section: string) => {
    window.location.hash = section;
    setActiveSection(section);
  };

  return (
    <>
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      {activeSection === "home" && <Hero onNavigate={handleNavigate} />}
      {activeSection === "services" && <Services />}
      {activeSection === "quote" && <QuoteCalculator />}
      {activeSection === "tracking" && <TrackingSection />}
      {activeSection === "contact" && <ContactForm />}
    </>
  );
}
