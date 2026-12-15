
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  BriefcaseBusiness,
  TrendingUp,
  Globe,
  UsersRound,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import careersImage from "../../assets/images/careers.webp";

const careerBenefits = [
  {
    icon: BriefcaseBusiness,
    title: "Meaningful Career Opportunities",
    description:
      "Explore opportunities aligned with your skills and ambitions.",
  },
  {
    icon: TrendingUp,
    title: "Professional Growth",
    description:
      "Take the next step toward your long-term career goals.",
  },
  {
    icon: Globe,
    title: "Diverse Industry Opportunities",
    description:
      "Discover opportunities across different business sectors.",
  },
  {
    icon: UsersRound,
    title: "Technology & Healthcare Careers",
    description:
      "Connect with opportunities in technology and healthcare.",
  },
];

const CareersSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="careers"
      className="relative isolate overflow-hidden bg-primary text-white py-20 md:py-28 lg:py-32"
    >
      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <div className="absolute -top-48 -right-48 w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[150px]" />

        <div className="absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">

          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
            }}
          >

            {/* SECTION LABEL */}

            <div className="flex items-center gap-3 mb-6">

              <span className="text-accent text-sm font-bold">
                07
              </span>

              <span className="w-8 h-px bg-accent" />

              <span className="text-accent text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
                Grow With Us
              </span>

            </div>

            {/* MAIN HEADING */}

            <h2 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.15] tracking-[-0.035em] text-white">

              Your Talent.

              <span className="block mt-2 text-accent">
                Limitless Possibilities.
              </span>

            </h2>

            {/* DESCRIPTION */}

            <p className="mt-6 text-base md:text-lg text-white/75 leading-relaxed max-w-xl">

              At TekRise, we believe that exceptional
              talent deserves meaningful opportunities.

              Whether you're starting your career or
              looking for your next professional
              challenge, we're here to help you
              explore what comes next.

            </p>

            {/* CAREER BENEFITS */}

            <div className="mt-9 grid sm:grid-cols-2 gap-6">

              {careerBenefits.map((benefit, index) => {

                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    initial={{
                      opacity: reduceMotion ? 1 : 0,
                      y: reduceMotion ? 0 : 15,
                    }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: reduceMotion ? 0 : index * 0.1,
                    }}
                    className="group flex items-start gap-4"
                  >

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-accent/10 border border-accent/15 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-colors duration-300">

                      <Icon size={23} strokeWidth={1.7} />

                    </div>

                    <div>

                      <h3 className="text-sm font-bold text-white leading-relaxed">

                        {benefit.title}

                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-white/65 leading-relaxed">

                        {benefit.description}

                      </p>

                    </div>

                  </motion.div>
                );
              })}

            </div>

            {/* CTA BUTTONS */}

            <div className="mt-10 flex flex-col sm:flex-row gap-4">

              <Link
                to="/careers"
                className="group inline-flex items-center justify-center gap-3 bg-accent hover:bg-white text-primary px-7 py-4 rounded-md font-bold text-sm transition-colors duration-300"
              >

                Explore Opportunities

                <ArrowUpRight
                  size={19}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />

              </Link>

              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 border border-white/25 hover:border-accent hover:text-accent text-white px-7 py-4 rounded-md font-semibold text-sm transition-colors duration-300"
              >

                Connect With Us

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />

              </Link>

            </div>

            {/* BOTTOM MESSAGE */}

            <div className="mt-7 flex items-center gap-2">

              <Sparkles
                size={17}
                className="text-accent"
              />

              <span className="text-sm text-white/60">

                Your next chapter starts here.

              </span>

            </div>

          </motion.div>

          {/* ================= RIGHT IMAGE ================= */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
            }}
            className="relative pb-12 lg:pb-8"
          >

            {/* DECORATIVE IMAGE FRAME */}

            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-5 -right-4 bottom-8 left-5 border border-accent/25 rounded-[2rem]"
            />

            {/* MAIN IMAGE */}

            <div className="group relative overflow-hidden rounded-tl-[2rem] rounded-tr-lg rounded-bl-lg rounded-br-[2rem] shadow-2xl">

              <img
                src={careersImage}
                alt="Confident technology professionals in a modern corporate workplace"
                loading="lazy"
                decoding="async"
                className="w-full h-[420px] sm:h-[500px] lg:h-[580px] object-cover motion-safe:group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-transparent" />

              {/* IMAGE LABEL */}

              <div className="absolute top-5 left-5 flex items-center gap-2 bg-primary/75 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-md">

                <span className="w-2 h-2 rounded-full bg-accent" />

                <span className="text-xs font-semibold text-white tracking-wider uppercase">

                  Opportunity Meets Ambition

                </span>

              </div>

            </div>

            {/* FLOATING CAREER CARD */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 20,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 0.3,
              }}
              className="absolute bottom-0 left-3 right-3 sm:right-auto sm:left-[-25px] flex items-center gap-4 bg-white text-primary rounded-xl shadow-2xl p-5 sm:p-6"
            >

              <div className="w-14 h-14 shrink-0 rounded-xl bg-blue-50 text-secondary flex items-center justify-center">

                <TrendingUp size={29} strokeWidth={1.8} />

              </div>

              <div>

                <h3 className="text-lg font-extrabold text-primary">

                  Build Your Future.

                </h3>

                <p className="mt-1 text-xs sm:text-sm text-body">

                  Connecting talent with opportunity.

                </p>

              </div>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default CareersSection;
