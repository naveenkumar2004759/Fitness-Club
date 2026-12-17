import Reveal from "./Reveal";
import {
  ArrowRightIcon,
  ClipboardIcon,
  DumbbellIcon,
  HeartPulseIcon,
  SparklesIcon,
} from "./Icons";

const SERVICES = [
  {
    num: "01",
    tag: "1-on-1 Coach",
    duration: "45 min",
    title: "Personal Training",
    description:
      "Dedicated strength and posture coaching tailored to your weekly goals.",
    image: "/images/about-workout.jpg",
    Icon: DumbbellIcon,
  },
  {
    num: "02",
    tag: "Wearable Sync",
    duration: "Live Sync",
    title: "Smart Tracking",
    description:
      "Live heart rate zones, calorie analytics, and recovery tracking.",
    image: "/images/service-watch.jpg",
    Icon: HeartPulseIcon,
  },
  {
    num: "03",
    tag: "Mind & Body",
    duration: "60 min",
    title: "Meditation & Yoga",
    description:
      "Guided breathwork, mobility flows, and restorative studio stretching.",
    image: "/images/service-yoga.jpg",
    Icon: SparklesIcon,
  },
  {
    num: "04",
    tag: "Custom Plan",
    duration: "60 min",
    title: "Private Coaching",
    description:
      "Focused private sessions with nutrition guidance and milestone checks.",
    image: "/images/service-coaching.jpg",
    Icon: ClipboardIcon,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FF] to-white py-20 md:py-24"
    >
      {/* Subtle ambient background accents */}
      <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#2563EB]/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-xl text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
            Our Programs
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Flexible programs tailored to your pace—from high-intensity strength
            coaching to mindful recovery.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:pb-8">
          {SERVICES.map(
            ({ num, tag, duration, title, description, image, Icon }, idx) => (
              <Reveal
                key={title}
                delay={idx * 80}
                className={idx % 2 === 1 ? "lg:translate-y-8" : ""}
              >
                <a
                  href="#contact"
                  className="group relative block h-[430px] overflow-hidden rounded-[30px] bg-[#08132B] shadow-xl shadow-slate-900/10 ring-1 ring-inset ring-white/15 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#2563EB]/25 hover:ring-2 hover:ring-[#2563EB]"
                >
                  {/* Full-bleed background photo */}
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08132B]/90 via-[#08132B]/20 to-black/15" />

                  {/* Top Floating Row */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-white backdrop-blur-md">
                      {num}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#2563EB] group-hover:bg-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Bottom Frosted Glass Panel */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl border border-white/15 bg-[#08132B]/65 p-4 text-white backdrop-blur-xl transition-colors duration-300 group-hover:bg-[#08132B]/80">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        {tag}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-300">
                        {duration}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-extrabold leading-snug">
                      {title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 line-clamp-2">
                      {description}
                    </p>

                    <div className="mt-3.5 flex items-center justify-between border-t border-white/15 pt-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#60A5FA] transition-colors group-hover:text-white">
                        Explore Program
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 group-hover:bg-[#2563EB]">
                        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
