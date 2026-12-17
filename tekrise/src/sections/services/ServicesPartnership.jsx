
import { Link } from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  MonitorCog,
  UsersRound,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import { services } from "../../data/services";

const solutions = [
  {
    id: "01",
    icon: MonitorCog,
    category: "Technology Solutions",
    title: "Transform Through Technology.",
    description:
      "Build modern digital solutions that support innovation, operational efficiency, and sustainable business growth.",
    buttonText: "Discuss Your Project",
    dark: true,
  },
  {
    id: "02",
    icon: UsersRound,
    category: "Talent Solutions",
    title: "Grow Through the Right Talent.",
    description:
      "Connect with skilled professionals and build flexible, capable teams aligned with your business requirements.",
    buttonText: "Find the Right Talent",
    dark: false,
  },
];

const ServicesPartnership = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}

        <div className="max-w-3xl mx-auto text-center mb-14">

          <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
            02 — Our Capabilities
          </span>

          <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">
            Two Core Strengths.

            <span className="block text-secondary">
              One Trusted Partner.
            </span>
          </h2>

          <p className="mt-6 text-body leading-relaxed">
            Combining technology expertise and
            human potential to address the evolving
            needs of modern businesses.
          </p>

        </div>

        {/* Solution Panels */}

        <div className="grid lg:grid-cols-2 gap-7">

          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            const categoryServices = services.filter(
              (service) =>
                service.category === solution.category
            );

            return (
              <motion.article
                key={solution.id}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : 25,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                className={`relative isolate overflow-hidden flex flex-col rounded-3xl border p-8 sm:p-10 lg:p-12 ${
                  solution.dark
                    ? "bg-primary border-primary"
                    : "bg-surface border-slate-200"
                }`}
              >

                {/* Decorative Circles */}

                <div
                  aria-hidden="true"
                  className={`absolute -z-10 -top-32 -right-32 w-[350px] h-[350px] rounded-full border-[35px] ${
                    solution.dark
                      ? "border-white/5"
                      : "border-secondary/5"
                  }`}
                />

                {/* Icon */}

                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    solution.dark
                      ? "bg-accent/15 text-accent"
                      : "bg-white text-secondary"
                  }`}
                >
                  <Icon size={32} strokeWidth={1.7} />
                </div>

                {/* Category */}

                <span
                  className={`mt-8 text-xs font-bold uppercase tracking-widest ${
                    solution.dark
                      ? "text-accent"
                      : "text-secondary"
                  }`}
                >
                  {solution.id} / {solution.category}
                </span>

                {/* Title */}

                <h3
                  className={`mt-4 text-3xl sm:text-4xl font-extrabold leading-tight ${
                    solution.dark
                      ? "text-white"
                      : "text-primary"
                  }`}
                >
                  {solution.title}
                </h3>

                {/* Description */}

                <p
                  className={`mt-5 leading-[1.85] ${
                    solution.dark
                      ? "text-white/70"
                      : "text-body"
                  }`}
                >
                  {solution.description}
                </p>

                {/* Services */}

                <ul className="mt-8 space-y-4">

                  {categoryServices.map((service) => (
                    <li key={service.slug}>

                      <Link
                        to={service.path}
                        className={`group flex items-center gap-3 text-sm font-medium transition-colors ${
                          solution.dark
                            ? "text-white hover:text-accent"
                            : "text-primary hover:text-secondary"
                        }`}
                      >

                        <CheckCircle2
                          size={19}
                          className={
                            solution.dark
                              ? "text-accent shrink-0"
                              : "text-secondary shrink-0"
                          }
                        />

                        {service.title}

                        <ArrowUpRight
                          size={15}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />

                      </Link>

                    </li>
                  ))}

                </ul>

                {/* CTA */}

                <div className="mt-auto pt-10">

                  <Link
                    to="/contact"
                    className={`group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-lg text-sm font-bold transition-colors ${
                      solution.dark
                        ? "bg-accent text-primary hover:bg-white"
                        : "bg-primary text-white hover:bg-secondary"
                    }`}
                  >
                    {solution.buttonText}

                    <ArrowUpRight
                      size={18}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </Link>

                </div>

              </motion.article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default ServicesPartnership;
