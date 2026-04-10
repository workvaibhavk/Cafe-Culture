"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

const menuData = {
  Espresso: [
    {
      name: "Classic Espresso",
      desc: "Double shot of our house blend, pulled to a 25-second extraction.",
      price: "₹180",
      img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80",
    },
    {
      name: "Flat White",
      desc: "Velvety microfoam over a ristretto double — silky and strong.",
      price: "₹250",
      img: "https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=600&q=80",
    },
    {
      name: "Cortado",
      desc: "Equal parts espresso and warm milk. The perfect balance.",
      price: "₹220",
      img: "/image.jfif",
    },
    {
      name: "Cappuccino",
      desc: "One-third espresso, one-third milk, one-third foam. The classic.",
      price: "₹240",
      img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80",
    },
  ],
  "Cold Brew": [
    {
      name: "24h Cold Brew",
      desc: "Steeped for 24 hours, served over large-format ice. Smooth and dark.",
      price: "₹320",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
    },
    {
      name: "Nitro Float",
      desc: "Nitrogen-infused cold brew topped with oat cream foam.",
      price: "₹380",
      img: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=600&q=80",
    },
    {
      name: "Cold Brew Lemonade",
      desc: "House cold brew cut with house-pressed lemon and raw cane sugar.",
      price: "₹340",
      img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
    },
    {
      name: "Salted Caramel Cold",
      desc: "Cold brew, caramel drizzle, a touch of fleur de sel.",
      price: "₹360",
      img: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=80",
    },
  ],
  Pastries: [
    {
      name: "Almond Croissant",
      desc: "Laminated dough, twice-baked with almond cream and toasted slivers.",
      price: "₹180",
      img: "https://images.unsplash.com/photo-1556636530-6b7482d80e3d?w=600&q=80",
    },
    {
      name: "Cardamom Bun",
      desc: "Swedish-style kanelbulle with house-ground cardamom and pearl sugar.",
      price: "₹160",
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
    },
    {
      name: "Pistachio Tart",
      desc: "Buttery shell, pistachio frangipane, topped with fresh berries.",
      price: "₹220",
      img: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&q=80",
    },
    {
      name: "Banana Bread",
      desc: "Dark caramelised banana, walnuts, and a sea salt crust.",
      price: "₹150",
      img: "https://images.unsplash.com/photo-1605286978633-2dec93ff88a2?w=600&q=80",
    },
  ],
  "All-Day Brunch": [
    {
      name: "Avo Toast",
      desc: "Sourdough, whipped ricotta, smashed avo, chilli oil, microgreens.",
      price: "₹420",
      img: "https://images.unsplash.com/photo-1603046891744-56b8b5c75a12?w=600&q=80",
    },
    {
      name: "Shakshuka",
      desc: "Spiced tomato sauce, two poached eggs, feta, house-baked bread.",
      price: "₹480",
      img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
    },
    {
      name: "Granola Bowl",
      desc: "House granola, coconut yogurt, seasonal fruit, raw honey.",
      price: "₹350",
      img: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=600&q=80",
    },
    {
      name: "Eggs Lumière",
      desc: "Soft-scrambled eggs, truffle oil, chives, on brioche toast.",
      price: "₹520",
      img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80",
    },
  ],
};

type Category = keyof typeof menuData;

function MenuCard({
  item,
  i,
}: {
  item: (typeof menuData.Espresso)[0];
  i: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden paper-card"
      style={{
        boxShadow: "0 2px 8px rgba(44,26,14,0.08)",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
      }}
      whileHover={{
        y: -6,
        boxShadow: "0 16px 40px rgba(44,26,14,0.15)",
        transition: { duration: 0.25 },
      }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.img}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(to top, rgba(44,26,14,0.4) 0%, transparent 60%)",
          }}
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="display-serif text-xl leading-tight"
            style={{ color: "var(--espresso)" }}
          >
            {item.name}
          </h3>
          <span
            className="font-sans text-sm font-600 whitespace-nowrap"
            style={{ color: "var(--latte)" }}
          >
            {item.price}
          </span>
        </div>
        <p
          className="font-sans text-xs leading-relaxed mt-2"
          style={{ color: "var(--espresso)", opacity: 0.6 }}
        >
          {item.desc}
        </p>
      </div>
      {/* Warm hover border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
        style={{ background: "var(--latte)" }}
      />
    </motion.div>
  );
}

export default function MenuSection() {
  const [active, setActive] = useState<Category>("Espresso");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="menu"
      ref={ref}
      className="py-24 lg:py-36 clip-diagonal-top"
      style={{ background: "var(--cream)" }}
      aria-label="Menu section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <span className="section-label mb-4">What We Serve</span>
          <h2
            className="display-serif text-5xl lg:text-6xl"
            style={{ color: "var(--espresso)" }}
          >
            The Menu
          </h2>
          <p
            className="font-sans text-sm leading-relaxed mt-4 max-w-md"
            style={{ color: "var(--espresso)", opacity: 0.6 }}
          >
            Every item is prepared fresh daily using seasonal, locally sourced
            ingredients.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Menu categories"
        >
          {(Object.keys(menuData) as Category[]).map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className="relative px-6 py-2.5 font-sans text-xs font-500 tracking-widest uppercase transition-all duration-250"
              style={{
                color: active === cat ? "var(--cream)" : "var(--espresso)",
                background: active === cat ? "var(--espresso)" : "transparent",
                border: "1px solid",
                borderColor:
                  active === cat ? "var(--espresso)" : "var(--latte)",
                cursor: "none",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {menuData[active].map((item, i) => (
              <MenuCard key={item.name} item={item} i={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-14 flex justify-center"
        >
          <a href="#visit" className="btn-outline">
            View Full Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
}
