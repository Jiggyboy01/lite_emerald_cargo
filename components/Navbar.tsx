"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "Services", id: "services" },
  { label: "Quote", id: "quote" },
  { label: "Tracking", id: "tracking" },
  { label: "Contact", id: "contact" },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: string) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-emerald shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          onClick={() => handleNav("home")}
          className="text-2xl font-bold tracking-widest text-gold"
        >
          LITE EMERALD
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-gold ${
                activeSection === link.id
                  ? "text-gold"
                  : "text-white/90"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col items-center gap-4 bg-emerald-dark pb-6 pt-2 md:hidden">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-gold ${
                activeSection === link.id
                  ? "text-gold"
                  : "text-white/80"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
