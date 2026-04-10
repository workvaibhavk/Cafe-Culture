"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const drinks = [
  {
    name: "Black Velvet",
    origin: "Ethiopia Yirgacheffe",
    notes: "Dark chocolate · bergamot · jasmine",
    desc: "Our signature espresso macchiato, pulled from a washed Yirgacheffe. Bright, floral, and dangerously smooth.",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=80",
    tag: "Signature",
  },
  {
    name: "Golden Hour",
    origin: "Colombia Huila",
    notes: "Caramel · stone fruit · brown sugar",
    desc: "A honey latte built on our Colombian single-origin. Sweet on the finish, complex in the middle.",
    img: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=900&q=80",
    tag: "Seasonal",
  },
  {
    name: "Midnight Bloom",
    origin: "Guatemala Huehuetenango",
    notes: "Dark cherry · cocoa nib · clove",
    desc: "A cold brew concentrate stirred with spiced palm sugar and oat milk. Served over a hand-chiselled ice sphere.",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",
    tag: "Chef's Pick",
  },
];

export default function DrinkShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="drinks"
      ref={ref}
      className="py-24 lg:py-36 clip-diagonal-bottom"
      style={{ background: "var(--espresso)" }}
      aria-label="Signature drinks"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <span className="section-label mb-4" style={{ color: "var(--sage)" }}>
            Featured
          </span>
          <h2
            className="display-serif text-5xl lg:text-6xl"
            style={{ color: "var(--cream)" }}
          >
            Signature{" "}
            <span className="italic-serif" style={{ color: "var(--latte)" }}>
              Creations
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {drinks.map((drink, i) => (
            <motion.div
              key={drink.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden"
              style={{ border: "1px solid rgba(200,168,130,0.15)" }}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={drink.img}
                  alt={drink.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(26,15,7,0.9) 0%, rgba(26,15,7,0.2) 50%, transparent 100%)",
                  }}
                />

                {/* Tag */}
                <div
                  className="absolute top-4 left-4 px-3 py-1"
                  style={{ background: "rgba(200,168,130,0.15)", border: "1px solid rgba(200,168,130,0.3)" }}
                >
                  <span className="font-sans text-[10px] tracking-widest uppercase" style={{ color: "var(--latte)" }}>
                    {drink.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p
                  className="font-sans text-[10px] tracking-widest uppercase mb-2"
                  style={{ color: "var(--sage)" }}
                >
                  {drink.origin}
                </p>
                <h3
                  className="display-serif text-3xl mb-1"
                  style={{ color: "var(--cream)" }}
                >
                  {drink.name}
                </h3>
                <p
                  className="italic-serif text-sm mb-3"
                  style={{ color: "var(--latte)" }}
                >
                  {drink.notes}
                </p>
                <p
                  className="font-sans text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-20 overflow-hidden"
                  style={{ color: "rgba(245,240,232,0.7)" }}
                >
                  {drink.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
