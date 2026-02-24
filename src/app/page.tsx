"use client";

import BackgroundBlobs from "./components/landing/BackgroundBlobs";
import FooterContact from "./components/landing/FooterContact";
import Hero from "./components/landing/Hero";
import Navbar from "./components/landing/Navbar";
import OrderSteps from "./components/landing/OrderSteps";
import Packages from "./components/landing/Packages";
import Testimonials from "./components/landing/Testimonials";
import Variants from "./components/landing/Variants";
import Why from "./components/landing/Why";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--ink)]">
      <main className="relative overflow-hidden">
        <BackgroundBlobs />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 sm:px-10 sm:pt-28 lg:px-16">
          <Navbar />
          <Hero />
          <Variants />
          <Why />
          <Packages />
          <Testimonials />
          <OrderSteps />
          <FooterContact />
        </div>
      </main>
    </div>
  );
}
