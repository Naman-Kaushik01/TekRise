import {
  BriefcaseBusiness,
  UserCheck,
  Search,
  UsersRound,
  Network,
  MonitorCog,
  Clock,
  TrendingUp,
  Target,
  ClipboardCheck,
  Award,
  Rocket,
  Cloud,
  RefreshCw,
  Workflow,
  Zap,
  Lightbulb,
  ShieldCheck,
  ClipboardList,
  Wallet,
} from "lucide-react";

import itStaffingImage from "../assets/images/services/it-staffing.webp";

import talentAcquisitionImage from "../assets/images/services/talent-acquisition.webp";

import technologyConsultingImage from "../assets/images/services/technology-consulting.webp";

import workforceSolutionsImage from "../assets/images/services/workforce-solutions.webp";

export const serviceDetails = {
  "it-staffing": {
    // ================= HERO =================

    hero: {
      title: "The Right IT Talent.",

      highlight: "At the Right Time.",

      description:
        "Build capable technology teams with customized IT staffing solutions designed around your technical requirements, workforce needs, and business objectives.",
    },

    // ================= OVERVIEW =================

    overview: {
      title: "Build Stronger Teams.",

      highlight: "Achieve More.",

      paragraphs: [
        "In today's rapidly evolving technology landscape, finding the right IT professionals is essential for maintaining competitiveness, driving innovation, and achieving sustainable business growth.",

        "At TekRise, we help organizations connect with skilled technology professionals through flexible staffing solutions aligned with their technical requirements and organizational goals.",

        "Whether you need specialized professionals for a short-term project, permanent employees for long-term growth, or dedicated resources to expand your existing technology team, our approach focuses on understanding your requirements and identifying suitable talent.",
      ],

      image: itStaffingImage,

      imageAlt:
        "IT recruitment consultant discussing career opportunities with a technology professional",

      highlights: [
        "Skilled Technology Professionals",
        "Flexible Staffing Models",
        "Business-Aligned Recruitment",
        "Long-Term Partnerships",
      ],
    },

    // ================= KEY OFFERINGS =================

    offerings: [
      {
        icon: BriefcaseBusiness,

        title: "Contract Staffing",

        description:
          "Access skilled IT professionals for temporary assignments, specialized projects, and evolving workforce requirements without committing to permanent hiring.",
      },

      {
        icon: UserCheck,

        title: "Permanent IT Staffing",

        description:
          "Identify qualified technology professionals aligned with your organization's technical requirements, culture, and long-term business objectives.",
      },

      {
        icon: Search,

        title: "Technical Talent Sourcing",

        description:
          "Identify relevant technology professionals through targeted sourcing based on technical skills, professional experience, and role requirements.",
      },

      {
        icon: UsersRound,

        title: "Dedicated IT Teams",

        description:
          "Build dedicated technology teams to support software development, digital transformation, infrastructure management, and ongoing business initiatives.",
      },

      {
        icon: Network,

        title: "Staff Augmentation",

        description:
          "Extend your existing technology team with additional skilled professionals to address resource gaps and changing project requirements.",
      },

      {
        icon: MonitorCog,

        title: "Specialized IT Recruitment",

        description:
          "Find professionals with specialized expertise across software engineering, cloud computing, DevOps, cybersecurity, data engineering, and emerging technologies.",
      },
    ],

    // ================= BUSINESS BENEFITS =================

    benefits: [
      {
        icon: UsersRound,

        title: "Access Skilled Talent",

        description:
          "Connect with technology professionals whose skills and experience align with your specific requirements.",
      },

      {
        icon: Clock,

        title: "Streamlined Hiring",

        description:
          "Simplify recruitment activities through focused talent identification, screening, and candidate coordination.",
      },

      {
        icon: TrendingUp,

        title: "Workforce Scalability",

        description:
          "Adapt your technology workforce according to evolving project demands and business growth requirements.",
      },

      {
        icon: Target,

        title: "Business Alignment",

        description:
          "Build teams that support your organization's technical objectives, operational priorities, and long-term vision.",
      },
    ],

    // ================= INDUSTRIES =================

    industries: [
      "Information Technology",
      "Banking & Finance",
      "Healthcare",
      "Retail & E-Commerce",
    ],

    // ================= FAQs =================

    faqs: [
      {
        question:
          "What IT staffing services does TekRise offer?",

        answer:
          "Our proposed staffing solutions include contract staffing, permanent IT staffing, technical talent sourcing, dedicated IT teams, staff augmentation, and specialized technology recruitment. Engagement options can be discussed based on your organization's requirements.",
      },

      {
        question:
          "What types of technology professionals can TekRise help recruit?",

        answer:
          "Depending on your requirements, we can explore recruitment solutions for software developers, full-stack engineers, cloud engineers, DevOps professionals, QA engineers, cybersecurity specialists, data engineers, business analysts, and IT support professionals.",
      },

      {
        question:
          "Do you offer both contract and permanent staffing?",

        answer:
          "Our staffing approach is designed to accommodate both temporary project-based requirements and long-term permanent hiring needs. Specific engagement models can be discussed with our team.",
      },

      {
        question:
          "How do you identify suitable IT candidates?",

        answer:
          "Our approach focuses on understanding the client's technical requirements, identifying relevant professionals, reviewing candidate experience, and coordinating the selection process according to the organization's hiring needs.",
      },

      {
        question:
          "Can TekRise help expand our existing technology team?",

        answer:
          "Staff augmentation and dedicated team solutions are designed to help organizations explore additional technical resources based on their project requirements and workforce needs.",
      },

      {
        question:
          "How much do IT staffing services cost?",

        answer:
          "Pricing depends on the required skills, professional experience, engagement duration, staffing model, and overall workforce requirements. Contact our team to discuss a customized staffing solution.",
      },

      {
        question:
          "How can we get started with TekRise?",

        answer:
          "You can contact our team through the website and share your technical requirements, preferred staffing model, required skills, and expected timelines. We can then discuss suitable engagement options.",
      },
    ],

    // ================= CTA =================

    cta: {
      title: "Your Next Great Team Starts Here.",

      description:
        "Connect with TekRise to discuss your IT staffing requirements and explore customized workforce solutions aligned with your business goals.",

      buttonText: "Discuss Your Staffing Needs",
    },
  },


"talent-acquisition": {
  // ================= HERO =================

  hero: {
    title: "Exceptional Talent.",

    highlight: "Extraordinary Possibilities.",

    description:
      "Connect your organization with the right professionals through strategic talent acquisition solutions aligned with your business objectives, organizational culture, and long-term growth.",
  },

  // ================= OVERVIEW =================

  overview: {
    title: "Finding Talent.",

    highlight: "Building Futures.",

    paragraphs: [
      "Successful organizations are built by talented people. Identifying, attracting, and selecting the right professionals is essential for achieving sustainable business growth and maintaining a competitive advantage.",

      "At TekRise, our talent acquisition approach focuses on understanding your organization's hiring requirements, business objectives, and workplace culture to identify professionals who can contribute meaningful value.",

      "From individual recruitment requirements to strategic workforce expansion, we aim to simplify the hiring journey through targeted talent sourcing, candidate evaluation, and collaborative recruitment solutions.",
    ],

    image: talentAcquisitionImage,

    imageAlt:
      "Talent acquisition consultants reviewing candidate profiles and discussing recruitment strategies",

    highlights: [
      "Strategic Recruitment Solutions",
      "Targeted Talent Identification",
      "Candidate Quality & Alignment",
      "Long-Term Hiring Partnerships",
    ],
  },

  // ================= KEY OFFERINGS =================

  offerings: [
    {
      icon: Target,

      title: "Strategic Recruitment",

      description:
        "Develop recruitment strategies aligned with your organization's business objectives, hiring priorities, workforce requirements, and long-term growth plans.",
    },

    {
      icon: Search,

      title: "Talent Identification",

      description:
        "Identify relevant professionals through targeted talent sourcing based on qualifications, industry experience, professional capabilities, and role requirements.",
    },

    {
      icon: ClipboardCheck,

      title: "Candidate Screening",

      description:
        "Evaluate candidate profiles, qualifications, experience, and role suitability to support informed hiring decisions and effective candidate selection.",
    },

    {
      icon: UserCheck,

      title: "Permanent Recruitment",

      description:
        "Connect with qualified professionals who align with your organization's culture, operational requirements, and long-term employment objectives.",
    },

    {
      icon: BriefcaseBusiness,

      title: "Executive Search",

      description:
        "Support the identification of experienced leadership professionals and specialized senior-level candidates aligned with strategic organizational requirements.",
    },

    {
      icon: UsersRound,

      title: "Talent Pipeline Development",

      description:
        "Build a structured approach to identifying potential candidates for current and future workforce requirements, supporting proactive recruitment planning.",
    },
  ],

  // ================= BUSINESS BENEFITS =================

  benefits: [
    {
      icon: Award,

      title: "Quality Candidates",

      description:
        "Identify professionals whose qualifications, capabilities, and experience align with your organization's hiring requirements.",
    },

    {
      icon: Clock,

      title: "Efficient Recruitment",

      description:
        "Streamline talent sourcing, candidate screening, and recruitment coordination to simplify your hiring activities.",
    },

    {
      icon: Target,

      title: "Strategic Alignment",

      description:
        "Align recruitment decisions with your business objectives, organizational culture, and long-term workforce strategy.",
    },

    {
      icon: TrendingUp,

      title: "Sustainable Growth",

      description:
        "Build capable teams that contribute to organizational development, operational effectiveness, and future business opportunities.",
    },
  ],

  // ================= INDUSTRIES =================

  industries: [
    "Information Technology",
    "Healthcare",
    "Banking & Finance",
    "Manufacturing",
    "Professional Services",
    "Retail & E-Commerce",
  ],

  // ================= FAQs =================

  faqs: [
    {
      question:
        "What is talent acquisition?",

      answer:
        "Talent acquisition is a strategic approach to identifying, attracting, evaluating, and recruiting qualified professionals based on an organization's current and future workforce requirements.",
    },

    {
      question:
        "How is talent acquisition different from staffing?",

      answer:
        "Staffing often focuses on fulfilling immediate workforce requirements, while talent acquisition generally takes a broader, long-term approach to recruitment, candidate alignment, workforce planning, and organizational growth.",
    },

    {
      question:
        "What talent acquisition services does TekRise offer?",

      answer:
        "Our proposed solutions include strategic recruitment, talent identification, candidate screening, permanent recruitment, executive search, and talent pipeline development. Specific services can be discussed based on your hiring requirements.",
    },

    {
      question:
        "Do you provide executive search services?",

      answer:
        "Executive search can support organizations in identifying experienced leadership professionals and senior-level specialists. Engagement scope and candidate requirements can be discussed with our team.",
    },

    {
      question:
        "How do you evaluate candidate suitability?",

      answer:
        "Our approach focuses on reviewing relevant qualifications, professional experience, role requirements, and candidate alignment with the organization's expectations. Additional assessment requirements can be discussed during the engagement.",
    },

    {
      question:
        "Can TekRise support recruitment across different industries?",

      answer:
        "Our talent acquisition approach is designed to accommodate diverse business environments. Industry-specific requirements, professional qualifications, and recruitment capabilities can be discussed with our team.",
    },

    {
      question:
        "How long does the recruitment process take?",

      answer:
        "Recruitment timelines depend on the role, required experience, candidate availability, hiring complexity, and selection process. Expected timelines can be discussed after understanding your requirements.",
    },

    {
      question:
        "How can we get started with TekRise?",

      answer:
        "Contact our team through the website and share your hiring requirements, preferred candidate qualifications, role responsibilities, and expected timelines. We can then discuss suitable recruitment solutions.",
    },
  ],

  // ================= CTA =================

  cta: {
    title: "Great Businesses Begin With Great People.",

    description:
      "Partner with TekRise to explore strategic talent acquisition solutions and build teams aligned with your organization's vision.",

    buttonText: "Find Your Next Great Hire",
  },
},


"technology-consulting": {
  // ================= HERO =================

  hero: {
    title: "Transform Today.",

    highlight: "Innovate Tomorrow.",

    description:
      "Accelerate your digital journey with strategic technology consulting solutions designed to align innovation, operational efficiency, and technology investments with your business objectives.",
  },

  // ================= OVERVIEW =================

  overview: {
    title: "Technology With Purpose.",

    highlight: "Innovation With Impact.",

    paragraphs: [
      "In today's rapidly evolving digital landscape, businesses need more than technology. They need the right technology strategy to remain competitive, improve operational efficiency, and unlock new opportunities for growth.",

      "At TekRise, our technology consulting approach focuses on understanding your business challenges, evaluating your existing technology environment, and identifying solutions aligned with your organizational objectives.",

      "From digital transformation and cloud adoption to technology modernization and system integration, we help organizations explore practical technology strategies that support sustainable innovation and long-term business development.",
    ],

    image: technologyConsultingImage,

    imageAlt:
      "Technology consultants discussing digital transformation and business technology strategies",

    highlights: [
      "Business-Aligned Technology Strategy",
      "Digital Transformation Solutions",
      "Scalable Technology Architecture",
      "Continuous Innovation & Improvement",
    ],
  },

  // ================= KEY OFFERINGS =================

  offerings: [
    {
      icon: Target,

      title: "IT Strategy & Advisory",

      description:
        "Develop technology strategies aligned with your business objectives, operational priorities, technology investments, and long-term organizational vision.",
    },

    {
      icon: Rocket,

      title: "Digital Transformation",

      description:
        "Explore modern digital technologies, automation opportunities, and improved business processes to support organizational transformation and operational efficiency.",
    },

    {
      icon: Cloud,

      title: "Cloud Consulting",

      description:
        "Evaluate cloud adoption opportunities, migration strategies, infrastructure requirements, and scalable cloud architectures aligned with your business needs.",
    },

    {
      icon: Network,

      title: "IT Architecture Consulting",

      description:
        "Design flexible and scalable technology architectures that support system performance, maintainability, integration, and future business requirements.",
    },

    {
      icon: RefreshCw,

      title: "Technology Modernization",

      description:
        "Assess existing applications, legacy systems, and technology infrastructure to identify modernization opportunities and practical improvement strategies.",
    },

    {
      icon: Workflow,

      title: "Technology Integration",

      description:
        "Explore integration strategies that connect business applications, enterprise platforms, APIs, and technology systems to support seamless information exchange.",
    },
  ],

  // ================= BUSINESS BENEFITS =================

  benefits: [
    {
      icon: Zap,

      title: "Operational Efficiency",

      description:
        "Identify opportunities to streamline business processes, reduce unnecessary complexity, and improve technology-enabled operations.",
    },

    {
      icon: TrendingUp,

      title: "Business Scalability",

      description:
        "Explore flexible technology solutions designed to accommodate evolving business requirements and future organizational growth.",
    },

    {
      icon: Lightbulb,

      title: "Accelerated Innovation",

      description:
        "Identify relevant emerging technologies and digital opportunities that can support product innovation and business transformation.",
    },

    {
      icon: ShieldCheck,

      title: "Informed Technology Decisions",

      description:
        "Make technology investment decisions based on business requirements, technical feasibility, implementation considerations, and long-term objectives.",
    },
  ],

  // ================= INDUSTRIES =================

  industries: [
    "Information Technology",
    "Banking & Finance",
    "Healthcare",
    "Manufacturing",
    "Retail & E-Commerce",
    "Telecommunications",
    "Logistics & Supply Chain",
    "Professional Services",
  ],

  // ================= FAQs =================

  faqs: [
    {
      question:
        "What is technology consulting?",

      answer:
        "Technology consulting helps organizations evaluate, plan, and implement technology strategies aligned with their business objectives. It can include IT strategy, digital transformation, cloud adoption, system modernization, and technology integration.",
    },

    {
      question:
        "How can TekRise support digital transformation?",

      answer:
        "Our approach focuses on understanding existing business processes, identifying technology challenges, evaluating digital opportunities, and developing practical strategies aligned with organizational requirements.",
    },

    {
      question:
        "What technology consulting services does TekRise offer?",

      answer:
        "Our proposed consulting capabilities include IT strategy and advisory, digital transformation, cloud consulting, IT architecture consulting, technology modernization, and technology integration. Specific engagement requirements can be discussed with our team.",
    },

    {
      question:
        "Can TekRise help modernize existing applications and legacy systems?",

      answer:
        "Technology modernization engagements can include evaluating existing applications, identifying technical limitations, assessing migration opportunities, and recommending modernization strategies based on business and technical requirements.",
    },

    {
      question:
        "Do you provide cloud consulting services?",

      answer:
        "Cloud consulting can include cloud readiness assessments, infrastructure planning, migration strategies, and architecture recommendations. Platform selection and implementation scope depend on the organization's requirements.",
    },

    {
      question:
        "Can you help integrate different business applications?",

      answer:
        "Technology integration solutions can support the connection of business applications, APIs, databases, and enterprise platforms. Integration requirements and technical feasibility are evaluated according to the existing technology environment.",
    },

    {
      question:
        "How much does a technology consulting engagement cost?",

      answer:
        "Consulting costs depend on project complexity, technical requirements, engagement duration, required expertise, and implementation scope. Contact our team to discuss a solution tailored to your requirements.",
    },

    {
      question:
        "How can we get started with TekRise?",

      answer:
        "Contact our team and share your business objectives, existing technology environment, current challenges, and expected outcomes. We can then discuss suitable consulting and technology engagement options.",
    },
  ],

  // ================= CTA =================

  cta: {
    title: "Let's Build Your Digital Future.",

    description:
      "Partner with TekRise to explore technology strategies, modern digital solutions, and innovation opportunities aligned with your business vision.",

    buttonText: "Discuss Your Technology Needs",
  },
},


"workforce-solutions": {
  // ================= HERO =================

  hero: {
    title: "Flexible Workforce.",

    highlight: "Stronger Business.",

    description:
      "Build adaptable, scalable, and capable teams through customized workforce solutions designed to support your evolving business requirements, operational priorities, and long-term growth.",
  },

  // ================= OVERVIEW =================

  overview: {
    title: "The Right Workforce.",

    highlight: "For Every Business Need.",

    paragraphs: [
      "In a constantly evolving business environment, organizations need workforce strategies that can adapt to changing market conditions, project requirements, and operational demands.",

      "At TekRise, our workforce solutions focus on helping businesses identify, plan, and access suitable professional resources aligned with their organizational objectives and workforce requirements.",

      "Whether your organization needs additional resources for a specific project, flexible staffing arrangements, dedicated teams, or long-term workforce expansion, our collaborative approach focuses on building solutions around your unique business needs.",
    ],

    image: workforceSolutionsImage,

    imageAlt:
      "Business professionals collaborating on workforce planning and resource management strategies",

    highlights: [
      "Strategic Workforce Planning",
      "Flexible Resource Engagement",
      "Scalable Team Solutions",
      "Business-Aligned Workforce Strategies",
    ],
  },

  // ================= KEY OFFERINGS =================

  offerings: [
    {
      icon: ClipboardList,

      title: "Strategic Workforce Planning",

      description:
        "Develop workforce strategies aligned with your business objectives, resource requirements, operational priorities, and future organizational growth plans.",
    },

    {
      icon: UsersRound,

      title: "Flexible Staffing Solutions",

      description:
        "Explore flexible staffing arrangements designed to accommodate changing workforce demands, temporary requirements, and evolving business conditions.",
    },

    {
      icon: Network,

      title: "Team Augmentation",

      description:
        "Extend your existing teams with additional skilled professionals to address capability gaps, support project requirements, and strengthen operational capacity.",
    },

    {
      icon: UserCheck,

      title: "Dedicated Resource Management",

      description:
        "Explore dedicated resource engagement models that support ongoing business activities, project continuity, and specialized operational requirements.",
    },

    {
      icon: BriefcaseBusiness,

      title: "Project-Based Workforce Solutions",

      description:
        "Access relevant professional resources based on specific project objectives, required capabilities, engagement duration, and delivery requirements.",
    },

    {
      icon: TrendingUp,

      title: "Scalable Workforce Solutions",

      description:
        "Develop adaptable workforce models that allow organizations to adjust their resource capacity according to business growth and changing operational needs.",
    },
  ],

  // ================= BUSINESS BENEFITS =================

  benefits: [
    {
      icon: RefreshCw,

      title: "Workforce Flexibility",

      description:
        "Adapt your workforce arrangements to changing project demands, business priorities, and operational requirements.",
    },

    {
      icon: TrendingUp,

      title: "Business Scalability",

      description:
        "Explore scalable resource engagement models that support business expansion and evolving organizational needs.",
    },

    {
      icon: Wallet,

      title: "Resource Optimization",

      description:
        "Align workforce investments and resource allocation with actual business requirements and operational priorities.",
    },

    {
      icon: Zap,

      title: "Operational Efficiency",

      description:
        "Address workforce capability gaps and support efficient business operations through appropriate resource planning and team alignment.",
    },
  ],

  // ================= INDUSTRIES =================

  industries: [
    "Information Technology",
    "Healthcare",
    "Banking & Finance",
    "Manufacturing",
    "Retail & E-Commerce",
    "Logistics & Supply Chain",
    "Professional Services",
    "Telecommunications",
  ],

  // ================= FAQs =================

  faqs: [
    {
      question:
        "What are workforce solutions?",

      answer:
        "Workforce solutions help organizations plan, access, and manage professional resources according to their operational requirements, project objectives, and long-term business goals. They can include flexible staffing, team augmentation, and workforce planning.",
    },

    {
      question:
        "How can workforce solutions benefit my business?",

      answer:
        "Workforce solutions can help businesses adapt to changing resource requirements, address capability gaps, optimize workforce allocation, and support operational efficiency without relying exclusively on permanent hiring.",
    },

    {
      question:
        "What workforce solutions does TekRise offer?",

      answer:
        "Our proposed workforce solutions include strategic workforce planning, flexible staffing, team augmentation, dedicated resource management, project-based workforce solutions, and scalable workforce models. Engagement options can be discussed based on your requirements.",
    },

    {
      question:
        "Can TekRise help scale our existing teams?",

      answer:
        "Team augmentation and scalable workforce solutions are designed to help organizations explore additional professional resources according to changing project requirements, workload, and business expansion needs.",
    },

    {
      question:
        "What is the difference between staffing and workforce solutions?",

      answer:
        "Staffing primarily focuses on identifying and recruiting professionals for specific roles, while workforce solutions take a broader approach that can include resource planning, workforce flexibility, team augmentation, and long-term workforce strategies.",
    },

    {
      question:
        "Do you support short-term and long-term workforce requirements?",

      answer:
        "Our workforce approach is designed to accommodate both project-based requirements and ongoing resource needs. Specific engagement models and durations can be discussed according to your business objectives.",
    },

    {
      question:
        "How much do workforce solutions cost?",

      answer:
        "Pricing depends on the required professional capabilities, workforce size, engagement duration, resource model, and overall scope of requirements. Contact our team to discuss a customized solution.",
    },

    {
      question:
        "How can we get started with TekRise?",

      answer:
        "Contact our team and share your workforce requirements, existing team structure, required capabilities, project objectives, and expected timelines. We can then discuss suitable workforce engagement options.",
    },
  ],

  // ================= CTA =================

  cta: {
    title: "Build a Workforce Ready for Tomorrow.",

    description:
      "Partner with TekRise to explore flexible, scalable, and business-aligned workforce solutions designed around your organization's evolving needs.",

    buttonText: "Discuss Your Workforce Needs",
  },
},
};
