"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, Mail, Navigation } from "lucide-react";

export default function VisitSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="visit"
      ref={ref}
      className="py-24 lg:py-36 clip-diagonal-top"
      style={{ background: "var(--warm-white)" }}
      aria-label="Visit us section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <span className="section-label mb-4">Find Us</span>
          <h2
            className="display-serif text-5xl lg:text-6xl"
            style={{ color: "var(--espresso)" }}
          >
            Come{" "}
            <span className="italic-serif" style={{ color: "var(--latte)" }}>
              visit
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="overflow-hidden"
            style={{ border: "1px solid rgba(200,168,130,0.3)" }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.1!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzMzLjYiTiA3MsKwNTInMzkuNyJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="420"
              style={{
                border: 0,
                display: "block",
                filter: "sepia(0.3) saturate(0.8)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Café Culture location on Google Maps"
            />
          </motion.div>

          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="paper-card p-8 lg:p-10"
            style={{ border: "1px solid rgba(200,168,130,0.2)" }}
          >
            <h3
              className="display-serif text-3xl mb-8"
              style={{ color: "var(--espresso)" }}
            >
              Café Culture & Roastery
            </h3>

            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <MapPin
                  size={18}
                  style={{ color: "var(--latte)", flexShrink: 0, marginTop: 2 }}
                />
                <div>
                  <p
                    className="font-sans text-xs font-600 tracking-widest uppercase mb-1"
                    style={{ color: "var(--sage)" }}
                  >
                    Address
                  </p>
                  <p
                    className="font-sans text-sm leading-relaxed"
                    style={{ color: "var(--espresso)" }}
                  >
                    12 Bandra Reclamation Road,
                    <br />
                    Bandra West, Mumbai 400 050
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock
                  size={18}
                  style={{ color: "var(--latte)", flexShrink: 0, marginTop: 2 }}
                />
                <div>
                  <p
                    className="font-sans text-xs font-600 tracking-widest uppercase mb-1"
                    style={{ color: "var(--sage)" }}
                  >
                    Hours
                  </p>
                  <div
                    className="font-sans text-sm"
                    style={{ color: "var(--espresso)" }}
                  >
                    <div className="flex justify-between gap-8 mb-1">
                      <span>Monday – Friday</span>
                      <span style={{ color: "var(--latte)" }}>
                        7:00 am – 9:00 pm
                      </span>
                    </div>
                    <div className="flex justify-between gap-8 mb-1">
                      <span>Saturday</span>
                      <span style={{ color: "var(--latte)" }}>
                        8:00 am – 10:00 pm
                      </span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Sunday</span>
                      <span style={{ color: "var(--latte)" }}>
                        8:00 am – 8:00 pm
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone
                  size={18}
                  style={{ color: "var(--latte)", flexShrink: 0 }}
                />
                <div>
                  <p
                    className="font-sans text-xs font-600 tracking-widest uppercase mb-1"
                    style={{ color: "var(--sage)" }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+912266001200"
                    className="font-sans text-sm transition-colors hover:underline"
                    style={{ color: "var(--espresso)" }}
                  >
                    +91 22 6600 1200
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail
                  size={18}
                  style={{ color: "var(--latte)", flexShrink: 0 }}
                />
                <div>
                  <p
                    className="font-sans text-xs font-600 tracking-widest uppercase mb-1"
                    style={{ color: "var(--sage)" }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:hello@lumierecafe.in"
                    className="font-sans text-sm transition-colors hover:underline"
                    style={{ color: "var(--espresso)" }}
                  >
                    hello@lumierecafe.in
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 justify-center"
              >
                <Navigation size={14} /> Get Directions
              </a>
              <a href="#" className="btn-outline flex-1 justify-center">
                Reserve Table
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
