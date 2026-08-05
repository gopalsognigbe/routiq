"use client";

import { useState, useEffect, useRef } from "react";
import { prefersReducedMotion, useBodyScrollLock, useEscapeKey } from "@/lib/motion";

const solutionsItems = [
  {
    title: "Track",
    description: "Real-time visibility on every shipment",
    href: "#solutions",
  },
  {
    title: "Ship",
    description: "Book across 200+ carriers worldwide",
    href: "#solutions",
  },
  {
    title: "Route",
    description: "AI-powered routing optimization",
    href: "#solutions",
  },
  {
    title: "Deliver",
    description: "Last-mile delivery at scale",
    href: "#solutions",
  },
];

const industriesItems = [
  {
    title: "E-commerce",
    description: "Scale globally with smart routing",
    href: "#industries",
  },
  {
    title: "Manufacturing",
    description: "Optimize your supply chain",
    href: "#industries",
  },
  {
    title: "Retail & FMCG",
    description: "Last-mile at any scale",
    href: "#industries",
  },
];

const companyItems = [
  {
    title: "About",
    description: "Learn more about Routiq",
    href: "#",
  },
  {
    title: "Careers",
    description: "Join our team",
    href: "#",
  },
];

const mobileLinks = [
  { label: "Solutions", id: "solutions" },
  { label: "Industries", id: "industries" },
  { label: "Company", id: null },
  { label: "Contact", id: "contact" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function LogoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 fill-white"
      aria-hidden="true"
    >
      <path d="M4 4 L20 12 L4 20 Z" opacity="0.5" />
      <path d="M8 6 L18 12 L8 18 Z" />
    </svg>
  );
}

function NavDropdown({
  id,
  label,
  items,
  activeDropdown,
  onToggle,
  scrollTo,
}) {
  const isOpen = activeDropdown === id;

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={(e) => {
          e.stopPropagation();
          onToggle(id);
        }}
        className={`text-sm text-white transition-opacity hover:opacity-70 ${focusRing}`}
      >
        {label}
      </button>

      {isOpen && (
        <div
          className="absolute left-0 top-full z-50 mt-3 min-w-64 rounded-xl bg-gray-900 p-4 shadow-xl"
          role="menu"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.title} role="none">
                <a
                  href={item.href}
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.href === "#") return;
                    scrollTo(item.href.slice(1));
                  }}
                  className={`block rounded-lg px-3 py-2 transition-colors hover:bg-gray-800 ${focusRing}`}
                >
                  <span className="block text-sm font-medium text-white">
                    {item.title}
                  </span>
                  <span className="block text-xs text-gray-400">
                    {item.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const mobilePanelRef = useRef(null);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
    setActiveDropdown(null);
    setMobileOpen(false);
  };

  useBodyScrollLock(mobileOpen);
  useEscapeKey(mobileOpen || activeDropdown !== null, () => {
    if (mobileOpen) setMobileOpen(false);
    else setActiveDropdown(null);
  });

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const panel = mobilePanelRef.current;
    if (!panel) return;

    const focusables = panel.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    first?.focus();

    function trap(event) {
      if (event.key !== "Tab" || focusables.length === 0) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    panel.addEventListener("keydown", trap);
    return () => {
      panel.removeEventListener("keydown", trap);
      menuButtonRef.current?.focus();
    };
  }, [mobileOpen]);

  function toggleDropdown(id) {
    setActiveDropdown((prev) => (prev === id ? null : id));
  }

  return (
    <div className="sticky top-0 z-50 bg-black">
      <nav
        ref={navRef}
        className="relative z-50 flex items-center justify-between px-4 py-5 md:px-8"
        aria-label="Primary"
      >
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({
              top: 0,
              behavior: prefersReducedMotion() ? "auto" : "smooth",
            });
            setMobileOpen(false);
          }}
          className={`flex items-center gap-2 ${focusRing}`}
        >
          <LogoIcon />
          <span className="text-lg font-medium text-white">Routiq</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <NavDropdown
            id="solutions"
            label="Solutions"
            items={solutionsItems}
            activeDropdown={activeDropdown}
            onToggle={toggleDropdown}
            scrollTo={scrollTo}
          />
          <NavDropdown
            id="industries"
            label="Industries"
            items={industriesItems}
            activeDropdown={activeDropdown}
            onToggle={toggleDropdown}
            scrollTo={scrollTo}
          />
          <NavDropdown
            id="company"
            label="Company"
            items={companyItems}
            activeDropdown={activeDropdown}
            onToggle={toggleDropdown}
            scrollTo={scrollTo}
          />
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className={`text-sm font-semibold text-white transition-opacity hover:opacity-70 ${focusRing}`}
          >
            Contact
          </button>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={`p-2 text-white md:hidden ${focusRing}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={mobilePanelRef}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-black md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {mobileLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => {
                if (link.id) {
                  scrollTo(link.id);
                } else {
                  setMobileOpen(false);
                }
              }}
              className={`min-h-11 px-4 text-2xl font-normal text-white transition-colors hover:text-gray-400 ${focusRing}`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
