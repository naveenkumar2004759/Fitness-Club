import Reveal from "./Reveal";
import { ArrowRightIcon } from "./Icons";

const TOPICS = [
  "Personal Training",
  "Weight Lifting",
  "Yoga & Pilates",
  "Nutrition",
  "Cardio",
  "Diet",
  "Fitness",
  "Healthy Food",
];

export default function BlogSection() {
  return (
    <section id="blog" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header row */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            BLOG
          </h2>
          <a
            href="#blog"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2 text-xs font-bold text-[#111827] transition hover:border-[#7A68EE] hover:bg-[#7A68EE] hover:text-white"
          >
            <span>View All Blog</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Featured Wide Card */}
        <Reveal>
          <div className="group relative mt-8 overflow-hidden rounded-3xl">
            <img
              src="/images/blog-featured.jpg"
              alt="Best full-body home workouts"
              className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[400px]"
            />
            <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm rounded-2xl bg-white/95 backdrop-blur-sm p-5 shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
              <span className="inline-block rounded-full bg-[#F2F0FC] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7A68EE]">
                Featured
              </span>
              <h3 className="mt-2 text-base font-extrabold uppercase leading-snug text-[#111827] sm:text-lg">
                Best Full-Body Home Workouts
              </h3>
            </div>
          </div>
        </Reveal>

        {/* 2x2 Bento Grid */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {/* Lime Green Card */}
          <Reveal delay={60}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#D7F19E] p-7 sm:p-8 transition-transform duration-300 hover:-translate-y-1">
            <div>
              <h3 className="text-xl font-extrabold uppercase leading-snug text-[#111827]">
                Ready, Set, Go! How to Start Running to Stay Fit
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Ease into a sustainable running routine with beginner pacing
                tips, warm-up drills, and weekly mileage milestones.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-black/10 pt-4">
              <a
                href="#blog"
                className="flex items-center justify-between text-xs font-bold text-[#111827] hover:text-[#5B47D6]"
              >
                <span>5-Minute Pre-Run Warmups</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="#blog"
                className="flex items-center justify-between text-xs font-bold text-[#111827] hover:text-[#5B47D6]"
              >
                <span>Choosing the Right Running Shoes</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          </Reveal>

          {/* Running Photo Card */}
          <Reveal delay={120}>
            <div className="group relative h-full overflow-hidden rounded-3xl min-h-[280px]">
              <img
                src="/images/hero-athlete.jpg"
                alt="Overcoming laziness in sports"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/20 p-7">
                <h3 className="max-w-xs text-lg font-extrabold uppercase leading-snug text-white sm:text-xl">
                  Overcoming Laziness in Sports
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Stretch Photo Card */}
          <Reveal delay={160}>
            <div className="group relative h-full overflow-hidden rounded-3xl min-h-[270px]">
              <img
                src="/images/blog-stretch.jpg"
                alt="Flexibility and mobility essentials"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/15 to-transparent p-7">
                <h3 className="text-base font-extrabold uppercase leading-snug text-white sm:text-lg">
                  Flexibility &amp; Mobility Essentials for Recovery
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Lavender Topics Card */}
          <Reveal delay={200}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#E3C4FA] p-7 sm:p-8">
              <div className="flex flex-wrap gap-2.5">
                {TOPICS.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#111827] hover:text-white cursor-pointer"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <a
                href="#blog"
                className="group mt-8 inline-flex items-center justify-between text-xs font-bold text-[#111827] hover:text-[#5B47D6]"
              >
                <span>Explore More Topics</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
