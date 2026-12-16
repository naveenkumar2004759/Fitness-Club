"use client";

import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer id="contact" className="bg-[#0A0D1A] text-slate-300 pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-2 text-white font-extrabold tracking-wider text-lg">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#7A68EE] text-white text-xs font-black">
                F
              </span>
              <span>FITNEZZ</span>
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-400">
              Your everyday destination for strength, conditioning, mindfulness,
              and sustainable fitness results.
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
              124 Wellness Avenue, Suite 200
              <br />
              Open Daily: 5:30 AM – 10:30 PM
            </div>

            <div className="mt-5 flex items-center gap-3">
              {["IG", "FB", "YT"].map((label) => (
                <a
                  key={label}
                  href="#home"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[10px] font-bold text-slate-300 transition hover:border-[#7A68EE] hover:bg-[#7A68EE] hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#eeeeee]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#about" className="hover:text-white">About Us</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#trainers" className="hover:text-white">Trainers</a></li>
              <li><a href="#blog" className="hover:text-white">Blog</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Support
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li><a href="#contact" className="hover:text-white">Membership</a></li>
              <li><a href="#contact" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#contact" className="hover:text-white">Terms of Service</a></li>
              <li><a href="#contact" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Newsletter
            </h4>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Get weekly workout tips, nutrition guides, and club updates
              delivered straight to your inbox.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#7A68EE] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-[#7A68EE] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#6A57E0]"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-[11px] font-medium text-emerald-400">
                Thanks for subscribing!
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-slate-500 sm:flex-row">
          <p>&copy; 2026 FITNEZZ Club. All rights reserved.</p>
          <p>Designed for modern fitness communities.</p>
        </div>
      </div>
    </footer>
  );
}
