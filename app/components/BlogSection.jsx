import Reveal from "./Reveal";
import { ArrowRightIcon } from "./Icons";

const TOPICS = [
  "Medical Knowledge",
  "Bodybuilding",
  "Veggie Food",
  "Sickness",
  "Life Style",
  "Diet",
  "Diseases",
  "Healthy Food",
];

export default function BlogSection() {
  return (
    <section id="blog" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            BLOG
          </h2>
          <a
            href="#blog"
            className="inline-flex items-center gap-2 rounded-full border border-[#7A68EE]/45 px-5 py-2 text-xs font-semibold text-[#5B47D6] transition hover:bg-[#7A68EE] hover:text-white"
          >
            <span>Read Our Blog</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Featured Wide Top Card */}
        <Reveal effect="zoom-in">
          <div className="group relative mt-6 overflow-hidden rounded-3xl">
            <img
              src="/images/blog-featured.jpg"
              alt="Best full-body home gym machines"
              className="h-[310px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[390px]"
            />

            {/* Flush bottom-left white notch card */}
            <div className="absolute bottom-0 left-0 max-w-xs sm:max-w-sm rounded-tr-3xl bg-white pt-4 pr-7 pb-2 pl-2 sm:pl-3">
              <p className="text-[11px] font-medium text-slate-400">
                Category <span className="font-semibold text-[#111827]">Gym</span> | 20 Feb
              </p>
              <h3 className="mt-1 text-base font-extrabold uppercase leading-snug text-[#111827] sm:text-lg">
                Best Full-Body
                <br />
                Home Gym Machines!
              </h3>
            </div>
          </div>
        </Reveal>

        {/* 2x2 Bento Grid */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {/* Row 1 Left: Pastel Lime Green Card */}
          <Reveal delay={60} effect="fade-right">
            <div className="flex h-[410px] flex-col justify-between rounded-3xl bg-[#DCF39E] p-8 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01]">
              <div>
                <h3 className="text-xl font-extrabold uppercase leading-[1.15] text-[#111827] sm:text-2xl">
                  Ready, Set, Go!
                  <br />
                  How To Start
                  <br />
                  Running To
                  <br />
                  Stay Fit
                </h3>
                <p className="mt-3.5 text-[11px] leading-relaxed text-slate-600 sm:text-xs">
                  Walking Is Recognized As A Safe And Effective Mode Of Exercise
                  When The Goal Is To Improve Fitness, Health, Or Both.
                  Something As Simple As A Daily Brisk Walk Can Help Someone...
                </p>
              </div>

              <div className="space-y-2.5 border-t border-black/10 pt-3.5">
                <a
                  href="#blog"
                  className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#111827] hover:text-[#5B47D6]"
                >
                  <span>How To Start Running For Beginners</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
                </a>
                <a
                  href="#blog"
                  className="flex items-center justify-between border-t border-black/10 pt-2.5 text-[10px] font-bold uppercase tracking-wider text-[#111827] hover:text-[#5B47D6]"
                >
                  <span>5-Minute Pre-Run Warmup Routine</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Row 1 Right: Sky-Blue Running Card */}
          <Reveal delay={120} effect="fade-left">
            <div className="group relative h-[410px] overflow-hidden rounded-3xl bg-[#B9D7E8] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.01]">
              <img
                src="/images/blog-running.jpg"
                alt="Overcoming laziness in sports"
                className="h-full w-full object-cover object-top pt-14 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#B9D7E8] via-[#B9D7E8]/85 to-transparent p-7">
                <h3 className="max-w-xs text-lg font-extrabold uppercase leading-snug text-[#111827] sm:text-xl">
                  Overcoming Laziness In
                  <br />
                  Sports
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Row 2 Left: Stretch Photo Card */}
          <Reveal delay={160}>
            <div className="group relative h-[270px] overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.01]">
              <img
                src="/images/blog-stretch.jpg"
                alt="Athletic training styles"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-6">
                <h3 className="text-sm font-extrabold uppercase leading-snug text-white sm:text-base">
                  Athletic Training &amp; Flexibility Styles Of Training
                </h3>
              </div>
            </div>
          </Reveal>

          {/* Row 2 Right: Pastel Lavender Categories Card */}
          <Reveal delay={200}>
            <div className="flex h-[270px] flex-col justify-between rounded-3xl bg-[#DCB6FB] p-7 sm:p-8 transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.01]">
              <div className="flex flex-wrap gap-2.5">
                {TOPICS.map((topic) => (
                  <span
                    key={topic}
                    className="cursor-pointer rounded-full bg-[#FFF3D1] px-4 py-2 text-xs font-semibold text-[#111827] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#111827] hover:text-white"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <a
                href="#blog"
                className="group inline-flex items-center justify-between text-xs font-semibold text-[#111827] hover:text-[#5B47D6]"
              >
                <span>View All Categories</span>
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
