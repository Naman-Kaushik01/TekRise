
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const ServiceBenefits = ({ benefits = [] }) => {
  const reduceMotion = useReducedMotion();

  if (!benefits.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-primary py-20 md:py-28 text-white">

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >

        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-secondary/20 blur-[120px]" />

        <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-accent/10 blur-[120px]" />

      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="max-w-3xl mb-14">

          <span className="text-accent text-xs sm:text-sm font-bold uppercase tracking-widest">
            03 — Business Benefits
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">

            Meaningful Solutions.

            <span className="block text-accent">
              Real Business Value.
            </span>

          </h2>

          <p className="mt-6 text-white/70 leading-relaxed">
            Discover how our solutions can support your
            organization's goals and evolving requirements.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon || ShieldCheck;

            return (
              <motion.article
                key={benefit.title}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : 20,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 hover:bg-white/10 transition-colors"
              >

                <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">

                  <Icon size={25} />

                </div>

                <h3 className="mt-6 text-lg font-bold text-white">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-sm text-white/70 leading-relaxed">
                  {benefit.description}
                </p>

              </motion.article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default ServiceBenefits;
