
import { Link } from "react-router-dom";

import {
  FileText,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { company } from "../data/company";

const LegalPageLayout = ({
  sections = [],
  relatedPage,
  lastUpdated,
}) => {
  const contact = company.contact || {};

  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[280px_1fr] lg:px-8">

        {/* Table of Contents */}

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-28">

          <div className="mb-6 flex items-center gap-3">
            <FileText
              size={23}
              className="text-secondary"
            />

            <h2 className="font-heading text-lg font-bold text-primary">
              Table of Contents
            </h2>
          </div>

          <nav
            aria-label="Table of contents"
            className="max-h-[60vh] space-y-1 overflow-y-auto"
          >
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-start gap-3 rounded-lg px-3 py-3 text-sm leading-6 text-body transition-colors hover:bg-secondary/10 hover:text-secondary"
              >
                <span className="font-semibold text-secondary">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {section.title}
              </a>
            ))}
          </nav>

          {relatedPage && (
            <div className="mt-6 border-t border-slate-200 pt-6">

              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-body">
                Related Information
              </p>

              <Link
                to={relatedPage.path}
                className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:underline"
              >
                {relatedPage.title}

                <ArrowUpRight size={16} />
              </Link>

            </div>
          )}

        </aside>

        {/* Main Legal Content */}

        <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12">

          <div className="mb-10 border-b border-slate-200 pb-6">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              TekRise — Legal Information
            </p>

            {lastUpdated && (
              <p className="mt-3 text-sm text-body">
                Last Updated: {lastUpdated}
              </p>
            )}

          </div>

          <div className="space-y-10">

            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-32 border-b border-slate-200 pb-10 last:border-0"
              >

                <h2 className="flex items-start gap-3 font-heading text-xl font-extrabold text-primary sm:text-2xl">

                  <span className="text-secondary">
                    {String(index + 1).padStart(2, "0")}.
                  </span>

                  {section.title}

                </h2>

                <div className="mt-5 space-y-4">

                  {(section.paragraphs || []).map(
                    (paragraph, i) => (
                      <p
                        key={i}
                        className="text-sm leading-8 text-body sm:text-base"
                      >
                        {paragraph}
                      </p>
                    )
                  )}

                </div>

                {section.points?.length > 0 && (
                  <ul className="mt-5 list-disc space-y-3 pl-6">

                    {section.points.map((point, i) => (
                      <li
                        key={i}
                        className="text-sm leading-7 text-body marker:text-secondary sm:text-base"
                      >
                        {point}
                      </li>
                    ))}

                  </ul>
                )}

              </section>
            ))}

          </div>

          {/* Contact Information */}

          <div className="mt-8 rounded-2xl bg-primary p-7 text-white">

            <h3 className="font-heading text-xl font-bold text-white">
              Have Questions?
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Contact our team for further information
              regarding our website policies.
            </p>

            <div className="mt-6 space-y-4">

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 break-all text-sm text-white/90 hover:text-accent"
                >
                  <Mail
                    size={19}
                    className="shrink-0 text-accent"
                  />

                  {contact.email}
                </a>
              )}

              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-3 text-sm text-white/90 hover:text-accent"
                >
                  <Phone
                    size={19}
                    className="shrink-0 text-accent"
                  />

                  {contact.phone}
                </a>
              )}

              {contact.address && (
                <div className="flex items-start gap-3 text-sm leading-7 text-white/90">

                  <MapPin
                    size={19}
                    className="mt-1 shrink-0 text-accent"
                  />

                  {contact.address}

                </div>
              )}

            </div>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-accent"
            >
              Contact TekRise

              <ArrowUpRight size={18} />
            </Link>

          </div>

        </article>

      </div>
    </section>
  );
};

export default LegalPageLayout;
