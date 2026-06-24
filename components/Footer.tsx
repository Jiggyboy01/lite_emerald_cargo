"use client";

import Image from "next/image";

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-100 text-gray-700">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center"
        >
          <Image
            src="/logo.png"
            alt="Lite Emerald Cargo"
            width={140}
            height={40}
          />
        </button>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          {["Home", "Services", "Quote", "Tracking", "Contact"].map(
            (label) => (
              <button
                key={label}
                onClick={() => onNavigate(label.toLowerCase())}
                className="transition-colors hover:text-emerald"
              >
                {label}
              </button>
            )
          )}
        </div>

        <p className="text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Lite Emerald Cargo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}