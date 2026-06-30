import { ROUTES } from "@/lib/constants";
import { getAllServiceSlugs } from "@/content/services";
import { getAllProductSlugs } from "@/content/products";
import { title } from "process";

export function getSiteMapData() {
  const pages = [
    { title: "Home", href: ROUTES.home },
    { title: "About", href: ROUTES.about },
    { title: "Contact", href: ROUTES.contact },
    {title:"Engagement Models", href:ROUTES.engagementmodels},
    {title:"Privacy Policy",href:"privacy-policy"},
     {title:"Term & Conditions",href:"terms-conditions"},
  ];

  const services = getAllServiceSlugs();
  const products = getAllProductSlugs();

  return {
    pages,
    services,
    products,
  };
}