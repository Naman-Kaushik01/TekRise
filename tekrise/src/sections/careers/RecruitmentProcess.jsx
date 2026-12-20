
import { motion } from "framer-motion";

import {
  FileText,
  ClipboardCheck,
  MessagesSquare,
  UserCheck,
  Rocket,
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Apply Online",
    description:
      "Explore available vacancies and submit your application through our online application form.",
  },
  {
    icon: ClipboardCheck,
    title: "Profile Screening",
    description:
      "Your application may be reviewed based on the skills and qualifications required for the role.",
  },
  {
    icon: MessagesSquare,
    title: "Interview",
    description:
      "Shortlisted candidates may participate in technical or professional interviews.",
  },
  {
    icon: UserCheck,
    title: "Selection & Offer",
    description:
      "Successful candidates may receive an offer based on the recruitment process.",
  },
  {
    icon: Rocket,
    title: "Onboarding",
    description:
      "Begin your professional journey after completing the required onboarding procedures.",
  },
];

const RecruitmentProcess = () => {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-20 text-white md:py-28">

      {/* Background Effect */}

      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-secondary/20 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
            04 — Recruitment Process
          </p>

          <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Your Recruitment Journey.
          </h2>

          <p className="mt-6 leading-8 text-white/70">
            Discover a professional recruitment approach
            designed to connect the right talent with
            suitable opportunities. The process may vary
            depending on the role.
          </p>

        </div>

        {/* Recruitment Steps */}

        <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-5">

          <div className="absolute left-[10%] right-[10%] top-10 hidden border-t border-dashed border-accent/40 lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                className="relative text-center"
              >

                <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/30 bg-primary text-accent">

                  <Icon size={32} />

                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-xs font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                <h3 className="font-heading text-lg font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  {step.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default RecruitmentProcess;
