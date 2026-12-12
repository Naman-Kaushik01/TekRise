
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  MonitorCog,
  UsersRound,
  Target,
  Handshake,
  CheckCircle2,
} from "lucide-react";

import heroImage from "../../assets/images/hero.webp";

const services = [
  {
    title: "Technology Consulting",
    description: "Innovative business solutions",
    icon: MonitorCog,
    path: "/services/technology-consulting",
  },
  {
    title: "IT Staffing",
    description: "The right talent for your needs",
    icon: UsersRound,
    path: "/services/it-staffing",
  },
  {
    title: "Talent Acquisition",
    description: "Building exceptional teams",
    icon: Target,
    path: "/services/talent-acquisition",
  },
];

const HeroSection = () => {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: reduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.65,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-white">

      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 right-0 w-[45%] h-full bg-surface hidden lg:block" />

        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-100/50 blur-[120px]" />

        <div className="absolute bottom-20 -left-40 w-[350px] h-[350px] rounded-full bg-cyan-50 blur-[100px]" />
      </div>

      {/* ================= HERO CONTENT ================= */}

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20 lg:py-24">

        <div className="grid lg:grid-cols-[1.1fr_1fr] items-center gap-14 lg:gap-16">

          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >

            {/* EYEBROW */}

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-7"
            >
              <span className="w-9 h-[3px] bg-secondary" />

              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-secondary">
                Technology Meets Talent
              </span>
            </motion.div>

            {/* MAIN HEADLINE */}

            <motion.h1
              variants={itemVariants}
              className="font-heading text-[42px] sm:text-5xl xl:text-[68px] font-extrabold leading-[1.12] tracking-[-0.045em] text-primary"
            >
              Right Technology.

              <span className="block">
                Right Talent.
              </span>

              <span className="block text-secondary">
                Real Growth.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}

            <motion.p
              variants={itemVariants}
              className="mt-7 max-w-xl text-base md:text-lg leading-[1.9] text-body"
            >
              We empower businesses with customized
              technology solutions, exceptional IT
              professionals, and strategic talent
              acquisition services to thrive in an
              evolving digital world.
            </motion.p>

            {/* CTA BUTTONS */}

            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-col sm:flex-row gap-4"
            >

              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-3 bg-secondary hover:bg-primary text-white px-7 py-4 rounded-md font-semibold text-sm transition-colors duration-300"
              >
                Explore Services

                <ArrowUpRight
                  size={19}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>

              <Link
                to="/careers"
                className="group inline-flex items-center justify-center gap-3 border border-slate-300 hover:border-secondary hover:text-secondary text-primary px-7 py-4 rounded-md font-semibold text-sm transition-colors duration-300"
              >
                Find Opportunities

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

            </motion.div>

            {/* COMPANY VALUES */}

            <motion.div
              variants={itemVariants}
              className="mt-10 pt-7 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-4"
            >

              {[
                "Quality Driven",
                "Client Focused",
                "Long-Term Partnerships",
              ].map((value) => (
                <div
                  key={value}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2
                    size={17}
                    className="text-secondary shrink-0"
                  />

                  <span className="text-xs sm:text-sm font-medium text-body">
                    {value}
                  </span>
                </div>
              ))}

            </motion.div>

          </motion.div>

          {/* ================= RIGHT IMAGE ================= */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 35,
            }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.15,
            }}
            className="relative lg:pl-4 pb-10"
          >

            {/* DECORATIVE FRAME */}

            <div
              aria-hidden="true"
              className="absolute top-5 -right-3 w-[85%] h-[88%] border-2 border-secondary/20 rounded-tr-[70px] rounded-bl-[70px] hidden sm:block"
            />

            {/* MAIN IMAGE */}

            <div className="relative overflow-hidden rounded-tr-[60px] rounded-bl-[60px] rounded-tl-xl rounded-br-xl">

              <img
                src={heroImage}
                alt="Technology and business professionals collaborating in a modern office"
                fetchPriority="high"
                className="w-full h-[380px] sm:h-[480px] lg:h-[540px] object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-primary/20 to-transparent pointer-events-none" />

            </div>

            {/* FLOATING PARTNERSHIP CARD */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 20,
              }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : 0.65,
              }}
              className="absolute bottom-0 left-2 sm:-left-5 bg-white border border-slate-100 shadow-xl shadow-primary/10 rounded-xl p-4 sm:p-5 flex items-center gap-4 max-w-[95%]"
            >

              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-blue-50 text-secondary flex items-center justify-center shrink-0">

                <Handshake size={28} />

              </div>

              <div>

                <h3 className="text-sm sm:text-base font-extrabold text-primary">
                  Your Trusted Partner
                </h3>

                <p className="text-[11px] sm:text-xs text-body mt-1">
                  Technology. Talent. Transformation.
                </p>

              </div>

            </motion.div>

            {/* DECORATIVE DOTS */}

            <div
              aria-hidden="true"
              className="absolute -top-5 -right-5 grid grid-cols-5 gap-2 -z-10 hidden lg:grid"
            >
              {Array.from({ length: 25 }).map((_, index) => (
                <span
                  key={index}
                  className="w-1.5 h-1.5 rounded-full bg-secondary/30"
                />
              ))}
            </div>

          </motion.div>

        </div>

      </div>

      {/* ================= SERVICE STRIP ================= */}

      <div className="relative bg-primary">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">

            {services.map((service) => {

              const Icon = service.icon;

              return (
                <Link
                  key={service.title}
                  to={service.path}
                  className="group flex items-center gap-4 px-2 md:px-5 lg:px-8 py-7 lg:py-9 hover:bg-white/5 transition-colors duration-300"
                >

                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-accent shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">

                    <Icon size={24} />

                  </div>

                  <div className="flex-1">

                    <h3 className="text-white! text-sm lg:text-base font-bold">
                      {service.title}
                    </h3>

                    <p className="text-white/65 text-xs mt-1.5">
                      {service.description}
                    </p>

                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-white/60 group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all shrink-0"
                  />

                </Link>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
};

export default HeroSection;