
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

import { industries } from "../../data/industries";

const IndustriesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const activeIndustry = industries[activeIndex];
  const ActiveIcon = activeIndustry.icon;

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-white py-20 md:py-28 lg:py-32"
    >
      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-50 blur-[120px]" />

        <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full bg-cyan-50 blur-[120px]" />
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
          className="max-w-3xl mx-auto text-center mb-14 lg:mb-16"
        >

          <div className="flex items-center justify-center gap-3 mb-6">

            <span className="text-secondary text-sm font-bold">
              05
            </span>

            <span className="w-8 h-px bg-secondary" />

            <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
              Industries We Serve
            </span>

          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.2] tracking-[-0.035em] text-primary">

            Industry Expertise.

            <span className="block text-secondary">
              Meaningful Impact.
            </span>

          </h2>

          <p className="mt-6 text-base md:text-lg leading-relaxed text-body">

            Delivering technology and talent solutions
            designed around the unique challenges and
            opportunities of diverse business sectors.

          </p>

        </motion.div>

        {/* ================= MAIN INDUSTRIES LAYOUT ================= */}

        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-7 lg:gap-10 items-start">

          {/* ================= LEFT INDUSTRY NAVIGATION ================= */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -25,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.65,
            }}
            className="space-y-3"
          >

            {industries.map((industry, index) => {

              const Icon = industry.icon;
              const isActive = activeIndex === index;

              return (

                <button
                  key={industry.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="industry-details"
                  onClick={() => setActiveIndex(index)}
                  className={`group relative w-full flex items-center gap-4 px-4 sm:px-5 py-4 rounded-xl border text-left cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                    isActive
                      ? "bg-primary border-primary text-white shadow-lg shadow-primary/10"
                      : "bg-surface border-slate-200/70 text-primary hover:bg-blue-50 hover:border-secondary/30"
                  }`}
                >

                  {/* INDUSTRY ICON */}

                  <div
                    className={`w-11 h-11 shrink-0 rounded-lg flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-white/10 text-accent"
                        : "bg-white text-secondary"
                    }`}
                  >

                    <Icon size={23} strokeWidth={1.8} />

                  </div>

                  {/* INDUSTRY NAME */}

                  <span className="flex-1 text-sm sm:text-base font-bold">

                    {industry.name}

                  </span>

                  <ChevronRight
                    size={19}
                    className={`shrink-0 transition-transform duration-300 ${
                      isActive
                        ? "text-accent translate-x-0.5"
                        : "text-slate-400 group-hover:text-secondary"
                    }`}
                  />

                </button>

              );
            })}

          </motion.div>

          {/* ================= RIGHT INDUSTRY DETAILS ================= */}

          <div
            id="industry-details"
            aria-live="polite"
            className="relative min-w-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xl shadow-primary/5"
          >

            <AnimatePresence mode="wait">

              <motion.article
                key={activeIndustry.slug}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : 12,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : -8,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                }}
              >

                {/* INDUSTRY IMAGE */}

                <div className="relative h-[230px] sm:h-[300px] lg:h-[330px] overflow-hidden">

                  <img
                    src={activeIndustry.image}
                    alt={`${activeIndustry.name} professional environment`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-transparent" />

                  {/* INDUSTRY NUMBER */}

                  <div className="absolute top-5 right-5 bg-primary/80 backdrop-blur-md border border-white/20 px-4 py-2 rounded-md">

                    <span className="text-white text-xs font-semibold tracking-widest">

                      INDUSTRY {activeIndustry.id}

                    </span>

                  </div>

                </div>

                {/* INDUSTRY CONTENT */}

                <div className="relative p-6 sm:p-8 lg:p-10">

                  {/* FLOATING ICON */}

                  <div className="relative -mt-14 mb-6 w-16 h-16 bg-secondary text-white rounded-xl shadow-lg shadow-secondary/20 flex items-center justify-center">

                    <ActiveIcon
                      size={32}
                      strokeWidth={1.7}
                    />

                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight">

                    {activeIndustry.name}

                  </h3>

                  <p className="mt-5 text-sm sm:text-base text-body leading-[1.9]">

                    {activeIndustry.description}

                  </p>

                  {/* INDUSTRY SOLUTIONS */}

                  <div className="mt-7 pt-7 border-t border-slate-200">

                    <h4 className="text-primary text-sm font-extrabold uppercase tracking-wider mb-5">

                      Relevant Solutions

                    </h4>

                    <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4">

                      {activeIndustry.solutions.map((solution) => (

                        <div
                          key={solution}
                          className="flex items-start gap-3"
                        >

                          <CheckCircle2
                            size={18}
                            className="text-secondary shrink-0 mt-0.5"
                          />

                          <span className="text-sm text-body font-medium">

                            {solution}

                          </span>

                        </div>

                      ))}

                    </div>

                  </div>

                  {/* INDUSTRY CTA */}

                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-3 mt-8 bg-secondary hover:bg-primary text-white px-6 py-3.5 rounded-md text-sm font-semibold transition-colors duration-300"
                  >

                    Discuss Your Requirements

                    <ArrowUpRight
                      size={18}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />

                  </Link>

                </div>

              </motion.article>

            </AnimatePresence>

          </div>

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
          className="mt-12 text-center"
        >

          <p className="text-body text-sm sm:text-base">

            Every industry is unique. Your solutions should be too.

          </p>

          <Link
            to="/industries"
            className="group mt-5 inline-flex items-center justify-center gap-3 border border-primary/20 hover:bg-primary hover:text-white hover:border-primary text-primary px-7 py-4 rounded-md text-sm font-semibold transition-colors duration-300"
          >

            Explore All Industries

            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />

          </Link>

        </motion.div>

      </div>

    </section>
  );
};

export default IndustriesSection;
