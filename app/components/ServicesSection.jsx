import Reveal from "./Reveal";

const SERVICES = [
  {
    title: "Personal Training",
    image: "/images/about-workout.jpg",
    bg: "bg-[#D9F1A5]",
    ringBg: "bg-[#E7F6C4]",
  },
  {
    title: "Assessments",
    image: "/images/service-watch.jpg",
    bg: "bg-[#BEDAE8]",
    ringBg: "bg-[#D3E7F2]",
  },
  {
    title: "Group Fitness Classes",
    image: "/images/service-yoga.jpg",
    bg: "bg-[#DCB8FA]",
    ringBg: "bg-[#E8D1FC]",
  },
  {
    title: "Nutrition Coaching",
    image: "/images/service-coaching.jpg",
    bg: "bg-[#FDBCC5]",
    ringBg: "bg-[#FED3D9]",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Services
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
            Train smarter, eat better, and recover faster with our complete
            range of services.
          </p>
        </Reveal>

        {/* 4 Pastel Vertical Cards */}
        <div className="mx-auto mt-12 grid max-w-[1260px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.title} delay={idx * 90} effect="zoom-up">
              <a
                href="#contact"
                className={`group relative flex h-[390px] flex-col justify-between overflow-hidden rounded-2xl ${service.bg} transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl`}
              >
                {/* Top Curved Photo Frame */}
                <div className={`relative h-60 w-full rounded-b-[140px] ${service.ringBg} pb-3.5 overflow-hidden`}>
                  <div className="h-full w-full overflow-hidden rounded-b-[140px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                {/* Bottom Title + White Diagonal Arrow Circle */}
                <div className="flex items-center justify-between gap-3 px-5 pb-6 pt-2">
                  <h3 className="text-sm font-semibold leading-snug text-[#111827]">
                    {service.title}
                  </h3>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#111827] group-hover:text-white">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
