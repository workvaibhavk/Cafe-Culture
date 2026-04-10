"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const photos = [
  {
    img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80",
    caption: "Morning light through our east-facing windows",
    span: "row-span-2",
  },
  {
    img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700&q=80",
    caption: "The art of the pour-over",
    span: "",
  },
  {
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80",
    caption: "Latte art — every cup, a canvas",
    span: "",
  },
  {
    img: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=700&q=80",
    caption: "Our pastry selection, baked fresh at 5am",
    span: "row-span-2",
  },
  {
    img: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=700&q=80",
    caption: "The roasting room — where it all begins",
    span: "",
  },
  {
    img: "https://images.unsplash.com/photo-1507914997993-26c5d5a0e4e8?w=700&q=80",
    caption: "Quiet mornings, your favourite corner",
    span: "",
  },
];

export default function GallerySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="gallery"
      ref={ref}
      className="py-24 lg:py-36 clip-diagonal-top"
      style={{ background: "var(--warm-white)" }}
      aria-label="Gallery"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <span className="section-label mb-4">Ambience</span>
          <h2 className="display-serif text-5xl lg:text-6xl" style={{ color: "var(--espresso)" }}>
            Come for the coffee,{" "}
            <span className="italic-serif" style={{ color: "var(--latte)" }}>
              stay for the feeling
            </span>
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-[auto] gap-3 md:gap-4 auto-rows-[200px]">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden group ${photo.span}`}
            >
              <Image
                src={photo.img}
                alt={photo.caption}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Caption overlay */}
              <div
                className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: "linear-gradient(to top, rgba(44,26,14,0.75) 0%, transparent 60%)" }}
              >
                <p
                  className="font-sans text-xs leading-snug"
                  style={{ color: "var(--cream)" }}
                >
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
