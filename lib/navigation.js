export function scrollToSection(id) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}

export function handleLearnMore(topic, type = "solution") {
  scrollToSection("contact");

  const subject =
    type === "solution"
      ? `Interested in ${topic} solution`
      : `Interested in ${topic}`;

  window.dispatchEvent(
    new CustomEvent("prefill-contact-subject", { detail: subject }),
  );
}

export function openNewsModal() {
  window.dispatchEvent(new CustomEvent("open-news-modal"));
}
