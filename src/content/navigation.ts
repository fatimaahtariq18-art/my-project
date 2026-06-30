import type { NavItem } from "@/types";
import { ROUTES } from "@/lib/constants";
import { LuFileCode2} from "react-icons/lu";
import {
  LuBuilding2,
  LuPhoneCall,
} from "react-icons/lu";
import {
  RiCodeBoxLine,
  RiTeamLine,
  RiDiscussLine,
} from "react-icons/ri";
import {
  LuScanSearch,
  LuClipboardCheck,
  LuShieldCheck,
  LuTruck,
} from "react-icons/lu";
import { FaUsersCog } from "react-icons/fa";
import {
  RiSmartphoneLine,
  RiShoppingBag3Line,
  RiBrushAiLine,
  RiCpuLine,
  RiCloudLine,
  RiToolsLine,
  RiCloudy2Line,
} from "react-icons/ri";
export const mainNavigation: NavItem[] = [
  {
    label: "Products",
    href: ROUTES.products,
    icon:LuFileCode2,
  children: [
  {
    label: "Vision Estimate",
    href: ROUTES.product("vision-estimate"),
    icon: LuScanSearch,
  },
  {
    label: "Assessment Pro",
    href: ROUTES.product("assessment-pro"),
    icon: LuClipboardCheck,
  },
  {
    label: "Insurance Management System",
    href: ROUTES.product("insurance-management-system"),
    icon: LuShieldCheck,
  },
  {
    label: "Fleet Management System",
    href: ROUTES.product("fleet-management-system"),
    icon: LuTruck,
  },
],
  },
  {
    label: "Services",
    href: ROUTES.services,
    icon:LuFileCode2,
children: [
  {
    label: "Web Development",
    href: ROUTES.service("web-development"),
    icon: RiCodeBoxLine,
  },
  {
    label: "Mobile App Development",
    href: ROUTES.service("mobile-app-development"),
    icon: RiSmartphoneLine,
  },
  {
    label: "SEO & E-Commerce",
    href: ROUTES.service("seo-e-commerce"),
    icon: RiShoppingBag3Line,
  },
  {
    label: "UI/UX Design",
    href: ROUTES.service("ui-ux-design"),
    icon: RiBrushAiLine,
  },
  {
    label: "Custom Software",
    href: ROUTES.service("custom-software"),
    icon: RiCpuLine,
  },
  {
    label: "SaaS Development",
    href: ROUTES.service("saas-development"),
    icon: RiCloudLine,
  },
  {
    label: "Maintenance & Support",
    href: ROUTES.service("maintenance-support"),
    icon: RiToolsLine,
  },
  {
    label: "DevOps & Cloud",
    href: ROUTES.service("devops-cloud"),
    icon: RiCloudy2Line,
  },
],
  },
  {
    label: "Company",
    href: ROUTES.about,
    icon:FaUsersCog,
   children: [
  {
    label: "About Us",
    href: ROUTES.about,
    icon: LuBuilding2,
  },
  {
    label: "Contact",
    href: ROUTES.contact,
    icon: LuPhoneCall,
  },
],
  },
  {
    label: "Engagement Models",
    href: ROUTES.engagementmodels,
    icon:FaUsersCog,
children: [
  {
    label: "Product Development",
    href: "/engagement-models#product-development",
    icon: RiCodeBoxLine,
  },
  {
    label: "Team Augmentation",
    href: "/engagement-models#team-augmentation",
    icon: RiTeamLine,
  },
  {
    label: "Consultation",
    href: "/engagement-models#consultation",
    icon: RiDiscussLine,
  },
],
  }]
export const footerNavigation = {
  company: [
    { label: "About Us", href: ROUTES.about },
    { label: "Contact", href: ROUTES.contact },
    { label: "Product", href: ROUTES.product },
  ],
  services:  [
  {
    label: "Web Development",
    href: ROUTES.service("web-development"),

  },
  {
    label: "Mobile App Development",
    href: ROUTES.service("mobile-app-development"),
  },
  {
    label: "SEO & E-Commerce",
    href: ROUTES.service("seo-e-commerce"),
  },
  {
    label: "UI/UX Design",
    href: ROUTES.service("ui-ux-design"),
  },
  {
    label: "Custom Software",
    href: ROUTES.service("custom-software"),

  },
  {
    label: "SaaS Development",
    href: ROUTES.service("saas-development"),
  },
  {
    label: "Maintenance & Support",
    href: ROUTES.service("maintenance-support"),
  },
  {
    label: "DevOps & Cloud",
    href: ROUTES.service("devops-cloud"),
  },
],
  industries: [
   {
    label: "Vision Estimate",
    href: ROUTES.product("vision-estimate"),
  },
  {
    label: "Assessment Pro",
    href: ROUTES.product("assessment-pro"),
    },
  {
    label: "Insurance Management System",
    href: ROUTES.product("insurance-management-system"),
  },
  {
    label: "Fleet Management System",
    href: ROUTES.product("fleet-management-system"),
  },
  ],
} as const;

export const awards = [
  {num:100,award:"+Projects Shipped",},
  {num:20, award:"+Happy Clients"},
  {num:5 ,award:"+Years Building"},
];

export const clientLogos = [
 {logo:"/images/clientlogos/thebrc.webp" , client:"BRISBANE RIDESHARE Club", href:"https://www.thebrc.com.au/"},
 { logo:"/images/clientlogos/fcrc.webp",client:"FIRST CHOICE RIDESHARE",href:"https://fcrc.au/"},
 { logo:"/images/clientlogos/ersclub.webp",client:"ELITE RIDESHARE INSURANCE",href:"https://ersclub.com.au/"},
  {logo:"/images/clientlogos/ptrsclub.webp",client:"PTRS CLUB INC",href:"https://ptrsclub.com.au/"},
  {logo:"/images/clientlogos/prestigerideshareclub.webp",client:"PEESTIGE RIDESHARE CLUB",href:"https://prestigerideshareclub.com.au/"},
];

export const techPartners = [
  "/images/technologies/docker.png",
  "/images/technologies/swift.png",
  "/images/technologies/shopify.png",
  "/images/technologies/github.png",
  "/images/technologies/kubernetes.png",
  "/images/technologies/microsoft.png",
  "/images/technologies/ongodb.png",
  "/images/technologies/matplotlib.png",
  "/images/technologies/versel.png",
  "/images/technologies/firebase.jpg",
  "/images/technologies/oracle.png",
  "/images/technologies/quarkus.png",
  "/images/technologies/surbase.png",
  "/images/technologies/vite.png",
];

export const certifications = [
  "Clutch",
  "Trustpilot",
  "ISO 27001",
  "AWS Partner",
  "DesignFirms",
];

export const industries = [
  "Real Estate",
  "Travel & Hospitality",
  "Oil, Gas & Energy",
  "Banking & Fintech",
  "Healthcare",
  "Edtech",
  "Startups",
];
