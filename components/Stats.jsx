"use client";

import { useState, useEffect, useRef } from "react";

const stats = [
  {
    value: 8,
    prefix: "$",
    suffix: "B+",
    label: "shipment value managed per year",
    duration: 2000,
  },
  {
    value: 9997,
    prefix: ">",
    suffix: "%",
    label: "on-time delivery rate",
    duration: 2500,
    decimal: true,
  },
  {
    value: 30,
    prefix: "<",
    suffix: "min",
    label: "average route optimization time",
    duration: 1500,
  },
];

const useCountUp = (target, duration = 2000, started) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let startTime = null;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(target * easeOut));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [started, target, duration]);

  return count;
};

function StatNumber({ value, prefix, suffix, duration, started, decimal }) {
  const count = useCountUp(value, duration, started);

  const display = decimal ? (count / 100).toFixed(2) : count;

  return (
    <p className="mb-3 text-4xl font-normal leading-none text-white md:text-5xl lg:text-6xl">
      {prefix}
      {display}
      {suffix}
    </p>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.4 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [started]);

  return (
    <section
      ref={sectionRef}
      className="bg-zinc-950 px-4 py-12 md:px-8 md:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-3xl font-normal text-white md:text-4xl lg:text-5xl">
          Proven at scale
        </h2>
        <p className="max-w-sm text-base leading-relaxed text-gray-400">
          Routiq has moved billions in shipment value, for thousands of
          businesses, across 150+ countries.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-zinc-800 p-6 text-center md:p-10"
            >
              <StatNumber
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
                duration={item.duration}
                started={started}
                decimal={item.decimal}
              />
              <p className="text-sm font-normal text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
