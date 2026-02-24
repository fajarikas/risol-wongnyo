"use client";

import {
  FiHome,
  FiGrid,
  FiPackage,
  FiShoppingBag,
  FiClock,
  FiMapPin,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { href: "#hero", label: "Home", icon: FiHome },
    { href: "#varian", label: "Varian", icon: FiGrid },
    { href: "#paket", label: "Paket", icon: FiPackage },
    { href: "#cara", label: "Cara Pesan", icon: FiShoppingBag },
  ];

  const infoItems = [
    { icon: FiClock, text: "10.00 - 20.00" },
    { icon: FiMapPin, text: "Pangkal Pinang" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      // variants={fadeUp}
      initial="hidden"
      animate="show"
      className={`fixed top-0 left-0 right-0 z-50 border-b border-[var(--red-700-10)] px-6 py-5 max-w-7xl mx-auto transition-colors sm:px-10 lg:px-16 ${
        isScrolled || isOpen
          ? "bg-[var(--background)]/95 backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="pulse-soft shadow-red-soft-xs flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--red-600)] text-xl text-white">
              R
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-[var(--red-600)]">
                Risol Wongnyo
              </p>
              <p className="font-display text-xl font-semibold text-[var(--red-900)]">
                Renyah Lumer
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="landing-nav"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--red-600-20)] bg-white/80 text-[var(--red-700)] transition hover:border-[var(--red-600)] hover:text-[var(--red-600)] sm:hidden"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <div className="hidden items-center gap-2 text-xs font-semibold text-[var(--muted)] sm:flex">
          {infoItems.map((item) => (
            <span
              key={item.text}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--red-600-20)] px-3 py-2"
            >
              <item.icon /> {item.text}
            </span>
          ))}
          <a
            href="#cara"
            className="shadow-red-soft-xs inline-flex items-center gap-2 rounded-full bg-[var(--red-600)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--red-500)]"
          >
            <FiShoppingBag />
            Pesan
          </a>
        </div>
      </div>
      <nav
        id="landing-nav"
        className={`mt-4 ${
          isOpen ? "flex" : "hidden"
        } flex-col gap-3 text-sm font-semibold text-[var(--red-700)] sm:flex sm:flex-row sm:flex-wrap`}
      >
        <div className="flex flex-wrap gap-2 sm:hidden">
          {infoItems.map((item) => (
            <span
              key={item.text}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--red-600-20)] px-3 py-2 text-xs text-[var(--muted)]"
            >
              <item.icon /> {item.text}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--red-600-20)] bg-white/70 px-4 py-2 transition hover:border-[var(--red-600)] hover:text-[var(--red-600)]"
            >
              <item.icon />
              {item.label}
            </a>
          ))}
          <a
            href="#cara"
            className="shadow-red-soft-xs inline-flex items-center gap-2 rounded-full bg-[var(--red-600)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--red-500)] sm:hidden"
          >
            <FiShoppingBag />
            Pesan Sekarang
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
