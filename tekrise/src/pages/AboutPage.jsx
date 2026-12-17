
import PageHero from "../components/PageHero";

import CompanyStory from "../sections/about/CompanyStory";
import MissionVision from "../sections/about/MissionVision";
import CoreValues from "../sections/about/CoreValues";

import WhyChooseUsSection from "../sections/home/WhyChooseUsSection";
import CTASection from "../sections/home/CTASection";

const AboutPage = () => {
  return (
    <>
      <PageHero
        label="About TekRise"
        title="Connecting Talent."
        highlight="Driving Innovation."
        description="Discover how TekRise brings together technology, talent, and strategic expertise to support business growth and meaningful professional opportunities."
        breadcrumbs={[
          {
            name: "About Us",
          },
        ]}
      />

      <CompanyStory />

      <MissionVision />

      <CoreValues />

      <WhyChooseUsSection />

      <CTASection />
    </>
  );
};

export default AboutPage;
