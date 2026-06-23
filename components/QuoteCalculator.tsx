"use client";

import { useState } from "react";

const multipliers: Record<string, number> = {
  UK: 1.0,
  US: 1.2,
  Canada: 1.1,
  Other: 1.5,
};

const deliveryTimes: Record<string, Record<string, string>> = {
  Air: {
    UK: "3–5 business days",
    US: "4–7 business days",
    Canada: "5–8 business days",
    Other: "7–12 business days",
  },
  Sea: {
    UK: "15–22 business days",
    US: "18–28 business days",
    Canada: "20–30 business days",
    Other: "25–40 business days",
  },
};

export default function QuoteCalculator() {
  const [mode, setMode] = useState<"Air" | "Sea">("Air");
  const [destination, setDestination] = useState("UK");
  const [weight, setWeight] = useState<number>(0);

  const rate = mode === "Air" ? 5.5 : 2.2;
  const multiplier = multipliers[destination] ?? 1.5;
  const estimate = weight > 0 ? (rate * multiplier * weight).toFixed(2) : null;

  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-3xl font-bold text-emerald sm:text-4xl">
          Shipping Quote Calculator
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-gray-600">
          Get an instant estimate for your shipment.
        </p>

        <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm sm:p-8">
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Shipping Mode
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as "Air" | "Sea")}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
              >
                <option value="Air">Air Freight</option>
                <option value="Sea">Sea Freight</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Destination
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
              >
                {Object.keys(multipliers).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Weight (kg)
              </label>
              <input
                type="number"
                min={0}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                placeholder="0"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
              />
            </div>
          </div>

          {estimate && (
            <div className="mt-8 rounded-lg border border-emerald/20 bg-emerald/5 p-5 text-center">
              <p className="text-sm text-gray-500">Estimated Price</p>
              <p className="text-3xl font-bold text-emerald">
                ${estimate} USD
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Delivery Time:{" "}
                <span className="font-semibold text-emerald-dark">
                  {deliveryTimes[mode][destination]}
                </span>
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Rate: ${rate.toFixed(2)}/kg × {multiplier}x destination factor
              </p>
            </div>
          )}

          {!estimate && (
            <div className="mt-8 rounded-lg border border-dashed border-gray-300 p-5 text-center text-sm text-gray-400">
              Enter a weight above to see your estimate.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
