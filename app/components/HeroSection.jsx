import Reveal from "./Reveal";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-r from-[#FFF1E6]/80 via-[#F8F7FC] to-[#E2F0FE] py-16 md:py-20"
    >
      {/* Subtle Outlined Decorative Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-[56%] -translate-y-1/2 select-none overflow-hidden whitespace-nowrap text-[110px] font-black uppercase tracking-[0.12em] sm:text-[150px] lg:text-[180px]"
        style={{
          color: "transparent",
          WebkitTextStroke: "1.5px rgba(147, 197, 253, 0.35)",
        }}
      >
        FITNESS &nbsp; HEALTH
      </div>

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-10 px-5 sm:px-8 md:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Content */}
        <div className="md:col-span-6">
          <Reveal effect="fade-right" delay={0}>
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              <span className="h-[2px] w-6 bg-[#2563EB]" />
              <span>UNLEASH YOUR POTENTIAL</span>
            </div>
          </Reveal>

          <Reveal effect="fade-up" delay={100}>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#544594] sm:text-5xl lg:text-[64px]">
              Once you start
              <span
                className="block py-1 tracking-wide"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1.6px #544594",
                }}
              >
                EXERCISING
              </span>
              Never Stop
            </h1>
          </Reveal>

          <Reveal effect="fade-up" delay={200}>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base lg:text-[17px]">
              As soon as you start using our advanced training methodologies,
              you will see how effective and transformative they are. Start your
              journey to a healthier you today.
            </p>
          </Reveal>

          {/* Statistics */}
          <Reveal effect="fade-up" delay={300}>
            <div className="mt-10 flex items-center gap-10">
              <div>
                <div className="text-3xl font-extrabold text-[#111827] sm:text-4xl">
                  500+
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  MEMBERS
                </div>
              </div>
              <div className="h-12 w-px bg-[#C7D2FE]" />
              <div>
                <div className="text-3xl font-extrabold text-[#111827] sm:text-4xl">
                  50+
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  TRAINERS
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right U-Shield Visual */}
        <Reveal effect="zoom-in" delay={150} className="md:col-span-6">
          <div className="relative flex items-center justify-center">
            {/* Curved dashed decorative line */}
            <div className="pointer-events-none absolute -top-6 right-4 sm:right-12 h-[330px] w-[330px] sm:h-[420px] sm:w-[420px] rounded-full border border-dashed border-[#7A68EE]/45" />

            {/* Large soft light-blue hexagon behind shield */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 h-[320px] w-[340px] sm:h-[400px] sm:w-[440px] bg-[#DCEAFE]/65"
              style={{
                clipPath:
                  "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
              }}
            />

            {/* Outer open-top lavender U-ring + Purple U-Shield */}
            <div className="relative mt-16 rounded-b-[210px] border-x-2 border-b-2 border-t-0 border-[#B8AEE8]/80 px-3 pb-3 pt-0">
              <div className="relative flex h-[320px] w-[290px] sm:h-[380px] sm:w-[355px] items-end justify-center rounded-b-[195px] bg-gradient-to-b from-[#9B8AF2] via-[#8372DB] to-[#6756B8] shadow-2xl shadow-[#7A68EE]/25 overflow-visible">
                <img
                  src="/images/hero-athlete.png"
                  alt="Athletic woman jumping in mid-air"
                  className="relative -top-12 h-[440px] sm:h-[520px] w-auto max-w-none object-contain drop-shadow-2xl select-none"
                />
              </div>

              {/* Floating White Guarantee Card */}
              <div className="absolute bottom-2 -left-4 z-20 flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-white px-5 py-3.5 shadow-xl shadow-slate-900/10 sm:-left-10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F0FC] text-lg">
                  💪
                </span>
                <div>
                  <div className="text-sm font-extrabold leading-none text-[#111827]">
                    100%
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-400">
                    Guaranteed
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
