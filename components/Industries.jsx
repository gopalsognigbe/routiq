"use client";

import { useState, useEffect, useRef } from "react";
import { handleLearnMore } from "@/lib/navigation";
import { usePrefersReducedMotion } from "@/lib/motion";

const industries = [
  {
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>
    ),
    industry: "E-commerce",
    statValue: 120,
    statSuffix: "+",
    statPrefix: "",
    statLabel: "global markets served",
    clientIcon: "◈",
    clientName: "ShopNow",
    description:
      "ShopNow scaled from 5 to 120 global markets in under 6 months, powered by Routiq's intelligent routing engine.",
  },
  {
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      </svg>
    ),
    industry: "Manufacturing",
    statValue: 4,
    statSuffix: "B",
    statPrefix: "$",
    statLabel: "monthly shipment value",
    clientIcon: "◎",
    clientName: "Manufex",
    description:
      "Manufex optimizes over 50,000 daily routes with Routiq's AI engine, cutting logistics costs by 28%.",
  },
  {
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    industry: "Retail & FMCG",
    statValue: 10,
    statSuffix: "M+",
    statPrefix: "",
    statLabel: "daily deliveries managed",
    clientIcon: "⬡",
    clientName: "FreshCart",
    description:
      "FreshCart powers every order, return and exchange through Routiq, reducing delivery failures by 60%.",
  },
];

const useCountUp = (target, duration = 2000, startCounting, reducedMotion) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;
    if (reducedMotion) {
      setCount(target);
      return;
    }

    let startTime = null;
    const startValue = 0;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(startValue + target * easeOut);

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [startCounting, target, duration, reducedMotion]);

  return count;
};

function StatNumber({
  value,
  prefix,
  suffix,
  hasStarted,
  duration = 2000,
  reducedMotion,
}) {
  const count = useCountUp(value, duration, hasStarted, reducedMotion);

  return (
    <p className="mb-2 text-5xl font-normal leading-none text-white md:text-6xl lg:text-7xl">
      {prefix}
      {count}
      {suffix}
    </p>
  );
}

export default function Industries() {
  const sectionRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="bg-black px-4 py-12 md:px-8 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 text-3xl font-normal text-white md:text-4xl lg:text-5xl">
          Modern businesses scale with Routiq
        </h2>
        <p className="mb-16 max-w-md text-base leading-relaxed text-gray-400">
          The fastest growing, most ambitious companies optimize their logistics
          with Routiq.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {industries.map((item, index) => (
            <div
              key={item.industry}
              onClick={() => handleLearnMore(item.industry, "industry")}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleLearnMore(item.industry, "industry");
                }
              }}
              role="button"
              tabIndex={0}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl bg-zinc-900 p-6 transition-colors duration-300 hover:bg-zinc-800 md:p-8"
            >
              <div>
                <div className="mb-8 flex items-center gap-2 text-gray-400">
                  {item.icon}
                  <span className="text-sm font-medium">{item.industry}</span>
                </div>

                <StatNumber
                  value={item.statValue}
                  prefix={item.statPrefix}
                  suffix={item.statSuffix}
                  hasStarted={hasStarted}
                  duration={2000}
                  reducedMotion={reducedMotion}
                />
                <p className="mb-8 text-xs uppercase tracking-wider text-gray-400">
                  {item.statLabel}
                </p>
              </div>

              <div>
                <div className="mb-6 border-t border-zinc-700" />

                <div className="mb-4 flex items-center gap-2">
                  <span className="text-lg text-white">{item.clientIcon}</span>
                  <span className="text-base font-semibold tracking-wide text-white">
                    {item.clientName}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center gap-1 text-gray-600 transition-colors duration-300 group-hover:text-white">
                  <span className="text-sm">Learn more</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
