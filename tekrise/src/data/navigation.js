export const navigation = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About Us",
    path: "/about",
  },
  {
    name: "Services",
    path: "/services",
    children: [
      {
        name: "Technology Consulting",
        path: "/services/technology-consulting",
      },
      {
        name: "IT Staffing",
        path: "/services/it-staffing",
      },
      {
        name: "Talent Acquisition",
        path: "/services/talent-acquisition",
      },
    ],
  },
  {
    name: "Industries",
    path: "/industries",
  },
  {
    name: "Careers",
    path: "/careers",
  },
  {
    name: "Contact Us",
    path: "/contact",
  },
];