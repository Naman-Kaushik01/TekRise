
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { advantages } from "../../data/advantages";

const WhyChooseUsSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="relative isolate overflow-hidden bg-primary text-white py-20 md:py-28 lg:py-32"
    >
      {/* ================= BACKGROUND EFFECTS ================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        {/* BLUE GLOW */}

        <div className="absolute -top-48 -right-48 w-[600px] h-[600px] rounded-full bg-secondary/15 blur-[150px]" />

        {/* CYAN GLOW */}

        <div className="absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[130px]" />

        {/* GRID PATTERN */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* DECORATIVE CIRCLES */}

        <div className="absolute -top-32 -right-32 w-[450px] h-[450px] rounded-full border border-white/5" />

        <div className="absolute -top-20 -right-20 w-[350px] h-[350px] rounded-full border border-white/5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* ================= SECTION HEADER ================= */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="grid lg:grid-cols-[1.3fr_0.7fr] items-end gap-6 lg:gap-16 mb-14 lg:mb-16"
        >

          {/* LEFT HEADING */}

          <div>

            <div className="flex items-center gap-3 mb-6">

              <span className="text-accent text-sm font-bold">
                04
              </span>

              <span className="w-8 h-px bg-accent" />

              <span className="text-accent text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
                The TekRise Advantage
              </span>

            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.2] tracking-[-0.035em] text-white">

              More Than a Service Provider.

              <span className="block mt-2 text-accent">
                Your Growth Partner.
              </span>

            </h2>

          </div>

          {/* RIGHT DESCRIPTION */}

          <div className="lg:border-l lg:border-white/20 lg:pl-8">

            <p className="text-base md:text-lg text-white/75 leading-relaxed">

              Built on trust, driven by expertise,
              and committed to your success.

              We bring technology and talent together
              to help businesses move forward with
              confidence.

            </p>

          </div>

        </motion.div>

        {/* ================= ADVANTAGES GRID ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

          {advantages.map((advantage, index) => {

            const Icon = advantage.icon;

            return (
              <motion.article
                key={advantage.id}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : 25,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion
                    ? 0
                    : (index % 3) * 0.1,
                }}
                className="h-full"
              >

                <div className="group relative h-full overflow-hidden bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-xl p-7 lg:p-8 hover:bg-white/[0.08] hover:border-accent/40 transition-all duration-300">

                  {/* HOVER GLOW */}

                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-accent/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  {/* TOP ACCENT LINE */}

                  <div className="absolute top-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-500" />

                  {/* ICON AND NUMBER */}

                  <div className="relative flex items-center justify-between mb-7">

                    <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/15 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-colors duration-300">

                      <Icon
                        size={28}
                        strokeWidth={1.7}
                      />

                    </div>

                    <span className="text-4xl font-extrabold text-white/10">

                      {advantage.id}

                    </span>

                  </div>

                  {/* ADVANTAGE TITLE */}

                  <h3 className="relative text-xl sm:text-2xl font-extrabold text-white group-hover:text-accent transition-colors duration-300">

                    {advantage.title}

                  </h3>

                  {/* ADVANTAGE DESCRIPTION */}

                  <p className="relative mt-4 text-sm sm:text-base text-white/65 leading-[1.85]">

                    {advantage.description}

                  </p>

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* ================= BOTTOM CTA ================= */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mt-12 lg:mt-16 pt-10 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-7"
        >

          <div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-white">

              Let's build something meaningful together.

            </h3>

            <p className="mt-3 text-sm sm:text-base text-white/65">

              Your ambitions. Our expertise. Shared success.

            </p>

          </div>

          <Link
            to="/contact"
            className="group shrink-0 inline-flex self-start md:self-auto items-center justify-center gap-3 bg-accent hover:bg-white text-primary px-7 py-4 rounded-md font-bold text-sm transition-colors duration-300"
          >

            Let's Work Together

            <ArrowUpRight
              size={19}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />

          </Link>

        </motion.div>

      </div>

    </section>
  );
};

export default WhyChooseUsSection;
