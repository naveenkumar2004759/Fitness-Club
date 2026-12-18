import Reveal from "./Reveal";
import { StarIcon } from "./Icons";

const TESTIMONIALS = [
  {
    name: "Celia Almeda",
    role: "Corporate Professional",
    quote:
      "Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!",
    avatar: "/images/trainer-1.jpg",
    bg: "bg-gradient-to-br from-[#FFB8C2] via-[#FFC9D1] to-[#FFDEE3]",
  },
  {
    name: "Caleb Hart",
    role: "Fitness Enthusiast",
    quote:
      "The strength and conditioning program here has taken my performance to the next level. I've gained muscle, endurance, and confidence!",
    avatar: "/images/trainer-2.jpg",
    bg: "bg-gradient-to-br from-[#FFD494] via-[#FFE0B2] to-[#FFEDD1]",
  },
  {
    name: "Harper Quinn",
    role: "Homemaker",
    quote:
      "I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly.",
    avatar: "/images/trainer-3.jpg",
    bg: "bg-gradient-to-br from-[#A6ECC2] via-[#BDF2D2] to-[#D7F9E5]",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Testimonial
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
            See what our customers have to say about their experience working
            with us.
          </p>
        </Reveal>

        {/* 3 Pastel Vertical Cards */}
        <div className="mx-auto mt-12 grid max-w-[1260px] gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 100} effect="zoom-up">
              <div
                className={`group relative flex h-full flex-col items-center justify-between overflow-hidden rounded-3xl ${item.bg} px-8 pt-12 pb-10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl`}
              >
                {/* Top-left subtle quote mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 left-4 font-serif text-5xl leading-none text-black/10 select-none"
                >
                  &ldquo;
                </span>

                {/* Subtle diagonal glossy sheen */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rotate-45 bg-white/15 blur-xl" />

                {/* Circular Avatar Inside Card */}
                <div className="relative z-10 h-28 w-28 overflow-hidden rounded-full border-4 border-white/85 bg-white shadow-md transition-transform duration-300 group-hover:scale-110">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Quote Text */}
                <p className="relative z-10 mt-7 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  &ldquo; {item.quote} &rdquo;
                </p>

                {/* Stars & Author */}
                <div className="relative z-10 mt-8">
                  <div className="flex items-center justify-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="h-4 w-4" />
                    ))}
                  </div>
                  <div className="mt-3 text-lg font-bold text-[#111827]">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-600">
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
