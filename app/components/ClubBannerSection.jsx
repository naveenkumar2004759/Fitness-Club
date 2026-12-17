import Reveal from "./Reveal";
import { ArrowRightIcon, DumbbellIcon, SparklesIcon } from "./Icons";

export default function ClubBannerSection() {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#0B1026] p-8 sm:p-12 lg:p-14 text-white">
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#7A68EE]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E8FF7]">
                Our Fitness Club
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Build your best body at our fitness club
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Experience dedicated strength zones, recovery lounges, and
                energizing group sessions built to push your limits every single
                day.
              </p>

              <a
                href="#contact"
                className="group mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white transition hover:text-[#9E8FF7]"
              >
                <span>Join Us Now</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Right 2x2 Photo Collage */}
            <div className="relative lg:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/about-workout.jpg"
                    alt="Gym training zone"
                    className="h-36 w-full object-cover sm:h-44"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/blog-featured.jpg"
                    alt="Strength coaching"
                    className="h-36 w-full object-cover sm:h-44"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/service-yoga.jpg"
                    alt="Mindful yoga studio"
                    className="h-36 w-full object-cover sm:h-44"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/service-coaching.jpg"
                    alt="Mobility and stretching"
                    className="h-36 w-full object-cover sm:h-44"
                  />
                </div>
              </div>

              {/* Floating glass icon badges */}
              <div className="animate-float absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-xl bg-[#7A68EE] text-white shadow-lg shadow-[#7A68EE]/40 ring-4 ring-[#0B1026]">
                <DumbbellIcon className="h-5 w-5" />
              </div>
              <div className="animate-float absolute -bottom-3 right-6 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500 text-white shadow-lg shadow-cyan-500/40 ring-4 ring-[#0B1026]">
                <SparklesIcon className="h-5 w-5" />
              </div>
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
