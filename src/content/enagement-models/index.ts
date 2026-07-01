import type { EngagementModel, Customerneeds,engagementFaqs } from "@/types";
import type { Gallery } from "@/types/content";

export const engagementModels: EngagementModel[] = [
  {
    slug: "product-development",
    title: "Product Development",
    icon:"/images/products/product.svg",
    subtitle: "End-to-end execution, built for scale",
    shortdes:"We collaborate closely with your team to turn ideas into high-impact digital products.",
    description:
      "We collaborate closely with your team to turn ideas into high-impact digital products. From early discovery to continuous improvement, this model ensures speed, quality, and alignment with your business goals.",
    includes: [
      "Product discovery, research, and requirement validation",
      "UX/UI design focused on usability and conversion",
      "Scalable architecture and production-ready development",
      "Continuous testing, optimization, and iteration",
    ],
    bestSuitedFor: [
      "Startups building MVPs or new platforms",
      "Businesses launching new digital products",
      "Companies modernizing or scaling existing solutions",
    ],
  },
  {
    slug: "team-augmentation",
    title: "Team Augmentation",
     icon:"/images/products/team.svg",
     shortdes:"Scale your capabilities with vetted experts who integrate directly into your workflows.",
    subtitle: "Extend your team. Accelerate delivery.",
    description:
      "Scale your capabilities with vetted experts who integrate directly into your workflows. You retain full control while gaining speed, flexibility, and specialized expertise.",
    includes: [
      "Skilled professionals across design, engineering, QA, and DevOps",
      "Flexible engagement (short-term, long-term, or project-based)",
      "Seamless integration with your tools, processes, and culture",
      "Direct communication and transparent collaboration",
    ],
    bestSuitedFor: [
      "Teams needing rapid scale without permanent hires",
      "Projects with fluctuating workload or tight timelines",
      "Companies seeking niche skills or additional delivery power",
    ],
  },
  {
    slug: "consultation",
    title: "Consultation",
     icon:"/images/products/consultant.svg",
    subtitle: "Clarity before commitment",
    shortdes:"Our consultation engagement helps you make informed decisions before investing in execution.",
    description:
      "Our consulting services help you make informed decisions before you invest in development. We assess your current state and build a clear roadmap to hit your goals.",
    includes: [
      "Business and technical assessments",
      "Opportunity and feasibility analysis",
      "Technology and architecture recommendations",
      "Risk evaluation and implementation roadmap",
    ],
    bestSuitedFor: [
      "Organizations planning digital transformation",
      "Teams exploring new technologies or automation",
      "Decision-makers seeking strategic direction and validation",
    ],
  },
];
export const bgimg="/images/slider/model.avif";

export const customerneeds:Customerneeds []=[
  {
    icon:"/images/engagement/high-quality.svg",
    title: "High Quality",
description:"Our software development engagement models guarantee quality at every stage, delivering reliable, bug-free software on time.",
  },
   {
     icon:"/images/engagement/fast-delivery.svg",
    title: "Fast Delivery",
description:"We use agile software development frameworks to build and deploy your software quickly, keeping your business moving forward without sacrificing quality.",
  },
   {
     icon:"/images/engagement/cost-efficiency.svg",
    title: "Cost Efficiency",
description:"We optimize software development costs by accurately aligning resources to your needs. Effective resource planning reduces overhead and provides maximum benefit.",
  },
   {
     icon:"/images/engagement/flexible-resource-allocation.svg",
    title: "Flexible Resource Allocation",
description:"Scale your dedicated development team up or down based on project needs. Reliable delivery and less rework help improve overall project returns.",
  },
   {
   icon:"/images/engagement/future-proofing.svg",
    title: "Future Proofing",
description:"Technology moves fast, and so do we. We build scalable software architecture solutions that leave room for your business to pivot and grow in the future.",
  },
   {
     icon:"/images/engagement/growth-first-partnership.svg",
    title: "Growth-First Partnership",
description:"Beyond immediate delivery, our engagement models are structured to support continuous improvement, innovation, and sustained collaboration as your business grows.",
  },
];
export const pic=[
  "/images/engagement/pic1.avif","/images/engagement/pic2.avif","/images/engagement/pic3.avif","/images/engagement/pic4.avif",];

