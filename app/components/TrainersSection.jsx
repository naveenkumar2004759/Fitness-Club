import Reveal from "./Reveal";

const TRAINERS = [
  {
    name: "Alex Mercer",
    role: "Strength & Conditioning",
    image: "/images/trainer-1.jpg",
  },
  {
    name: "Sara Lin",
    role: "HIIT & Mobility Coach",
    image: "/images/trainer-2.jpg",
  },
  {
    name: "Marcus Cole",
    role: "Athletic Performance",
    image: "/images/trainer-3.jpg",
  },
  {
    name: "David Vance",
    role: "Bodybuilding Specialist",
    image: "/images/trainer-4.jpg",
  },
];

export default function TrainersSection() {
  return (
    <section id="trainers" className="relative overflow-hidden bg-white py-20 md:py-24">
      {/* Subtle background pattern & soft glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:28px_28px] opacity-35" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#7A68EE]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#FBCAD2]/25 blur-3xl" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Our Trainers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Meet the certified specialists who will guide your technique,
            accountability, and long-term athletic progress.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {TRAINERS.map((trainer, idx) => (
            <Reveal key={trainer.name} delay={idx * 90}>
              <div className="group flex flex-col items-center">
                <div className="relative flex h-72 w-full max-w-[300px] items-end justify-center">
                  {/* Circular light backdrop */}
                  <div className="absolute top-2 h-60 w-60 rounded-full bg-gradient-to-b from-slate-100 to-slate-50 border border-slate-100 transition-transform duration-300 group-hover:scale-105" />

                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="relative z-10 h-64 w-56 object-cover object-top rounded-t-full mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Overlapping Purple Nameplate */}
                  <div className="relative z-20 -mb-4 w-[86%] rounded-xl bg-gradient-to-r from-[#fdfdfd] to-[#8C7CF6] px-4 py-2.5 text-center text-black shadow-lg shadow-[#7A68EE]/25 transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="text-sm font-bold leading-tight">
                      {trainer.name}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-black ">
                      {trainer.role}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
