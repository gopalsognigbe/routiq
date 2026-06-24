"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToSection } from "@/lib/navigation";

const HERO_SECTION = "min-h-screen bg-black px-4 pb-0 md:px-8";

function HeroVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }
  }, []);

  return (
    <div className="mx-4 mt-12 w-auto overflow-hidden rounded-2xl md:mx-8 lg:mx-16">
      <video
        ref={videoRef}
        src="/hero-office.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="h-[35vh] w-full object-cover object-center md:h-[45vh] lg:h-[55vh]"
      />
    </div>
  );
}

function NewsModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-w-md rounded-2xl bg-zinc-900 p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-2xl text-gray-400 transition-colors hover:text-white"
          aria-label="Close"
        >
          ×
        </button>
        <h3 className="mb-4 pr-8 text-xl font-medium text-white">
          Routiq raises $45M Series A
        </h3>
        <p className="text-sm leading-relaxed text-gray-400">
          We are thrilled to announce our Series A funding round led by
          top-tier logistics investors. This funding will accelerate our global
          expansion.
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    function handleOpenNewsModal() {
      setShowModal(true);
    }

    window.addEventListener("open-news-modal", handleOpenNewsModal);
    return () =>
      window.removeEventListener("open-news-modal", handleOpenNewsModal);
  }, []);

  return (
    <section className={HERO_SECTION}>
      <div className="pt-16">
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900/80 px-3 py-1.5 text-xs text-gray-300 transition-colors hover:border-gray-700 hover:text-white md:px-4 md:py-2 md:text-sm"
          >
            Routiq raises $45M Series A
            <span aria-hidden="true">→</span>
          </button>

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            Global logistics for modern businesses
          </h1>

          <p className="mt-6 max-w-xs text-sm leading-relaxed md:max-w-xl md:text-base">
            <span className="text-white">
              Routiq offers real-time visibility and smart routing,
            </span>{" "}
            <span className="text-gray-400">
              to move goods across 200+ carriers worldwide. Optimize your
              supply chain, reach new customers, and reduce costs.
            </span>
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="mt-8 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-200 md:px-8 md:py-4"
          >
            Connect with us
          </button>
        </div>

        <HeroVideo />
      </div>

      {showModal && <NewsModal onClose={() => setShowModal(false)} />}
    </section>
  );
}
