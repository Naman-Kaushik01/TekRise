
import PageHero from "../components/PageHero";

import LegalPageLayout from "../components/LegalPageLayout";

import { termsAndConditions } from "../data/legal";

const TermsPage = () => {
  return (
    <>
      <PageHero
        label="Legal Information"
        title="Terms &"
        highlight="Conditions."
        description="Understand the terms governing your use of the TekRise website, its information, and available services."
        breadcrumbs={[
          {
            name: "Terms & Conditions",
          },
        ]}
      />

      <LegalPageLayout
        sections={termsAndConditions}
        relatedPage={{
          title: "Privacy Policy",
          path: "/privacy-policy",
        }}
      />
    </>
  );
};

export default TermsPage;