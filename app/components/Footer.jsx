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
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#090A0F] text-slate-400 pt-20 pb-10"
    >
      {/* Subtle purple radial glow (bottom-right) & faint dot texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_75%,rgba(180,105,201,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:22px_22px] opacity-30" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + Live Status Card + Social Pills */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-block text-2xl font-extrabold uppercase tracking-[0.22em] text-white"
            >
              FITBEGIN
            </a>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Curated workouts, modern studios, certified coaches—engineered for
              bold, confident athletes.
            </p>

            {/* Live Status Card */}
            <div className="mt-7 flex max-w-[270px] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#B469C9]/60">
                <span className="h-2 w-2 rounded-full bg-[#B469C9]" />
              </span>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Live Club Status
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#B469C9] leading-tight">
                  12+ studios
                </div>
                <div className="text-sm font-bold text-white leading-tight">
                  active now
                </div>
              </div>
            </div>

            {/* Social Square Pills */}
            <div className="mt-7 flex items-center gap-3">
              {["IG", "in", "YT"].map((label) => (
                <a
                  key={label}
                  href="#home"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xs font-bold text-slate-200 transition hover:border-[#B469C9]/60 hover:bg-white/10 hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Explore
            </h4>
            <ul className="mt-6 space-y-3.5 text-sm text-slate-400">
              <li>
                <a href="#home" className="transition hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#trainers" className="transition hover:text-white">
                  Trainers
                </a>
              </li>
              <li>
                <a href="#blog" className="transition hover:text-white">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Company
            </h4>
            <ul className="mt-6 space-y-3.5 text-sm text-slate-400">
              <li>
                <a href="#about" className="transition hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-white">
                  Membership
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-white">
                  Term &amp; Condition
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Contact Us
            </h4>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400">
              Drop your details for studio tours, personal coaching, and
              membership inquiries.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
             
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#B469C9] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="shrink-0 rounded-xl bg-[#B469C9] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#a357b8] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send"}
                </button>
              </div>
            </form>

            {error && (
              <p className="mt-3 text-xs font-medium text-rose-400">
                {error}
              </p>
            )}
            {sent ? (
              <p className="mt-3 text-xs font-medium text-emerald-400">
                Message sent! Saved successfully.
              </p>
            ) : (
              <p className="mt-3 text-xs text-slate-500">
                No spam. Just direct coach replies and studio updates.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Divider & Copyright Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>&copy; 2026 FITNEZZ. Crafted for motion over stasis.</p>
          <p>
            Need a custom workout plan?{" "}
            <a
              href="#contact"
              className="font-semibold text-white underline underline-offset-4 transition hover:text-[#B469C9]"
            >
              Request a coach call
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
