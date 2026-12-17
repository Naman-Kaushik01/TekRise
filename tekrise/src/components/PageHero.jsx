
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";

const PageHero = ({
  label,
  title,
  highlight,
  description,
  breadcrumbs = [],
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-primary text-white">

      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <div className="absolute -top-48 -right-32 w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[130px]" />

        <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-accent/10 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="absolute -top-32 -right-32 w-[450px] h-[450px] rounded-full border border-white/10" />

        <div className="absolute -top-20 -right-20 w-[350px] h-[350px] rounded-full border border-white/10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-24 lg:py-28">

        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-white/60 mb-10"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 hover:text-accent transition-colors"
          >
            <Home size={15} />
            Home
          </Link>

          {breadcrumbs.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2"
            >
              <ChevronRight size={15} />

              {item.path ? (
                <Link
                  to={item.path}
                  className="hover:text-accent transition-colors"
                >
                  {item.name}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className="text-accent font-medium"
                >
                  {item.name}
                </span>
              )}
            </div>
          ))}
        </nav>

        {/* Hero Content */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 25,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="max-w-4xl"
        >
          {label && (
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-accent" />

              <span className="text-accent text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
                {label}
              </span>
            </div>
          )}

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[64px] font-extrabold leading-[1.15] tracking-[-0.035em] text-white">
            {title}

            {highlight && (
              <span className="block mt-2 text-accent">
                {highlight}
              </span>
            )}
          </h1>

          <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-white/75">
            {description}
          </p>
        </motion.div>

      </div>

      <div className="h-1 bg-linear-to-r from-secondary via-accent to-secondary" />

    </section>
  );
};

export default PageHero;
