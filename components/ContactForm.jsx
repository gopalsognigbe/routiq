"use client";

import { useEffect, useState } from "react";

const inputClassName =
  "w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-zinc-500 focus:outline-none md:px-5 md:py-4 md:text-base";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    function handlePrefill(event) {
      setFormData((prev) => ({
        ...prev,
        subject: event.detail,
      }));
    }

    window.addEventListener("prefill-contact-subject", handlePrefill);
    return () =>
      window.removeEventListener("prefill-contact-subject", handlePrefill);
  }, []);

  return (
    <section id="contact" className="bg-zinc-950 px-4 py-12 md:px-8 md:py-24 lg:px-16">
      <div className="mx-4 max-w-full text-center md:mx-auto md:max-w-2xl">
        <h2 className="mb-4 text-3xl font-normal text-white md:text-4xl">
          Let&apos;s move the world together
        </h2>
        <p className="mb-12 text-base text-gray-400">
          Tell us about your logistics challenges. Our team will get back to you
          within 24h.
        </p>

        {submitted ? (
          <div className="py-12 text-center">
            <div className="mb-4 text-4xl">✓</div>
            <p className="mb-2 text-xl font-medium text-white">
              Message received!
            </p>
            <p className="text-sm text-gray-400">
              Our team will reach out within 24 hours.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 text-left">
            <input
              id="contact-form"
              type="text"
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={inputClassName}
            />

            <input
              id="contact-email"
              type="email"
              placeholder="your@company.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={inputClassName}
            />

            <input
              id="contact-company"
              type="text"
              placeholder="Company name"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              className={inputClassName}
            />

            <input
              id="contact-subject"
              type="text"
              placeholder="What can we help you with?"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              className={inputClassName}
            />

            <textarea
              placeholder="Tell us about your logistics challenges..."
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className={`${inputClassName} resize-none`}
            />

            <button
              type="button"
              disabled={!formData.email || !formData.name}
              onClick={() => {
                if (!formData.email || !formData.name) return;
                setSubmitted(true);
              }}
              className="w-full rounded-xl bg-white py-4 text-sm font-medium text-black transition-all duration-200 hover:scale-[1.01] hover:bg-gray-100 disabled:opacity-50"
            >
              Send message →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
