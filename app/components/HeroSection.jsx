import { FlameIcon } from "./Icons";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4F2FC] via-[#F7F6FD] to-[#ECE9FA] pt-14 pb-20 md:pt-20 md:pb-24"
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#7A68EE]/10 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        {/* Left Content */}
        <div>
          <p className="animate-fade-up mb-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Welcome to Fitnezz Club
          </p>
          <h1 className="animate-fade-up-delay-1 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[54px]">
            Once you start
            <span className="block bg-gradient-to-r from-[#7A68EE] to-[#9F91F9] bg-clip-text text-transparent py-1">
              EXERCISING
            </span>
            Never Stop
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-md text-sm leading-relaxed text-slate-500 sm:text-base">
            Build strength, stamina, and confidence with certified coaches,
            modern equipment, and personalized training plans designed around
            your goals.
          </p>

          {/* Stats */}
          <div className="animate-fade-up-delay-2 mt-9 flex items-center gap-10">
            <div>
              <div className="text-3xl font-extrabold text-[#111827]">900+</div>
              <div className="mt-1 text-xs font-medium text-slate-500">
                Happy Members
              </div>
            </div>
            <div className="h-10 w-px bg-slate-300/70" />
            <div>
              <div className="text-3xl font-extrabold text-[#111827]">50+</div>
              <div className="mt-1 text-xs font-medium text-slate-500">
                Expert Trainers
              </div>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="animate-fade-up-delay-1 relative flex items-center justify-center">
          {/* Decorative dashed orbit ring */}
          <div className="animate-spin-slow pointer-events-none absolute h-[340px] w-[340px] sm:h-[390px] sm:w-[390px] rounded-full border border-dashed border-[#7A68EE]/35" />
          <div className="pointer-events-none absolute h-[270px] w-[270px] sm:h-[310px] sm:w-[310px] rounded-full border border-[#7A68EE]/15" />

          {/* Purple Shield/Arch Backdrop */}
          <div className="relative mt-8 flex h-[340px] w-[280px] sm:h-[380px] sm:w-[310px] items-end justify-center rounded-t-[40px] rounded-b-[155px] bg-gradient-to-b from-[#9D8DF5] to-[#6B58E2] shadow-2xl shadow-[#7A68EE]/25 overflow-visible">
            <img
              src="/images/hero-athlete.jpg"
              alt="Athletic woman jumping in mid-air"
              className="relative -top-8 h-[390px] w-auto max-w-none object-contain drop-shadow-2xl select-none mix-blend-multiply transition-transform duration-500 hover:scale-[1.03]"
            />

            {/* Floating Pill Badge */}
            <div className="animate-float absolute -bottom-3 -left-6 sm:-left-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5 shadow-xl shadow-slate-900/10 border border-slate-100">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF3DF] text-amber-500">
                <FlameIcon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-extrabold text-[#111827] leading-none">
                  24k+
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                  Calories Burned
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
