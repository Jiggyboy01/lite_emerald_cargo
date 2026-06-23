"use client";

import { useState } from "react";
import { Search } from "lucide-react";

interface TrackingData {
  status: string;
  location: string;
  stage: string;
  eta: string;
}

const mockData: Record<string, TrackingData> = {
  "TRK-12345": {
    status: "In Transit",
    location: "Lagos",
    stage: "Cleared",
    eta: "3 days",
  },
  "TRK-67890": {
    status: "Customs Clearance",
    location: "Heathrow",
    stage: "In Progress",
    eta: "5 days",
  },
  "TRK-11111": {
    status: "Delivered",
    location: "Toronto",
    stage: "Cleared",
    eta: "Delivered June 20",
  },
  "TRK-99999": {
    status: "Pending Pickup",
    location: "Lagos",
    stage: "Pending",
    eta: "Awaiting collection",
  },
};

const timelineSteps = ["Order Placed", "Picked Up", "In Transit", "Customs", "Delivered"];

function getTimelineStatus(stage: string, status: string): ("done" | "current" | "pending")[] {
  const stageIndex = timelineSteps.findIndex(
    (s) => s.toLowerCase() === stage.toLowerCase()
  );
  const isDelivered = status === "Delivered";

  return timelineSteps.map((_, i) => {
    if (isDelivered) return "done";
    if (stageIndex === -1) return "pending";
    if (i < stageIndex) return "done";
    if (i === stageIndex) return "current";
    return "pending";
  });
}

export default function TrackingSection() {
  const [trackingId, setTrackingId] = useState("");
  const [result, setResult] = useState<TrackingData | null>(null);
  const [error, setError] = useState("");

  const handleTrack = () => {
    const id = trackingId.trim().toUpperCase();
    if (!id) {
      setError("Please enter a tracking ID.");
      setResult(null);
      return;
    }

    const data = mockData[id];
    if (data) {
      setResult(data);
      setError("");
    } else {
      setResult(null);
      setError("Tracking ID not found. Please check and try again.");
    }
  };

  return (
    <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-3xl font-bold text-emerald sm:text-4xl">
          Track Your Shipment
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-gray-600">
          Enter your tracking ID to get real-time updates.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleTrack()}
            placeholder="e.g. TRK-12345"
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/30"
          />
          <button
            onClick={handleTrack}
            className="flex items-center justify-center gap-2 rounded-lg bg-emerald px-6 py-3 font-semibold text-white transition-transform hover:bg-emerald-light"
          >
            <Search size={18} />
            Track
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Status
                </p>
                <p className="mt-1 font-semibold text-emerald">{result.status}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Location
                </p>
                <p className="mt-1 font-semibold text-emerald">{result.location}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Stage
                </p>
                <p className="mt-1 font-semibold text-emerald">{result.stage}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  ETA
                </p>
                <p className="mt-1 font-semibold text-emerald">{result.eta}</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                {getTimelineStatus(result.stage, result.status).map(
                  (step, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                          step === "done"
                            ? "bg-emerald"
                            : step === "current"
                              ? "bg-gold"
                              : "bg-gray-300"
                        }`}
                      >
                        {step === "done" ? "✓" : i + 1}
                      </div>
                      <p className="mt-1 text-center text-[10px] uppercase tracking-wider text-gray-400">
                        {timelineSteps[i]}
                      </p>
                    </div>
                  )
                )}
              </div>
              <div className="relative mt-[-12px]">
                <div className="mx-auto h-0.5 w-[calc(100%-2rem)] bg-gray-200">
                  <div
                    className="h-full bg-emerald transition-all"
                    style={{
                      width: `${
                        ((getTimelineStatus(result.stage, result.status).filter((s) => s === "done").length) /
                          (timelineSteps.length - 1)) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
