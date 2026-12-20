
import { Link } from "react-router-dom";

import {
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

import { company } from "../data/company";
import { services } from "../data/services";

import logo from "../assets/logos/logo.png";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Industries", path: "/industries" },
  { name: "Careers", path: "/careers" },
  { name: "Contact Us", path: "/contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const contact = company.contact || {};
  const socialLinks = company.socialLinks || {};

  const socialIcons = [
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: socialLinks.linkedin,
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: socialLinks.instagram,
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    url: socialLinks.facebook,
  },
].filter((social) => social.url);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer className="relative isolate overflow-hidden bg-[#071B30] text-white">

      {/* ================= BACKGROUND EFFECTS ================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <div className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[130px]" />

        <div className="absolute -bottom-48 -left-48 w-[450px] h-[450px] rounded-full bg-accent/5 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* ================= TOP ACCENT LINE ================= */}

      <div className="h-1 bg-linear-to-r from-secondary via-accent to-secondary" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* ================= MAIN FOOTER ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_1fr_1fr] gap-12 lg:gap-8 py-16 lg:py-20">

          {/* ================= COMPANY BRANDING ================= */}

          <div>

            <Link
              to="/"
              aria-label="TekRise homepage"
              className="inline-flex items-center bg-white rounded-lg px-4 py-3"
            >

              <img
                src={logo}
                alt="TekRise"
                className="w-[150px] h-auto object-contain"
              />

            </Link>

            <p className="mt-5 text-sm font-semibold text-accent leading-relaxed">

              Connecting Talent. Driving Innovation.

            </p>

            <p className="mt-5 text-sm text-slate-300 leading-[1.9] max-w-sm">

              TekRise empowers businesses through
              customized technology solutions,
              skilled professionals, and strategic
              talent acquisition.

              We believe in building meaningful,
              long-term partnerships.

            </p>

            {/* SOCIAL MEDIA LINKS */}

            {socialIcons.length > 0 && (

              <div className="mt-7">

                <h3 className="text-sm font-bold text-white mb-4">

                  Follow Us

                </h3>

                <div className="flex flex-wrap items-center gap-3">

                  {socialIcons.map((social) => {

                    const Icon = social.icon;

                    return (

                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`TekRise on ${social.name}`}
                        className="w-10 h-10 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-white hover:bg-accent hover:text-primary hover:border-accent transition-colors duration-300"
                      >

                        <Icon size={18} />

                      </a>

                    );
                  })}

                </div>

              </div>

            )}

          </div>

          {/* ================= QUICK LINKS ================= */}

          <nav aria-label="Footer quick links">

            <h3 className="text-lg font-extrabold text-white">

              Quick Links

            </h3>

            <div className="mt-3 mb-6 w-9 h-0.5 bg-accent rounded-full" />

            <ul className="space-y-4">

              {quickLinks.map((link) => (

                <li key={link.path}>

                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-slate-300 hover:text-accent transition-colors duration-300"
                  >

                    <ChevronRight
                      size={15}
                      className="text-accent shrink-0 group-hover:translate-x-1 transition-transform"
                    />

                    {link.name}

                  </Link>

                </li>

              ))}

            </ul>

          </nav>

          {/* ================= ALL SERVICES ================= */}

          <nav aria-label="Footer service links">

            <h3 className="text-lg font-extrabold text-white">

              Our Services

            </h3>

            <div className="mt-3 mb-6 w-9 h-0.5 bg-accent rounded-full" />

            <ul className="space-y-4">

              {services.map((service) => (

                <li key={service.slug}>

                  <Link
                    to={service.path}
                    className="group inline-flex items-center gap-2 text-sm text-slate-300 hover:text-accent transition-colors duration-300"
                  >

                    <ChevronRight
                      size={15}
                      className="text-accent shrink-0 group-hover:translate-x-1 transition-transform"
                    />

                    {service.title}

                  </Link>

                </li>

              ))}

            </ul>

          </nav>

          {/* ================= CONTACT INFORMATION ================= */}

          <div>

            <h3 className="text-lg font-extrabold text-white">

              Get in Touch

            </h3>

            <div className="mt-3 mb-6 w-9 h-0.5 bg-accent rounded-full" />

            <div className="space-y-6">

              {/* EMAIL ADDRESS */}

              {contact.email && (

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 shrink-0 rounded-lg bg-white/5 border border-white/10 text-accent flex items-center justify-center">

                    <Mail size={19} />

                  </div>

                  <div className="min-w-0">

                    <p className="text-xs text-slate-400 mb-1">

                      Email Us

                    </p>

                    <a
                      href={`mailto:${contact.email}`}
                      className="text-sm text-white break-all hover:text-accent transition-colors"
                    >

                      {contact.email}

                    </a>

                  </div>

                </div>

              )}

              {/* PHONE NUMBER */}

              {contact.phone && (

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 shrink-0 rounded-lg bg-white/5 border border-white/10 text-accent flex items-center justify-center">

                    <Phone size={19} />

                  </div>

                  <div>

                    <p className="text-xs text-slate-400 mb-1">

                      Call Us

                    </p>

                    <a
                      href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                      className="text-sm text-white hover:text-accent transition-colors"
                    >

                      {contact.phone}

                    </a>

                  </div>

                </div>

              )}

              {/* OFFICE ADDRESS */}

              {contact.address && (

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 shrink-0 rounded-lg bg-white/5 border border-white/10 text-accent flex items-center justify-center">

                    <MapPin size={19} />

                  </div>

                  <div>

                    <p className="text-xs text-slate-400 mb-1">

                      Office Location

                    </p>

                    <p className="text-sm text-white leading-relaxed">

                      {contact.address}

                    </p>

                  </div>

                </div>

              )}

            </div>

            <p className="mt-6 text-sm text-slate-300 leading-relaxed">

              Have a question or a business requirement?
              We'd love to hear from you.

            </p>

            <Link
              to="/contact"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-white transition-colors"
            >

              Let's Connect

              <ArrowUpRight
                size={17}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />

            </Link>

          </div>

        </div>

        {/* ================= PARTNERSHIP STRIP ================= */}

        <div className="border-y border-white/10 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">

          <div>

            <h3 className="text-base sm:text-lg font-bold text-white">

              The Right Technology. The Right Talent.

            </h3>

            <p className="mt-2 text-sm text-slate-400">

              Your partner in technology and workforce solutions.

            </p>

          </div>

          {/* BACK TO TOP BUTTON */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-3 text-sm text-slate-300 hover:text-accent cursor-pointer transition-colors"
          >

            Back to Top

            <span className="w-11 h-11 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center group-hover:bg-accent group-hover:text-primary group-hover:border-accent transition-colors duration-300">

              <ArrowUp size={20} />

            </span>

          </button>

        </div>

        {/* ================= COPYRIGHT SECTION ================= */}

        
<div className="border-t border-white/10">

  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-6 md:flex-row lg:px-8">

    {/* Copyright */}

    <p className="text-center text-xs text-white/60 md:text-left">
      © {new Date().getFullYear()} TekRise.
      All rights reserved.
    </p>

    {/* Legal Links */}

    <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-white/70">

      <Link
        to="/privacy-policy"
        className="transition-colors hover:text-accent"
      >
        Privacy Policy
      </Link>

      <span className="hidden h-3 w-px bg-white/20 sm:block" />

      <Link
        to="/terms-and-conditions"
        className="transition-colors hover:text-accent"
      >
        Terms & Conditions
      </Link>

      <span className="hidden h-3 w-px bg-white/20 sm:block" />

      <Link
        to="/contact"
        className="transition-colors hover:text-accent"
      >
        Contact Us
      </Link>

    </div>

  </div>

</div>


      </div>

    </footer>
  );
};

export default Footer;
