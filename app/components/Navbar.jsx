"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#blog" },
  { label: "Services", href: "#services" },
  { label: "Trainers", href: "#trainers" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  return (
    <header className="sticky top-0 z-50 w-full bg-[#18191F]/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => setActive("Home")}
          className="text-sm font-extrabold uppercase tracking-[0.2em] text-white"
        >
          FITNEZZ
        </a>

        {/* Center Links with Active Underline */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`pb-1 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-b-2 border-[#B469C9] text-white"
                    : "border-b-2 border-transparent text-slate-400 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Dark Rounded Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="rounded-xl border border-white/15 bg-[#262730] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:border-[#B469C9]/60 hover:bg-[#2F303B]"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="md:hidden rounded-xl border border-white/15 bg-[#262730] p-2 text-slate-200 transition hover:bg-white/10"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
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
        <div className="md:hidden border-t border-white/10 bg-[#18191F] px-5 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                setActive(item.label);
                setOpen(false);
              }}
              className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                active === item.label
                  ? "bg-white/10 text-white border-l-2 border-[#B469C9]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl border border-white/15 bg-[#262730] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}