export const gallery:Gallery[] = [
  {
    num:"01",
    title: "Milestone-Driven Execution",
    description:
      "Our engagement models are structured around clearly defined milestones, enabling predictable delivery, measurable progress, and alignment with your business goals at every stage.",
    image: "/images/engagement/img1.jpg",
  },
  {
    num: "02",
    title: "Transparent Collaboration",
    description:
      "We embed open and consistent communication into our engagement models, ensuring full visibility, faster decisions, and continuous alignment throughout the project lifecycle.",
    image: "/images/engagement/img22.jpg",
  },
  {
    num: "03",
    title: "Dedicated Engagement Management",
    description:
      "Each engagement model includes a dedicated manager who oversees planning, coordination, and execution—ensuring smooth workflows and accountability from start to finish.",
    image: "/images/engagement/img3.jpg",
  },
  {
    num: "04",
    title: "On-Demand Scalability",
    description:
      "Our flexible engagement models allow you to scale resources, skills, or features at any point, adapting seamlessly to evolving project needs.",
    image: "/images/engagement/img44.jpg",
  },
  {
    num: "05",
    title: "Flexible Engagement Structure",
    description:
      "Choose from engagement models designed to fit your timeline, budget, and scope—whether fixed, dedicated, or hybrid—without operational friction.",
    image: "/images/engagement/img5.jpg",
  },
  {
    num: "06",
    title: "Outcome Focused Delivery",
    description:
      "Every engagement model is built around defined outcomes, ensuring efforts remain aligned with business value, performance goals, and long-term growth.",
    image: "/images/engagement/img6.jpg",
  },
];
export const engamentfaqs:engagementFaqs[] = [
  {
    ques: "Why are engagement models important in software development projects?",
    ans:
      "Engagement models define how your team collaborates with ours, ensuring clear communication, efficient resource allocation, predictable timelines, and cost control. Choosing the right model helps deliver high-quality software while aligning development with your business objectives.",
  },
  {
    ques: "Which project management methodologies does Technaz use?",
    ans:
      "Technaz primarily follows Agile methodologies, including Scrum and Kanban, allowing us to deliver software in iterative sprints with continuous feedback, transparency, and flexibility. We can also adapt to your preferred workflow when required.",
  },
  {
    ques: "Can we start with a small pilot project before committing long-term?",
    ans:
      "Absolutely. We encourage pilot projects so you can evaluate our technical expertise, communication, and delivery process before scaling to a larger engagement. This minimizes risk while building trust.",
  },
  {
    ques: "How quickly can we expect to see results or ROI?",
    ans:
      "The timeline depends on your project's scope, but our agile development approach enables rapid delivery of functional milestones. This allows businesses to validate ideas, gather user feedback, and begin realizing value much earlier.",
  },
  {
    ques: "Can we scale our development team as project requirements change?",
    ans:
      "Yes. Our engagement models are designed for flexibility. You can quickly add or reduce developers, designers, QA engineers, or project managers based on changing priorities without disrupting project momentum.",
  },
  {
    ques: "How does Technaz ensure software quality?",
    ans:
      "Quality is integrated throughout our development lifecycle. We perform code reviews, automated and manual testing, continuous integration, performance optimization, and rigorous quality assurance to deliver secure, reliable, and maintainable software.",
  },
  {
    ques: "How do your engagement models help reduce development costs?",
    ans:
      "We optimize costs by allocating the right resources at the right time, reducing unnecessary overhead, minimizing rework through agile planning, and maintaining efficient development processes without compromising quality.",
  },
  {
    ques: "Will outsourcing software development limit our innovation?",
    ans:
      "Not at all. At Technaz, we work as an extension of your in-house team. We contribute technical expertise, strategic insights, and modern technologies while ensuring your vision, goals, and innovation remain at the center of the project.",
  },
  {
    ques: "Which engagement model is best for my business?",
    ans:
      "The ideal engagement model depends on your project scope, budget, timeline, and level of involvement. Whether you need a dedicated development team, staff augmentation, or project-based delivery, Technaz helps you choose the model that best fits your business goals.",
  },
  {
    ques: "How much does it cost to hire a developer from Technaz?",
    ans:
      "The cost varies based on the developer's expertise, technology stack, project complexity, and engagement model. Contact our team for a customized quote tailored to your business requirements and project objectives.",
  },
];
export const steps= [
  {
    title: "Discovery & Agreement",
    description:
      "We understand needs, finalize requirements, and align on project terms.",
    icon: "/images/engagement/DISCOVERY & AGREEMENT.svg",
  },
  {
    title: "Strategy & Preparation",
    description:
      "We map out the project plan and assemble the right team to execute it.",
    icon: "/images/engagement/Strategy & Preparation.svg",
  },
  {
    title: "Development & Building",
    description:
      "We build your solution using best practices and cutting-edge technology.",
    icon: "/images/engagement/Development & Building.svg",
  },
  {
    title: "Testing & Deployment",
    description:
      "We rigorously test for quality and seamlessly integrate into your environment.",
    icon: "/images/engagement/Testing & Deployment.svg",
  },
  {
    title: "Launch & Support",
    description:
      "We go live and provide ongoing maintenance to keep everything running smoothly.",
    icon: "/images/engagement/Launch & Support.svg",
  },
];

export const benefits = [
  {
    icon: "/images/engagement/consistent-quality-assurance.svg",
    title: "Consistent Quality Assurance",
    description:
      "Quality is maintained through defined processes, reviews, and testing at every stage, ensuring dependable outcomes and reduced operational risk.",
  },
  {
    icon: "/images/engagement/faster-time -to-market.svg",
    title: "Faster Time to Market",
    description:
      "We streamline development workflows and optimise delivery cycles to help you launch faster while maintaining quality.",
  },
  {
    icon: "/images/engagement/flexible-resource-allocation.svg",
    title: "Future-Ready Solutions",
    description:
      "Our systems are designed to evolve with your business through scalable architecture, integrations, and continuous improvements.",
  },
];
