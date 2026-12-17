"use client";

import { useState } from "react";

export default function Footer() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setSubmitting(true);
    setError("");
    setSent(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send message");
      }

      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer id="contact" className="bg-[#0A0D1A] text-slate-300 pt-16 pb-8">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand + Address + Map Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="flex items-center gap-2 text-white font-extrabold tracking-wider text-lg"
            >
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

            {/* Embedded Map below Address */}
            <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <iframe
                title="FITNEZZ Club Location Map"
                src="https://maps.google.com/maps?q=Chennai%20Fitness%20Studio&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-36 w-full border-0 grayscale-[20%] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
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
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="h-3.5 w-1 rounded-full bg-[#7A68EE]" />
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#eeeeee]">
                Quick Links
              </h4>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Trainers", href: "#trainers" },
                { label: "Blog", href: "#blog" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center justify-between rounded-xl px-2.5 py-2 text-slate-400 transition-all duration-200 hover:bg-white/[0.07] hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#7A68EE]/60 transition-all duration-200 group-hover:scale-125 group-hover:bg-[#D7F19E]" />
                      <span>{link.label}</span>
                    </span>
                    <span className="text-[11px] opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#9E8FF7]">
                      &rarr;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="h-3.5 w-1 rounded-full bg-[#D7F19E]" />
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Support
              </h4>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              {["Membership", "Privacy Policy", "Terms of Service", "FAQ"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#contact"
                      className="group flex items-center justify-between rounded-xl px-2.5 py-2 text-slate-400 transition-all duration-200 hover:bg-white/[0.07] hover:text-white"
                    >
                      <span className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D7F19E]/60 transition-all duration-200 group-hover:scale-125 group-hover:bg-[#7A68EE]" />
                        <span>{item}</span>
                      </span>
                      <span className="text-[11px] opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#D7F19E]">
                        &rarr;
                      </span>
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact Us
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Have a question about memberships or personal coaching? Send us a
              quick message.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#7A68EE] focus:outline-none"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your email"
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#7A68EE] focus:outline-none"
              />
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help you?"
                className="w-full resize-none rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#7A68EE] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#7A68EE] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#6A57E0] disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
            {error && (
              <p className="mt-2 text-[11px] font-medium text-rose-400">
                {error}
              </p>
            )}
            {sent && (
              <p className="mt-2 text-[11px] font-medium text-emerald-400">
                Message sent! Saved successfully.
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
