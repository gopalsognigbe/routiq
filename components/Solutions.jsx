"use client";

import { useState, useEffect } from "react";
import { handleLearnMore } from "@/lib/navigation";

function LearnMoreButton({ solution }) {
  return (
    <button
      type="button"
      onClick={() => handleLearnMore(solution)}
      className="rounded-full bg-zinc-800 px-5 py-2.5 text-sm text-white transition-colors hover:bg-zinc-700"
    >
      Learn more →
    </button>
  );
}

function TextBlock({ title, description }) {
  return (
    <div className="flex h-full min-h-[200px] flex-col justify-between rounded-3xl bg-zinc-900 p-6 md:min-h-[320px] md:p-10">
      <div>
        <h3 className="mb-4 text-2xl font-normal text-white md:text-3xl">{title}</h3>
        <p className="max-w-xs text-sm leading-relaxed text-gray-400 md:text-base">
          {description}
        </p>
      </div>
      <LearnMoreButton solution={title} />
    </div>
  );
}

function VisualBlock({ children }) {
  return (
    <div className="flex min-h-[200px] items-center justify-center overflow-hidden rounded-3xl bg-zinc-800 p-6 md:min-h-[320px] md:p-10">
      {children}
    </div>
  );
}

function TrackNotification() {
  const [trackStatus, setTrackStatus] = useState("transit");

  useEffect(() => {
    const interval = setInterval(() => {
      setTrackStatus((prev) => (prev === "transit" ? "delivered" : "transit"));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-xs rounded-2xl bg-zinc-700 p-5 transition-all duration-700 ease-in-out">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
            trackStatus === "transit" ? "bg-blue-500/20" : "bg-green-500/20"
          }`}
        >
          {trackStatus === "transit" ? (
            <svg
              className="h-5 w-5 text-blue-400 motion-safe:animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5 text-green-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>

        <div className="transition-all duration-700 ease-in-out">
          {trackStatus === "transit" ? (
            <>
              <p className="text-sm font-medium text-white">
                Shipment in transit...
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Package EX-4821 is on its way and awaiting confirmation.
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-medium text-green-400">
                Shipment delivered ✓
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Package EX-4821 has arrived at its destination successfully.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ShipBookingCard() {
  const [shipStatus, setShipStatus] = useState("idle");
  const [showCheck, setShowCheck] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShipStatus((prev) => (prev === "idle" ? "booked" : "idle"));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (shipStatus !== "booked") {
      setShowCheck(false);
      return;
    }

    const timer = setTimeout(() => setShowCheck(true), 500);
    return () => clearTimeout(timer);
  }, [shipStatus]);

  return (
    <div className="w-full max-w-xs rounded-2xl bg-zinc-700 p-6 transition-all duration-300">
      <p className="mb-4 text-sm font-medium text-white">Book a shipment</p>

      {shipStatus === "idle" ? (
        <>
          <div className="mb-3 flex w-full items-center justify-between rounded-xl border border-zinc-500 bg-zinc-600 px-4 py-3">
            <span className="text-sm text-gray-400">Select carrier...</span>
            <svg
              className="h-4 w-4 text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 9l6 6 6-6"
              />
            </svg>
          </div>

          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-full bg-zinc-500 py-3 text-center text-sm text-zinc-300"
          >
            🚚 Ship Now
          </button>
        </>
      ) : (
        <>
          <div className="mb-3 flex w-full items-center justify-between rounded-xl border border-blue-500/50 bg-zinc-600 px-4 py-3">
            <div className="flex items-center gap-2">
              <span aria-hidden="true">🚛</span>
              <span className="text-sm text-white">DHL Express</span>
              <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs text-green-400">
                Fastest
              </span>
            </div>
            <svg
              className="h-4 w-4 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 9l6 6 6-6"
              />
            </svg>
          </div>

          <button
            type="button"
            className="flex w-full scale-95 items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-medium text-black transition-all duration-300"
          >
            {showCheck ? (
              <span className="text-base" aria-hidden="true">
                ✓
              </span>
            ) : (
              <svg
                className="h-4 w-4 motion-safe:animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
            )}
            Shipping...
          </button>
        </>
      )}
    </div>
  );
}

function RouteDiagram() {
  const [routeStatus, setRouteStatus] = useState("empty");
  const [step, setStep] = useState(0);

  const routes = [
    { label: "🛣️ Highway", className: "bg-blue-500/20 text-blue-400" },
    { label: "✈️ Air freight", className: "bg-green-500/20 text-green-400" },
    { label: "🚢 Sea route", className: "bg-purple-500/20 text-purple-400" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRouteStatus((prev) => (prev === "empty" ? "animating" : "empty"));
      setStep(0);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (routeStatus !== "animating") return;

    const interval = setInterval(() => {
      setStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 600);
    return () => clearInterval(interval);
  }, [routeStatus]);

  const isAnimating = routeStatus === "animating";

  return (
    <div className="flex w-full max-w-sm items-center gap-3">
      <div
        className={`flex items-center gap-2 rounded-xl bg-zinc-600 px-3 py-2 transition-all duration-500 ${
          isAnimating && step >= 1 ? "ring-2 ring-blue-400/40" : ""
        }`}
      >
        <span aria-hidden="true">📍</span>
        <span className="text-sm text-white">Paris</span>
      </div>

      <div className="flex flex-1 flex-col items-center">
        <div
          className={`flex h-3 w-full items-center transition-all duration-500 ${
            isAnimating && step >= 1 ? "opacity-100" : "opacity-30"
          }`}
        >
          <div
            className={`h-0.5 flex-1 transition-all duration-500 ${
              isAnimating && step >= 1
                ? "bg-blue-400"
                : "border-t border-dashed border-zinc-600 bg-transparent"
            }`}
          />
          {isAnimating && step >= 1 && (
            <span className="px-1 text-xs text-blue-400 transition-all duration-300">
              →
            </span>
          )}
        </div>

        <div className="flex w-full flex-col items-center gap-2 py-2">
          {routes.map((route, index) => {
            const routeStep = index + 1;
            const isVisible = isAnimating && step >= routeStep;
            const isActive = isAnimating && step === routeStep + 1;

            return (
              <div
                key={route.label}
                className={`flex flex-col items-center transition-all duration-500 ${
                  isAnimating
                    ? isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-20"
                    : "opacity-30"
                }`}
              >
                {index > 0 && (
                  <div
                    className={`h-3 border-l-2 transition-all duration-500 ${
                      isVisible
                        ? "border-solid border-green-400/60"
                        : "border-dashed border-zinc-600"
                    }`}
                  />
                )}
                <div
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-500 ${route.className} ${
                    isActive ? "scale-105 ring-2 ring-green-400/50" : ""
                  }`}
                >
                  {route.label}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={`flex h-3 w-full items-center transition-all duration-500 ${
            isAnimating && step >= 3 ? "opacity-100" : "opacity-30"
          }`}
        >
          {isAnimating && step >= 3 && (
            <span className="px-1 text-xs text-green-400 transition-all duration-300">
              →
            </span>
          )}
          <div
            className={`h-0.5 flex-1 transition-all duration-500 ${
              isAnimating && step >= 3
                ? "bg-green-400"
                : "border-t border-dashed border-zinc-600 bg-transparent"
            }`}
          />
        </div>
      </div>

      <div
        className={`flex items-center gap-2 rounded-xl bg-zinc-600 px-3 py-2 transition-all duration-500 ${
          isAnimating && step >= 3 ? "ring-2 ring-green-400/40" : ""
        }`}
      >
        <span aria-hidden="true">🏁</span>
        <span className="text-sm text-white">Lagos</span>
      </div>
    </div>
  );
}

function DeliverConfirmation() {
  const [deliverStatus, setDeliverStatus] = useState("idle");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDeliverStatus((prev) => {
        if (prev === "idle") return "in-transit";
        if (prev === "in-transit") return "delivered";
        return "idle";
      });
      setProgress(0);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (deliverStatus === "idle") {
      setProgress(0);
      return;
    }

    const target = deliverStatus === "in-transit" ? 65 : 100;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= target) return prev;
        return Math.min(prev + 5, target);
      });
    }, 80);
    return () => clearInterval(interval);
  }, [deliverStatus]);

  return (
    <div className="w-full max-w-xs rounded-2xl bg-zinc-700 p-6 transition-all duration-500">
      <div
        className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full text-xl transition-all duration-500 ${
          deliverStatus === "delivered" ? "bg-green-400" : "bg-white"
        }`}
      >
        {deliverStatus === "delivered" ? "✓" : "🚚"}
      </div>

      <p className="text-center text-sm font-medium text-white transition-all duration-500">
        {deliverStatus === "idle" && "Awaiting dispatch"}
        {deliverStatus === "in-transit" && "Out for delivery"}
        {deliverStatus === "delivered" && "Delivered"}
      </p>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-zinc-600">
        <div
          className={`h-full rounded-full transition-all duration-300 ease-out ${
            deliverStatus === "delivered" ? "bg-green-400" : "bg-white"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p
        className={`mt-2 text-center text-xs transition-all duration-500 ${
          deliverStatus === "delivered" ? "text-green-400" : "text-gray-400"
        }`}
      >
        {deliverStatus === "idle" && "Preparing shipment..."}
        {deliverStatus === "in-transit" && "Driver en route · ETA 2h"}
        {deliverStatus === "delivered" && "On time · 2 days early"}
      </p>
    </div>
  );
}

