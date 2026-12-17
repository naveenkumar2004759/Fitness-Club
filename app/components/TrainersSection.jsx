"use client";

import { useRef, useState } from "react";
import Reveal from "./Reveal";
import { ArrowRightIcon, ChevronRightIcon, StarIcon } from "./Icons";

const TRAINERS = [
  {
    name: "Alex Mercer",
    role: "Strength & Conditioning",
    exp: "8+ Yrs",
    rating: "4.9",
    tags: ["Powerlifting", "Hypertrophy"],
    image: "/images/trainer-1.jpg",
  },
  {
    name: "Sara Lin",
    role: "HIIT & Mobility Coach",
    exp: "6+ Yrs",
    rating: "5.0",
    tags: ["HIIT", "Flexibility"],
    image: "/images/trainer-2.jpg",
  },
  {
    name: "Marcus Cole",
    role: "Athletic Performance",
    exp: "7+ Yrs",
    rating: "4.9",
    tags: ["Agility", "Endurance"],
    image: "/images/trainer-3.jpg",
  },
  {
    name: "David Vance",
    role: "Bodybuilding Specialist",
    exp: "10+ Yrs",
    rating: "4.8",
    tags: ["Sculpting", "Nutrition"],
    image: "/images/trainer-4.jpg",
  },
  {
    name: "Elena Rostova",
    role: "Yoga & Recovery Coach",
    exp: "7+ Yrs",
    rating: "5.0",
    tags: ["Vinyasa", "Breathwork"],
    image: "/images/service-yoga.jpg",
  },
  {
    name: "Ryan Hayes",
    role: "Functional Fitness",
    exp: "5+ Yrs",
    rating: "4.9",
    tags: ["Core", "Kettlebells"],
    image: "/images/about-workout.jpg",
  },
];

export default function TrainersSection() {
  const trackRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

  function scrollCards(direction) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.65);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  function handleScroll() {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    setActiveDot(Math.round(ratio * 2));
  }

  function jumpTo(dotIndex) {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (maxScroll * dotIndex) / 2, behavior: "smooth" });
    setActiveDot(dotIndex);
  }

  return (
    <section
      id="trainers"
      className="relative overflow-hidden bg-white py-20 md:py-24"
    >
      {/* Subtle background pattern & soft glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:28px_28px] opacity-35" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-cyan-200/25 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header + Arrow Controls */}
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Meet The Team
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Our Trainers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Certified specialists dedicated to your technique, accountability,
              and long-term athletic progress.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollCards(-1)}
              aria-label="Previous trainers"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] shadow-sm transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
            >
              <ChevronRightIcon className="h-4 w-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollCards(1)}
              aria-label="Next trainers"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8]"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        {/* Horizontal Card Carousel Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="mt-12 flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TRAINERS.map((trainer, idx) => (
            <div
              key={`${trainer.name}-${idx}`}
              className="group snap-start shrink-0 w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col justify-between rounded-[28px] border border-slate-200/90 bg-white p-5 shadow-[0_8px_30px_rgb(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563EB]/40 hover:shadow-[0_18px_40px_rgb(37,99,235,0.12)]"
            >
              <div>
                {/* Top Gradient Banner with Blended Gym Photo */}
                <div className="relative h-24 overflow-hidden rounded-2xl bg-gradient-to-r from-[#9fa5b8] via-[#b9c1d1] to-[#94a2b9]">
                  <img
                    src="/images/about-workout.jpg"
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover opacity-35 mix-blend-luminosity transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1E3A8A]/75 via-[#2563EB]/45 to-[#3B82F6]/35" />
                  {/* Subtle watermark text */}
                  <span className="pointer-events-none absolute left-4 top-3 text-xs font-black uppercase tracking-[0.28em] text-white/30 select-none">
                    FITNEZZ PRO
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                </div>

                {/* Overlapping Portrait + Rating Row */}
                <div className="relative -mt-12 flex items-end justify-between px-2">
                  <div className="h-24 w-24 overflow-hidden rounded-2xl border-4 border-white bg-[#EFF6FF] shadow-lg transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={trainer.image}
                      alt={trainer.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="mb-1 flex items-center gap-2">
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#1E3A8A]">
                      {trainer.exp}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-600">
                      <StarIcon className="h-3 w-3 text-amber-400" />
                      {trainer.rating}
                    </span>
                  </div>
                </div>

                {/* Trainer Identity */}
                <div className="mt-4 px-1">
                  <h3 className="text-xl font-extrabold text-[#111827] transition-colors group-hover:text-[#2563EB]">
                    {trainer.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    {trainer.role}
                  </p>

                  {/* Skill Tags */}
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {trainer.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-[#F4F7FC] px-3 py-1.5 text-[11px] font-semibold text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <a
                href="#contact"
                className="mt-6 flex items-center justify-between rounded-xl border border-[#DBEAFE] bg-[#F8FAFF] px-4 py-3 text-xs font-bold text-[#1E3A8A] transition-all duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white"
              >
                <span>Schedule Session</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        {/* Carousel Progress Dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {[0, 1, 2].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => jumpTo(dot)}
              aria-label={`Slide group ${dot + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeDot === dot
                  ? "w-7 bg-[#2563EB]"
                  : "w-2 bg-slate-300 hover:bg-[#2563EB]/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
