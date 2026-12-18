import Reveal from "./Reveal";

const TRAINERS = [
  {
    name: "Alex Carter",
    role: "Strength Coach",
    image: "/images/trainer-1.jpg",
  },
  {
    name: "Iron Zen",
    role: "Fitness Coach",
    image: "/images/trainer-2.jpg",
  },
  {
    name: "FlexFuel",
    role: "Cardio Trainer",
    image: "/images/trainer-3.jpg",
  },
  {
    name: "Andy Joy",
    role: "Bodybuilding Coach",
    image: "/images/trainer-4.jpg",
  },
];

export default function TrainersSection() {
  return (
    <section id="trainers" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Our Trainers
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
            Dedicated to helping you achieve your fitness goals with
            personalized guidance and motivation.
          </p>
        </Reveal>

        {/* 2x2 Trainer Arch Grid */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-x-12 gap-y-14 sm:grid-cols-2">
          {TRAINERS.map((trainer, idx) => (
            <Reveal key={trainer.name} delay={idx * 90} effect="zoom-up">
              <div className="group relative flex flex-col items-center">
                {/* Lavender Arch Frame */}
                <div className="relative flex h-80 sm:h-[340px] w-full max-w-[400px] items-end justify-center overflow-hidden rounded-t-full border border-[#E6E1F9] bg-white pt-4 transition-transform duration-300 group-hover:scale-[1.02]">
                  {/* Small dashed circle behind trainer */}
                  <div className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full border border-dashed border-[#D8D0F5]" />

                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="relative z-10 h-76 w-72 object-cover object-top mix-blend-multiply brightness-[1.06] contrast-[1.05] transition-transform duration-500 group-hover:scale-[1.07]"
                  />
                </div>

                {/* Overlapping Purple Nameplate */}
                <div className="relative z-20 -mt-10 w-[76%] max-w-[270px] rounded-xl bg-[#7668AD]/90 px-5 py-3 text-center shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="text-base font-bold leading-tight text-[#111827]">
                    {trainer.name}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-white">
                    {trainer.role}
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
