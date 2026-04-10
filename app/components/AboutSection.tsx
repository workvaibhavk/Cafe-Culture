"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 lg:py-36 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto"
      aria-label="About Café Culture"
    >
      <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Image side */}
        <motion.div
          custom={0}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="relative"
        >
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=80"
              alt="Warm interior of Café Culture"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(44,26,14,0.3) 0%, transparent 50%)",
              }}
            />
          </div>

          {/* Floating badge */}
          <motion.div
            custom={1}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="absolute -bottom-6 -right-6 paper-card p-5 shadow-xl"
            style={{ border: "1px solid var(--latte)" }}
          >
            <p
              className="italic-serif text-2xl"
              style={{ color: "var(--espresso)" }}
            >
              Est. 2012
            </p>
            <p
              className="font-sans text-xs mt-1"
              style={{ color: "var(--sage)" }}
            >
              Single Origin Coffee
            </p>
          </motion.div>

          {/* Decorative element */}
          <div
            className="absolute -top-4 -left-4 w-24 h-24 border"
            style={{ borderColor: "var(--latte)", opacity: 0.3 }}
          />
        </motion.div>

        {/* Text side */}
        <div className="flex flex-col gap-6">
          <motion.div
            custom={1}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="flex items-center gap-3"
          >
            <span className="deco-line" />
            <span className="section-label">Our Story</span>
          </motion.div>

          <motion.h2
            custom={2}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="display-serif text-5xl lg:text-6xl"
            style={{ color: "var(--espresso)" }}
          >
            Born from a love of{" "}
            <span className="italic-serif" style={{ color: "var(--latte)" }}>
              honest coffee
            </span>
          </motion.h2>

          {/* Decorative SVG divider */}
          <motion.div
            custom={3}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="flex items-center gap-2"
          >
            <span className="deco-line" />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" fill="var(--latte)" />
              <circle
                cx="12"
                cy="12"
                r="6"
                stroke="var(--latte)"
                strokeWidth="0.5"
              />
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="var(--latte)"
                strokeWidth="0.5"
                opacity="0.4"
              />
            </svg>
            <span className="deco-line" />
          </motion.div>

          <motion.p
            custom={4}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="font-sans text-base leading-[1.8] font-300"
            style={{ color: "var(--espresso)", opacity: 0.75 }}
          >
            Lumière began in a small corner of the city with one roaster, two
            pour-overs, and an unwavering belief that a great cup of coffee
            could change your entire day.
          </motion.p>

          <motion.p
            custom={5}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="font-sans text-base leading-[1.8] font-300"
            style={{ color: "var(--espresso)", opacity: 0.75 }}
          >
            Over a decade later, we still work directly with farmers across
            Ethiopia, Colombia, and Guatemala — visiting every farm, tasting
            every harvest. Our roast profiles are designed to honour the land,
            not mask it.
          </motion.p>

          <motion.div
            custom={6}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="grid grid-cols-3 gap-6 pt-4 border-t"
            style={{ borderColor: "var(--latte)", opacity: 1 }}
          >
            {[
              { num: "12+", label: "Years of craft" },
              { num: "8", label: "Origin partners" },
              { num: "4.9★", label: "Avg. rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  className="display-serif text-3xl"
                  style={{ color: "var(--espresso)" }}
                >
                  {stat.num}
                </p>
                <p
                  className="font-sans text-xs mt-1"
                  style={{ color: "var(--sage)" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            custom={7}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
          >
            <a href="#menu" className="btn-primary inline-flex">
              Discover Our Menu
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
