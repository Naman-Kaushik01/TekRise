
import { motion, useReducedMotion } from "framer-motion";

import { coreValues } from "../../data/coreValues";

const CoreValues = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}

        <div className="max-w-3xl mx-auto text-center mb-16">

          <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
            03 — What We Believe
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">
            Values That Define Us.

            <span className="block text-secondary">
              Principles That Guide Us.
            </span>
          </h2>

          <p className="mt-6 text-body leading-relaxed">
            Our values shape our decisions, our
            relationships, and our commitment to
            delivering meaningful solutions.
          </p>

        </div>

        {/* Values Grid */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {coreValues.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.article
                key={value.id}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : 25,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 hover:border-secondary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >

                <div className="absolute top-0 left-0 right-0 h-1 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="flex items-center justify-between">

                  <div className="w-14 h-14 rounded-xl bg-blue-50 text-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">

                    <Icon size={28} strokeWidth={1.7} />

                  </div>

                  <span className="text-3xl font-extrabold text-slate-200">
                    {value.id}
                  </span>

                </div>

                <h3 className="mt-7 text-xl font-extrabold text-primary">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm text-body leading-[1.85]">
                  {value.description}
                </p>

              </motion.article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default CoreValues;
