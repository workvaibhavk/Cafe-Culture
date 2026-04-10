"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const marqueeItems = [
  "Freshly Roasted",
  "Locally Sourced",
  "Ethically Grown",
  "Single Origin",
  "Handcrafted Daily",
  "Est. 2012",
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col clip-diagonal-bottom"
      style={{ background: "var(--warm-white)" }}
      aria-label="Hero section"
    >
      <div className="flex-1 grid md:grid-cols-2 min-h-screen">
        {/* Left: Text */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-28 pb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="deco-line" />
            <span className="section-label">Café Culture · Est. 2012</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="display-serif text-6xl md:text-7xl lg:text-8xl mb-6"
            style={{ color: "var(--espresso)" }}
          >
            Where Every
            <br />
            <span className="italic-serif" style={{ color: "var(--latte)" }}>
              Cup Tells
            </span>
            <br />a Story
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-sans text-base md:text-lg font-300 leading-relaxed mb-10 max-w-sm"
            style={{ color: "var(--espresso)", opacity: 0.7 }}
          >
            Artisan coffee roasted with care, served in a space designed for
            slow mornings and meaningful conversations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#menu" className="btn-primary">
              Explore Menu <ArrowRight size={14} />
            </a>
            <a href="#visit" className="btn-outline">
              Reserve a Table
            </a>
          </motion.div>

          {/* Award badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-16 flex items-center gap-4"
          >
            <div
              className="w-16 h-16 rounded-full flex flex-col items-center justify-center text-center"
              style={{ border: "1px solid var(--latte)" }}
            >
              <span
                className="display-serif text-xs leading-tight"
                style={{ color: "var(--latte)" }}
              >
                Best
                <br />
                Café
              </span>
              <span
                className="section-label text-[8px]"
                style={{ color: "var(--sage)" }}
              >
                2024
              </span>
            </div>
            <p
              className="font-sans text-xs leading-relaxed max-w-[140px]"
              style={{ color: "var(--espresso)", opacity: 0.5 }}
            >
              Time Out's Best Independent Café Award
            </p>
          </motion.div>
        </div>

        {/* Right: Parallax Image */}
        <div className="relative overflow-hidden hidden md:block">
          <motion.div
            className="absolute inset-0 scale-110"
            style={{ y: imageY }}
          >
            <Image
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=85"
              alt="Barista crafting an espresso at Café Culture"
              fill
              className="object-cover"
              priority
              sizes="50vw"
            />
            {/* Warm overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(44,26,14,0.15) 0%, rgba(200,168,130,0.1) 100%)",
              }}
            />
          </motion.div>

          {/* Floating stats card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute bottom-12 left-8 paper-card p-6 shadow-lg max-w-[200px]"
          >
            <p
              className="display-serif text-4xl"
              style={{ color: "var(--espresso)" }}
            >
              12+
            </p>
            <p
              className="font-sans text-xs mt-1"
              style={{ color: "var(--sage)" }}
            >
              Years crafting the perfect cup
            </p>
            <div className="mt-3 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-3 h-3"
                  viewBox="0 0 12 12"
                  fill="var(--latte)"
                >
                  <polygon points="6,1 7.5,4.5 11,5 8.5,7.5 9.3,11 6,9.2 2.7,11 3.5,7.5 1,5 4.5,4.5" />
                </svg>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee strip */}
      <div
        className="py-4 overflow-hidden border-t border-b"
        style={{
          background: "var(--espresso)",
          borderColor: "rgba(200,168,130,0.2)",
        }}
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[
            ...marqueeItems,
            ...marqueeItems,
            ...marqueeItems,
            ...marqueeItems,
          ].map((item, i) => (
            <span key={i} className="flex items-center gap-6 mx-6">
              <span
                className="font-sans text-xs font-500 tracking-widest uppercase"
                style={{ color: "var(--latte)" }}
              >
                {item}
              </span>
              <span style={{ color: "var(--sage)" }}>·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
