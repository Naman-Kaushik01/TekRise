
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { processSteps } from "../../data/process";

const OurApproachSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="our-approach"
      className="relative overflow-hidden bg-surface py-20 md:py-28 lg:py-32"
    >
      {/* ================= BACKGROUND EFFECTS ================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-100/40 blur-[120px]" />

        <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full bg-cyan-100/30 blur-[120px]" />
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
            duration: reduceMotion ? 0 : 0.65,
          }}
          className="max-w-3xl mx-auto text-center mb-16 lg:mb-20"
        >

          <div className="flex items-center justify-center gap-3 mb-6">

            <span className="text-secondary text-sm font-bold">
              06
            </span>

            <span className="w-8 h-px bg-secondary" />

            <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
              How We Work
            </span>

          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.2] tracking-[-0.035em] text-primary">

            A Clear Process.

            <span className="block text-secondary">
              Better Outcomes.
            </span>

          </h2>

          <p className="mt-6 text-base md:text-lg text-body leading-relaxed">

            Our collaborative approach brings together
            technology, talent, and strategy to deliver
            solutions aligned with your business objectives.

          </p>

        </motion.div>

        {/* ================= PROCESS TIMELINE ================= */}

        <div className="relative">

          {/* DESKTOP CONNECTING LINE */}

          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[43px] left-[10%] right-[10%] border-t-2 border-dashed border-secondary/30"
          />

          {/* MOBILE CONNECTING LINE */}

          <div
            aria-hidden="true"
            className="lg:hidden absolute top-10 bottom-10 left-[35px] border-l-2 border-dashed border-secondary/25"
          />

          {/* PROCESS STEPS */}

          <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-5">

            {processSteps.map((step, index) => {

              const Icon = step.icon;

              return (

                <motion.article
                  key={step.id}
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 25,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.6,
                    delay: reduceMotion ? 0 : index * 0.12,
                  }}
                  className="group relative flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 lg:text-center"
                >

                  {/* ================= STEP ICON ================= */}

                  <div className="relative shrink-0 w-[72px] h-[72px] lg:w-[88px] lg:h-[88px] rounded-full bg-white border border-blue-100 shadow-lg shadow-primary/5 flex items-center justify-center group-hover:border-secondary/40 transition-colors duration-300">

                    <div className="w-[56px] h-[56px] lg:w-[68px] lg:h-[68px] rounded-full bg-blue-50 text-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">

                      <Icon
                        size={30}
                        strokeWidth={1.7}
                      />

                    </div>

                    {/* STEP NUMBER */}

                    <span className="absolute -top-2 -right-1 w-7 h-7 rounded-full bg-secondary border-2 border-white text-white text-[10px] font-bold flex items-center justify-center">

                      {step.id}

                    </span>

                  </div>

                  {/* ================= STEP CONTENT ================= */}

                  <div className="flex-1 lg:mt-8">

                    <span className="text-xs font-bold text-secondary uppercase tracking-widest">

                      Step {step.id}

                    </span>

                    <h3 className="mt-2 text-2xl font-extrabold text-primary group-hover:text-secondary transition-colors">

                      {step.title}

                    </h3>

                    <h4 className="mt-3 text-sm font-bold text-primary">

                      {step.subtitle}

                    </h4>

                    <p className="mt-3 text-sm text-body leading-[1.85]">

                      {step.description}

                    </p>

                  </div>

                </motion.article>

              );
            })}

          </div>

        </div>

        {/* ================= BOTTOM PARTNERSHIP BANNER ================= */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
          }}
          className="relative isolate overflow-hidden mt-16 lg:mt-20 bg-white border border-slate-200 rounded-2xl p-7 sm:p-10 lg:p-12 shadow-xl shadow-primary/5"
        >

          {/* DECORATIVE ELEMENTS */}

          <div
            aria-hidden="true"
            className="absolute -z-10 -top-32 -right-32 w-[350px] h-[350px] rounded-full bg-blue-50"
          />

          <div
            aria-hidden="true"
            className="absolute -z-10 -bottom-32 -right-16 w-[300px] h-[300px] rounded-full border-[40px] border-secondary/5"
          />

          <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 lg:gap-12 items-center">

            {/* LEFT CONTENT */}

            <div>

              <span className="inline-flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-wider">

                <span className="w-2 h-2 rounded-full bg-secondary" />

                Built Around Your Business

              </span>

              <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight">

                Your Goals.{" "}

                <span className="text-secondary">
                  Our Commitment.
                </span>

              </h3>

              <p className="mt-4 text-body text-sm sm:text-base leading-relaxed max-w-xl">

                Every successful partnership begins with
                a conversation. Let's understand your
                requirements and explore how TekRise
                can support your next step.

              </p>

              {/* COMMITMENTS */}

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">

                {[
                  "Transparent Communication",
                  "Collaborative Approach",
                  "Quality Driven",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-2"
                  >

                    <CheckCircle2
                      size={17}
                      className="text-secondary shrink-0"
                    />

                    <span className="text-xs sm:text-sm font-medium text-body">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* RIGHT BUTTONS */}

            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">

              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-primary hover:bg-secondary text-white px-7 py-4 rounded-md text-sm font-semibold transition-colors duration-300"
              >

                Start a Conversation

                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />

              </Link>

              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-3 border border-primary/20 hover:border-secondary text-primary hover:text-secondary px-7 py-4 rounded-md text-sm font-semibold transition-colors duration-300"
              >

                Explore Our Services

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />

              </Link>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default OurApproachSection;
