
import {
  Monitor,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Factory,
  GraduationCap,
  RadioTower,
  Truck,
  Building2,
} from "lucide-react";

import itImage from "../assets/images/industries/it.webp";
import healthcareImage from "../assets/images/industries/healthcare.webp";
import financeImage from "../assets/images/industries/finance.webp";
import retailImage from "../assets/images/industries/retail.webp";
import manufacturingImage from "../assets/images/industries/manufacturing.webp";
import educationImage from "../assets/images/industries/education.webp";
import telecomImage from "../assets/images/industries/telecom.webp";
import logisticsImage from "../assets/images/industries/logistics.webp";
import professionalImage from "../assets/images/industries/professional-services.webp";

export const industries = [
  {
    id: "01",
    name: "Information Technology",
    slug: "information-technology",
    icon: Monitor,
    image: itImage,

    description:
      "Support digital innovation with technology consulting, skilled IT professionals, and customized software solutions designed for evolving technology businesses.",

    solutions: [
      "IT Staffing & Talent Acquisition",
      "Software Development",
      "AI Engineering",
      "Technology Consulting",
    ],
  },

  {
    id: "02",
    name: "Healthcare",
    slug: "healthcare",
    icon: HeartPulse,
    image: healthcareImage,

    description:
      "Support healthcare organizations with qualified professionals and technology solutions aligned with their operational and workforce requirements.",

    solutions: [
      "Healthcare Staffing",
      "Healthcare Software Solutions",
      "Workforce Management",
      "Digital Transformation",
    ],
  },

  {
    id: "03",
    name: "Banking & Finance",
    slug: "banking-finance",
    icon: Landmark,
    image: financeImage,

    description:
      "Help financial organizations navigate digital transformation through reliable software solutions, technology expertise, and specialized talent.",

    solutions: [
      "Financial Software Development",
      "Technology Consulting",
      "Specialized IT Staffing",
      "Intelligent Automation",
    ],
  },

  {
    id: "04",
    name: "Retail & E-Commerce",
    slug: "retail-ecommerce",
    icon: ShoppingCart,
    image: retailImage,

    description:
      "Enable modern retail experiences through digital commerce solutions, mobile applications, and flexible technology teams.",

    solutions: [
      "E-Commerce Development",
      "Mobile App Development",
      "AI-Powered Solutions",
      "Workforce Solutions",
    ],
  },

  {
    id: "05",
    name: "Manufacturing",
    slug: "manufacturing",
    icon: Factory,
    image: manufacturingImage,

    description:
      "Support manufacturing organizations through technology integration, intelligent automation, and adaptable workforce solutions.",

    solutions: [
      "Enterprise Software Solutions",
      "Process Automation",
      "Technology Consulting",
      "Workforce Solutions",
    ],
  },

  {
    id: "06",
    name: "Education",
    slug: "education",
    icon: GraduationCap,
    image: educationImage,

    description:
      "Help educational organizations embrace digital innovation through modern learning platforms and customized technology solutions.",

    solutions: [
      "Educational Software",
      "Learning Platforms",
      "Mobile Applications",
      "Technology Consulting",
    ],
  },

  {
    id: "07",
    name: "Telecommunications",
    slug: "telecommunications",
    icon: RadioTower,
    image: telecomImage,

    description:
      "Support telecommunications businesses with specialized technical professionals, software engineering, and scalable technology solutions.",

    solutions: [
      "Technical Staffing",
      "Enterprise Software",
      "Technology Consulting",
      "AI Engineering",
    ],
  },

  {
    id: "08",
    name: "Logistics & Supply Chain",
    slug: "logistics-supply-chain",
    icon: Truck,
    image: logisticsImage,

    description:
      "Support efficient logistics operations through digital solutions, intelligent automation, and flexible workforce strategies.",

    solutions: [
      "Logistics Software Solutions",
      "Process Automation",
      "Mobile App Development",
      "Workforce Solutions",
    ],
  },

  {
    id: "09",
    name: "Professional Services",
    slug: "professional-services",
    icon: Building2,
    image: professionalImage,

    description:
      "Help professional service organizations access the right talent and technology to improve operations and support sustainable business growth.",

    solutions: [
      "Talent Acquisition",
      "Technology Consulting",
      "Custom Software Development",
      "Workforce Solutions",
    ],
  },
];
