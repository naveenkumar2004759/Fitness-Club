import Reveal from "./Reveal";
import { StarIcon } from "./Icons";

const TESTIMONIALS = [
  {
    name: "Liam Carter",
    role: "Member since 2024",
    quote:
      "The trainers here completely changed how I approach strength training. Every session feels structured, welcoming, and motivating.",
    avatar: "/images/trainer-1.jpg",
    bg: "bg-[#FFC9D2]",
  },
  {
    name: "Maya Patel",
    role: "Yoga & HIIT Member",
    quote:
      "Clean studio, great equipment, and a community that keeps you showing up even on busy days. Best fitness decision I have made.",
    avatar: "/images/trainer-2.jpg",
    bg: "bg-[#FFE4B2]",
  },
  {
    name: "Daniel Brooks",
    role: "Personal Training Client",
    quote:
      "Having a tailored nutrition and workout plan helped me stay consistent for the first time in years. The results speak for themselves.",
    avatar: "/images/trainer-3.jpg",
    bg: "bg-[#BCEFD0]",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFC] py-16 md:py-20">
      {/* Soft ambient background accents */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#FFE4B2]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#BCEFD0]/30 blur-3xl" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-xl text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
            Member Stories
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Testimonial
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Hear directly from members who turned daily workouts into lasting
            strength and confidence.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 90}>
              <div
                className={`group relative mt-12 flex h-full flex-col justify-between rounded-3xl ${item.bg} px-7 pt-16 pb-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg`}
              >
                {/* Circular overlapping avatar */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-40 w-40 overflow-hidden rounded-full border-4 border-white shadow-lg bg-white transition-transform duration-300 group-hover:scale-110">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <p className="text-xs leading-relaxed text-slate-700 mt-15 sm:text-sm">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-6">
                  <div className="flex items-center justify-center gap-1 mt-[-20] text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                  <div className="mt-2.5 text-sm font-bold text-[#111827]">
                    {item.name}
                  </div>
                  <div className="text-[11px] font-medium text-slate-600">
                    {item.role}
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
