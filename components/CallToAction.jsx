"use client";

import { useEffect, useRef, useState } from "react";

const transactions = [
  { id: "TRK-8821...F3c", label: "Paris, FR → Lagos, NG · 2.4T" },
  { id: "TRK-2291...A7b", label: "Shanghai, CN → Dubai, UAE · 14.8T" },
  { id: "TRK-5512...D9e", label: "New York, US → London, UK · 0.8T" },
  { id: "TRK-3301...B2f", label: "Mumbai, IN → Nairobi, KE · 5.2T" },
  { id: "TRK-7743...C4a", label: "São Paulo, BR → Lisbon, PT · 3.1T" },
  { id: "TRK-9981...E6d", label: "Tokyo, JP → Sydney, AU · 7.6T" },
];

export default function CallToAction() {
  const canvasRef = useRef(null);
  const [txIndex, setTxIndex] = useState(0);
  const [txVisible, setTxVisible] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setTxVisible(false);

      setTimeout(() => {
        setTxIndex((prev) => (prev + 1) % transactions.length);
        setTxVisible(true);
      }, 600);
    }, 3000);

    return () => clearInterval(cycle);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId;
    let rotation = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const POINT_COUNT = 600;
    const points = [];

    for (let i = 0; i < POINT_COUNT; i++) {
      const phi = Math.acos(-1 + (2 * i) / POINT_COUNT);
      const theta = Math.sqrt(POINT_COUNT * Math.PI) * phi;
      points.push({
        phi,
        theta,
        connectionTimer: Math.random() * 100,
        connectionDuration: 60 + Math.random() * 80,
        connectedTo: Math.floor(Math.random() * POINT_COUNT),
      });
    }

    const projectPoint = (phi, theta, rot) => {
      const x = Math.sin(phi) * Math.cos(theta + rot);
      const y = Math.cos(phi);
      const z = Math.sin(phi) * Math.sin(theta + rot);

      const perspective = 1 + z * 0.3;
      const radius = Math.min(canvas.width, canvas.height) * 0.38;

      return {
        x: canvas.width / 2 + x * radius * perspective,
        y: canvas.height / 2 + y * radius * perspective,
        z,
        visible: z > -0.2,
        opacity: Math.max(0, (z + 0.5) * 0.8),
      };
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      rotation += 0.003;

      points.forEach((point) => {
        const proj = projectPoint(point.phi, point.theta, rotation);
        if (!proj.visible) return;

        ctx.beginPath();
        ctx.arc(proj.x, proj.y, proj.z > 0 ? 1.2 : 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${proj.opacity * 0.7})`;
        ctx.fill();

        point.connectionTimer += 1;

        if (point.connectionTimer < point.connectionDuration) {
          const target = points[point.connectedTo];
          const projTarget = projectPoint(
            target.phi,
            target.theta,
            rotation,
          );

          if (projTarget.visible) {
            const progress = point.connectionTimer / point.connectionDuration;
            const lineOpacity =
              progress < 0.5 ? progress * 2 : (1 - progress) * 2;

            ctx.beginPath();
            ctx.moveTo(proj.x, proj.y);
            ctx.lineTo(projTarget.x, projTarget.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineOpacity * 0.25})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        } else if (point.connectionTimer >= point.connectionDuration + 60) {
          point.connectionTimer = 0;
          point.connectionDuration = 60 + Math.random() * 80;
          point.connectedTo = Math.floor(Math.random() * POINT_COUNT);
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-black"
      style={{ minHeight: "100vh" }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-50 md:opacity-[0.85]"
      />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center md:px-8 lg:px-16">
        <h2 className="mb-8 max-w-sm text-4xl font-normal leading-tight text-white md:max-w-xl md:text-5xl lg:max-w-3xl lg:text-7xl">
          Smart logistics
          <br />
          for modern companies
        </h2>

        <button
          type="button"
          onClick={() => {
            const el = document.getElementById("contact-form");
            el?.scrollIntoView({ behavior: "smooth" });
            el?.focus();
          }}
          className="mb-24 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all duration-200 hover:scale-105 hover:bg-gray-100 md:px-8 md:py-4 md:text-base"
        >
          Connect with us
        </button>

        <div
          className="min-w-0 rounded-full border border-zinc-700/50 bg-zinc-800/70 px-4 py-2 text-center backdrop-blur-md md:min-w-72 md:px-6 md:py-3"
          style={{
            opacity: txVisible ? 1 : 0,
            transform: txVisible ? "translateY(0)" : "translateY(4px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          <p className="mb-0.5 font-mono text-xs tracking-wide text-gray-400">
            {transactions[txIndex].id}
          </p>
          <p className="text-xs font-medium text-white md:text-sm">
            {transactions[txIndex].label}
          </p>
        </div>
      </div>
    </section>
  );
}
