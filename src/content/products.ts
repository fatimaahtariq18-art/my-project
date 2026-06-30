import type { Product,processSteps,Features } from "@/types/content";

export const products: Product[]=[
    {
      id:1,
   slug: "vision-estimate",
    title: "Vision Estimate",
    img:"/images/products/vision.jpg",
    description:"A professional SaaS application for vehicle damage assessment and insurance repair estimation. Assessors upload vehicle damage photos for AI-powered analysis, generate itemized estimates with real-time Australian pricing (APG, eBay, Repco), and export professional PDF reports with shop branding.",
    features: [
    "AI-powered damage assessment from photos",
    "Itemized estimates with labor & parts breakdown",
    "Real-time Australian pricing integration",
    "Owner & vehicle details capture (Rego, VIN, Make, Model)",
    "Professional PDF report generation with shop branding",
    "Panel shop management & contact details",
    "Estimate history, analytics & trend reporting",
    "Freemium trial with Pro subscription ($79/month)"],
    question : [
  {
    ques: "How does the AI vehicle damage assessment work?",
    ans:
      "Users upload vehicle damage photos, and the AI analyzes the images to detect damaged parts, estimate severity, and generate a structured repair assessment automatically."
  },
  {
    ques: "Can the system generate itemized repair estimates?",
    ans:
      "Yes, the platform creates detailed itemized estimates including parts, labor costs, and repair breakdowns based on AI detection and real-time pricing data."
  },
  {
    ques: "Where does the pricing data come from?",
    ans:
      "The system integrates real-time Australian market pricing from sources such as APG, eBay, and Repco to ensure accurate and up-to-date repair costs."
  },
  {
    ques: "Can I include vehicle details in the report?",
    ans:
      "Yes, you can capture and store full vehicle details including Rego, VIN, make, model, and year for complete insurance-grade documentation."
  },
  {
    ques: "Does the platform generate professional PDF reports?",
    ans:
      "Yes, it generates branded, professional PDF reports that include damage analysis, itemized estimates, and shop branding for client delivery."
  },
  {
    ques: "Is this suitable for panel shops and repair businesses?",
    ans:
      "Absolutely. The system is designed for panel shops and repair businesses to streamline assessments, manage estimates, and improve customer communication."
  },
  {
    ques: "Can I track previous estimates and reports?",
    ans:
      "Yes, all estimates are stored in history, allowing users to review past assessments, compare trends, and analyze repair patterns over time."
  },
  {
    ques: "Does the platform support multi-location businesses?",
    ans:
      "Yes, it supports multi-location panel shop operations with centralized access to estimates, reports, and analytics."
  },
  {
    ques: "Is there a free trial available?",
    ans:
      "Yes, the platform offers a freemium trial so users can test core features before upgrading to the Pro plan."
  },
  {
    ques: "What is included in the Pro subscription?",
    ans:
      "The Pro plan ($79/month) includes full AI damage analysis, unlimited estimates, PDF generation, pricing integration, analytics, and branding features."
  }
],
     parts: [
  {
    icon:"/images/products/competitive.svg",
    title: "AI Damage Analysis",
    description:
      "Automatically detect and analyze vehicle damage from uploaded images using AI.",
  },
  {
    icon:"/images/products/data.svg",
    title: "Smart Repair Estimates",
    description:
      "Generate accurate itemized repair costs including parts and labor breakdown.",
  },
  {
    icon:"/images/products/Customer.svg",
    title: "Live Pricing Integration",
    description:
      "Fetch real-time pricing from APG, eBay, and Repco for precise estimates.",
  },
  {
    icon:"/images/products/Operational.svg",
    title: "Professional Report Export",
    description:
      "Create branded PDF reports ready for clients, insurers, and panel shops.",
  },
]
},
    
    {
       id:2,
   slug: "assessment-pro",
    title: "Assessment Pro",
    img:"/images/products/assessment.jpg",
    description:"A professional vehicle damage assessment platform for insurance claim processing. Manage assessors and panel shops, document vehicle damage with detailed specs and photos, compare quoted vs assessed repair costs, and automatically generate formal PDF assessment reports.",
    features: [
      "Assessor & panel shop management",
       "Detailed vehicle damage documentation",
       "Vehicle specs capture (make, model, VIN, registration)",
       "Damage area photos & visual documentation",
       "Repair estimates (quoted vs assessed values)",
       "Automatic PDF assessment report generation",
       "Dashboard metrics & assessment tracking"],
       question : [
  {
    ques: "What does this vehicle damage assessment platform do?",
    ans:
      "It is a professional system for insurance claim processing that helps assessors document vehicle damage, manage repair estimates, and generate formal assessment reports."
  },
  {
    ques: "How does the platform help in insurance claim processing?",
    ans:
      "It streamlines claim workflows by allowing assessors to document damage, compare quoted vs assessed repair costs, and generate structured reports for insurers."
  },
  {
    ques: "Can I manage assessors and panel shops in the system?",
    ans:
      "Yes, the platform includes assessor and panel shop management features, enabling organized assignment, tracking, and communication between stakeholders."
  },
  {
    ques: "What kind of vehicle information can be recorded?",
    ans:
      "You can capture detailed vehicle specifications such as make, model, VIN, registration number, and other essential claim-related data."
  },
  {
    ques: "How is vehicle damage documented?",
    ans:
      "Damage is documented through structured inputs and visual photo uploads, allowing assessors to clearly record affected areas and severity."
  },
  {
    ques: "Can I compare repair quotes with assessed values?",
    ans:
      "Yes, the system allows side-by-side comparison of quoted repair costs versus assessor-approved values to ensure transparency and accuracy."
  },
  {
    ques: "Does the platform support photo-based damage evidence?",
    ans:
      "Yes, users can upload and organize multiple images of vehicle damage to support assessments and insurance claims."
  },
  {
    ques: "Are PDF assessment reports generated automatically?",
    ans:
      "Yes, the system automatically generates professional PDF reports that include damage details, estimates, and structured assessment summaries."
  },
  {
    ques: "Can I track assessments and performance metrics?",
    ans:
      "Yes, the dashboard provides analytics and tracking tools to monitor assessments, repair trends, and operational performance."
  },
  {
    ques: "Who is this platform designed for?",
    ans:
      "It is designed for insurance assessors, panel shops, and automotive businesses involved in vehicle damage evaluation and claims processing."
  }
],
       parts:[
     {
      icon:"/images/products/competitive.svg",
    title: "Assessor & Panel Management",
    description:
      "Manage assessors and panel shops efficiently within a centralized insurance workflow system.",
  },
  {

  icon:"/images/products/Customer.svg",
    title: "Vehicle Damage Documentation",
    description:
      "Capture detailed vehicle damage information with structured photos and inspection notes.",
  },
  {
         icon:"/images/products/data.svg", 
    title: "Vehicle Specifications Capture",
    description:
      "Record complete vehicle details including make, model, VIN, and registration information.",
  },
  {
      icon:"/images/products/Operational.svg",
    title: "Automated PDF Assessment Reports",
    description:
      "Generate professional insurance-ready PDF reports comparing quoted and assessed repair costs.",
  },
       ]
    },
     {
       id:3,
   slug: "insurance-management-system",
    title: "Insurance Management System",
    img:"/images/products/insurance.jpg",
    description:"A comprehensive insurance management platform built specifically for auto insurance companies. Handle the full policy lifecycle — from quoting and underwriting to claims, renewals, and regulatory compliance — all in one powerful system.",
    features: [
      "Auto policy quoting & underwriting",
       "Policy issuance & endorsements",
       "Claims lodgement & processing",
      "Renewal management & automation",
       "Broker & agent portal",
       "Compliance & regulatory reporting"],
       question : [
  {
    ques: "What is this insurance management platform designed for?",
    ans:
      "It is a comprehensive system built for auto insurance companies to manage the full policy lifecycle, including quoting, underwriting, claims, renewals, and compliance."
  },
  {
    ques: "Can the platform handle insurance policy quoting and underwriting?",
    ans:
      "Yes, it includes built-in tools for auto policy quoting and underwriting to help insurers evaluate risk and generate accurate policy offers."
  },
  {
    ques: "Does the system support policy issuance and updates?",
    ans:
      "Yes, it supports complete policy issuance along with endorsements, allowing insurers to update or modify policy terms when required."
  },
  {
    ques: "How are insurance claims managed in the platform?",
    ans:
      "The system provides end-to-end claims lodgement and processing, enabling insurers to register, track, and resolve claims efficiently."
  },
  {
    ques: "Is renewal management automated?",
    ans:
      "Yes, the platform includes renewal management and automation features to help insurers retain customers and reduce policy lapses."
  },
  {
    ques: "Does it support brokers and agents?",
    ans:
      "Yes, it includes a dedicated broker and agent portal for managing policies, submissions, and communication with insurance providers."
  },
  {
    ques: "How does the system handle compliance and regulations?",
    ans:
      "It includes compliance and regulatory reporting tools to ensure insurance operations meet industry standards and legal requirements."
  },
  {
    ques: "Can this platform manage the entire policy lifecycle?",
    ans:
      "Yes, it covers the complete lifecycle from initial quoting and underwriting to claims processing, renewals, and compliance reporting."
  },
  {
    ques: "Is this system suitable for large insurance companies?",
    ans:
      "Yes, it is designed to scale for both mid-sized and large insurance providers with complex policy and claims operations."
  },
  {
    ques: "Does the platform improve operational efficiency?",
    ans:
      "Yes, by centralizing all insurance workflows into one system, it reduces manual work, improves accuracy, and speeds up processing times."
  }
],
       parts:[
          {
    
     icon:"/images/products/competitive.svg",
    title: "Policy Quoting & Underwriting",
    description:
      "Handle auto insurance policy creation with smart quoting and underwriting workflows.",
  },
  {
   icon:"/images/products/Customer.svg", 
    title: "Policy Issuance & Endorsements",
    description:
      "Issue policies and manage endorsements with a fully digital insurance processing system.",
  },
  {
    icon:"/images/products/data.svg",
    title: "Claims Processing System",
    description:
      "Manage claims lodgement, tracking, and approval in a streamlined digital workflow.",
  },
  {
     icon:"/images/products/Operational.svg", 
    title: "Renewals & Compliance Management",
    description:
      "Automate policy renewals while ensuring full regulatory compliance and reporting.",
  },
       ]
    },
     {
       id:4,
   slug: "fleet-management-system",
    title: "Fleet-management-system",
    img:"/images/products/fleet.jpg",
    description:"A purpose-built rental management platform designed specifically for car rental companies. Manage your entire fleet lifecycle — from vehicle availability and bookings to customer management, returns, and billing — all from one centralised system.",
    features: [
      "Vehicle availability & booking management",
       "Customer & contract management",
       "Real-time fleet status tracking",
       "Rental billing & invoicing",
       "Maintenance scheduling & alerts",
       "Damage reporting & incident management"],
        question : [
  {
    ques: "What is this car rental management platform used for?",
    ans:
      "It is a purpose-built system for car rental companies to manage the entire fleet lifecycle, including bookings, availability, customer management, returns, and billing."
  },
  {
    ques: "How does the platform manage vehicle availability?",
    ans:
      "The system provides real-time vehicle availability tracking, ensuring accurate booking management and preventing scheduling conflicts."
  },
  {
    ques: "Can I manage customer information and rental contracts?",
    ans:
      "Yes, it includes customer and contract management tools to store customer details, rental agreements, and booking history in one place."
  },
  {
    ques: "Does the system support real-time fleet tracking?",
    ans:
      "Yes, it offers real-time fleet status tracking so rental companies can monitor vehicle location, availability, and usage status."
  },
  {
    ques: "How is billing handled in the platform?",
    ans:
      "The platform includes automated rental billing and invoicing features to generate accurate charges based on rental duration and usage."
  },
  {
    ques: "Can I schedule vehicle maintenance?",
    ans:
      "Yes, maintenance scheduling and alerts are included to help keep the fleet in optimal condition and reduce unexpected breakdowns."
  },
  {
    ques: "Does the platform support damage reporting?",
    ans:
      "Yes, it includes damage reporting and incident management tools to document vehicle issues and track repair workflows."
  },
  {
    ques: "Is this suitable for large rental fleets?",
    ans:
      "Yes, the system is designed to scale and manage small to large rental fleets efficiently with centralized control."
  },
  {
    ques: "Can I track booking history and customer activity?",
    ans:
      "Yes, the system maintains a complete history of bookings, rentals, and customer interactions for better operational insights."
  },
  {
    ques: "What are the main benefits of using this platform?",
    ans:
      "It improves efficiency by centralizing bookings, fleet tracking, billing, and maintenance into one system, reducing manual work and errors."
  }
],
       parts:[
          {
    icon:"/images/products/competitive.svg", 
    title: "Vehicle Booking Management",
    description:
      "Manage real-time vehicle availability, bookings, and reservations across the entire fleet.",
  },
  {
     icon:"/images/products/Customer.svg",
    title: "Customer & Contract Management",
    description:
      "Handle customer profiles, rental contracts, and agreements in one centralized system.",
  },
  {
    icon:"/images/products/data.svg", 
    title: "Fleet Tracking & Status",
    description:
      "Monitor real-time fleet status including active rentals, returns, and vehicle availability.",
  },
  {
     icon:"/images/products/Operational.svg", 
    title: "Billing & Maintenance System",
    description:
      "Automate rental invoicing, payments, maintenance scheduling, and service alerts.",
  },
       ]
    },
    ]
    
    export function getProductBySlug(slug: string): Product | undefined {
      return products.find((product) => product.slug === slug);
    }
    
    export function getAllProductSlugs(): string[] {
      return products.map((product) => product.slug);
    }
       export const processsteps: processSteps[]= [
      {
        step: 1,
        title: "Discovery & Planning",
        icon:"/images/products/discovery.svg",
        points: [
          "Understand goals, challenges and needs",
          "Define project scope and metrics",
          "Align all stakeholders",
          "Map technical requirements and risks",
        ],},
      {
        step: 2,
        title: "Strategize & Design",
          icon:"/images/products/strategize.svg",
        points: [
          "Sketch simple UI/UX concepts",
          "Create interactive prototypes",
          "Gather real user feedback",
          "Iterate until the experience is solid",
        ],},
      {
        step: 3,
        title: "Build & Integrate",
         icon:"/images/products/build.svg",
        points: [
          "Develop secure scalable Custom software",
         "Integrate with your existing systems",
          "Ensure high performance and reliability",
          "Prepare zero-downtime deployment plan",
        ],},
      {
        step: 4,
        title: "Monitor & Improve",
         icon:"/images/products/monitor.svg",
        points: [
            "Track real-time performance metrics",
            "Analyze user data to learn what works",
           "Optimize the software and workflows",
           "Ongoing support and continuous updates",
        ],},
    ];

    export const features:Features[] = [
  {
    icon: "/images/products/compliance-first mindset.svg",
    title: "Compliance-first mindset",
  },
  {
    icon: "/images/products/built-in ai.svg",
    title: "Built-in AI, not bolted on",
  },
  {
    icon: "/images/products/Rapid-user.svg",
    title: "Rapid User-Driven Iterations",
  },
  {
    icon: "/images/products/privacy-first.svg",
    title: "Privacy-First Data Infrastructure",
  }];
    