
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  LayoutGrid,
  Monitor,
  BriefcaseBusiness,
  HeartPulse,
  Factory,
  GraduationCap,
} from "lucide-react";

import { industries } from "../../data/industries";
import { industryDetails } from "../../data/industryDetails";

const categories = [
  { name: "All Industries", icon: LayoutGrid },
  { name: "Technology", icon: Monitor },
  { name: "Business", icon: BriefcaseBusiness },
  { name: "Essential Services", icon: HeartPulse },
  { name: "Industrial", icon: Factory },
  { name: "Education", icon: GraduationCap },
];

const IndustriesCatalog = ({ selectedIndustry, onSelect }) => {
  const [activeCategory, setActiveCategory] =
    useState("All Industries");

  const reduceMotion = useReducedMotion();

  const filteredIndustries = industries.filter(
    (industry) =>
      activeCategory === "All Industries" ||
      industryDetails[industry.slug]?.category === activeCategory
  );

  const handleExplore = (industry) => {
    onSelect(industry.slug);

    document.getElementById("industry-insights")?.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="industries-catalog"
      className="relative overflow-hidden bg-white py-20 md:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-secondary" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              01 — Industry Capabilities
            </span>

            <span className="h-px w-8 bg-secondary" />
          </div>

          <h2 className="font-heading text-3xl font-extrabold leading-tight text-primary sm:text-4xl lg:text-5xl">
            Different Industries.
            <span className="mt-2 block text-secondary">
              Shared Ambitions.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-body">
            Every industry faces unique challenges.
            Discover how technology and talent solutions
            can support your organization's goals.
          </p>
        </motion.div>

        {/* Category Filters */}

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {categories.map(({ name, icon: Icon }) => {
            const isActive = activeCategory === name;

            return (
              <button
                key={name}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(name)}
                className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-white shadow-lg"
                    : "border-slate-200 bg-white text-body hover:border-secondary hover:text-secondary"
                }`}
              >
                <Icon size={17} />
                {name}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="mb-6 text-sm text-body"
        >
          Showing {filteredIndustries.length} of{" "}
          {industries.length} industries
        </p>

        {/* Industry Cards */}

        <motion.div
          layout={!reduceMotion}
          className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredIndustries.map((industry) => {
              const Icon = industry.icon;

              const details =
                industryDetails[industry.slug];

              const isSelected =
                selectedIndustry === industry.slug;

              return (
                <motion.article
                  layout={!reduceMotion}
                  key={industry.slug}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 15 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                  }}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-shadow duration-300 hover:shadow-xl ${
                    isSelected
                      ? "border-secondary"
                      : "border-slate-200"
                  }`}
                >

                  {/* Industry Image */}

                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={industry.image}
                      alt={industry.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-primary/60 to-transparent" />

                    <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-primary">
                      {details?.category || "Industry"}
                    </span>
                  </div>

                  {/* Card Content */}

                  <div className="relative flex flex-1 flex-col p-7">

                    <div className="-mt-14 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
                      <Icon size={27} />
                    </div>

                    <h3 className="font-heading text-xl font-bold text-primary">
                      {industry.name}
                    </h3>

                    <p className="mb-6 mt-4 flex-1 text-sm leading-7 text-body">
                      {industry.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleExplore(industry)}
                      className="flex w-full items-center justify-between border-t border-slate-100 pt-5 text-left text-sm font-bold text-secondary"
                    >
                      Explore Industry

                      <ArrowUpRight
                        size={20}
                        className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredIndustries.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-body">
              No industries found in this category.
            </p>

            <button
              type="button"
              onClick={() =>
                setActiveCategory("All Industries")
              }
              className="mt-4 font-semibold text-secondary"
            >
              View all industries
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default IndustriesCatalog;
