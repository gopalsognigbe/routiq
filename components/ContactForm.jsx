"use client";

import { useEffect, useState } from "react";

const inputClassName =
  "w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-white placeholder-gray-400 transition-colors focus:border-zinc-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 md:px-5 md:py-4 md:text-base";

const fields = [
  {
    id: "contact-form",
    name: "name",
    type: "text",
    label: "Full name",
    placeholder: "Your full name",
    autoComplete: "name",
    required: true,
  },
  {
    id: "contact-email",
    name: "email",
    type: "email",
    label: "Work email",
    placeholder: "your@company.com",
    autoComplete: "email",
    required: true,
  },
  {
    id: "contact-company",
    name: "company",
    type: "text",
    label: "Company",
    placeholder: "Company name",
    autoComplete: "organization",
    required: false,
  },
  {
    id: "contact-subject",
    name: "subject",
    type: "text",
    label: "Subject",
    placeholder: "What can we help you with?",
    autoComplete: "off",
    required: false,
  },
];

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

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.email || !formData.name) return;
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="bg-zinc-950 px-4 py-12 md:px-8 md:py-24 lg:px-16"
    >
      <div className="mx-4 max-w-full text-center md:mx-auto md:max-w-2xl">
        <h2 className="mb-4 text-3xl font-normal text-white md:text-4xl">
          Let&apos;s move the world together
        </h2>
        <p className="mb-12 text-base text-gray-400">
          Tell us about your logistics challenges. Our team will get back to you
          within 24h.
        </p>

        {submitted ? (
          <div className="py-12 text-center" role="status" aria-live="polite">
            <div className="mb-4 text-4xl" aria-hidden="true">
              ✓
            </div>
            <p className="mb-2 text-xl font-medium text-white">
              Message received!
            </p>
            <p className="text-sm text-gray-400">
              Our team will reach out within 24 hours.
            </p>
          </div>
        ) : (
          <form
            className="flex flex-col gap-4 text-left"
            onSubmit={handleSubmit}
            noValidate
          >
            {fields.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  {field.label}
                  {field.required ? (
                    <span className="text-gray-400"> (required)</span>
                  ) : null}
                </label>
                <input
                  id={field.id}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  required={field.required}
                  aria-required={field.required}
                  value={formData[field.name]}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.name]: e.target.value })
                  }
                  className={inputClassName}
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell us about your logistics challenges..."
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className={`${inputClassName} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={!formData.email || !formData.name}
              className="w-full rounded-xl bg-white py-4 text-sm font-medium text-black transition-all duration-200 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-50 motion-safe:hover:scale-[1.01]"
            >
              Send message →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
