import Reveal from "./Reveal";
import { ArrowRightIcon, ChartGrowthIcon, ThumbsUpIcon } from "./Icons";

export default function AboutStepsSection() {
  return (
    <section id="about" className="pt-14 pb-10">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-12">
        <Reveal effect="zoom-in">
          <div className="relative mx-auto max-w-[1260px] rounded-[32px] bg-[#E5E2F4] p-8 sm:p-12 lg:p-16">
            {/* Decorative floating circles */}
            <div className="pointer-events-none -top-9 -left-9 absolute h-20 w-20 rounded-full bg-[#DFDCF0]/85" />
            <div className="pointer-events-none -bottom-4 -right-3 absolute h-24 w-24 rounded-full bg-[#F2E0D5]/60" />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              {/* Left Text */}
              <div className="lg:col-span-6">
                <span className="inline-block rounded-full bg-gradient-to-r from-[#5B4BD6] to-[#8C9EFF] px-3.5 py-1 text-[10px] font-bold tracking-wide text-white shadow-sm">
                  About Company
                </span>

                <h2 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-[#111827] sm:text-4xl">
                  We believe in doing the right thing
                </h2>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-500 sm:text-base">
                  Foster a supportive and inclusive environment where our team can
                  thrive. We believe in doing the right thing, always.
                </p>

                {/* Two Mini White Cards */}
                <div className="mt-8 grid grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-white p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-500">
                      <ThumbsUpIcon className="h-5 w-5" />
                    </div>
                    <div className="mt-4 text-base font-bold text-[#111827]">
                      Growth
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Our mission&apos;s to drive grow &amp; improve progress.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-500">
                      <ChartGrowthIcon className="h-5 w-5" />
                    </div>
                    <div className="mt-4 text-base font-bold text-[#111827]">
                      Revenue
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Our mission&apos;s to drive grow &amp; improve progress.
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-full border border-[#544594]/45 px-5 py-2.5 text-xs font-semibold text-[#544594] transition hover:bg-[#544594] hover:text-white"
                  >
                    <span>Learn More</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Tall Overlapping Photo */}
              <div className="lg:col-span-6">
                <div className="group relative z-10 overflow-hidden rounded-2xl shadow-2xl lg:-mt-24">
                  <img
                    src="/images/about-workout.jpg"
                    alt="Group workout in modern gym studio"
                    className="h-[400px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.06] sm:h-[520px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
