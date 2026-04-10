"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const testimonials = [
  {
    quote:
      "Lumière has completely ruined every other coffee shop for me. The flat white here is what a flat white is supposed to taste like — velvety, balanced, with a sweetness that lingers.",
    name: "Priya Nair",
    role: "Food writer, Condé Nast Traveller",
    rating: 5,
  },
  {
    quote:
      "I came for the coffee and stayed for the cardamom bun. The space feels like a friend's beautiful home — warm, quiet, and without a hint of pretension.",
    name: "Rohan Mehta",
    role: "Architect & regular since 2019",
    rating: 5,
  },
  {
    quote:
      "The single-origin pour-over menu is the most thoughtful I've seen in the city. They actually know where their coffee comes from, and it shows in every cup.",
    name: "Sofia Andrade",
    role: "Coffee educator & Q Grader",
    rating: 5,
  },
  {
    quote:
      "This is my office, my therapy room, and my happy place. The afternoon light, the oat latte, the low hum of conversation — it's the perfect antidote to the city.",
    name: "Arjun Sharma",
    role: "Designer & daily visitor",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 lg:py-32 clip-diagonal-bottom"
      style={{ background: "var(--cream)" }}
      aria-label="Customer testimonials"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label mb-4 block">Kind Words</span>
          <h2 className="display-serif text-5xl mb-16" style={{ color: "var(--espresso)" }}>
            What our{" "}
            <span className="italic-serif" style={{ color: "var(--latte)" }}>
              guests say
            </span>
          </h2>
        </motion.div>

        <div className="relative min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              {/* Opening quote mark */}
              <span
                className="display-serif text-8xl leading-none mb-4 block"
                style={{ color: "var(--latte)", opacity: 0.4, lineHeight: 0.5 }}
              >
                "
              </span>

              <p
                className="italic-serif text-2xl md:text-3xl leading-relaxed mb-8 max-w-2xl"
                style={{ color: "var(--espresso)" }}
              >
                {testimonials[current].quote}
              </p>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4" viewBox="0 0 12 12" fill="var(--latte)">
                    <polygon points="6,1 7.5,4.5 11,5 8.5,7.5 9.3,11 6,9.2 2.7,11 3.5,7.5 1,5 4.5,4.5" />
                  </svg>
                ))}
              </div>

              <p className="font-sans text-sm font-600 tracking-wide" style={{ color: "var(--espresso)" }}>
                {testimonials[current].name}
              </p>
              <p className="font-sans text-xs mt-1" style={{ color: "var(--sage)" }}>
                {testimonials[current].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Testimonial ${i + 1}`}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                background: i === current ? "var(--latte)" : "rgba(200,168,130,0.3)",
                transform: i === current ? "scale(1.3)" : "scale(1)",
                cursor: "none",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