export default function Solutions() {
  return (
    <section id="solutions" className="bg-black px-4 py-12 md:px-8 md:py-24 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 text-3xl font-normal text-white md:text-4xl lg:text-5xl">
          Unlock your logistics power
        </h2>
        <p className="mb-16 max-w-md text-base text-gray-400">
          Leverage the most reliable flows for moving goods across the globe.
        </p>

        {/* Ligne 1 — Track */}
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextBlock
            title="Track"
            description="Crystal-clear visibility on every shipment. Know exactly where your goods are, at every step, in real time."
          />
          <VisualBlock>
            <TrackNotification />
          </VisualBlock>
        </div>

        {/* Ligne 2 — Ship */}
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <VisualBlock>
            <ShipBookingCard />
          </VisualBlock>
          <TextBlock
            title="Ship"
            description="Book across 200+ carriers worldwide with a single integration. Domestic and international, covered."
          />
        </div>

        {/* Ligne 3 — Route */}
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextBlock
            title="Route"
            description="AI-powered routing to minimize cost, time and carbon footprint. Move smarter, not just faster."
          />
          <VisualBlock>
            <RouteDiagram />
          </VisualBlock>
        </div>

        {/* Ligne 4 — Deliver */}
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <VisualBlock>
            <DeliverConfirmation />
          </VisualBlock>
          <TextBlock
            title="Deliver"
            description="Last-mile delivery optimized for speed and customer satisfaction. From warehouse to doorstep, seamlessly."
          />
        </div>
      </div>
    </section>
  );
}
