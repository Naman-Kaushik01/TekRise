
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const ServiceOverview = ({ overview, service }) => {
  const reduceMotion = useReducedMotion();
  const Icon = service.icon;

  return (
    <section className="bg-white py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image or Fallback Illustration */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 25,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="relative"
          >

            {overview.image ? (
              <img
                src={overview.image}
                alt={overview.imageAlt || service.title}
                loading="lazy"
                className="w-full h-[380px] sm:h-[480px] lg:h-[520px] object-cover rounded-3xl shadow-xl"
              />
            ) : (
              <div className="relative isolate overflow-hidden min-h-[380px] rounded-3xl bg-primary flex flex-col items-center justify-center p-10 text-center">

                <div className="absolute -z-10 -top-20 -right-20 w-80 h-80 rounded-full bg-secondary/30 blur-[90px]" />

                <div className="absolute -z-10 -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent/20 blur-[90px]" />

                <div className="w-28 h-28 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center text-accent">

                  <Icon size={56} strokeWidth={1.5} />

                </div>

                <h3 className="mt-8 text-3xl font-extrabold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-white/70">
                  {service.category}
                </p>

              </div>
            )}

            <div className="absolute bottom-5 right-5 bg-white rounded-xl shadow-xl px-6 py-4">

              <p className="text-xs font-bold text-secondary uppercase tracking-widest">
                TekRise Solutions
              </p>

              <p className="mt-1 text-sm font-bold text-primary">
                Built Around Your Business
              </p>

            </div>

          </motion.div>

          {/* Content */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 25,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
          >

            <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-widest">
              01 — Service Overview
            </span>

            <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">

              {overview.title}

              <span className="block text-secondary">
                {overview.highlight}
              </span>

            </h2>

            <div className="mt-6 space-y-5">

              {(overview.paragraphs || []).map((paragraph, index) => (
                <p
                  key={index}
                  className="text-body leading-[1.9]"
                >
                  {paragraph}
                </p>
              ))}

            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">

              {(overview.highlights || []).map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3"
                >

                  <CheckCircle2
                    size={19}
                    className="text-secondary shrink-0 mt-0.5"
                  />

                  <span className="text-sm font-semibold text-primary">
                    {item}
                  </span>

                </div>
              ))}

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default ServiceOverview;
