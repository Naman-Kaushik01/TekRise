import { services } from "./services";
export const company = {
  name: "TekRise",

  tagline: "Connecting Talent. Driving Innovation.",

  headline: "Right Technology. Right Talent. Real Growth.",

  description:
    "We believe that the right technology and the right talent are the foundation of business success.",

  about:
    "TekRise is a technology consulting and IT staffing company committed to helping organizations navigate today's evolving digital landscape.",

  mission:
    "To empower businesses through customized technology solutions, skilled professionals, and strategic talent acquisition services.",

  vision:
    "To become a trusted technology and talent partner for businesses seeking sustainable growth and innovation.",

  values: [
    "Transparency",
    "Professionalism",
    "Responsiveness",
    "Commitment to Quality",
    "Long-Term Partnerships",
  ],

  services: services.map((service) => service.title),

  contact: {
    email: "abc@tekrise.com",
    phone: "238483993",
    address: "Collegeville, Pennsylvania, USA",
  },

  socialLinks: {
    linkedin: "https://www.linkedin.com/company/tekrise-llc/home/",
    instagram: "",
    facebook: "",
  },
};