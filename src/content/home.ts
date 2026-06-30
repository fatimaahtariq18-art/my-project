import { siteConfig } from "@/config/site.config";
import {
  awards,
  clientLogos,
  certifications,
  industries,
  techPartners,
} from "./navigation";

import { services } from "./services";
import { techCategories, techStack } from "./tech-stack";
import { engagementModels } from "./enagement-models";
import { leadership } from "./leadership";
import { businessSegments } from "./business-segment";
import { testimonials } from "./testimonials";

export function getHomepageContent() {
  return {
    hero: {
      eyebrow: "Next-Gen Innovation",
      title:["Web Applications","Mobile Applications","Cloud Solutions","SaaS Platforms"],
      description: siteConfig.description,
      cta: {
        label: "Book a Consultation, it's free",
        href: "/contact",
      },
    },
    awards,
    clientLogos,
    services: services.slice(0, 6), // Show only top 6 services on homepage
    industries,
    engagementModels,
    techPartners,
    certifications,
    techCategories,
    leadership,
    techStack,
    businessSegments,
    testimonials,
    cta: {
      title: "Let's Work Together",
      description: "",
      buttonLabel: "Work With Us",
      buttonHref: "/contact",
    },
    
  };
}
