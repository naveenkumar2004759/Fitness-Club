import Reveal from "./Reveal";
import { ArrowRightIcon } from "./Icons";

const TOPICS = [
  "Personal Training",
  "Weight Lifting",
  "Yoga & Pilates",
  "Nutrition",
  "Cardio",
  "HIIT",
  "Recovery",
];

export default function BlogSection() {
  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Journal &amp; Tips
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Latest From Our Blog
            </h2>
          </div>
          <a
            href="#blog"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-[#111827] transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
          >
            <span>View All Articles</span>
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        {/* Featured Wide Card */}
        <Reveal className="mt-10">
          <a
            href="#blog"
            className="group relative block h-[320px] sm:h-[380px] overflow-hidden rounded-[28px] bg-[#08132B] shadow-lg shadow-slate-900/10"
          >
            <img
              src="/images/blog-featured.jpg"
              alt="Best full-body home workouts"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08132B]/90 via-[#08132B]/25 to-transparent" />

            <span className="absolute top-5 left-5 rounded-full bg-[#2563EB] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
              Featured • 5 Min Read
            </span>

            <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-lg rounded-2xl border border-white/15 bg-[#08132B]/70 p-5 text-white backdrop-blur-xl transition-colors duration-300 group-hover:bg-[#08132B]/85">
              <h3 className="text-xl font-extrabold leading-snug sm:text-2xl">
                Best Full-Body Home Workouts
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Build strength, mobility, and endurance in 25 minutes a day with
                zero equipment required.
              </p>
              <div className="mt-3.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60A5FA] group-hover:text-white">
                <span>Read Article</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </a>
        </Reveal>

        {/* 3-Column Bento Row */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Ice-Blue Running Guide */}
          <Reveal delay={60}>
            <div className="flex h-[270px] flex-col justify-between rounded-[28px] border border-[#DBEAFE] bg-[#EFF6FF] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#2563EB]/10">
              <div>
                <span className="inline-block rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2563EB] shadow-sm">
                  Running • 4 Min Read
                </span>
                <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#111827]">
                  Ready, Set, Go! How to Start Running to Stay Fit
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Beginner pacing tips, warm-up drills, and weekly mileage
                  milestones for a consistent routine.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#BFDBFE] pt-3">
                <a
                  href="#blog"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] hover:text-[#2563EB]"
                >
                  <span>Warmup Guide</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#blog"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  <span>Read More</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Overcoming Laziness in Sports (New Outdoor Runner Photo) */}
          <Reveal delay={120}>
            <a
              href="#blog"
              className="group relative block h-[270px] overflow-hidden rounded-[28px] bg-[#08132B]"
            >
              <img
                src="/images/blog-running.jpg"
                alt="Overcoming laziness in sports"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-black/55 via-transparent to-[#08132B]/75 p-6 text-white">
                <h3 className="max-w-xs text-lg font-extrabold uppercase leading-snug">
                  Overcoming Laziness in Sports
                </h3>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#93C5FD] group-hover:text-white">
                  <span>Read Mindset Tips</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </a>
          </Reveal>

          {/* Card 3: Recovery Photo Card */}
          <Reveal delay={180} className="sm:col-span-2 lg:col-span-1">
            <a
              href="#blog"
              className="group relative block h-[270px] overflow-hidden rounded-[28px] bg-[#08132B]"
            >
              <img
                src="/images/blog-stretch.jpg"
                alt="Flexibility and mobility essentials"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#08132B]/90 via-[#08132B]/30 to-transparent p-6 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#60A5FA]">
                  Recovery • 3 Min Read
                </span>
                <div className="mt-1 flex items-center justify-between gap-3">
                  <h3 className="text-base font-extrabold leading-snug sm:text-lg">
                    Flexibility &amp; Mobility Essentials
                  </h3>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>
        </div>

        {/* Bottom Popular Topics Strip */}
        <Reveal delay={220}>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#F8FAFF] px-5 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-xs font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                Popular Topics:
              </span>
              {TOPICS.map((topic) => (
                <span
                  key={topic}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  {topic}
                </span>
              ))}
            </div>

            <a
              href="#blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>Explore All</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
