
import { useState } from "react";

import PageHero from "../components/PageHero";

import IndustriesCatalog from "../sections/industries/IndustriesCatalog";
import IndustryInsights from "../sections/industries/IndustryInsights";
import IndustryAdvantages from "../sections/industries/IndustryAdvantages";

import OurApproachSection from "../sections/home/OurApproachSection";
import CTASection from "../sections/home/CTASection";

const IndustriesPage = () => {
  const [selectedIndustry, setSelectedIndustry] =
    useState("information-technology");

  return (
    <>
      <PageHero
        label="Industries We Serve"
        title="Industry Expertise."
        highlight="Transformative Solutions."
        description="Discover how TekRise combines technology expertise, specialized talent, and industry understanding to support business growth across diverse sectors."
        breadcrumbs={[
          {
            name: "Industries",
          },
        ]}
      />

      <IndustriesCatalog
        selectedIndustry={selectedIndustry}
        onSelect={setSelectedIndustry}
      />

      <IndustryInsights
        selectedIndustry={selectedIndustry}
        onSelect={setSelectedIndustry}
      />

      <IndustryAdvantages />

      <OurApproachSection />

      <CTASection />
    </>
  );
};

export default IndustriesPage;