import Reveal from "./Reveal";
import { ChevronRightIcon } from "./Icons";

const SERVICES = [
  {
    title: "Personal Training",
    image: "/images/about-workout.jpg",
    bg: "bg-[#DCF2A6]",
    ring: "border-[#DCF2A6]",
  },
  {
    title: "Smart Tracking",
    image: "/images/service-watch.jpg",
    bg: "bg-[#C3E4F4]",
    ring: "border-[#C3E4F4]",
  },
  {
    title: "Meditation & Yoga",
    image: "/images/service-yoga.jpg",
    bg: "bg-[#E2C6F7]",
    ring: "border-[#E2C6F7]",
  },
  {
    title: "Private Coaching",
    image: "/images/service-coaching.jpg",
    bg: "bg-[#FBCAD2]",
    ring: "border-[#FBCAD2]",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Flexible programs tailored to your pace—whether you prefer one-on-one
            guidance, mindful movement, or data-driven conditioning.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.title} delay={idx * 80}>
              <div
                className={`group relative mt-10 rounded-3xl ${service.bg} px-5 pt-24 pb-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg`}
              >
                {/* Circular overlapping image */}
                <div
                  className={`absolute -top-10 left-1/2 -translate-x-1/2 h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-md`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-[#111827] leading-snug">
                    {service.title}
                  </h3>
                  <a
                    href="#contact"
                    aria-label={`Explore ${service.title}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#111827] group-hover:text-white"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
