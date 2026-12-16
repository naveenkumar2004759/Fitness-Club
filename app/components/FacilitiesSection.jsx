import Reveal from "./Reveal";
import {
  ClipboardIcon,
  DumbbellIcon,
  HeartPulseIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
} from "./Icons";

const FACILITIES = [
  {
    title: "Top Trainers",
    description:
      "Train with certified fitness professionals dedicated to guiding every rep and milestone.",
    Icon: UsersIcon,
  },
  {
    title: "Personal Plan",
    description:
      "Custom workout and recovery schedules tailored specifically to your body and lifestyle.",
    Icon: ClipboardIcon,
  },
  {
    title: "Modern Equipment",
    description:
      "Access state-of-the-art strength machines, free weights, and smart cardio zones.",
    Icon: DumbbellIcon,
  },
  {
    title: "Diverse Classes",
    description:
      "From high-energy HIIT to calming mobility sessions, join classes that keep you motivated.",
    Icon: SparklesIcon,
  },
  {
    title: "Free Nutrition",
    description:
      "Balanced meal guidance and macro tips from sports nutritionists to fuel your progress.",
    Icon: HeartPulseIcon,
  },
  {
    title: "Clean Environment",
    description:
      "Sanitized training floors, fresh air circulation, and spotless locker rooms every day.",
    Icon: ShieldCheckIcon,
  },
];

export default function FacilitiesSection() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A68EE]">
            What We Offer
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Top Facilities
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Everything you need under one roof to stay consistent, energized, and
            on track toward your healthiest self.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map(({ title, description, Icon }, idx) => (
            <Reveal key={title} delay={idx * 70}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_8px_30px_rgb(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7A68EE]/25 hover:shadow-[0_14px_35px_rgb(122,104,238,0.1)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F0FC] text-[#7A68EE] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#7A68EE] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-bold text-[#111827]">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {description}
                </p>

                {/* Subtle watermark icon */}
                <Icon className="pointer-events-none absolute -bottom-3 -right-3 h-20 w-20 text-slate-100 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
