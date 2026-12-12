
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

import { services } from "../../data/services";

const ServicesSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-surface py-20 md:py-28 lg:py-32"
    >
      {/* BACKGROUND DECORATION */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-100/50 blur-[120px]" />

        <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full bg-cyan-100/30 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* SECTION HEADER */}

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
              02
            </span>

            <span className="w-8 h-px bg-secondary" />

            <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
              Our Expertise
            </span>

          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.2] tracking-[-0.035em] text-primary">

            Empowering Businesses.{" "}

            <span className="block text-secondary">
              Enabling Innovation.
            </span>

          </h2>

          <p className="mt-6 text-base md:text-lg text-body leading-relaxed">

            Comprehensive technology and workforce solutions
            designed to help businesses innovate, scale,
            and succeed in an evolving digital landscape.

          </p>

        </motion.div>

        {/* SERVICES GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (
              <motion.article
                key={service.id}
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
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion
                    ? 0
                    : (index % 4) * 0.08,
                }}
                className="h-full"
              >

                <Link
                  to={service.path}
                  className="group relative flex flex-col h-full min-h-[290px] overflow-hidden bg-white border border-slate-200 rounded-xl p-6 hover:border-secondary/40 hover:shadow-xl hover:shadow-primary/5 motion-safe:hover:-translate-y-1 transition-all duration-300"
                >

                  {/* TOP ACCENT LINE */}

                  <div className="absolute top-0 left-0 w-0 h-[3px] bg-secondary group-hover:w-full transition-all duration-500" />

                  {/* DECORATIVE BACKGROUND */}

                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 w-40 h-40 rounded-full border-[24px] border-secondary/5 pointer-events-none"
                  />

                  {/* ICON AND SERVICE NUMBER */}

                  <div className="relative flex items-center justify-between mb-7">

                    <div className="w-14 h-14 rounded-xl bg-blue-50 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors duration-300">

                      <Icon
                        size={28}
                        strokeWidth={1.7}
                      />

                    </div>

                    <span className="text-3xl font-extrabold text-primary/10">
                      {service.id}
                    </span>

                  </div>

                  {/* SERVICE TITLE */}

                  <h3 className="relative text-xl font-extrabold text-primary group-hover:text-secondary transition-colors">

                    {service.title}

                  </h3>

                  {/* SERVICE DESCRIPTION */}

                  <p className="relative mt-4 text-sm text-body leading-relaxed">

                    {service.shortDescription}

                  </p>

                  {/* SERVICE LINK */}

                  <div className="mt-auto pt-7">

                    <div className="border-t border-slate-100 pt-5 flex items-center justify-between">

                      <span className="text-sm font-bold text-secondary">

                        Learn More

                      </span>

                      <span className="w-9 h-9 rounded-full border border-slate-200 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:border-secondary group-hover:text-white transition-colors">

                        <ArrowUpRight size={18} />

                      </span>

                    </div>

                  </div>

                </Link>

              </motion.article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}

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

            Looking for the right solution for your business?

          </p>

          <Link
            to="/services"
            className="group mt-5 inline-flex items-center justify-center gap-3 bg-primary hover:bg-secondary text-white px-7 py-4 rounded-md text-sm font-semibold transition-colors duration-300"
          >

            Explore All Services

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
