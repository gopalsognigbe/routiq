"use client";

import { useState } from "react";
import { openNewsModal, scrollToSection } from "@/lib/navigation";

const columns = [
  {
    title: "Solutions",
    links: [
      { label: "Track", href: "#solutions" },
      { label: "Ship", href: "#solutions" },
      { label: "Route", href: "#solutions" },
      { label: "Deliver", href: "#solutions" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "E-commerce", href: "#industries" },
      { label: "Manufacturing", href: "#industries" },
      { label: "Retail & FMCG", href: "#industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", action: "news" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        label: "X (Twitter)",
        href: "https://twitter.com/routiq",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/company/routiq",
        external: true,
      },
      {
        label: "Contact",
        href: "#contact",
      },
    ],
  },
];

function LegalModal({ title, content, onClose }) {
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
        <h3 className="mb-4 pr-8 text-xl font-medium text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-gray-400">{content}</p>
      </div>
    </div>
  );
}

export default function Footer() {
  const [legalModal, setLegalModal] = useState(null);

  function handleLinkClick(e, link) {
    if (link.external) return;

    e.preventDefault();

    if (link.action === "news") {
      openNewsModal();
      return;
    }

    if (link.href === "#") return;

    scrollToSection(link.href.slice(1));
  }

  return (
    <footer className="bg-zinc-950 px-4 pb-8 pt-12 md:px-8 md:pt-20 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:gap-16">
          <div className="max-w-xs shrink-0">
            <div className="mb-6 flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 fill-white"
                aria-hidden="true"
              >
                <path d="M4 4 L20 12 L4 20 Z" opacity="0.5" />
                <path d="M8 6 L18 12 L8 18 Z" />
              </svg>
              <span className="text-lg font-medium text-white">Routiq</span>
            </div>

            <p className="mb-2 text-sm font-semibold text-white">
              Smart Logistics
            </p>

            <p className="text-sm text-gray-500">
              ©2026 Routiq Technologies, Inc.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="mb-5 text-sm font-medium text-white">
                  {col.title}
                </p>

                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href || "#"}
                        target={link.external ? "_blank" : undefined}
                        rel={
                          link.external ? "noopener noreferrer" : undefined
                        }
                        onClick={(e) => handleLinkClick(e, link)}
                        className="cursor-pointer text-sm text-gray-400 transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal("terms")}
                className="text-xs text-gray-500 transition-colors duration-200 hover:text-gray-300"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("privacy")}
                className="text-xs text-gray-500 transition-colors duration-200 hover:text-gray-300"
              >
                Privacy
              </button>
            </div>

            <p className="max-w-xl text-xs leading-relaxed text-gray-600">
              Routiq provides technology infrastructure only. Logistics and
              freight services are delivered by our certified carrier partners
              under their own operating licenses.
            </p>
          </div>
        </div>
      </div>

      {legalModal === "terms" && (
        <LegalModal
          title="Terms of Service"
          content="By using Routiq's platform, you agree to our terms governing access to logistics technology services. Carrier operations remain subject to each partner's own licenses and operating agreements."
          onClose={() => setLegalModal(null)}
        />
      )}

      {legalModal === "privacy" && (
        <LegalModal
          title="Privacy Policy"
          content="Routiq collects and processes business contact information solely to provide logistics platform services. We do not sell personal data and apply industry-standard security measures to protect your information."
          onClose={() => setLegalModal(null)}
        />
      )}
    </footer>
  );
}
