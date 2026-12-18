
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const ServiceOfferings = ({ offerings = [] }) => {
  const reduceMotion = useReducedMotion();

  if (!offerings.length) return null;

  return (
    <section className="bg-surface py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="max-w-3xl mx-auto text-center mb-14">

          <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-widest">
            02 — What We Offer
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">

            Solutions Designed

            <span className="block text-secondary">
              Around Your Needs.
            </span>

          </h2>

          <p className="mt-5 text-body leading-relaxed">
            Explore our key offerings designed to support
            your business requirements and objectives.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {offerings.map((offering, index) => {
            const Icon = offering.icon || CheckCircle2;

            return (
              <motion.article
                key={offering.title}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : 20,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className="group relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-8 hover:border-secondary/40 hover:shadow-xl transition-all duration-300"
              >

                <div className="absolute top-0 left-0 right-0 h-1 bg-secondary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                <div className="flex items-center justify-between">

                  <div className="w-14 h-14 rounded-xl bg-blue-50 text-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">

                    <Icon size={27} />

                  </div>

                  <ArrowUpRight
                    size={22}
                    className="text-slate-300 group-hover:text-secondary transition-colors"
                  />

                </div>

                <h3 className="mt-7 text-xl font-extrabold text-primary">
                  {offering.title}
                </h3>

                <p className="mt-4 text-sm text-body leading-[1.85]">
                  {offering.description}
                </p>

              </motion.article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default ServiceOfferings;
