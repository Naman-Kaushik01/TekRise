
import { motion, useReducedMotion } from "framer-motion";
import { Target, Eye, ArrowUpRight } from "lucide-react";

import { company } from "../../data/company";

const MissionVision = () => {
  const reduceMotion = useReducedMotion();

  const items = [
    {
      id: "01",
      icon: Target,
      label: "Our Purpose",
      title: "Our Mission",
      description: company.mission,
      dark: true,
    },
    {
      id: "02",
      icon: Eye,
      label: "Our Ambition",
      title: "Our Vision",
      description: company.vision,
      dark: false,
    },
  ];

  return (
    <section className="bg-surface py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}

        <div className="max-w-3xl mx-auto text-center mb-14">

          <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
            02 — Our Direction
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">
            Driven by Purpose.

            <span className="block text-secondary">
              Focused on the Future.
            </span>
          </h2>

          <p className="mt-5 text-body leading-relaxed">
            Our mission and vision guide the way we
            work, innovate, and build relationships.
          </p>

        </div>

        {/* Mission and Vision Cards */}

        <div className="grid md:grid-cols-2 gap-7">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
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
                className={`relative isolate overflow-hidden rounded-2xl p-8 sm:p-10 lg:p-12 border min-h-[340px] ${
                  item.dark
                    ? "bg-primary border-primary"
                    : "bg-white border-slate-200"
                }`}
              >

                {/* Decorative Number */}

                <span
                  aria-hidden="true"
                  className={`absolute -z-10 -bottom-10 -right-2 text-[180px] font-extrabold leading-none ${
                    item.dark
                      ? "text-white/5"
                      : "text-primary/5"
                  }`}
                >
                  {item.id}
                </span>

                <div className="flex items-center justify-between">

                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      item.dark
                        ? "bg-accent/15 text-accent"
                        : "bg-blue-50 text-secondary"
                    }`}
                  >
                    <Icon size={32} strokeWidth={1.7} />
                  </div>

                  <ArrowUpRight
                    size={25}
                    className={
                      item.dark
                        ? "text-accent"
                        : "text-secondary"
                    }
                  />

                </div>

                <p
                  className={`mt-8 text-xs font-bold uppercase tracking-widest ${
                    item.dark
                      ? "text-accent"
                      : "text-secondary"
                  }`}
                >
                  {item.id} / {item.label}
                </p>

                <h3
                  className={`mt-3 text-3xl font-extrabold ${
                    item.dark
                      ? "text-white"
                      : "text-primary"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-5 text-base leading-[1.9] ${
                    item.dark
                      ? "text-white/75"
                      : "text-body"
                  }`}
                >
                  {item.description}
                </p>

              </motion.article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default MissionVision;
