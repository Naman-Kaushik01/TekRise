
import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  MonitorCog,
  UsersRound,
  Target,
} from "lucide-react";
import logo from "../assets/logos/logo.png";
import { navigation } from "../data/navigation";


const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileMenu(false);
    setServicesOpen(false);
    setMobileServices(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
        setServicesOpen(false);
        setMobileServices(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">

      {/* ================= TOP BAR ================= */}

      <div className="hidden md:block bg-primary text-white">

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-2.5 flex items-center justify-between">

          <p className="text-xs tracking-wide text-white/90">
            Your Trusted Technology & Talent Partner
          </p>

          <p className="text-xs tracking-wide text-white/90">
            Connecting Talent. Driving Innovation.
          </p>

        </div>

      </div>

      {/* ================= MAIN NAVBAR ================= */}

      <nav
        aria-label="Main navigation"
        className={`bg-white transition-shadow duration-300 ${
          scrolled
            ? "shadow-lg shadow-slate-900/5"
            : "border-b border-slate-100"
        }`}
      >

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="flex items-center justify-between h-20 lg:h-24">

            {/* LOGO */}

            <Link
              to="/"
              aria-label="TekRise homepage"
              className="shrink-0"
              onClick={() => setMobileMenu(false)}
            >
              <img
                src={logo}
                alt="TekRise"
                className="w-40 sm:w-44 xl:w-52 object-contain"
              />
            </Link>

            {/* DESKTOP NAVIGATION */}

            <div className="hidden lg:flex items-center gap-5 xl:gap-8">

              {navigation.map((item) => {

                if (item.children) {
                  return (
                    <div
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      onBlur={(event) => {
                        if (
                          !event.currentTarget.contains(
                            event.relatedTarget
                          )
                        ) {
                          setServicesOpen(false);
                        }
                      }}
                    >

                      <div className="flex items-center gap-1">

                        <NavLink
                          to={item.path}
                          className={({ isActive }) =>
                            `text-sm font-semibold transition-colors ${
                              isActive
                                ? "text-secondary"
                                : "text-primary hover:text-secondary"
                            }`
                          }
                        >
                          {item.name}
                        </NavLink>

                        <button
                          type="button"
                          aria-label="Toggle services menu"
                          aria-expanded={servicesOpen}
                          aria-controls="desktop-services"
                          onClick={() => setServicesOpen(!servicesOpen)}
                          className="p-1 text-primary hover:text-secondary"
                        >
                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-200 ${
                              servicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                      </div>

                      {/* SERVICES DROPDOWN */}

                      <AnimatePresence>

                        {servicesOpen && (
                          <motion.div
                            id="desktop-services"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.18 }}
                           className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-[680px]"
                          >

                            <div className="bg-white border border-slate-100 shadow-xl rounded-xl p-3">

                              <div className="px-3 py-2">
                                <span className="text-xs font-semibold tracking-widest uppercase text-secondary">
                                  Our Expertise
                                </span>
                              </div>

                              {/* {item.children.map((service) => {

                                const Icon =
                                  serviceIcons[service.name] || Target;

                                return (
                                  <Link
                                    key={service.name}
                                    to={service.path}
                                    onClick={() => setServicesOpen(false)}
                                    className="group flex items-start gap-4 p-3 rounded-lg hover:bg-surface transition-colors"
                                  >

                                    <div className="w-11 h-11 shrink-0 rounded-lg bg-blue-50 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                                      <Icon size={21} />
                                    </div>

                                    <div>

                                      <h4 className="text-sm font-bold text-primary group-hover:text-secondary transition-colors">
                                        {service.name}
                                      </h4>

                                      <p className="text-xs text-body mt-1 leading-relaxed">
                                        {serviceDescriptions[service.name]}
                                      </p>

                                    </div>

                                  </Link>
                                );
                              })} */}

                              <div className="grid grid-cols-2 gap-2">

                                {item.children.map((service) => {

                                  const Icon = service.icon;

                                  return (
                                    <Link
                                      key={service.name}
                                      to={service.path}
                                      onClick={() => setServicesOpen(false)}
                                      className="group flex items-start gap-3 p-3 rounded-lg hover:bg-surface transition-colors"
                                    >

                                      <div className="w-11 h-11 shrink-0 rounded-lg bg-blue-50 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">

                                        <Icon size={21} />

                                      </div>

                                      <div>

                                        <h4 className="text-sm font-bold text-primary group-hover:text-secondary transition-colors">

                                          {service.name}

                                        </h4>

                                        <p className="text-xs text-body mt-1 leading-relaxed">

                                          {service.description}

                                        </p>

                                      </div>

                                    </Link>
                                  );
                                })}

                              </div>



                              <div className="border-t border-slate-100 mt-2 pt-3 px-3 pb-2">

                                <Link
                                  to="/services"
                                  onClick={() => setServicesOpen(false)}
                                  className="inline-flex items-center gap-2 text-sm font-semibold text-secondary"
                                >
                                  View All Services
                                  <ArrowUpRight size={15} />
                                </Link>

                              </div>

                            </div>

                          </motion.div>
                        )}

                      </AnimatePresence>

                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `relative text-sm font-semibold transition-colors py-2 ${
                        isActive
                          ? "text-secondary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-secondary"
                          : "text-primary hover:text-secondary"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                );
              })}

            </div>

            {/* DESKTOP CTA BUTTON */}

            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 bg-secondary hover:bg-primary text-white px-5 xl:px-6 py-3.5 rounded-md font-semibold text-sm transition-colors duration-300"
            >
              Let's Talk
              <ArrowUpRight size={18} />
            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              aria-label={mobileMenu ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenu}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg bg-surface text-primary hover:bg-blue-100 transition-colors"
            >
              {mobileMenu ? <X size={25} /> : <Menu size={25} />}
            </button>

          </div>

        </div>

        {/* ================= MOBILE NAVIGATION ================= */}

        <AnimatePresence>

          {mobileMenu && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-slate-100 bg-white"
            >

              <div className="px-6 py-5 space-y-2 max-h-[75dvh] overflow-y-auto">

                {navigation.map((item) => {

                  if (item.children) {
                    return (
                      <div key={item.name}>

                        <div className="flex items-center justify-between">

                          <NavLink
                            to={item.path}
                            onClick={() => setMobileMenu(false)}
                            className="flex-1 px-4 py-3 text-sm font-semibold text-primary"
                          >
                            {item.name}
                          </NavLink>

                          <button
                            type="button"
                            aria-label="Toggle mobile services"
                            aria-expanded={mobileServices}
                            aria-controls="mobile-services"
                            onClick={() => setMobileServices(!mobileServices)}
                            className="p-3 text-primary"
                          >
                            <ChevronDown
                              size={18}
                              className={`transition-transform ${
                                mobileServices ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                        </div>

                        <AnimatePresence>

                          {mobileServices && (
                            <motion.div
                              id="mobile-services"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >

                              <div className="ml-4 pl-4 border-l-2 border-blue-100 space-y-1 py-2">

                                {item.children.map((service) => (
                                  <NavLink
                                    key={service.name}
                                    to={service.path}
                                    onClick={() => setMobileMenu(false)}
                                    className={({ isActive }) =>
                                      `block px-3 py-3 rounded-md text-sm ${
                                        isActive
                                          ? "text-secondary bg-blue-50"
                                          : "text-body hover:text-secondary hover:bg-surface"
                                      }`
                                    }
                                  >
                                    {service.name}
                                  </NavLink>
                                ))}

                              </div>

                            </motion.div>
                          )}

                        </AnimatePresence>

                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setMobileMenu(false)}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-md text-sm font-semibold transition-colors ${
                          isActive
                            ? "bg-blue-50 text-secondary"
                            : "text-primary hover:bg-surface"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  );
                })}

                <div className="pt-4">

                  <Link
                    to="/contact"
                    onClick={() => setMobileMenu(false)}
                    className="flex items-center justify-center gap-2 bg-secondary text-white px-6 py-4 rounded-md text-sm font-semibold"
                  >
                    Let's Talk
                    <ArrowUpRight size={18} />
                  </Link>

                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </nav>

    </header>
  );
};

export default Navbar;
