
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  LayoutGrid,
  MonitorCog,
  UsersRound,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { services } from "../../data/services";

const categories = [
  {
    name: "All Services",
    icon: LayoutGrid,
  },
  {
    name: "Technology Solutions",
    icon: MonitorCog,
  },
  {
    name: "Talent Solutions",
    icon: UsersRound,
  },
];

const ServicesCatalog = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Services");

  const reduceMotion = useReducedMotion();

  const filteredServices =
    activeCategory === "All Services"
      ? services
      : services.filter(
          (service) =>
            service.category === activeCategory
        );

  return (
    <section
      id="services-catalog"
      className="relative overflow-hidden bg-surface py-20 md:py-28 lg:py-32"
    >
      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full bg-blue-100/40 blur-[120px]" />

        <div className="absolute -bottom-48 -left-48 w-[450px] h-[450px] rounded-full bg-cyan-100/30 blur-[120px]" />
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
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
            01 — Explore Our Expertise
          </span>

          <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
            Solutions Built

            <span className="block text-secondary">
              Around You.
            </span>
          </h2>

          <p className="mt-6 text-base md:text-lg text-body leading-relaxed">
            From strategic talent acquisition to
            advanced technology development, our
            services are designed to support your
            business at every stage of its growth.
          </p>
        </motion.div>

        {/* ================= CATEGORY FILTERS ================= */}

        <div className="flex flex-wrap justify-center gap-3 mb-10">

          {categories.map((category) => {
            const Icon = category.icon;

            const isActive =
              activeCategory === category.name;

            const count =
              category.name === "All Services"
                ? services.length
                : services.filter(
                    (service) =>
                      service.category === category.name
                  ).length;

            return (
              <button
                key={category.name}
                type="button"
                onClick={() =>
                  setActiveCategory(category.name)
                }
                aria-pressed={isActive}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer transition-all duration-300 ${
                  isActive
                    ? "bg-primary border-primary text-white shadow-lg shadow-primary/10"
                    : "bg-white border-slate-200 text-primary hover:border-secondary hover:text-secondary"
                }`}
              >
                <Icon size={18} />

                {category.name}

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-blue-50 text-secondary"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

        </div>

        {/* ================= RESULTS HEADER ================= */}

        <div className="flex items-center justify-between gap-4 mb-7">

          <p
            aria-live="polite"
            className="text-sm text-body"
          >
            Showing{" "}

            <span className="font-bold text-primary">
              {filteredServices.length}
            </span>{" "}

            services
          </p>

          <span className="hidden sm:block text-xs font-semibold text-secondary uppercase tracking-widest">
            {activeCategory}
          </span>

        </div>

        {/* ================= SERVICES GRID ================= */}

        <motion.div
          layout={!reduceMotion}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >

          <AnimatePresence mode="popLayout">

            {filteredServices.map((service) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.slug}
                  layout={!reduceMotion}
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    scale: reduceMotion ? 1 : 0.97,
                    y: reduceMotion ? 0 : 15,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: reduceMotion ? 1 : 0.97,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                  }}
                  className="group relative flex flex-col overflow-hidden bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 hover:border-secondary/40 hover:shadow-xl hover:shadow-primary/5 transition-shadow duration-300"
                >

                  {/* Hover Accent Line */}

                  <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-secondary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  {/* Service Icon */}

                  <div className="flex items-center justify-between gap-4">

                    <div className="w-16 h-16 rounded-2xl bg-blue-50 text-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">

                      <Icon size={30} strokeWidth={1.7} />

                    </div>

                    <Link
                      to={service.path}
                      aria-label={`Explore ${service.title}`}
                      className="w-10 h-10 rounded-full border border-slate-200 text-primary flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-colors"
                    >
                      <ArrowUpRight size={20} />
                    </Link>

                  </div>

                  {/* Category */}

                  <span className="mt-7 text-[11px] font-bold text-secondary uppercase tracking-widest">
                    {service.category}
                  </span>

                  {/* Service Title */}

                  <h3 className="mt-3 text-2xl font-extrabold text-primary">
                    {service.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-4 text-sm text-body leading-[1.85]">
                    {service.description}
                  </p>

                  {/* Key Offerings */}

                  <div className="mt-7 pt-6 border-t border-slate-100">

                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-4">
                      Key Offerings
                    </h4>

                    <ul className="space-y-3">

                      {(service.features || []).map(
                        (feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2
                              size={17}
                              className="text-secondary shrink-0 mt-0.5"
                            />

                            <span className="text-sm text-body">
                              {feature}
                            </span>
                          </li>
                        )
                      )}

                    </ul>

                  </div>

                  {/* Service Link */}

                  <div className="mt-auto pt-8">

                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-3 text-sm font-bold text-secondary hover:text-primary transition-colors"
                    >
                      Explore Service

                      <ArrowRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>

                  </div>

                </motion.article>
              );
            })}

          </AnimatePresence>

        </motion.div>

        {/* Empty State */}

        {filteredServices.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-body">
              No services found in this category.
            </p>

            <button
              type="button"
              onClick={() =>
                setActiveCategory("All Services")
              }
              className="mt-4 text-secondary font-semibold cursor-pointer"
            >
              View All Services
            </button>
          </div>
        )}

      </div>

    </section>
  );
};

export default ServicesCatalog;
