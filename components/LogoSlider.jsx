"use client";

const logos = [
  { icon: "▶", name: "Lighter" },
  { icon: "◈", name: "Fanatics" },
  { icon: "●", name: "Privy" },
  { icon: "⊙", name: "Aave" },
  { icon: "⊞", name: "Ostium" },
  { icon: "⊡", name: "Meow" },
  { icon: "◎", name: "Convoy" },
  { icon: "⬡", name: "Flexport" },
];

function LogoGroup({ ariaHidden = false }) {
  return (
    <div
      className="flex items-center"
      aria-hidden={ariaHidden || undefined}
    >
      {logos.map((logo, i) => (
        <div
          key={`${logo.name}-${i}`}
          className="mx-6 flex items-center gap-2 whitespace-nowrap opacity-90 md:mx-10"
        >
          <span className="text-sm font-bold text-white md:text-lg">{logo.icon}</span>
          <span className="text-sm font-bold tracking-wide text-white md:text-lg">
            {logo.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function LogoSlider() {
  return (
    <div className="relative mx-4 overflow-hidden py-8 md:mx-8 lg:mx-16">
      <div
        className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 md:w-24"
        style={{
          background:
            "linear-gradient(to right, #000000 0%, #000000 20%, transparent 100%)",
        }}
      />

      <div
        className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 md:w-24"
        style={{
          background:
            "linear-gradient(to left, #000000 0%, #000000 20%, transparent 100%)",
        }}
      />

      <div className="animate-marquee flex w-fit">
        <LogoGroup />
        <LogoGroup ariaHidden />
      </div>
    </div>
  );
}
