"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon } from "./Icons";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Trainers", href: "#trainers" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      if (window.scrollY > 40) {
        setScrolled(true);
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "translate-y-0 opacity-100 pointer-events-auto bg-black/95 backdrop-blur-xl border-b border-white/20 shadow-lg shadow-[#7A68EE]/25"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => setActive("Home")}
          className="group flex items-center gap-2.5 text-white font-extrabold tracking-wider text-lg"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#7A68EE] text-sm font-black shadow-md transition-transform duration-300 group-hover:scale-105">
            F
          </span>
          <span className="flex items-center gap-1">
            <span>FITNEZZ</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#D7F19E]" />
          </span>
        </a>

        {/* Centered Frosted Pill Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/25 bg-white/15 p-1 backdrop-blur-md">
          {NAV_LINKS.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-white text-[#7A68EE] shadow-sm"
                    : "text-white/90 hover:bg-white/20 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#contact"
            className="text-xs font-semibold text-white/90 transition hover:text-white"
          >
            Contact
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#7A68EE] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D7F19E] hover:text-[#111827]"
          >
            <span>Get Started</span>
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="md:hidden rounded-xl border border-white/25 bg-white/15 p-2 text-white backdrop-blur-md transition hover:bg-white/25"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden border-t border-white/20 bg-[#7A68EE]/95 px-5 py-4 space-y-2 backdrop-blur-xl shadow-lg">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                setActive(item.label);
                setOpen(false);
              }}
              className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                active === item.label
                  ? "bg-white text-[#7A68EE]"
                  : "text-white/90 hover:bg-white/15 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#7A68EE]"
          >
            <span>Get Started</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  );
}
