
import { motion, useReducedMotion } from "framer-motion";

import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

import { company } from "../../data/company";

const ContactInfo = () => {
  const reduceMotion = useReducedMotion();

  const contact = company.contact || {};
  const socialLinks = company.socialLinks || {};

  const contactItems = [
    {
      icon: Mail,
      title: "Email Us",
      description:
        "Connect with our team for business inquiries and technology requirements.",
      value: contact.email,
      href: contact.email
        ? `mailto:${contact.email}`
        : null,
      action: "Send an Email",
    },
    {
      icon: Phone,
      title: "Call Us",
      description:
        "Speak with our team to discuss your business and workforce requirements.",
      value: contact.phone,
      href: contact.phone
        ? `tel:${contact.phone.replace(/[^\d+]/g, "")}`
        : null,
      action: "Make a Call",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description:
        "Connect with TekRise at our business location.",
      value: contact.address,
      href: contact.address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            contact.address
          )}`
        : null,
      action: "Get Directions",
      external: true,
    },
  ].filter((item) => item.value);

  const socials = [
    {
      icon: FaLinkedin,
      name: "LinkedIn",
      url: socialLinks.linkedin,
    },
    {
      icon: FaInstagram,
      name: "Instagram",
      url: socialLinks.instagram,
    },
    {
      icon: FaFacebook,
      name: "Facebook",
      url: socialLinks.facebook,
    },
  ].filter((item) => item.url);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            01 — Get In Touch
          </p>

          <h2 className="font-heading text-3xl font-extrabold leading-tight text-primary sm:text-4xl lg:text-5xl">
            We're Here to

            <span className="text-secondary">
              {" "}Connect.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-body">
            Reach out to discuss your technology needs,
            staffing requirements, business challenges,
            and potential partnership opportunities.
          </p>

        </div>

        {/* Contact Cards */}

        {contactItems.length > 0 ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {contactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.1,
                  }}
                  className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-8 transition-all hover:border-secondary/40 hover:shadow-xl"
                >

                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={30} />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-body">
                    {item.description}
                  </p>

                  <p className="mt-5 break-words font-semibold text-primary">
                    {item.value}
                  </p>

                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-secondary hover:underline"
                  >
                    {item.action}

                    <ArrowUpRight size={17} />
                  </a>

                </motion.article>
              );
            })}

          </div>
        ) : (
          <div className="rounded-2xl bg-surface p-8 text-center">
            <p className="text-sm text-body">
              Official contact details will be available soon.
            </p>
          </div>
        )}

        {/* Social Media Links */}

        {socials.length > 0 && (
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-surface p-7 sm:flex-row">

            <div>
              <h3 className="font-heading text-lg font-bold text-primary">
                Connect With TekRise
              </h3>

              <p className="mt-2 text-sm text-body">
                Follow us for company updates and insights.
              </p>
            </div>

            <div className="flex gap-3">

              {socials.map(({ icon: Icon, name, url }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow TekRise on ${name}`}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white transition-colors hover:bg-secondary"
                >
                  <Icon size={21} />
                </a>
              ))}

            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default ContactInfo;