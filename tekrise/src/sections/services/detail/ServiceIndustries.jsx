
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { industries } from "../../../data/industries";

const ServiceIndustries = ({ industryNames = [] }) => {

  const relevantIndustries = industries.filter(
    (industry) => industryNames.includes(industry.name)
  );

  if (!relevantIndustries.length) return null;

  return (
    <section className="bg-white py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="max-w-3xl mx-auto text-center mb-14">

          <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-widest">
            05 — Industry Applications
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">

            Supporting Businesses

            <span className="block text-secondary">
              Across Industries.
            </span>

          </h2>

          <p className="mt-5 text-body leading-relaxed">
            Solutions designed around the requirements
            of diverse business environments.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {relevantIndustries.map((industry) => {
            const Icon = industry.icon;

            return (
              <article
                key={industry.slug}
                className="group relative overflow-hidden rounded-2xl bg-primary min-h-[260px]"
              >

                <img
                  src={industry.image}
                  alt={industry.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#071B30] via-[#071B30]/50 to-transparent" />

                <div className="relative min-h-[260px] flex flex-col justify-end p-6">

                  <Icon
                    size={28}
                    className="text-accent mb-4"
                  />

                  <h3 className="text-lg font-bold text-white">
                    {industry.name}
                  </h3>

                </div>

              </article>
            );
          })}

        </div>

        <div className="mt-10 text-center">

          <Link
            to="/industries"
            className="inline-flex items-center gap-3 text-secondary font-bold hover:text-primary transition-colors"
          >

            Explore All Industries

            <ArrowUpRight size={19} />

          </Link>

        </div>

      </div>

    </section>
  );
};

export default ServiceIndustries;
