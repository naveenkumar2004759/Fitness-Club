import Reveal from "./Reveal";
import {
  CommunityGroupIcon,
  GymRackIcon,
  LockerIcon,
  NutritionBowlIcon,
  ShowerIcon,
  TrainerWalkIcon,
} from "./Icons";

const FACILITIES = [
  {
    title: "1 - 1 Trainer",
    description:
      "Personalized training tailored to your goals, with full attention from a certified expert to maximize results",
    tint: "bg-[#EAE6FA]",
    Icon: TrainerWalkIcon,
  },
  {
    title: "Nutrition Plan",
    description:
      "Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets.",
    tint: "bg-[#DCFCE7]",
    Icon: NutritionBowlIcon,
  },
  {
    title: "Exclusive Instruments",
    description:
      "Fully equipped with the latest smart technology to deliver precise, high-quality output and results",
    tint: "bg-[#FEF9C3]",
    Icon: GymRackIcon,
  },
  {
    title: "Shower Facility",
    description:
      "Clean, private, and fully equipped showers with hot water and premium amenities for your comfort",
    tint: "bg-[#E0F2FE]",
    Icon: ShowerIcon,
  },
  {
    title: "Personal Locker",
    description:
      "Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.",
    tint: "bg-[#FFE4E6]",
    Icon: LockerIcon,
  },
  {
    title: "Fitness Community",
    description:
      "A motivating global fitness community with expert trainers, group workouts, and modern facilities.",
    tint: "bg-[#F1F5F9]",
    Icon: CommunityGroupIcon,
  },
];

export default function FacilitiesSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-20">
      <div className="relative mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#544594]">
            Why Choose Us
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Top Facilities
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
            Discover a wide range of premium amenities designed to enhance your
            workout experience and support your fitness goals perfectly.
          </p>
        </Reveal>

        {/* 3x2 Staggered Grid */}
        <div className="mx-auto mt-14 grid max-w-[1260px] gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:pb-6">
          {FACILITIES.map(({ title, description, tint, Icon }, idx) => (
            <Reveal
              key={title}
              delay={idx * 90}
              effect="zoom-up"
              className={idx === 1 || idx === 4 ? "lg:translate-y-4" : ""}
            >
              <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 sm:p-9 shadow-[0_10px_35px_rgb(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl">
                {/* Rotated pastel backdrop + white icon box */}
                <div className="relative inline-flex h-14 w-14 items-center justify-center">
                  <span
                    className={`absolute inset-0 rotate-6 rounded-2xl ${tint} transition-transform duration-300 group-hover:rotate-12`}
                  />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#111827] shadow-sm">
                    <Icon className="h-6 w-6" />
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#111827]">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                  {description}
                </p>

                {/* Subtle watermark icon */}
                <Icon className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 text-slate-100 transition-transform duration-300 group-hover:scale-110" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
