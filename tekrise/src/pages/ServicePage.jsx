
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { services } from "../data/services";
import { serviceDetails } from "../data/serviceDetails";

import PageHero from "../components/PageHero";

import ServiceOverview from "../sections/services/detail/ServiceOverview";
import ServiceOfferings from "../sections/services/detail/ServiceOfferings";
import ServiceBenefits from "../sections/services/detail/ServiceBenefits";
import ServiceIndustries from "../sections/services/detail/ServiceIndustries";
import ServiceFAQ from "../sections/services/detail/ServiceFAQ";
import ServiceCTA from "../sections/services/detail/ServiceCTA";

import OurApproachSection from "../sections/home/OurApproachSection";

const ServicePage = () => {

  const { slug } = useParams();

  const service = services.find(
    (item) => item.slug === slug
  );

  // Handle invalid service URLs

  if (!service) {
    return (
      <section className="bg-surface py-24 md:py-32">

        <div className="max-w-3xl mx-auto px-6 text-center">

          <p className="text-7xl font-extrabold text-secondary">
            404
          </p>

          <h1 className="mt-5 text-3xl font-extrabold text-primary">
            Service Not Found
          </h1>

          <p className="mt-5 text-body">
            The service you are looking for does not exist.
          </p>

          <Link
            to="/services"
            className="mt-8 inline-flex items-center gap-3 bg-primary text-white px-6 py-4 rounded-lg font-semibold"
          >

            <ArrowLeft size={18} />

            Back to Services

          </Link>

        </div>

      </section>
    );
  }

  // Basic content for services without detailed data

  const fallbackDetails = {
    hero: {
      title: service.title,
      highlight: "Built Around Your Business.",
      description: service.description,
    },

    overview: {
      title: service.title,
      highlight: "Customized Solutions.",
      paragraphs: [service.description],
      highlights: service.features || [],
      image: null,
    },

    offerings: (service.features || []).map(
      (feature) => ({
        title: feature,
        description: "",
      })
    ),

    benefits: [],
    industries: [],
    faqs: [],

    cta: {
      title: `Explore Our ${service.title} Solutions.`,
      description:
        "Connect with TekRise to discuss your business requirements.",
      buttonText: "Discuss Your Requirements",
    },
  };

  const details =
    serviceDetails[slug] || fallbackDetails;

  return (
    <>

      <PageHero
        label={service.category}
        title={details.hero.title}
        highlight={details.hero.highlight}
        description={details.hero.description}
        breadcrumbs={[
          {
            name: "Services",
            path: "/services",
          },
          {
            name: service.title,
          },
        ]}
      />

      <ServiceOverview
        overview={details.overview}
        service={service}
      />

      <ServiceOfferings
        offerings={details.offerings}
      />

      <ServiceBenefits
        benefits={details.benefits}
      />

      <OurApproachSection />

      <ServiceIndustries
        industryNames={details.industries}
      />

      <ServiceFAQ
        key={slug}
        faqs={details.faqs}
      />

      <ServiceCTA
        cta={details.cta}
        service={service}
      />

    </>
  );
};

export default ServicePage;
