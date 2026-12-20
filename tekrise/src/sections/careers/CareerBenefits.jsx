
import { motion } from "framer-motion";

import {
  TrendingUp,
  GraduationCap,
  Lightbulb,
  UsersRound,
  Globe,
  Award,
} from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Career Growth",
    description:
      "Explore professional opportunities aligned with your ambitions and long-term career goals.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Embrace new technologies, develop valuable skills, and expand your professional knowledge.",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Technology",
    description:
      "Explore technology-driven opportunities that encourage creativity and innovative thinking.",
  },
  {
    icon: UsersRound,
    title: "Collaborative Culture",
    description:
      "We value teamwork, open communication, mutual respect, and professional collaboration.",
  },
  {
    icon: Globe,
    title: "Diverse Opportunities",
    description:
      "Discover potential career paths across technology, consulting, recruitment, and multiple industries.",
  },
  {
    icon: Award,
    title: "Professional Excellence",
    description:
      "Build a professional mindset focused on quality, integrity, accountability, and meaningful contributions.",
  },
];

const CareerBenefits = () => {
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            02 — Why TekRise
          </p>

          <h2 className="font-heading text-3xl font-extrabold leading-tight text-primary sm:text-4xl lg:text-5xl">
            Build Your Career.

            <span className="mt-2 block text-secondary">
              Unlock Your Potential.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-body">
            We believe in creating meaningful professional
            connections and encouraging a culture of
            continuous growth, innovation, and excellence.
          </p>

        </div>

        {/* Benefits Cards */}

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.article
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:border-secondary/40 hover:shadow-xl"
              >

                <span className="absolute right-6 top-5 font-heading text-5xl font-extrabold text-primary/5">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="font-heading text-xl font-bold text-primary">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-body">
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

export default CareerBenefits;
