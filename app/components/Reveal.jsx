"use client";

import { useEffect, useRef, useState } from "react";

const EFFECTS = {
  "fade-up": {
    hidden: "opacity-0 translate-y-14 blur-[4px]",
    visible: "opacity-100 translate-y-0 blur-0",
  },
  "fade-down": {
    hidden: "opacity-0 -translate-y-14 blur-[4px]",
    visible: "opacity-100 translate-y-0 blur-0",
  },
  "fade-left": {
    hidden: "opacity-0 translate-x-14 blur-[4px]",
    visible: "opacity-100 translate-x-0 blur-0",
  },
  "fade-right": {
    hidden: "opacity-0 -translate-x-14 blur-[4px]",
    visible: "opacity-100 translate-x-0 blur-0",
  },
  "zoom-in": {
    hidden: "opacity-0 scale-90 blur-[4px]",
    visible: "opacity-100 scale-100 blur-0",
  },
  "zoom-up": {
    hidden: "opacity-0 translate-y-12 scale-[0.93] blur-[4px]",
    visible: "opacity-100 translate-y-0 scale-100 blur-0",
  },
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  effect = "fade-up",
  once = false,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const variant = EFFECTS[effect] || EFFECTS["fade-up"];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible ? variant.visible : variant.hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}
