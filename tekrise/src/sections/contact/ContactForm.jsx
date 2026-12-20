import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";

import { Link, useSearchParams } from "react-router-dom";

import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  UsersRound,
  Code2,
  BrainCircuit,
  Handshake,
  Info,
} from "lucide-react";

import { company } from "../../data/company";
import { services } from "../../data/services";
import { industries } from "../../data/industries";

const highlights = [
  {
    icon: UsersRound,
    title: "Staffing & Talent Solutions",
    description:
      "Connect with skilled professionals aligned with your business needs.",
  },
  {
    icon: Code2,
    title: "Technology & Software Solutions",
    description:
      "Discuss customized software, mobile applications, and technology consulting.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Digital Innovation",
    description:
      "Explore intelligent automation and AI-powered business solutions.",
  },
  {
    icon: Handshake,
    title: "Strategic Partnerships",
    description:
      "Build meaningful business relationships focused on long-term value.",
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm text-primary outline-none transition-all placeholder:text-slate-400 focus:border-secondary focus:ring-2 focus:ring-secondary/20";

const labelClass =
  "mb-2 block text-sm font-semibold text-primary";

const FieldError = ({ error }) =>
  error ? (
    <p role="alert" className="mt-2 text-xs text-red-600">
      {error.message}
    </p>
  ) : null;

const ContactForm = () => {
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState("");

  const contactEmail = company.contact?.email;

  const selectedService = searchParams.get("service");
  const selectedIndustry = searchParams.get("industry");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      service: "",
      industry: "",
      subject: "",
      message: "",
      consent: false,
    },
  });

  // Automatically select service and industry
  // from the URL query parameters.

  useEffect(() => {
    const validService = services.find(
      (service) => service.slug === selectedService
    );

    const validIndustry = industries.find(
      (industry) => industry.slug === selectedIndustry
    );

    setValue("service", validService?.slug || "");
    setValue("industry", validIndustry?.slug || "");

    setStatus("");
  }, [selectedService, selectedIndustry, setValue]);

  // Prepare the email inquiry.

  const onSubmit = (data) => {
    if (!contactEmail) {
      setStatus(
        "The official contact email is not configured yet."
      );
      return;
    }

    const serviceName =
      services.find(
        (service) => service.slug === data.service
      )?.title || "Not specified";

    const industryName =
      industries.find(
        (industry) => industry.slug === data.industry
      )?.name || "Not specified";

    const subject =
      data.subject.trim() ||
      `Business Inquiry - ${serviceName}`;

    const body = [
      "Hello TekRise Team,",
      "",
      "I would like to discuss the following requirements.",
      "",
      `Full Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Company: ${data.companyName || "Not provided"}`,
      `Service: ${serviceName}`,
      `Industry: ${industryName}`,
      "",
      "Business Requirements:",
      data.message,
      "",
      "Regards,",
      data.fullName,
    ].join("\n");

    const mailtoLink =
      `mailto:${contactEmail}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

    setStatus(
      "Your inquiry has been prepared. Please complete " +
      "and send the message using your email application. " +
      "The website has not sent your inquiry automatically."
    );
  };

  return (
    <section
      id="contact-form"
      className="scroll-mt-32 bg-surface py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Left Content */}

          <div>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              02 — Let's Connect
            </p>

            <h2 className="font-heading text-3xl font-extrabold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Tell Us About

              <span className="mt-2 block text-secondary">
                Your Requirements.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-body">
              Whether you are looking for specialized
              professionals, customized software solutions,
              or technology consulting, we would like to
              understand your business objectives.
            </p>

            <div className="mt-10 space-y-7">

              {highlights.map(
                ({ icon: Icon, title, description }) => (
                  <div key={title} className="flex gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-sm">
                      <Icon size={26} />
                    </div>

                    <div>
                      <h3 className="font-heading font-bold text-primary">
                        {title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-body">
                        {description}
                      </p>
                    </div>

                  </div>
                )
              )}

            </div>

            {/* Direct Email Card */}

            {contactEmail && (
              <div className="mt-10 rounded-2xl bg-primary p-7 text-white">

                <Mail
                  size={30}
                  className="mb-4 text-accent"
                />

                <h3 className="font-heading text-xl font-bold text-white">
                  Prefer a Direct Conversation?
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  You can also contact our team directly
                  through our official email address.
                </p>

                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-5 inline-flex break-all text-sm font-semibold text-accent hover:underline"
                >
                  {contactEmail}
                </a>

              </div>
            )}

          </div>

          {/* Contact Form */}

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">

            <h3 className="font-heading text-2xl font-extrabold text-primary">
              Send Us a Message
            </h3>

            <p className="mt-3 text-sm leading-7 text-body">
              Share your requirements using the form below.
              Fields marked with * are required.
            </p>

            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              onChange={() => setStatus("")}
              className="mt-8 space-y-6"
            >

              <div className="grid gap-6 sm:grid-cols-2">

                {/* Full Name */}

                <div>
                  <label
                    htmlFor="fullName"
                    className={labelClass}
                  >
                    Full Name *
                  </label>

                  <input
                    id="fullName"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className={inputClass}
                    {...register("fullName", {
                      required: "Full name is required.",
                      validate: (value) =>
                        value.trim().length >= 2 ||
                        "Please enter a valid name.",
                    })}
                  />

                  <FieldError error={errors.fullName} />
                </div>

                {/* Email Address */}

                <div>
                  <label
                    htmlFor="email"
                    className={labelClass}
                  >
                    Email Address *
                  </label>

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={inputClass}
                    {...register("email", {
                      required: "Email address is required.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address.",
                      },
                    })}
                  />

                  <FieldError error={errors.email} />
                </div>

                {/* Phone Number */}

                <div>
                  <label
                    htmlFor="phone"
                    className={labelClass}
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Enter phone number"
                    className={inputClass}
                    {...register("phone", {
                      validate: (value) => {
                        if (!value.trim()) return true;

                        const digits = value.replace(/\D/g, "");

                        return (
                          (/^[+\d\s()-]+$/.test(value) &&
                            digits.length >= 7 &&
                            digits.length <= 15) ||
                          "Enter a valid phone number."
                        );
                      },
                    })}
                  />

                  <FieldError error={errors.phone} />
                </div>

                {/* Company Name */}

                <div>
                  <label
                    htmlFor="companyName"
                    className={labelClass}
                  >
                    Company Name
                  </label>

                  <input
                    id="companyName"
                    autoComplete="organization"
                    placeholder="Your company name"
                    className={inputClass}
                    {...register("companyName")}
                  />
                </div>

                {/* Service Selection */}

                <div>
                  <label
                    htmlFor="service"
                    className={labelClass}
                  >
                    Interested Service *
                  </label>

                  <select
                    id="service"
                    className={inputClass}
                    {...register("service", {
                      required: "Please select a service.",
                    })}
                  >
                    <option value="">
                      Select a Service
                    </option>

                    {services.map((service) => (
                      <option
                        key={service.slug}
                        value={service.slug}
                      >
                        {service.title}
                      </option>
                    ))}

                    <option value="other">
                      Other / General Inquiry
                    </option>
                  </select>

                  <FieldError error={errors.service} />
                </div>

                {/* Industry Selection */}

                <div>
                  <label
                    htmlFor="industry"
                    className={labelClass}
                  >
                    Your Industry
                  </label>

                  <select
                    id="industry"
                    className={inputClass}
                    {...register("industry")}
                  >
                    <option value="">
                      Select Your Industry
                    </option>

                    {industries.map((industry) => (
                      <option
                        key={industry.slug}
                        value={industry.slug}
                      >
                        {industry.name}
                      </option>
                    ))}

                    <option value="other">
                      Other Industry
                    </option>
                  </select>
                </div>

              </div>

              {/* Subject */}

              <div>
                <label
                  htmlFor="subject"
                  className={labelClass}
                >
                  Subject
                </label>

                <input
                  id="subject"
                  placeholder="How can we help you?"
                  className={inputClass}
                  {...register("subject", {
                    maxLength: {
                      value: 150,
                      message: "Maximum 150 characters allowed.",
                    },
                  })}
                />

                <FieldError error={errors.subject} />
              </div>

              {/* Message */}

              <div>
                <label
                  htmlFor="message"
                  className={labelClass}
                >
                  Your Requirements *
                </label>

                <textarea
                  id="message"
                  rows={6}
                  placeholder="Tell us about your project, staffing needs, or business requirements..."
                  className={`${inputClass} resize-y`}
                  {...register("message", {
                    required: "Please enter your requirements.",
                    validate: (value) =>
                      value.trim().length >= 10 ||
                      "Please enter at least 10 characters.",
                    maxLength: {
                      value: 1500,
                      message: "Maximum 1500 characters allowed.",
                    },
                  })}
                />

                <FieldError error={errors.message} />
              </div>

            <p className="text-xs leading-6 text-body">
                For information about how personal data
                may be handled, please read our{" "}
                <Link
                    to="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-secondary hover:underline"
                >
                    Privacy Policy
                </Link>
                .
            </p>

              {/* Information Notice */}

              <div>
                <label className="flex items-start gap-3">

                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 shrink-0 accent-secondary"
                    {...register("consent", {
                      required:
                        "Please acknowledge the information notice.",
                    })}
                  />

                  <span className="text-xs leading-6 text-body">
                    I understand that my details will be
                    included in an email draft and that
                    I must send the email myself to
                    contact TekRise.
                  </span>

                </label>

                <FieldError error={errors.consent} />
              </div>

              {/* Submit Button */}

              <button
                type="submit"
                disabled={!contactEmail}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
              >
                Prepare Email Inquiry

                <ArrowUpRight size={20} />
              </button>

              {/* Submission Status */}

              {status && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-800"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0"
                  />

                  {status}
                </div>
              )}

              {!contactEmail && (
                <div className="flex items-start gap-3 rounded-xl bg-slate-100 p-4 text-sm text-body">
                  <Info size={20} className="shrink-0" />

                  Online inquiries will be available once
                  our official contact email is configured.
                </div>
              )}

              <p className="text-center text-xs leading-6 text-body">
                This form opens your email application.
                It does not automatically send or store
                your information.
              </p>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactForm;