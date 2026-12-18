import Reveal from "./Reveal";
import { ArrowRightIcon, HeartPulseIcon, UsersIcon } from "./Icons";

export default function ClubBannerSection() {
  return (
    <section className="py-6">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal effect="zoom-in">
          <div className="relative mx-auto max-w-[1260px] overflow-hidden rounded-[28px] bg-[#070B19] p-8 sm:p-12 lg:p-14 text-white shadow-2xl">
            {/* Ambient radial blue glow */}
            <div className="pointer-events-none absolute -bottom-28 left-1/3 h-80 w-80 rounded-full bg-[#1D4ED8]/30 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              {/* Left Content */}
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[10px] font-semibold tracking-wide text-slate-300">
                  Premium Fitness Experience
                </span>

                <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl">
                  Build your best body at our{" "}
                  <span className="text-[#22D3EE]">fitness club</span>
                </h2>

                <p className="mt-4 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  Discover a space designed to inspire your best self. From
                  cutting-edge equipment to expert coaching, group classes, and
                  recovery zones — we have everything you need to transform.
                </p>

                <a
                  href="#contact"
                  className="group mt-7 inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-2.5 text-xs font-semibold text-white transition hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#070B19]"
                >
                  <span>Explore Now</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>

              {/* Right 2x2 Photo Collage */}
              <div className="relative lg:col-span-7">
                {/* Subtle pink/rose accent frame */}
                <div className="relative rounded-2xl border border-rose-300/35 p-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/images/about-workout.jpg"
                        alt="Gym training zone"
                        className="h-36 w-full object-cover sm:h-44"
                      />
                    </div>
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/images/blog-featured.jpg"
                        alt="Strength coaching"
                        className="h-36 w-full object-cover sm:h-44"
                      />
                    </div>
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/images/service-yoga.jpg"
                        alt="Mindful yoga studio"
                        className="h-36 w-full object-cover sm:h-44"
                      />
                    </div>
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/images/service-coaching.jpg"
                        alt="Mobility and stretching"
                        className="h-36 w-full object-cover sm:h-44"
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Left Pill: Modern Equipment */}
                <div className="animate-float absolute top-1/2 -left-4 -translate-y-1/2 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#12172A]/85 px-4 py-2.5 shadow-xl backdrop-blur-md">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7A68EE] text-white">
                    <HeartPulseIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">
                      Modern
                    </div>
                    <div className="text-[10px] text-slate-400">Equipment</div>
                  </div>
                </div>

                {/* Floating Bottom-Right Pill: 24/7 Expert Support */}
                <div className="animate-float absolute -bottom-3 right-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#12172A]/85 px-4 py-2.5 shadow-xl backdrop-blur-md">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06B6D4] text-white">
                    <UsersIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">
                      24/7
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Expert Support
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
