import { ArrowRightIcon, FlameIcon, StarIcon } from "./Icons";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative mt-[40px] flex items-center overflow-hidden bg-gradient-to-b from-[#EBF3FE] via-[#F4F8FF] to-white py-14 md:py-20 lg:min-h-screen lg:pt-20 lg:pb-24"
    >
      {/* Layered Background Design */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06]" />
      <div className="pointer-events-none absolute -top-36 right-[-80px] h-[520px] w-[520px] rounded-full bg-[#3B82F6]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 -left-24 h-[380px] w-[380px] rounded-full bg-cyan-200/35 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#DBEAFE]/70 blur-3xl" />

      {/* Decorative background ring & smooth white bottom wave into Facilities */}
      <div className="animate-spin-slow pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full border border-dashed border-[#2563EB]/20" />
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full text-white"
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 70C360 10 720 110 1080 50C1260 20 1380 40 1440 60V120H0V70Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Editorial Content */}
        <div className="lg:col-span-6">
          <p className="animate-fade-up text-[11px] font-bold uppercase tracking-[0.22em] text-[#2563EB]">
            Personalized Fitness • Modern Club
          </p>

          <h1 className="animate-fade-up-delay-1 mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1E3A8A] sm:text-5xl lg:text-[58px]">
            Once you start
            <span
              className="block py-1 tracking-wide"
              style={{
                color: "transparent",
                WebkitTextStroke: "1.6px #1E3A8A",
              }}
            >
              EXERCISING
            </span>
            Never Stop
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-md text-sm leading-relaxed text-slate-500 sm:text-base">
            A calm, high-performance studio combining strength training,
            guided mobility, and nutrition coaching tailored to your schedule.
          </p>

          {/* CTA Row */}
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#2563EB]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
            >
              <span>Join the Club</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#111827] transition-all duration-300 hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              View Programs
            </a>
          </div>

          {/* Clean 3-Stat Row */}
          <div className="animate-fade-up-delay-2 mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-slate-200 pt-7">
            <div>
              <div className="text-2xl font-extrabold text-[#111827] sm:text-3xl">
                900+
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500">
                Members
              </div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#111827] sm:text-3xl">
                50+
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500">
                Trainers
              </div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#111827] sm:text-3xl">
                15+
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500">
                Years Exp
              </div>
            </div>
          </div>
        </div>

        {/* Right Layered Attractive Visual */}
        <div className="animate-fade-up-delay-1 relative lg:col-span-6">
          {/* Decorative tilted gradient backdrop */}
          <div className="pointer-events-none absolute -inset-3 -rotate-3 rounded-[38px] bg-gradient-to-tr from-[#2563EB]/25 via-[#DBEAFE] to-cyan-200/45" />

          <div className="group relative overflow-hidden rounded-[32px] border border-white bg-white p-2.5 shadow-2xl shadow-slate-900/15">
            <div className="relative overflow-hidden rounded-[24px]">
              <img
                src="/images/blog-featured.jpg"
                alt="Women stretching in bright modern fitness studio"
                className="h-[410px] sm:h-[490px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

              {/* Top-left floating review pill */}
              <div className="animate-float absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#111827] shadow-lg backdrop-blur-md">
                <StarIcon className="h-3.5 w-3.5 text-amber-400" />
                <span>4.9</span>
                <span className="font-medium text-slate-500">(900+ reviews)</span>
              </div>

              {/* Bottom frosted glass session bar */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                    Next Live Class
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#111827]">
                    Morning Mobility &amp; Strength • 7:00 AM
                  </div>
                </div>
                <a
                  href="#contact"
                  className="shrink-0 rounded-full bg-[#111827] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#2563EB]"
                >
                  Book Spot
                </a>
              </div>
            </div>
          </div>

          {/* Overlapping Smartwatch Mini Photo Card (Top-Right) */}
          <div className="animate-float absolute -top-4 right-2 lg:-right-6 z-20 hidden sm:block w-36 lg:w-40 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-2xl shadow-slate-900/15 rotate-3 transition-transform duration-300 hover:rotate-0">
            <img
              src="/images/service-watch.jpg"
              alt="Smartwatch tracking live workout"
              className="h-24 w-full object-cover"
            />
            <div className="flex items-center justify-between px-3 py-2 bg-white">
              <div className="flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFF3DF] text-amber-500">
                  <FlameIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[11px] font-extrabold text-[#111827]">
                  315 kcal
                </span>
              </div>
              <span className="text-[10px] font-bold text-[#2563EB]">LIVE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
