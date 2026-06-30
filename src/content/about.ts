import type { TeamMember,aboutitem,aboutvision,aboutFaqs } from "@/types";

export const teamMembers: TeamMember[] = [
  {
    name: "Leadership Team",
    role: "Executive",
    bio: "Technaz is led by experienced engineers and product leaders committed to delivering elite remote development teams and world-class software solutions.",
  },
];
export const bgimg="/images/about/picheader.avif";
export const items:aboutitem[]=[
    {
      title: "Our Impactful Mission",
      des: " At Qubitars, our mission is to develop reliable, scalable and secure software solutions with an emphasis on best industry practices, cutting-edge technologies and a thorough understanding of customers' unique business needs. We dedicate ourselves as a team to building enduring partnerships with clients based on transparency, integrity and mutual respect.",
      pic: "/images/about/img1.jpg",
    },
    {
      title: "Our Inspiring Vision",
      des: "Our vision is to create innovative technologies that help clients across different industries grow, adapt, and shape the future with confidence. We strive to be recognized as a trusted software development partner known for delivering high-quality, secure, reliable, and user-friendly software solutions that solve real business challenges.By using modern technologies and fostering a culture of creativity, innovation, collaboration, and continuous improvement, we aim to build smart IT solutions that create lasting value, improve efficiency, and support the long-term success of our clients worldwide.",
      pic: "/images/about/img2.jpg",
    },
  ];
  export const vision:aboutvision[]=[
    {
      title: "Transparency",
      des: " Open and honest communication builds trust with clients always.",
      pic: "/images/about/transparency.svg",
    },
    {
      title: "Integrity",
      des: "We uphold ethical practices and keep our promises, always.",
      pic: "/images/about/integrity.svg",
    },
     {
      title: "Direct Collaboration",
      des: "No account managers, no offshore handoffs. Work directly with the team building your product.",
      pic: "/images/about/collaboration.svg",
    },
     {
      title: "Proven Security",
      des: "Enterprise-grade security standards, compliance-focused development, and regular audits.",
      pic: "/images/about/security.svg",
    },
     {
      title: "Fast Delivery",
      des: "Agile methodology with regular demos and transparent progress tracking from day one.",
      pic: "/images/about/delivery.svg",
    },
     {
      title: "Long-Term Support",
      des: "Beyond launch, we stick around with proactive maintenance and continuous improvement.",
      pic: "/images/about/support.svg",
    },
  ];
  export const faqs:aboutFaqs[]=[
  {
    ques: "What services does Technaz offer?",
    ans:
      "Technaz specializes in custom software development, web applications, mobile apps, cloud solutions, UI/UX design, API integrations, and ongoing product maintenance. We build scalable digital products tailored to your business goals.",
  },
  {
    ques: "Who do you typically work with?",
    ans:
      "We partner with startups, growing businesses, and established enterprises across various industries. Whether you're launching a new product or modernizing an existing system, we adapt our approach to your needs.",
  },
  {
    ques: "Do you build custom software solutions?",
    ans:
      "Yes. Every solution we create is custom-built around your business requirements. We don't rely on one-size-fits-all templates, ensuring your software is flexible, scalable, and future-ready.",
  },
  {
    ques: "What technologies does Technaz use?",
    ans:
      "Our team works with modern technologies including React, Next.js, Node.js, TypeScript, Flutter, React Native, .NET, AWS, Azure, PostgreSQL, MongoDB, and other industry-leading tools.",
  },
  {
    ques: "How long does it take to complete a project?",
    ans:
      "Project timelines depend on the scope and complexity. Smaller projects can take a few weeks, while larger platforms may take several months. We provide clear milestones and regular progress updates throughout development.",
  },
  {
    ques: "How do you ensure the security of our application?",
    ans:
      "Security is built into every stage of development. We follow secure coding standards, perform regular testing, implement data encryption, and design solutions that align with industry best practices and compliance requirements.",
  },
  {
    ques: "What makes Technaz different from other software companies?",
    ans:
      "We believe in direct collaboration. You'll work closely with the engineers building your product—without account managers or offshore handoffs. Our transparent communication, technical expertise, and long-term partnership approach set us apart.",
  },
  {
    ques: "Do you provide support after the project is launched?",
    ans:
      "Absolutely. We offer ongoing maintenance, performance monitoring, feature enhancements, bug fixes, and technical support to ensure your software continues to grow with your business.",
  },
  {
    ques: "How does your development process work?",
    ans:
      "Our process begins with discovery and planning, followed by UI/UX design, agile development, quality assurance, deployment, and continuous support. Regular demos and feedback sessions keep you involved throughout the project.",
  },
  {
    ques: "Can Technaz help scale an existing product?",
    ans:
      "Yes. Whether you need new features, performance improvements, cloud migration, or architecture optimization, we help businesses scale their existing applications efficiently while maintaining reliability and security.",
  },
];