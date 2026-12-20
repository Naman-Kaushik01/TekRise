
import PageHero from "../components/PageHero";

import LegalPageLayout from "../components/LegalPageLayout";

import { privacyPolicy } from "../data/legal";

const PrivacyPolicyPage = () => {
  return (
    <>
      <PageHero
        label="Legal Information"
        title="Privacy"
        highlight="Policy."
        description="Learn how TekRise handles personal information, respects your privacy, and manages information provided through our website."
        breadcrumbs={[
          {
            name: "Privacy Policy",
          },
        ]}
      />

      <LegalPageLayout
        sections={privacyPolicy}
        relatedPage={{
          title: "Terms & Conditions",
          path: "/terms-and-conditions",
        }}
      />
    </>
  );
};

export default PrivacyPolicyPage;
