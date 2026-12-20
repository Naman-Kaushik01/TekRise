
import PageHero from "../components/PageHero";

import CareerIntro from "../sections/careers/CareerIntro";
import CareerBenefits from "../sections/careers/CareerBenefits";
import JobOpenings from "../sections/careers/JobOpenings";
import RecruitmentProcess from "../sections/careers/RecruitmentProcess";

import CTASection from "../sections/home/CTASection";

const CareersPage = () => {
  return (
    <>
      <PageHero
        label="Careers at TekRise"
        title="Your Talent. Your Future."
        highlight="Your Opportunity."
        description="Discover meaningful career opportunities, embrace new challenges, and build your professional future with TekRise."
        breadcrumbs={[
          {
            name: "Careers",
          },
        ]}
      />

      <CareerIntro />

      <CareerBenefits />

      <JobOpenings />

      <RecruitmentProcess />

      <CTASection />
    </>
  );
};

export default CareersPage;
