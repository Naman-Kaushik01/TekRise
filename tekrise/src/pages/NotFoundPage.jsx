
import { Link } from "react-router-dom";

import { motion, useReducedMotion } from "framer-motion";

import {
  Home,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Building2,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

const quickLinks = [
  {
    icon: Building2,
    title: "About Us",
    path: "/about",
  },
  {
    icon: Compass,
    title: "Industries",
    path: "/industries",
  },
  {
    icon: BriefcaseBusiness,
    title: "Careers",
    path: "/careers",
  },
  {
    icon: Mail,
    title: "Contact Us",
    path: "/contact",
  },
];

const NotFoundPage = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden bg-[#06152E] py-20 text-white md:py-28">

      {/* Background Effects */}

      <div className="pointer-events-none absolute inset-0 -z-10">

        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-secondary/20 blur-[140px]" />

        <div className="absolute -bottom-32 -left-32 h-[450px] w-[450px] rounded-full bg-accent/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

      </div>

      <div className="mx-auto w-full max-w-5xl px-6 text-center lg:px-8">

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
        >

          {/* Error Code */}

          <div className="relative mx-auto w-fit">

            <div className="absolute inset-0 -z-10 rounded-full bg-secondary/20 blur-[70px]" />

            <p className="bg-linear-to-br from-white via-white to-accent bg-clip-text font-heading text-[120px] font-extrabold leading-none tracking-[-0.08em] text-transparent sm:text-[180px] lg:text-[220px]">
              404
            </p>

          </div>

          {/* Error Message */}

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Page Not Found
          </p>

          <h1 className="mx-auto mt-6 max-w-3xl font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Looks Like You've

            <span className="mt-2 block text-accent">
              Lost Your Way.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/70 sm:text-base">
            The page you're looking for may have been
            moved, removed, or does not exist. Explore
            our website to find the information you need.
          </p>

          {/* Primary Buttons */}

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-secondary px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-blue-600"
            >
              <Home size={19} />

              Back to Homepage
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Explore Services

              <ArrowRight size={19} />
            </Link>

          </div>

          {/* Quick Links */}

          <div className="mx-auto mt-14 max-w-3xl border-t border-white/10 pt-10">

            <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-white/50">
              Explore Other Pages
            </p>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

              {quickLinks.map(
                ({ icon: Icon, title, path }) => (
                  <Link
                    key={path}
                    to={path}
                    className="group flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/80 transition-all hover:border-accent/50 hover:text-accent"
                  >

                    <Icon size={17} />

                    {title}

                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </Link>
                )
              )}

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default NotFoundPage;
