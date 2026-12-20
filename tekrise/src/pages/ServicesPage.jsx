
import PageHero from "../components/PageHero";

import ServicesCatalog from "../sections/services/ServicesCatalog";
import ServicesPartnership from "../sections/services/ServicesPartnership";

import OurApproachSection from "../sections/home/OurApproachSection";
import CTASection from "../sections/home/CTASection";


const ServicesPage = () => {
  return (
    <>
      <PageHero
        label="Our Services"
        title="Comprehensive Solutions."
        highlight="Meaningful Results."
        description="Discover how TekRise combines technology expertise, strategic talent acquisition, and customized business solutions to support your organization's growth."
        breadcrumbs={[
          {
            name: "Services",
          },
        ]}
      />

      <ServicesCatalog />

      <ServicesPartnership />

      <OurApproachSection />

      <CTASection />
    </>
  );
};

export default ServicesPage;
