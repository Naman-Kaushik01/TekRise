
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  Target,
  UsersRound,
  Lightbulb,
  Handshake,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const advantages = [
  {
    icon: Target,
    title: "Industry-Aligned Solutions",
    description:
      "Technology and talent solutions designed around the unique requirements of your industry.",
  },
  {
    icon: UsersRound,
    title: "Specialized Talent",
    description:
      "Connect with professionals whose skills and experience align with your business requirements.",
  },
  {
    icon: Lightbulb,
    title: "Technology Innovation",
    description:
      "Explore modern technologies that support digital transformation and operational improvements.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Focused Approach",
    description:
      "Maintain a focus on professional standards, reliability, and responsible solution delivery.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Business Solutions",
    description:
      "Adapt technology and workforce capabilities to changing organizational requirements.",
  },
  {
    icon: Handshake,
    title: "Trusted Partnerships",
    description:
      "Build collaborative relationships through transparency, communication, and shared objectives.",
  },
];

const IndustryAdvantages = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-primary py-20 text-white md:py-28 lg:py-32">

      {/* Background Effects */}

      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-secondary/20 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              03 — The TekRise Advantage
            </span>

            <span className="h-px w-8 bg-accent" />
          </div>

          <h2 className="font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Industry Understanding.
            <span className="mt-2 block text-accent">
              Business Impact.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-white/70">
            Bringing together technology, talent, and
            business understanding to support organizations
            across diverse industry sectors.
          </p>
        </div>

        {/* Advantage Cards */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;

            return (
              <motion.article
                key={advantage.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.07,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition-colors hover:border-accent/40 hover:bg-white/10"
              >
                <div className="absolute right-6 top-5 text-4xl font-extrabold text-white/5">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Icon size={28} />
                </div>

                <h3 className="font-heading text-xl font-bold text-white">
                  {advantage.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  {advantage.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}

        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-7 text-center sm:flex-row sm:text-left">

          <div>
            <h3 className="font-heading text-xl font-bold text-white">
              Your Industry. Your Challenges. Our Commitment.
            </h3>

            <p className="mt-2 text-sm text-white/70">
              Discover solutions aligned with your business objectives.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-primary transition-colors hover:bg-accent"
          >
            Let's Work Together
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default IndustryAdvantages;