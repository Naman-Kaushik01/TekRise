
import PageHero from "../components/PageHero";

import ContactInfo from "../sections/contact/ContactInfo";

import ContactForm from "../sections/contact/ContactForm";

import ContactFAQ from "../sections/contact/ContactFAQ";

const ContactPage = () => {
  return (
    <>
      {/* Contact Page Hero */}

      <PageHero
        label="Get In Touch"
        title="Great Partnerships."
        highlight="Begin With a Conversation."
        description="Let's discuss your business requirements, technology challenges, workforce needs, and opportunities for meaningful collaboration."
        breadcrumbs={[
          {
            name: "Contact Us",
          },
        ]}
      />

      {/* Contact Information */}

      <ContactInfo />

      {/* Business Inquiry Form */}

      <ContactForm />

      {/* Frequently Asked Questions */}

      <ContactFAQ />
    </>
  );
};

export default ContactPage;