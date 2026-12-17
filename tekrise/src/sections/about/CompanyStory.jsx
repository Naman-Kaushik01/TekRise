
import { motion, useReducedMotion } from "framer-motion";
import {
  Handshake,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

import aboutImage from "../../assets/images/about.webp";
import { company } from "../../data/company";

const principles = [
  "Customized Technology Solutions",
  "Strategic Talent Acquisition",
  "Professional Excellence",
  "Long-Term Business Partnerships",
];

const CompanyStory = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left Image */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
            }}
            className="relative pb-10"
          >
            <div className="absolute top-5 -left-4 bottom-6 right-5 rounded-3xl border border-secondary/20 hidden sm:block" />

            <img
              src={aboutImage}
              alt="Business and technology consultants collaborating"
              loading="lazy"
              className="relative w-full h-[400px] sm:h-[500px] lg:h-[580px] object-cover rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg shadow-xl"
            />

            {/* Floating Card */}

            <div className="absolute bottom-0 right-3 sm:-right-5 bg-primary text-white rounded-xl p-6 shadow-2xl max-w-[280px]">

              <Handshake
                size={32}
                className="text-accent mb-4"
              />

              <h3 className="text-xl font-extrabold text-white">
                Built on Trust.
              </h3>

              <p className="mt-2 text-sm text-white/70 leading-relaxed">
                Driven by innovation and meaningful partnerships.
              </p>

            </div>
          </motion.div>

          {/* Right Content */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-secondary text-sm font-bold">
                01
              </span>

              <span className="w-8 h-px bg-secondary" />

              <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-widest">
                Who We Are
              </span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.2] text-primary tracking-tight">
              Technology Meets

              <span className="block text-secondary">
                Human Potential.
              </span>
            </h2>

            <p className="mt-6 text-body leading-[1.9]">
              {company.description}
            </p>

            <p className="mt-5 text-body leading-[1.9]">
              {company.about}
            </p>

            <p className="mt-5 text-body leading-[1.9]">
              Our approach combines an understanding of
              business requirements with technology
              expertise and strategic talent solutions.
              We focus on connecting organizations with
              the resources they need to adapt, innovate,
              and grow.
            </p>

            {/* Company Principles */}

            <div className="mt-8 grid sm:grid-cols-2 gap-4">

              {principles.map((item) => (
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

            {/* Philosophy */}

            <div className="mt-9 flex items-start gap-4 bg-surface border-l-4 border-secondary rounded-r-xl p-6">

              <Lightbulb
                size={28}
                className="text-secondary shrink-0"
              />

              <div>
                <h3 className="font-bold text-primary">
                  Our Philosophy
                </h3>

                <p className="mt-2 text-sm text-body leading-relaxed">
                  The right technology and the right
                  talent are the foundation of
                  sustainable business success.
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default CompanyStory;
