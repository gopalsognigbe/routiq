"use client";

import { useEffect, useRef } from "react";
import { useEscapeKey, useBodyScrollLock } from "@/lib/motion";

export default function Modal({ title, children, onClose, titleId = "modal-title" }) {
  const closeRef = useRef(null);

  useEscapeKey(true, onClose);
  useBodyScrollLock(true);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-w-md rounded-2xl bg-zinc-900 p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-lg text-2xl text-gray-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label="Close"
        >
          ×
        </button>
        <h3 id={titleId} className="mb-4 pr-10 text-xl font-medium text-white">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}
