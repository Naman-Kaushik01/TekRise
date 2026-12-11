import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { company } from "../data/company";
import logo from "../assets/logos/logo.png";

const HomePage = () => {
  return (
    <section className="min-h-screen bg-surface flex items-center justify-center px-6 py-16">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl w-full text-center"
      >

        <img
          src={logo}
          alt="TekRise Logo"
          className="w-72 md:w-96 mx-auto mb-10"
        />

        <div className="inline-flex items-center gap-2 bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
          <CheckCircle2 size={16} />
          Project Setup Successful
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Connecting Talent.
          <span className="block text-secondary">
            Driving Innovation.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto mt-6 text-lg text-body leading-relaxed">
          {company.description}
        </p>

        <div className="mt-8 inline-flex items-center gap-2 bg-primary text-white px-7 py-4 rounded-lg font-semibold">
          Development in Progress
          <ArrowUpRight size={20} />
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm font-medium">

          {company.services.map((service) => (
            <span
              key={service}
              className="bg-white border border-slate-200 px-5 py-3 rounded-lg"
            >
              {service}
            </span>
          ))}

        </div>

      </motion.div>
    </section>
  );
};

export default HomePage;