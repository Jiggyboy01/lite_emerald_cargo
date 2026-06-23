"use client";

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-emerald-dark text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate("home")}
          className="text-xl font-bold tracking-widest text-gold"
        >
          LITE EMERALD
        </button>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70">
          {["Home", "Services", "Quote", "Tracking", "Contact"].map(
            (label) => (
              <button
                key={label}
                onClick={() => onNavigate(label.toLowerCase())}
                className="transition-colors hover:text-gold"
              >
                {label}
              </button>
            )
          )}
        </div>

        <p className="text-center text-xs text-white/50">
          &copy; {new Date().getFullYear()} Lite Emerald Cargo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
