
import {
  ArrowUpRight,
  CheckCircle2,
  BriefcaseBusiness,
} from "lucide-react";

import { motion } from "framer-motion";

import careersImage from "../../assets/images/careers.webp";

const highlights = [
  "Meaningful Professional Opportunities",
  "Technology-Driven Career Paths",
  "Continuous Learning & Development",
  "Long-Term Professional Growth",
];

const CareerIntro = () => {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">

        {/* Image */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-3xl bg-secondary/10" />

          <div className="relative overflow-hidden rounded-3xl">
            <img
              src={careersImage}
              alt="Career opportunities at TekRise"
              loading="lazy"
              className="h-[450px] w-full object-cover lg:h-[560px]"
            />

            <div className="absolute inset-0 bg-linear-to-t from-primary/80 to-transparent" />

            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-sm font-bold uppercase tracking-widest text-accent">
                Build Your Future
              </p>

              <h3 className="mt-3 font-heading text-3xl font-bold text-white">
                Talent Meets Opportunity.
              </h3>
            </div>
          </div>

          <div className="absolute -bottom-5 right-4 flex items-center gap-4 rounded-2xl bg-primary p-5 text-white shadow-xl">
            <div className="rounded-xl bg-white/10 p-3">
              <BriefcaseBusiness
                size={26}
                className="text-accent"
              />
            </div>

            <div>
              <p className="text-xs text-white/70">
                Your Next Chapter
              </p>

              <p className="font-bold text-white">
                Starts Here.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Content */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            01 — Build Your Future
          </p>

          <h2 className="font-heading text-3xl font-extrabold leading-tight text-primary sm:text-4xl lg:text-5xl">
            More Than a Job.

            <span className="mt-2 block text-secondary">
              A Journey of Growth.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-body">
            At TekRise, we believe that meaningful careers
            begin with the right opportunities, continuous
            learning, and the confidence to embrace new
            challenges.
          </p>

          <p className="mt-4 leading-8 text-body">
            Whether you are an emerging professional or an
            experienced specialist, our goal is to connect
            your talent with opportunities aligned with
            your professional aspirations.
          </p>

          <div className="mt-8 space-y-4">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={21}
                  className="shrink-0 text-secondary"
                />

                <span className="text-sm font-semibold text-primary">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#job-openings"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-secondary"
          >
            Explore Career Opportunities

            <ArrowUpRight size={19} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default CareerIntro;
