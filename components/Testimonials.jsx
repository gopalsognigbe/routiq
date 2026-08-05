"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/motion";

const testimonials = [
  {
    video: "/testimonials/video-1.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
    name: "Sarah Chen",
    title: "Co-Founder & CEO",
    company: "◈ SHOPNOW",
  },
  {
    video: "/testimonials/video-2.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400",
    name: "James Okafor",
    title: "Head of Supply Chain",
    company: "◎ MANUFEX",
  },
  {
    video: "/testimonials/video-3.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    name: "Priya Patel",
    title: "COO",
    company: "⬡ FRESHCART",
  },
];

function VideoCard({ data, index, active, setActive, reducedMotion }) {
  const videoRef = useRef(null);
  const isActive = index === active;

  useEffect(() => {
    if (!videoRef.current) return;

    if (isActive && !reducedMotion) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      if (!isActive) videoRef.current.currentTime = 0;
    }
  }, [isActive, reducedMotion]);

  return (
    <div
      className={`relative h-64 cursor-pointer overflow-hidden rounded-2xl md:h-[520px] md:rounded-3xl ${
        reducedMotion ? "" : "transition-all duration-700 ease-in-out"
      } ${isActive ? "h-80 md:flex-[3]" : "md:flex-[1]"}`}
      onClick={() => setActive(index)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setActive(index);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`Testimonial from ${data.name}, ${data.title}`}
    >
      <video
        ref={videoRef}
        src={data.video}
        poster={data.thumbnail}
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover object-top ${
          reducedMotion ? "" : "transition-transform duration-700"
        }`}
        style={{
          transform: isActive || reducedMotion ? "scale(1)" : "scale(1.05)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to top,
            rgba(0,0,0,0.9) 0%,
            rgba(0,0,0,0.3) 40%,
            transparent 70%)`,
        }}
      />

      {!isActive && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-colors hover:bg-white/30 md:h-12 md:w-12">
            <svg
              className="ml-0.5 h-5 w-5 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {isActive && (
        <div className="absolute bottom-5 left-5">
          <p className="text-xs font-semibold text-white md:text-sm">
            {data.name}
          </p>
          <p className="mt-0.5 text-xs text-gray-300">{data.title}</p>
        </div>
      )}

      <div className="absolute bottom-5 right-5">
        <span
          className={`font-medium text-white opacity-80 ${
            isActive ? "text-sm" : "text-xs"
          }`}
        >
          {data.company}
        </span>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="bg-black px-4 py-12 md:px-8 md:py-24 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 text-3xl font-normal text-white md:text-4xl lg:text-5xl">
          Trusted by leaders in logistics
        </h2>
        <p className="mb-12 max-w-xl text-base text-gray-400">
          Conversations with operators shaping the future of global trade,
          powered by Routiq.
        </p>

        <div className="flex flex-col gap-3 md:flex-row">
          {testimonials.map((testimonial, index) => (
            <VideoCard
              key={testimonial.name}
              data={testimonial}
              index={index}
              active={active}
              setActive={setActive}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
