
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  Building2,
  BriefcaseBusiness,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import businessImage from "../../assets/images/business.webp";
import professionalsImage from "../../assets/images/professionals.webp";

const audiences = [
  {
    id: "01",
    label: "For Organizations",
    title: "Grow Your Business.",
    description:
      "Access the right technology, skilled professionals, and customized solutions designed to support your business objectives.",

    features: [
      "Find qualified professionals",
      "Scale your workforce",
      "Accelerate digital transformation",
      "Access customized technology solutions",
    ],

    icon: Building2,
    image: businessImage,
    alt: "Business executives discussing technology and workforce strategies",
    buttonText: "Partner With Us",
    path: "/contact",
    dark: true,
  },

  {
    id: "02",
    label: "For Professionals",
    title: "Build Your Future.",
    description:
      "Discover meaningful career opportunities that align with your skills, experience, and professional ambitions.",

    features: [
      "Explore career opportunities",
      "Connect with potential employers",
      "Find roles aligned with your skills",
      "Grow your professional journey",
    ],

    icon: BriefcaseBusiness,
    image: professionalsImage,
    alt: "Technology professionals collaborating in a modern workplace",
    buttonText: "Explore Careers",
    path: "/careers",
    dark: false,
  },
];

const BusinessTalentSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="business-talent"
      className="relative overflow-hidden bg-white py-20 md:py-28 lg:py-32"
    >
      {/* BACKGROUND DECORATION */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-blue-50 blur-[120px]" />

        <div className="absolute bottom-0 -right-40 w-[400px] h-[400px] rounded-full bg-cyan-50 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* SECTION HEADER */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
          }}
          className="max-w-3xl mx-auto text-center mb-14 lg:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">

            <span className="text-secondary text-sm font-bold">
              03
            </span>

            <span className="w-8 h-px bg-secondary" />

            <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
              Built For Your Success
            </span>

          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.2] tracking-[-0.035em] text-primary">

            Two Perspectives.

            <span className="block text-secondary">
              One Shared Vision.
            </span>

          </h2>

          <p className="mt-6 text-base md:text-lg leading-relaxed text-body">

            Connecting ambitious businesses with exceptional
            professionals to create opportunities, drive
            innovation, and enable meaningful growth.

          </p>

        </motion.div>

        {/* AUDIENCE CARDS */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">

          {audiences.map((audience, index) => {

            const Icon = audience.icon;

            return (
              <motion.article
                key={audience.id}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : 30,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border ${
                  audience.dark
                    ? "bg-primary border-primary"
                    : "bg-[#EFF6FF] border-blue-100"
                }`}
              >

                {/* CARD IMAGE */}

                <div className="relative h-[250px] sm:h-[300px] overflow-hidden">

                  <img
                    src={audience.image}
                    alt={audience.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover motion-safe:group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-primary/50 to-transparent" />

                  {/* IMAGE LABEL */}

                  <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-md">

                    <span className="text-primary text-xs font-bold uppercase tracking-wider">
                      {audience.label}
                    </span>

                  </div>

                </div>

                {/* CARD CONTENT */}

                <div className="relative flex flex-col flex-1 p-7 sm:p-9 lg:p-10">

                  {/* FLOATING ICON */}

                  <div
                    className={`relative -mt-16 mb-7 w-16 h-16 rounded-xl flex items-center justify-center shadow-lg ${
                      audience.dark
                        ? "bg-secondary text-white"
                        : "bg-white text-secondary"
                    }`}
                  >

                    <Icon size={30} strokeWidth={1.7} />

                  </div>

                  {/* CARD TITLE */}

                  <h3
                    className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                      audience.dark
                        ? "text-white"
                        : "text-primary"
                    }`}
                  >

                    {audience.title}

                  </h3>

                  <p
                    className={`mt-5 text-sm sm:text-base leading-[1.9] ${
                      audience.dark
                        ? "text-white/75"
                        : "text-body"
                    }`}
                  >

                    {audience.description}

                  </p>

                  {/* FEATURE LIST */}

                  <div
                    className={`mt-7 pt-7 border-t space-y-4 ${
                      audience.dark
                        ? "border-white/15"
                        : "border-blue-200/60"
                    }`}
                  >

                    {audience.features.map((feature) => (

                      <div
                        key={feature}
                        className="flex items-center gap-3"
                      >

                        <CheckCircle2
                          size={19}
                          className={`shrink-0 ${
                            audience.dark
                              ? "text-accent"
                              : "text-secondary"
                          }`}
                        />

                        <span
                          className={`text-sm font-medium ${
                            audience.dark
                              ? "text-white/85"
                              : "text-body"
                          }`}
                        >

                          {feature}

                        </span>

                      </div>

                    ))}

                  </div>

                  {/* CTA BUTTON */}

                  <div className="mt-auto pt-9">

                    <Link
                      to={audience.path}
                      className={`group/button inline-flex items-center justify-center gap-3 px-7 py-4 rounded-md font-semibold text-sm transition-colors duration-300 ${
                        audience.dark
                          ? "bg-white text-primary hover:bg-accent"
                          : "bg-secondary text-white hover:bg-primary"
                      }`}
                    >

                      {audience.buttonText}

                      <ArrowUpRight
                        size={19}
                        className="group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 transition-transform"
                      />

                    </Link>

                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* BRAND STATEMENT */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 15,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mt-12 text-center"
        >

          <div className="flex items-center justify-center gap-4">

            <span className="hidden sm:block w-16 h-px bg-slate-200" />

            <p className="font-heading text-base sm:text-lg font-bold text-primary">

              Connecting Talent.{" "}

              <span className="text-secondary">
                Driving Innovation.
              </span>

            </p>

            <span className="hidden sm:block w-16 h-px bg-slate-200" />

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default BusinessTalentSection;
