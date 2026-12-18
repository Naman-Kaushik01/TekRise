
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const ServiceCTA = ({ cta, service }) => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-[#0058C7] to-[#007BFF] px-6 py-14 sm:px-12 lg:py-20 text-center">

          {/* Background Effects */}

          <div
            aria-hidden="true"
            className="absolute -z-10 -top-40 -right-40 w-[500px] h-[500px] rounded-full border-[50px] border-white/5"
          />

          <div
            aria-hidden="true"
            className="absolute -z-10 -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-primary/30 blur-[100px]"
          />

          {/* CTA Content */}

          <div className="max-w-3xl mx-auto">

            <span className="text-cyan-200 text-xs sm:text-sm font-bold uppercase tracking-widest">
              Let's Work Together
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {cta.title}
            </h2>

            <p className="mt-6 text-white/80 leading-relaxed">
              {cta.description}
            </p>

            {/* CTA Buttons */}

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">

              <Link
                to={`/contact?service=${encodeURIComponent(service.slug)}`}
                className="inline-flex items-center justify-center gap-3 bg-white text-primary hover:bg-primary hover:text-white rounded-lg px-7 py-4 text-sm font-bold transition-colors"
              >
                {cta.buttonText || "Get in Touch"}

                <ArrowUpRight size={19} />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-3 border border-white/50 text-white hover:bg-white hover:text-primary rounded-lg px-7 py-4 text-sm font-semibold transition-colors"
              >
                Explore Other Services

                <ArrowRight size={19} />
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ServiceCTA;
