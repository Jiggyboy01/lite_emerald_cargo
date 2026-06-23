"use client";

import { ArrowRight, Package } from "lucide-react";

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative flex flex-col items-center justify-center bg-gradient-to-br from-emerald-dark via-emerald to-emerald-light px-4 py-20 text-center text-white sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.08),transparent_60%)]" />

      <div className="relative z-10 max-w-4xl">
        <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          Ship from Nigeria to{" "}
          <span className="text-gold">UK, US, Canada & More</span>
        </h1>
        <p className="mt-4 text-lg text-white/80 sm:text-xl">
          By Air ✈ and Sea 🚢
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={() => onNavigate("quote")}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-8 py-3 font-semibold text-emerald-dark transition-transform hover:scale-105 sm:w-auto"
          >
            Get a Quote
            <ArrowRight size={20} />
          </button>
          <button
            onClick={() => onNavigate("tracking")}
            className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-white/40 bg-white/10 px-8 py-3 font-semibold backdrop-blur-sm transition-transform hover:scale-105 sm:w-auto"
          >
            Track Shipment
            <Package size={20} />
          </button>
        </div>
      </div>

      <div className="relative z-10 mt-16 grid w-full max-w-5xl grid-cols-2 gap-4 rounded-xl bg-white/10 px-6 py-6 backdrop-blur-md sm:grid-cols-4 sm:px-10">
        {[
          { value: "50+", label: "Countries" },
          { value: "2K+", label: "Packages" },
          { value: "98%", label: "On-Time" },
          { value: "24/7", label: "Support" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-2xl font-bold text-gold sm:text-3xl">
              {stat.value}
            </div>
            <div className="mt-1 text-xs uppercase tracking-wider text-white/70">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
