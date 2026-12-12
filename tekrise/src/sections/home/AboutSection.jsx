
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  Handshake,
  Lightbulb,
  ShieldCheck,
  UsersRound,
  Quote,
} from "lucide-react";

import aboutImage from "../../assets/images/about.webp";
import { company } from "../../data/company";

const values = [
  {
    title: "Trusted Partnerships",
    description: "Relationships built for the long term.",
    icon: Handshake,
  },
  {
    title: "Tailored Solutions",
    description: "Designed around your business needs.",
    icon: Lightbulb,
  },
  {
    title: "Quality & Integrity",
    description: "Professionalism in every engagement.",
    icon: ShieldCheck,
  },
  {
    title: "Skilled Professionals",
    description: "Connecting businesses with the right talent.",
    icon: UsersRound,
  },
];

const AboutSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 md:py-28 lg:py-32"
    >

      {/* ================= BACKGROUND DECORATION ================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-20 -left-48 w-96 h-96 rounded-full bg-blue-50 blur-[120px]" />

        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-cyan-50/60 blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] items-center gap-16 lg:gap-24">

          {/* ================= LEFT IMAGE SECTION ================= */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -35,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
            }}
            className="relative pb-16 sm:pb-20"
          >

            {/* DECORATIVE OUTLINE */}

            <div
              aria-hidden="true"
              className="absolute -top-4 -left-4 w-[80%] h-[80%] border-2 border-secondary/20 rounded-tl-[65px] rounded-br-[65px] hidden sm:block"
            />

            {/* MAIN IMAGE */}

            <div className="relative overflow-hidden rounded-tl-[60px] rounded-br-[60px] rounded-tr-xl rounded-bl-xl">

              <img
                src={aboutImage}
                alt="Business and technology consultants discussing strategic solutions"
                loading="lazy"
                decoding="async"
                className="w-full h-[380px] sm:h-[480px] lg:h-[560px] object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-primary/25 to-transparent" />

            </div>

            {/* FLOATING BRAND STATEMENT */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 25,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 0.2,
              }}
              className="absolute bottom-0 right-0 sm:-right-8 max-w-[90%] sm:max-w-[320px] bg-primary text-white p-6 sm:p-8 rounded-xl shadow-xl shadow-primary/15"
            >

              <Quote
                size={32}
                className="text-accent mb-4"
              />

              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                Technology + Talent
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/75">
                The foundation of business success.
              </p>

              <div className="w-12 h-1 bg-accent mt-5" />

            </motion.div>

            {/* DECORATIVE DOT PATTERN */}

            <div
              aria-hidden="true"
              className="absolute bottom-3 left-0 hidden sm:grid grid-cols-6 gap-2"
            >
              {Array.from({ length: 24 }).map((_, index) => (
                <span
                  key={index}
                  className="w-1.5 h-1.5 rounded-full bg-secondary/25"
                />
              ))}
            </div>

          </motion.div>

          {/* ================= RIGHT CONTENT ================= */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 30,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
            }}
          >

            {/* SECTION LABEL */}

            <div className="flex items-center gap-3 mb-6">

              <span className="text-secondary text-sm font-bold">
                01
              </span>

              <span className="w-8 h-px bg-secondary" />

              <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
                Who We Are
              </span>

            </div>

            {/* SECTION HEADING */}

            <h2 className="font-heading text-3xl sm:text-4xl xl:text-[48px] font-extrabold leading-[1.2] tracking-[-0.035em] text-primary">

              Bridging the Gap Between{" "}

              <span className="text-secondary">
                Technology and Talent.
              </span>

            </h2>

            {/* COMPANY INTRODUCTION */}

            <p className="mt-6 text-base md:text-lg font-medium text-primary leading-relaxed">
              {company.description}
            </p>

            <p className="mt-5 text-base text-body leading-[1.9]">
              {company.about}
            </p>

            <p className="mt-4 text-base text-body leading-[1.9]">
              We partner with businesses to understand their
              unique challenges and deliver customized
              technology solutions, skilled professionals,
              and strategic talent acquisition services.
            </p>

            {/* ================= COMPANY VALUES ================= */}

            <div className="mt-8 pt-8 border-t border-slate-200">

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-7">

                {values.map((value, index) => {

                  const Icon = value.icon;

                  return (
                    <motion.div
                      key={value.title}
                      initial={{
                        opacity: reduceMotion ? 1 : 0,
                        y: reduceMotion ? 0 : 15,
                      }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.5,
                        delay: reduceMotion ? 0 : index * 0.08,
                      }}
                      className="group flex items-start gap-3"
                    >

                      <div className="w-11 h-11 shrink-0 rounded-lg bg-blue-50 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors duration-300">

                        <Icon size={22} />

                      </div>

                      <div>

                        <h3 className="text-sm font-extrabold text-primary">
                          {value.title}
                        </h3>

                        <p className="text-xs text-body mt-1.5 leading-relaxed">
                          {value.description}
                        </p>

                      </div>

                    </motion.div>
                  );
                })}

              </div>

            </div>

            {/* ================= CTA BUTTON ================= */}

            <div className="mt-9">

              <Link
                to="/about"
                className="group inline-flex items-center justify-center gap-3 bg-secondary hover:bg-primary text-white px-7 py-4 rounded-md text-sm font-semibold transition-colors duration-300"
              >

                Discover Our Story

                <ArrowUpRight
                  size={19}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />

              </Link>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default AboutSection;
