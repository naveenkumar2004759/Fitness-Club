import Reveal from "./Reveal";
import { AwardIcon, ShieldCheckIcon } from "./Icons";

export default function AboutStepsSection() {
  return (
    <section id="about" className="py-8">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#ECEAF6] p-8 sm:p-12 lg:p-14">
          {/* Decorative top-left circle */}
          <div className="pointer-events-none -top-10 -left-10 absolute h-32 w-32 rounded-full bg-[#DFDCF2]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Left Text */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#7A68EE]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6A57E0]">
                About Us
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
                We believe in taking the right steps
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Real transformation comes from smart, sustainable habits. Our
                coaches combine science-backed programming with encouraging
                community energy so every workout moves you forward safely.
              </p>

              {/* Two Mini White Cards */}
              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <AwardIcon className="h-4 w-4" />
                  </div>
                  <div className="mt-3 text-xl font-extrabold text-[#111827]">
                    100%
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    Certified Coaches
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                    <ShieldCheckIcon className="h-4 w-4" />
                  </div>
                  <div className="mt-3 text-xl font-extrabold text-[#111827]">
                    15+
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    Years Experience
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-slate-400/50 bg-transparent px-6 py-2.5 text-xs font-bold text-[#111827] transition hover:border-[#7A68EE] hover:bg-[#7A68EE] hover:text-white"
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="/images/about-workout.jpg"
                  alt="Group workout in modern gym studio"
                  className="h-[340px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[400px]"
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
