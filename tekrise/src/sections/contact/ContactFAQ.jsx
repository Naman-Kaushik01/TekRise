
import { useState } from "react";

import {
  Plus,
  Minus,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import { company } from "../../data/company";

const faqs = [
  {
    question: "How can I contact TekRise for a business inquiry?",
    answer:
      "You can use the contact form to prepare an email inquiry or reach out directly through our official contact information. Please include relevant details about your business requirements.",
  },
  {
    question: "What services does TekRise provide?",
    answer:
      "TekRise focuses on IT staffing, talent acquisition, technology consulting, workforce solutions, software development, healthcare staffing, AI engineering, and mobile application development.",
  },
  {
    question: "Can I request a customized technology solution?",
    answer:
      "Yes. You can share your business objectives, technical requirements, and project expectations so that potential solutions can be discussed based on your specific needs.",
  },
  {
    question: "Does TekRise work with different industries?",
    answer:
      "Our service offerings are designed for diverse industries, including information technology, healthcare, banking and finance, retail, manufacturing, education, telecommunications, logistics, and professional services.",
  },
  {
    question: "How can I request staffing or recruitment services?",
    answer:
      "Select IT Staffing, Talent Acquisition, Healthcare Staffing, or Workforce Solutions in the contact form and provide details about the roles, required skills, experience levels, and workforce requirements.",
  },
  {
    question: "How much does a software development project cost?",
    answer:
      "Project costs depend on the scope, complexity, technology requirements, integrations, and delivery expectations. Share your requirements so that the project can be evaluated.",
  },
  {
    question: "How can I apply for a job at TekRise?",
    answer:
      "Visit our Careers page to explore published vacancies. Click Apply Now on a suitable job listing to access its external application form.",
  },
  {
    question: "How soon will I receive a response?",
    answer:
      "Response times may vary depending on the nature of the inquiry and team availability. Please provide accurate contact information so that our team can respond when available.",
  },
];

const ContactFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

          {/* Left Content */}

          <div>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              03 — Frequently Asked Questions
            </p>

            <h2 className="font-heading text-3xl font-extrabold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Have Questions?

              <span className="mt-2 block text-secondary">
                We're Here to Help.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-body">
              Find answers to common questions about our
              services, business inquiries, recruitment
              opportunities, and technology solutions.
            </p>

            <div className="mt-8 rounded-3xl bg-primary p-7 text-white">

              <MessageCircle
                size={35}
                className="mb-5 text-accent"
              />

              <h3 className="font-heading text-xl font-bold text-white">
                Still Have Questions?
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/70">
                Connect with our team to discuss your
                specific requirements.
              </p>

              <a
                href={
                  company.contact?.email
                    ? `mailto:${company.contact.email}`
                    : "#contact-form"
                }
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-accent"
              >
                Contact Our Team

                <ArrowUpRight size={17} />
              </a>

            </div>

          </div>

          {/* FAQ Accordion */}

          <div className="space-y-4">

            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <article
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-secondary/40 bg-surface"
                      : "border-slate-200 bg-white"
                  }`}
                >

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`contact-faq-${index}`}
                    onClick={() =>
                      setOpenIndex(
                        isOpen ? null : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >

                    <span className="font-heading text-base font-bold leading-7 text-primary">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isOpen
                          ? "bg-primary text-white"
                          : "bg-secondary/10 text-secondary"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={19} />
                      ) : (
                        <Plus size={19} />
                      )}
                    </span>

                  </button>

                  <div
                    id={`contact-faq-${index}`}
                    hidden={!isOpen}
                    className="px-6 pb-6"
                  >

                    <p className="text-sm leading-8 text-body">
                      {faq.answer}
                    </p>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactFAQ;