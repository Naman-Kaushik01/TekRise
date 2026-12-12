
import { services } from "./services";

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

    children: services.map((service) => ({
      name: service.title,
      path: service.path,
      icon: service.icon,
      description: service.shortDescription,
    })),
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
