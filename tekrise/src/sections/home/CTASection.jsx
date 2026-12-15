
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const commitments = [
  "Technology Solutions",
  "Talent Solutions",
  "Trusted Partnerships",
];

const CTASection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact-cta"
      className="relative overflow-hidden bg-surface py-16 md:py-20 lg:py-24"
    >

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ================= CTA CONTAINER ================= */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 30,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-[#0058C7] via-[#0069DF] to-[#007BFF] px-6 py-14 sm:px-12 sm:py-16 lg:px-20 lg:py-20 shadow-2xl shadow-secondary/15"
        >

          {/* ================= BACKGROUND EFFECTS ================= */}

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 pointer-events-none"
          >

            {/* CYAN GLOW */}

            <div className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full bg-cyan-300/20 blur-[110px]" />

            {/* DARK BLUE GLOW */}

            <div className="absolute -bottom-48 -left-40 w-[550px] h-[550px] rounded-full bg-primary/30 blur-[120px]" />

            {/* GRID PATTERN */}

            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                backgroundSize: "45px 45px",
              }}
            />

            {/* DECORATIVE CIRCLES */}

            <div className="absolute -top-48 -right-48 w-[550px] h-[550px] rounded-full border border-white/15" />

            <div className="absolute -top-36 -right-36 w-[450px] h-[450px] rounded-full border border-white/10" />

            <div className="absolute -top-24 -right-24 w-[350px] h-[350px] rounded-full border border-white/10" />

            <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full border-[40px] border-white/5" />

          </div>

          {/* ================= MAIN CONTENT ================= */}

          <div className="relative max-w-4xl mx-auto text-center">

            {/* SECTION LABEL */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 15,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
              }}
              className="inline-flex items-center gap-3 mb-7 px-5 py-2.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm"
            >

              <Sparkles
                size={17}
                className="text-cyan-200"
              />

              <span className="text-white text-xs font-bold uppercase tracking-[0.18em]">

                08 — Let's Connect

              </span>

            </motion.div>

            {/* MAIN HEADING */}

            <motion.h2
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 20,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 0.1,
              }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-extrabold leading-[1.15] tracking-[-0.035em] text-white"
            >

              Ready to Take Your Business

              <span className="block mt-2 text-cyan-200">
                to the Next Level?
              </span>

            </motion.h2>

            {/* BRAND MESSAGE */}

            <p className="mt-6 text-base sm:text-lg md:text-xl font-semibold text-white">

              The Right Technology. The Right Talent.
              The Right Partner.

            </p>

            {/* DESCRIPTION */}

            <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed text-white/80">

              Let's explore how TekRise can help you
              overcome challenges, unlock opportunities,
              and achieve your business goals through
              customized technology and talent solutions.

            </p>

            {/* ================= CTA BUTTONS ================= */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 20,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 0.2,
              }}
              className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4"
            >

              {/* PRIMARY BUTTON */}

              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-white hover:bg-primary text-primary hover:text-white px-8 py-4 rounded-lg font-bold text-sm sm:text-base shadow-lg transition-colors duration-300"
              >

                Get in Touch

                <ArrowUpRight
                  size={20}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />

              </Link>

              {/* SECONDARY BUTTON */}

              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-3 border border-white/50 hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-300"
              >

                Explore Services

                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />

              </Link>

            </motion.div>

            {/* ================= BOTTOM COMMITMENTS ================= */}

            <div className="mt-12 pt-7 border-t border-white/20">

              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">

                {commitments.map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-2"
                  >

                    <CheckCircle2
                      size={18}
                      className="text-cyan-200 shrink-0"
                    />

                    <span className="text-xs sm:text-sm font-medium text-white">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default CTASection;
