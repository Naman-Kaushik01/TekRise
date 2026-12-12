
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  MonitorCog,
  UsersRound,
  Target,
  ArrowUpRight,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import { services } from "../../data/services";

import consultingImage from "../../assets/images/technology-consulting.webp";

const serviceIcons = {
  "technology-consulting": MonitorCog,
  "it-staffing": UsersRound,
  "talent-acquisition": Target,
};

const ServicesSection = () => {
  const reduceMotion = useReducedMotion();

  const featuredService = services[0];
  const otherServices = services.slice(1);

  const animation = {
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 30,
    },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.65,
    },
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-surface py-20 md:py-28 lg:py-32"
    >

      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-100/50 blur-[120px]" />

        <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full bg-cyan-100/30 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* ================= SECTION HEADER ================= */}

        <motion.div
          {...animation}
          className="max-w-3xl mx-auto text-center mb-14 lg:mb-16"
        >

          <div className="flex items-center justify-center gap-3 mb-6">

            <span className="text-secondary text-sm font-bold">
              02
            </span>

            <span className="w-8 h-px bg-secondary" />

            <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
              What We Do
            </span>

          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.2] tracking-[-0.035em] text-primary">

            Solutions That Move Your{" "}

            <span className="text-secondary">
              Business Forward.
            </span>

          </h2>

          <p className="mt-6 text-base md:text-lg leading-relaxed text-body">

            Connecting innovative technology with
            exceptional talent to solve real business
            challenges and enable sustainable growth.

          </p>

        </motion.div>

        {/* ================= BENTO GRID ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">

          {/* ================= FEATURED SERVICE ================= */}

          <motion.article
            {...animation}
            className="group relative lg:col-span-2 overflow-hidden bg-primary rounded-2xl"
          >

            {/* BACKGROUND PATTERN */}

            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.06] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            <div className="relative grid lg:grid-cols-[1.1fr_0.9fr] items-stretch">

              {/* FEATURED SERVICE CONTENT */}

              <div className="relative p-7 sm:p-10 lg:p-12">

                <div className="flex items-center justify-between mb-8">

                  <div className="w-16 h-16 rounded-xl bg-white/10 text-accent flex items-center justify-center">

                    <MonitorCog size={32} strokeWidth={1.7} />

                  </div>

                  <span className="text-5xl font-extrabold text-white/15">
                    {featuredService.id}
                  </span>

                </div>

                <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">

                  Technology Solutions

                </span>

                <h3 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">

                  {featuredService.title}

                </h3>

                <p className="mt-5 text-white/75 text-sm sm:text-base leading-[1.9] max-w-xl">

                  {featuredService.description}

                </p>

                {/* FEATURE LIST */}

                <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4 mt-8">

                  {featuredService.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >

                      <CheckCircle2
                        size={17}
                        className="text-accent shrink-0"
                      />

                      <span className="text-sm text-white/85">
                        {feature}
                      </span>

                    </div>

                  ))}

                </div>

                <Link
                  to={featuredService.path}
                  className="group/link inline-flex items-center gap-3 mt-9 bg-white hover:bg-accent text-primary px-6 py-3.5 rounded-md font-semibold text-sm transition-colors duration-300"
                >

                  {featuredService.buttonText}

                  <ArrowUpRight
                    size={18}
                    className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                  />

                </Link>

              </div>

              {/* FEATURED SERVICE IMAGE */}

              <div className="relative min-h-[280px] sm:min-h-[350px] lg:min-h-full overflow-hidden">

                <img
                  src={consultingImage}
                  alt="Technology consultants discussing digital business solutions"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 motion-reduce:transition-none motion-reduce:transform-none"
                />

                <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-primary/70 via-primary/10 to-transparent" />

                <div className="absolute bottom-6 right-6 left-6 lg:left-auto">

                  <div className="inline-flex items-center gap-2 bg-primary/80 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3">

                    <span className="w-2 h-2 rounded-full bg-accent" />

                    <span className="text-white text-xs font-medium">

                      Technology Meets Business

                    </span>

                  </div>

                </div>

              </div>

            </div>

          </motion.article>

          {/* ================= OTHER SERVICE CARDS ================= */}

          {otherServices.map((service, index) => {

            const Icon = serviceIcons[service.slug];

            return (

              <motion.article
                key={service.id}
                {...animation}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                className={`group relative overflow-hidden border border-slate-200/80 rounded-2xl p-7 sm:p-9 lg:p-10 flex flex-col hover:shadow-xl hover:shadow-primary/5 hover:border-secondary/30 transition-all duration-300 ${
                  index === 0
                    ? "bg-white"
                    : "bg-[#EAF5FC]"
                }`}
              >

                {/* DECORATIVE CIRCLE */}

                <div
                  aria-hidden="true"
                  className="absolute -top-20 -right-20 w-56 h-56 rounded-full border-[35px] border-secondary/5 pointer-events-none"
                />

                <div className="relative flex flex-col h-full">

                  {/* ICON AND NUMBER */}

                  <div className="flex items-center justify-between mb-8">

                    <div className="w-16 h-16 rounded-xl bg-blue-100/70 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors duration-300">

                      <Icon size={32} strokeWidth={1.7} />

                    </div>

                    <span className="text-5xl font-extrabold text-primary/10">

                      {service.id}

                    </span>

                  </div>

                  {/* SERVICE TITLE */}

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-primary">

                    {service.title}

                  </h3>

                  <p className="mt-5 text-body text-sm sm:text-base leading-[1.9]">

                    {service.description}

                  </p>

                  {/* FEATURE LIST */}

                  <div className="mt-7 pt-7 border-t border-slate-200 space-y-4">

                    {service.features.map((feature) => (

                      <div
                        key={feature}
                        className="flex items-center gap-3"
                      >

                        <CheckCircle2
                          size={18}
                          className="text-secondary shrink-0"
                        />

                        <span className="text-sm font-medium text-body">

                          {feature}

                        </span>

                      </div>

                    ))}

                  </div>

                  {/* SERVICE LINK */}

                  <div className="mt-auto pt-9">

                    <Link
                      to={service.path}
                      className="group/link inline-flex items-center gap-3 text-secondary hover:text-primary font-bold text-sm transition-colors"
                    >

                      {service.buttonText}

                      <span className="w-9 h-9 rounded-full border border-secondary/25 flex items-center justify-center group-hover/link:bg-secondary group-hover/link:text-white transition-colors">

                        <ArrowUpRight size={18} />

                      </span>

                    </Link>

                  </div>

                </div>

              </motion.article>

            );

          })}

        </div>

        {/* ================= BOTTOM CTA ================= */}

        <motion.div
          {...animation}
          className="mt-12 flex flex-col items-center text-center"
        >

          <p className="text-body text-sm sm:text-base">

            Looking for the right solution for your business?

          </p>

          <Link
            to="/services"
            className="group mt-5 inline-flex items-center justify-center gap-3 border border-primary/20 hover:bg-primary hover:text-white hover:border-primary text-primary px-7 py-4 rounded-md text-sm font-semibold transition-colors duration-300"
          >

            View All Services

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

export default ServicesSection;
