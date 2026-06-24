"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoSlider from "@/components/LogoSlider";
import Stats from "@/components/Stats";
import Solutions from "@/components/Solutions";
import Testimonials from "@/components/Testimonials";
import Industries from "@/components/Industries";
import CallToAction from "@/components/CallToAction";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-black min-h-screen text-white">
      <Navbar />
      <Hero />
      <LogoSlider />
      <Stats />
      <Solutions />
      <Testimonials />
      <Industries />
      <CallToAction />
      <ContactForm />
      <Footer />
    </main>
  );
}
