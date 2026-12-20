
import { Link } from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Lightbulb,
} from "lucide-react";

import { industries } from "../../data/industries";
import { industryDetails } from "../../data/industryDetails";
import { services } from "../../data/services";

const IndustryInsights = ({ selectedIndustry, onSelect }) => {
  const reduceMotion = useReducedMotion();

  const industry =
    industries.find(
      (item) => item.slug === selectedIndustry
    ) || industries[0];

  if (!industry) return null;

  const details = industryDetails[industry.slug];

  if (!details) return null;

  const Icon = industry.icon;

  const relatedServices = details.relatedServices
    .map((slug) =>
      services.find((service) => service.slug === slug)
    )
    .filter(Boolean);

  return (
    <section
      id="industry-insights"
      className="scroll-mt-32 bg-surface py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-secondary" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                02 — Industry Insights
              </span>
            </div>

            <h2 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
              Understand the Challenge.
              <span className="mt-2 block text-secondary">
                Discover the Solution.
              </span>
            </h2>
          </div>

          {/* Industry Selector */}

          <div className="w-full lg:w-72">
            <label
              htmlFor="industry-select"
              className="mb-2 block text-sm font-semibold text-primary"
            >
              Select an industry
            </label>

            <select
              id="industry-select"
              value={industry.slug}
              onChange={(event) =>
                onSelect(event.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-primary outline-none focus:ring-2 focus:ring-secondary"
            >
              {industries.map((item) => (
                <option
                  key={item.slug}
                  value={item.slug}
                >
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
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
          >

            {/* Industry Overview */}

            <div className="grid overflow-hidden rounded-3xl bg-white shadow-sm lg:grid-cols-2">

              <div className="relative min-h-[300px] overflow-hidden lg:min-h-[400px]">
                <img
                  src={industry.image}
                  alt={industry.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/10 to-transparent" />

                <div className="absolute bottom-7 left-7 right-7 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-primary">
                    <Icon size={28} />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                    {industry.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="mb-4 text-xs font-bold uppercase tracking-widest text-secondary">
                  {details.category}
                </span>

                <h3 className="font-heading text-3xl font-extrabold leading-tight text-primary lg:text-4xl">
                  {details.headline}
                </h3>

                <p className="mt-6 leading-8 text-body">
                  {details.description}
                </p>

                <Link
                  to={`/contact?industry=${encodeURIComponent(industry.slug)}`}
                  className="mt-8 inline-flex w-fit items-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-secondary"
                >
                  Discuss Your Requirements
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>

            {/* Challenges and Solutions */}

            <div className="mt-8 grid gap-7 lg:grid-cols-2">

              <div className="rounded-3xl border border-slate-200 bg-white p-8">

                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <CircleAlert size={24} />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-primary">
                    Business Challenges
                  </h3>
                </div>

                <ul className="space-y-4">
                  {details.challenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-3 rounded-xl bg-surface p-4 text-sm leading-6 text-body"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />

                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8">

                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <Lightbulb size={24} />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-primary">
                    Our Solutions
                  </h3>
                </div>

                <ul className="space-y-4">
                  {details.solutions.map((solution) => (
                    <li
                      key={solution}
                      className="flex items-start gap-3 rounded-xl bg-surface p-4 text-sm leading-6 text-body"
                    >
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-secondary"
                      />

                      {solution}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Related Services */}

            <div className="mt-12">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-heading text-2xl font-extrabold text-primary">
                  Relevant TekRise Services
                </h3>

                <Link
                  to="/services"
                  className="flex items-center gap-2 text-sm font-bold text-secondary"
                >
                  View All Services
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {relatedServices.map((service) => {
                  const ServiceIcon = service.icon;

                  return (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-secondary hover:shadow-md"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                        <ServiceIcon size={23} />
                      </div>

                      <span className="flex-1 text-sm font-bold text-primary">
                        {service.title}
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-secondary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default IndustryInsights;
