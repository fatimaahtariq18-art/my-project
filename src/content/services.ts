import type { Service, item } from "@/types";

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    vid:"/images/slider/video7.mp4",
    steps: [
  {
    number: "01",
    title: "Discovery",
    description:
      "We understand your business goals, workflows, and technical requirements to define a clear project direction."
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We create a structured roadmap with milestones, architecture decisions, and resource planning for scalable execution."
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "We design a scalable, cloud-native system architecture optimized for performance, security, and long-term growth."
  },
  {
    number: "04",
    title: "Prototyping",
    description:
      "We build interactive UI/UX prototypes to validate user flows, usability, and overall product experience."
  },
  {
    number: "05",
    title: "Development",
    description:
      "We develop high-performance web applications using modern frameworks with an agile, iterative approach."
  },
  {
    number: "06",
    title: "Launch",
    description:
      "We deploy your application with full monitoring, optimization, and ongoing support for reliability and scale."
  }
],
    tech:[{icon:"/images/icons/react.png",name:"React"},{icon:"/images/icons/nodejs.png",name:"Node.js"},{icon:"/images/icons/nextjs.png",name:"Next.js"},{icon:"/images/icons/typescript.jpg",name:"TypeScript"},{icon:"/images/icons/tailwindcss.png",name:"Tailwind CSS"},{icon:"/images/icons/postgresql.png",name:"PostgreSQL"},{icon:"/images/icons/redis.png",name:"Redis"},{icon:"/images/icons/aws.png",name:"AWS"}],
  question:[
    {ques:"What kinds of web applications does technaz specialize in building?",ans:"We build SaaS platforms, portals, dashboards, marketplaces, and custom business web applications tailored to your goals."},
    {ques:"How does Technaz ensure web apps perform well under high user traffic?",ans:"We build on scalable infrastructure managed by our DevOps team ensuring your web app handles peak traffic without performance issues."},
    {ques:"Can you integrate AI features into our web application?",ans:"Absolutely. Our AI & ML Development team embeds intelligent features like recommendations, chatbots, and automation directly into your web app."},
    {ques:"How does Technaz handle web app security and data protection?",ans:"We follow OWASP security standards and run full security audits through secure development practices, testing, and infrastructure monitoring before launch."}, 
    {ques:"Do you offer ongoing maintenance after our web app goes live?",ans:"Yes. We provide post-launch support with DevOps monitoring and Quality Assurance to keep your web app stable and up to date."}, 
    {ques:"Can you develop web applications with mobile compatibility?",ans:" We build responsive web apps and coordinate with our Mobile App Development team for a consistent cross-platform experience."}, 
    {ques:"How long does it take to build and launch a web application?",ans:"Most web apps launch in eight to twenty weeks depending on project scope, complexity, and feature requirements."}, 
    {ques:"What frontend and backend technologies does Technaz use for web apps?",ans:"We use React, Next.js, Node.js, and Python backed by DevOps-managed cloud infrastructure on AWS and GCP."}, 
    {ques:"Can Technaz rebuild an outdated web application into a modern platform?",ans:"Yes. We audit and rebuild legacy web apps using modern architecture with UI/UX Design and Custom Software Development"}, 
    {ques:"Can you build a web application from an idea without an existing design?",ans:"Absolutely. We start from scratch with UI/UX Design and Product Design before moving into full web app development."}, 
  ],
    shortDescription:
      "Scalable, high-performance web applications built with modern frameworks and cloud-native backends.",
    description:
      "We build scalable, high-performance web applications that are engineered for speed, security, and long-term growth. From dynamic single-page apps to complex enterprise platforms, we deliver solutions that work flawlessly across every device and browser.",
    features: [
      "Custom web application development tailored precisely to your business workflows and goals",
      "Fully responsive design ensuring seamless performance across desktop, tablet, and mobile devices",
      "Progressive Web Apps (PWA) enabling offline access, push notifications, and app-like experiences",
      "RESTful and GraphQL API development with secure third-party service integrations",
      "Database architecture and optimisation for fast queries and reliable data management",
      "End-to-end performance optimisation including lazy loading, caching, and CDN configuration",
      "Rigorous security implementation covering authentication, authorisation, and vulnerability protection",
      "Post-launch monitoring, maintenance, and iterative feature development to keep you ahead"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    vid:"/images/slider/video8.mp4",
     tech: [{ name: "React Native", icon: "/images/icons/reactnative.png" }, { name: "Swift", icon: "/images/icons/swift.png" }, { name: "Kotlin", icon: "/images/icons/kotlin.png" }, { name: "Flutter", icon: "/images/icons/flutter.png" }, { name: "AWS", icon: "/images/icons/aws.png" }, { name: "Firebase", icon: "/images/icons/firebase.png" },  { name: "Fastlane", icon: "/images/icons/fastlane.png" }],
  question:[
    {ques:"Does Technaz build native iOS and Android apps or cross-platform apps?",ans:"Yes. We integrate Stripe, PayPal, and local payment gateways to ensure secure and seamless transaction experiences."},
    {ques:"Can Technaz add AI capabilities to our mobile application?",ans:"Yes. Our AI & ML Development team integrates features like personalization, voice recognition, and intelligent automation directly into your mobile app."},
    {ques:"Can you build both a web app and mobile app for the same product?",ans:"Yes. We integrate Stripe, PayPal, and local payment gateways to ensure secure and seamless transaction experiences."},
    {ques:"Can Technaz integrate payment gateways into our mobile application?",ans:"Yes. We integrate Stripe, PayPal, and local payment gateways to ensure secure and seamless transaction experiences."},
    {ques:"Do you provide app store submission support for iOS and Android?",ans:"Yes. We handle full App Store and Google Play submission and pair it with Quality Assurance testing to meet all platform guidelines"}, 
    {ques:"How does Technaz ensure our mobile app delivers a great user experience?",ans:"We start every mobile app with UI/UX Design and Product Design to ensure the experience is intuitive before development begins."}, 
    {ques:"How long does it take to build and launch a mobile application?",ans:"Most mobile apps launch in ten to twenty weeks depending on project complexity, features, and platform requirements."}, 
    {ques:"How do you test mobile apps across different devices and OS versions?",ans:"Our Quality Assurance team tests on real devices across iOS and Android versions before any release to the app stores."}, 
    {ques:"How does Technaz handle mobile app performance optimization?",ans:"We optimize load times, memory, and battery usage and rely on DevOps pipelines for continuous performance monitoring post-launch."}, 
    {ques:"Can Technaz maintain and update our mobile app after it launches?",ans:"Absolutely. We provide maintenance, updates, monitoring, optimization, and technical support to keep your mobile app secure, stable, and scalable."}, 
  ],
    shortDescription:
      "Stunning iOS and Android apps with native performance and intuitive UX that users love.",
    description:
      "We craft high-quality iOS and Android applications that combine stunning design with native performance. Whether you need a cross-platform solution or a fully native app, we deliver polished, user-friendly experiences that keep customers coming back.",
    features: [
      "Native iOS (Swift) and Android (Kotlin) development for maximum performance and platform integration",
      "Cross-platform development using React Native and Flutter to reduce time-to-market",
      "Intuitive, research-driven UI/UX design specifically optimised for mobile interaction patterns",
      "Real-time features including live chat, notifications, and data synchronisation",
      "Secure user authentication with biometric login, OAuth, and two-factor authentication",
      "Offline-first architecture ensuring your app works without an internet connection",
      "Full App Store (iOS) and Google Play (Android) submission, review management, and deployment",
      "Ongoing app updates, performance monitoring, and crash reporting post-launch"
    ],
steps: [
  {
    number: "01",
    title: "Discovery",
    description:
      "We analyze your mobile app idea, target users, and platform requirements to define a clear product vision."
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We structure the app roadmap, feature set, and tech approach for iOS, Android, or cross-platform development."
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "We design a scalable mobile architecture optimized for native performance, offline support, and real-time features."
  },
  {
    number: "04",
    title: "UI/UX Design",
    description:
      "We create intuitive, mobile-first interfaces designed around user behavior for seamless iOS and Android experiences."
  },
  {
    number: "05",
    title: "Development",
    description:
      "We build high-performance mobile apps using Swift, Kotlin, React Native, or Flutter with clean, maintainable code."
  },
  {
    number: "06",
    title: "Launch",
    description:
      "We handle App Store and Play Store deployment, monitoring, updates, and post-launch optimization."
  },
]},
  {
  
    slug: "seo-e-commerce",
    title: "SEO & E-Commerce",
      vid:"/images/slider/video3.mp4",
    tech: [ { name: "SEMrush", icon: "/images/icons/semrush.png" }, { name: "Shopify", icon: "/images/icons/shopify.png" }, { name: "WooCommerce", icon: "/images/icons/woocommerce.png" }, { name: "Stripe", icon: "/images/icons/stripe.png" },{ name: "Google Analytics", icon: "/images/icons/google-analytics.png" }, { name: "Google Search Console", icon: "/images/icons/google-search-console.png" },],
      question:[
    {ques:"What is included in Technaz’ product design process?",ans:"We cover full UX research, wireframing, prototyping, and UI design including UX research, wireframing, prototyping, and visual interface design."},
    {ques:"How do you ensure design matches our brand identity?",ans:"We build custom design systems aligned to your brand and hand them off directly to our Custom Software Development team."},
    {ques:"Will we receive interactive prototypes before development begins?",ans:"Absolutely. You receive fully interactive prototypes for testing and feedback before moving into Custom Software Development or MVP Development."},
    {ques:"Can Technaz design a product for a completely new idea or startup?",ans:"Yes. We specialize in designing new products and helping startups validate ideas before full-scale product development."}, 
    {ques:"Will our users be involved or tested during design process?",ans:"Yes. We conduct user testing sessions and incorporate real feedback before finalizing designs for Web App Development or Mobile App Development."}, 
    {ques:"Can Technaz redesign our existing product interface completely?",ans:"Yes. We redesign existing products from scratch to improve usability, engagement, and overall product experience"}, 
    {ques:"Do you design for both web and mobile platforms together?",ans:"Yes. We design for all platforms and our Mobile App Development team ensures pixel-perfect implementation across every device."}, 
    {ques:"How does good product design impact our business conversion rates?",ans:"Good product design enhances user experience, increases engagement, and improves conversion rates by making products easy and enjoyable to use."}, 
    {ques:"How long does a full product design engagement typically take?",ans:"Most product design engagements take three to eight weeks depending on scope and complexity of your platform or application."}, 
    {ques:"Can Technaz handle both design and development under one roof?",ans:"Absolutely. Our design feeds directly into Custom Software Development, Web App Development, and Mobile App Development seamlessly."}, 
  ],
    shortDescription:
      "Data-driven SEO strategies combined with powerful online stores to maximise visibility and drive sales.",
    description:
      "We combine data-driven SEO with high-converting e-commerce strategy to grow your organic visibility and turn traffic into revenue. From technical audits to content strategy and store optimisation, we deliver measurable, sustainable results.",
    features: [
     "Comprehensive technical SEO audits identifying crawl errors, site speed issues, and structural problems",
      "In-depth keyword research and competitive gap analysis to target high-value search opportunities",
      "On-page optimisation including meta data, heading structure, internal linking, and schema markup",
      "Content strategy development with SEO-optimised landing pages, blogs, and product descriptions",
      "Link acquisition campaigns to build domain authority and improve search rankings",
      "Local SEO setup and Google Business Profile optimisation to dominate local search results",
      "E-commerce SEO including category page optimisation, faceted navigation, and product schema",
      "Monthly performance reporting with rankings, traffic, conversions, and actionable recommendations"
    ],
    steps: [
  {
    number: "01",
    title: "Discovery",
    description:
      "We analyze your website, competitors, target audience, and business goals to identify the best SEO and e-commerce growth opportunities."
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We create a data-driven strategy covering keyword research, content planning, technical improvements, and store optimisation."
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "We optimise your website structure, navigation, schema markup, and technical SEO to improve search engine visibility."
  },
  {
    number: "04",
    title: "Prototyping",
    description:
      "We refine user journeys, landing pages, and product page layouts to maximise engagement and conversion rates."
  },
  {
    number: "05",
    title: "Development",
    description:
      "We implement on-page SEO, optimise content, improve site performance, and strengthen your store with best SEO practices."
  },
  {
    number: "06",
    title: "Launch",
    description:
      "We monitor rankings, traffic, and conversions, delivering continuous optimisation and detailed performance reporting."
  }
]
  },
  
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
      vid:"/images/slider/video4.mp4",
    tech: [{ name: "Figma", icon: "/images/icons/figma.png" }, { name: "Adobe XD", icon: "/images/icons/adobexd.png" }, { name: "Framer", icon: "/images/icons/framer.png" }, { name: "InVision", icon: "/images/icons/invision.png" }, { name: "Maze", icon: "/images/icons/maze.png" }, { name: "Hotjar", icon: "/images/icons/hotjar.png" }, { name: "Zeplin", icon: "/images/icons/zeplin.png" }],
    steps:[
      {
        number: "01",
        title: "Discovery",
        description:
          "We analyze your business goals and technical requirements to build a clear strategic project roadmap.",
      },
      {
        number: "02",
        title: "Planning",
        description:
          "We define the strategy, milestones, and resources needed for smooth custom software execution.",
      },
      {
        number: "03",
        title: "Architecture",
        description:
          "We design scalable web application architecture tailored perfectly to your business.",
      },
      {
        number: "04",
        title: "Prototyping",
        description:
          "Interactive UI/UX prototypes validate user flows, usability, and visual design.",
      },
      {
        number: "05",
        title: "Development",
        description:
          "We use agile development to build features iteratively with high-quality code.",
      },
      {
        number: "06",
        title: "Launch",
        description:
          "We deploy, monitor, and refine your application for peak performance and reliability.",
      },],   
    question:[
    {ques:"What is the difference between UI and UX design?",ans:"UX focuses on user journeys and experience strategy while UI covers visual design and both feed directly into Product Design and Web App Development."},
    {ques:"Can Technaz improve the UX of our existing product without rebuilding it?",ans:"Yes. We audit your current UX, identify friction points, and deliver improvements that connect to Custom Software Development for targeted implementation."},
    {ques:"How does great UI/UX design directly impact our product revenue?",ans:"Better UX improves engagement, reduces user drop-off, and increases conversions by creating smoother digital experiences."},
    {ques:"Do you design UI/UX for SaaS platforms and enterprise dashboards too?",ans:"Absolutely. We specialize in complex SaaS UI/UX and work alongside our SaaS Development and Custom Software Development teams for full delivery."}, 
    {ques:"Can you design AI-powered and conversational user interfaces?",ans:"Yes. We design AI-first interfaces and collaborate with our AI & ML Development team to ensure the experience matches the technology perfectly."},  
    {ques:"How does Technaz approach UX research before starting any design work?",ans:"We conduct user interviews, journey mapping, and competitor analysis before producing any wireframes for Web App Development or Mobile App Development."}, 
    {ques:"Do you design for accessibility and inclusive user experiences?",ans:"Yes. We follow WCAG accessibility standards and ensure designs work for all users across our Web App Development and Mobile App Development projects."}, 
    {ques:"Can Technaz create a full design system for our product team?",ans:"Yes. We build scalable design systems that your team can use consistently across Web App Development and Mobile App Development projects."}, 
    {ques:"How many design revisions are included in the project?",ans:"We work iteratively with structured feedback rounds and align revisions directly with your Product Design and Web App Development timelines."}, 
    {ques:"Will Technaz hand off design files directly to our development team?",ans:"Yes. We deliver fully documented Figma files ready for handoff to your Custom Software Development or Web App Development team."}, 
  ],
    shortDescription:
      "Beautiful, conversion-focused interfaces built on deep user research and iterative testing.",
    description:
      "We design digital experiences that are not only visually compelling but deeply intuitive. Grounded in user research and validated through testing, our designs reduce friction, increase engagement, and turn visitors into loyal customers.",
    features: [
      "In-depth user research, interviews, and persona development to uncover real customer needs",
      "Information architecture planning and user journey mapping to optimise navigation flows",
      "Low and high-fidelity wireframing to rapidly explore and validate concepts before development",
      "Pixel-perfect visual design with cohesive colour palettes, typography, and brand identity",
      "Interactive prototyping for stakeholder demos and early-stage usability testing",
      "Modular design systems and component libraries to ensure consistency at scale",
      "Accessibility (WCAG 2.1) compliance for inclusive experiences across all users",
      "Iterative usability testing with real users to continuously refine and improve the product"
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software",
      vid:"/images/slider/video5.mp4",
   tech: [{ name: "Python", icon: "/images/icons/python.png" }, { name: "Java", icon: "/images/icons/java.png" }, { name: ".NET", icon: "/images/icons/net.png" }, { name: "GraphQL", icon: "/images/icons/graphql.png" }, { name: "Microservices", icon: "/images/icons/microservices.png" }, { name: "RabbitMQ", icon: "/images/icons/rabbitmq.png" }, { name: "PostgreSQL", icon: "/images/icons/postgresql.png" }],
  question:[
    {ques:"What types of custom software does Technaz build for businesses?",ans:"We build web platforms, enterprise systems, SaaS products, automation tools, and AI-powered software tailored to business needs."},
    {ques:"What is Technaz' custom software development process?",ans:"We follow discovery, design, development, QA, and deployment stages with Product Design and Quality Assurance integrated at every step."},
    {ques:"How do you ensure custom software is scalable as our business grows?",ans:"We build on scalable cloud architecture managed by our DevOps team and designed to handle growth from day one."},
    {ques:"What technologies does Technaz use for custom software development?",ans:"We use React, Node.js, Python, and more with DevOps infrastructure on AWS and GCP for scalable production deployments."}, 
    {ques:"Do you offer post-launch support and maintenance for custom software?",ans:"Yes. We provide ongoing support and pair it with DevOps monitoring and Quality Assurance to keep your software performing reliably."}, 
    {ques:"How is custom software development different from using off-the-shelf solutions?",ans:"Custom software is built entirely around your business needs unlike generic tools and pairs with our AI & ML Development for intelligent functionality."}, 
    {ques:"Can Technaz integrate third-party APIs and services into custom software?",ans:"Yes. We integrate payment gateways, CRMs, ERPs, and other third-party services to ensure secure, stable, and reliable integrations."}, 
    {ques:"Can you integrate AI features into existing software systems?",ans:"Absolutely. Our AI & ML Development team integrates intelligent features directly into your existing custom software infrastructure."}, 
    {ques:"How does Technaz handle data security in custom software development?",ans:"We follow secure coding standards and work with DevOps and Quality Assurance to implement and test all security layers."}, 
    {ques:"Can you modernize legacy software systems?",ans:"Yes. We audit your legacy system and rebuild it using modern architecture with UI/UX Design and DevOps from the ground up."}, 
  ],
    shortDescription:
      "Enterprise-grade bespoke software tailored to your exact workflows and business logic.",
    description:
      "We develop bespoke software that fits your exact processes, not the other way around. From automating manual workflows to building complex enterprise systems, our solutions are built to scale with your business and deliver measurable ROI.",
    features: [
      "Deep discovery and requirements analysis to fully understand your business processes before writing a line of code",
      "Enterprise-grade custom software engineered for reliability, security, and long-term maintainability",
      "Business process automation to eliminate repetitive tasks and reduce operational overhead",
      "Legacy system modernisation and phased migration to modern architectures without disrupting operations",
      "Seamless integration with your existing ERP, CRM, accounting, and third-party platforms",
      "Role-based access control and granular permission management for enterprise environments",
      "Comprehensive documentation, knowledge transfer, and staff training for smooth adoption",
      "Scalable microservices architecture designed to grow alongside your organisation"
    ],
    steps: [
  {
    number: "01",
    title: "Discovery",
    description:
      "We analyse your business processes, workflows, and challenges to define software requirements tailored to your organisation."
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We create a detailed implementation roadmap, defining project milestones, integrations, and technology choices for successful delivery."
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "We design a secure, scalable software architecture with enterprise-grade reliability, seamless integrations, and future growth in mind."
  },
  {
    number: "04",
    title: "Prototyping",
    description:
      "We build interactive prototypes to validate workflows, user experience, and business logic before full-scale development begins."
  },
  {
    number: "05",
    title: "Development",
    description:
      "We develop bespoke software with business process automation, role-based access control, and integrations with your existing systems."
  },
  {
    number: "06",
    title: "Launch",
    description:
      "We deploy your solution, provide documentation and training, and deliver ongoing support to ensure long-term success and scalability."
  }
]
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
      vid:"/images/slider/video6.mp4",
   tech: [{ name: "React", icon: "/images/icons/react.png" }, { name: "Node.js", icon: "/images/icons/nodejs.png" }, { name: "Stripe", icon: "/images/icons/stripe.png" }, { name: "Auth0", icon: "/images/icons/auth0.png" }, { name: "Redis", icon: "/images/icons/redis.png" }, { name: "MongoDB", icon: "/images/icons/mongodb.png" }, { name: "Kubernetes", icon: "/images/icons/kubernetes.png" }],
 question:[
    {ques:"What makes SaaS development different from regular web app development?",ans:"SaaS requires multi-tenancy, subscription billing, and scalable infrastructure because SaaS platforms require scalable infrastructure, subscription management, and secure multi-tenant architecture."},
    {ques:"How does Technaz handle multi-tenant architecture in SaaS products?",ans:"We design isolated, secure multi-tenant systems ensuring each customer’s data remains secure, isolated, and independently managed."},
    {ques:"How does Technaz ensure our SaaS platform scales as users grow?",ans:"We build auto-scaling cloud infrastructure managed by our DevOps team designed to handle rapid user growth without downtime."},
    {ques:"How do you handle SaaS security and compliance requirements?",ans:"We implement role-based access, encryption, and compliance standards and through secure development practices, testing, and infrastructure monitoring."}, 
    {ques:"What ongoing support does Technaz offer after SaaS product launch?",ans:"We provide continuous monitoring, updates, and feature development through including monitoring, optimization, updates, and ongoing technical support."}, 
    {ques:"Can Technaz build a SaaS product from scratch for our business?",ans:"Yes. We handle everything from UI/UX Design and Product Design to full Custom Software Development and DevOps deployment."}, 
    {ques:"Can you integrate subscription billing and payment systems into our SaaS?",ans:"Yes. We integrate Stripe and other billing platforms and test all payment flows to ensure secure and reliable payment processing."}, 
    {ques:"Can Technaz add AI features to our SaaS product?",ans:"Absolutely. Our AI & ML Development team embeds intelligent automation, analytics, and personalization directly into your SaaS platform."}, 
    {ques:"Can Technaz help us migrate our existing software product to a SaaS model?",ans:"Yes. We architect the migration plan and execute it using Custom Software Development and DevOps with zero disruption to existing users."}, 
    {ques:"Can Technaz build a SaaS MVP first before the full platform?",ans:"Yes. Start with MVP Development to validate your SaaS idea then scale into the full platform using Custom Software Development."}, 
  ],
    shortDescription:
      "Multi-tenant SaaS platforms with robust subscription billing and seamless onboarding.",
    description:
      "We build multi-tenant SaaS platforms from the ground up — architected for scale, designed for conversion, and built to retain users. From MVP to enterprise-ready product, we help you launch faster and iterate smarter.",
    features: [
      "Robust multi-tenant architecture ensuring complete data isolation between customers",
      "Flexible subscription and billing system integration with Stripe, including trials, upgrades, and invoicing",
      "Secure user authentication with SSO, OAuth, and multi-factor authentication support",
      "Role-based access control and team management features for B2B use cases",
      "Real-time analytics and reporting dashboards giving users actionable insights into their data",
      "Onboarding flows and in-app guidance designed to reduce churn and accelerate activation",
      "Webhook and API infrastructure to enable third-party integrations for your customers",
      "Auto-scaling cloud infrastructure to handle traffic spikes and user growth without downtime"
    ],
    steps: [
  {
    number: "01",
    title: "Discovery",
    description:
      "We identify your business model, target users, and SaaS requirements to define a scalable product strategy."
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We create a development roadmap covering multi-tenant architecture, subscriptions, user roles, and feature priorities."
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "We design a secure, cloud-native SaaS architecture with tenant isolation, scalable infrastructure, and API integrations."
  },
  {
    number: "04",
    title: "Prototyping",
    description:
      "We create intuitive user interfaces and onboarding experiences to validate workflows and improve customer adoption."
  },
  {
    number: "05",
    title: "Development",
    description:
      "We build your SaaS platform with subscription billing, authentication, analytics, APIs, and enterprise-grade security."
  },
  {
    number: "06",
    title: "Launch",
    description:
      "We deploy your platform on auto-scaling cloud infrastructure with continuous monitoring, optimisation, and ongoing support."
  }
]
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Support",
      vid:"/images/slider/video1.mp4",
    tech: [{ name: "New Relic", icon: "/images/icons/newrelic.png" }, { name: "Sentry", icon: "/images/icons/sentry.png" }, { name: "PagerDuty", icon: "/images/icons/pagerduty.png" }, { name: "AWS CloudWatch", icon: "/images/icons/awscloudwatch.png" }, { name: "Git", icon: "/images/icons/git.png" }, { name: "Jira", icon: "/images/icons/jira.png" }, { name: "Slack", icon: "/images/icons/slack.png" }],
       
  question:[
    {ques:"What types of testing does Technaz offer under quality assurance?",ans:"We offer functional, performance, security, regression, and automation testing across all Web App Development and Mobile App Development projects."},
    {ques:"How does QA help reduce software development costs?",ans:"QA helps reduce development costs by identifying issues early, preventing major bugs, and minimizing expensive fixes after product launch."},
    {ques:"How do you ensure security vulnerabilities are caught before product launch?",ans:"We run dedicated security testing and pair results with our DevOps team to patch and harden your infrastructure before going live."},
    {ques:"What happens if critical bugs are found during the QA process?",ans:"We document, prioritize, and report all issues directly to the relevant Custom Software Developmentor Web App Development team for immediate resolution."}, 
    {ques:"Why is Quality Assurance important in software development?",ans:"Quality Assurance helps identify bugs early, improve product performance, enhance security, and ensure a smooth user experience before launch."}, 
    {ques:"Can Technaz perform QA on a product built by another development team?",ans:"Yes. We provide QA services for products developed by third-party teams and can seamlessly integrate with existing development workflows."}, 
    {ques:"Do you offer automated testing or only manual quality assurance?",ans:"We offer both. Automated testing is integrated into our DevOps CI/CD pipelines for fast, reliable continuous quality validation."}, 
    {ques:"Can QA testing be done on mobile apps across multiple devices?",ans:"Yes. We test mobile applications across multiple iOS and Android devices to ensure compatibility, performance, and usability."}, 
    {ques:"How does QA improve overall product performance and user experience?",ans:"Thorough QA reduces bugs, improves performance, and enhances user experience by ensuring the product functions smoothly across all platforms."}, 
    {ques:"Can Technaz set up a long-term QA process for our growing product?",ans:"Absolutely. We build scalable QA frameworks that grow with your product alongside our DevOps and Staff Augmentation services."}, 
  ],
    shortDescription:
      "24/7 monitoring, proactive security patching and continuous performance optimisation.",
    description:
      "We keep your digital products healthy, secure, and performing at their best — so you can focus on your business. Our proactive support model catches issues before they become problems, minimising downtime and protecting your reputation.",
    features: [
      "24/7 uptime monitoring with automated alerts and rapid incident response",
      "Regular security audits, vulnerability patching, and dependency updates to stay ahead of threats",
      "Performance profiling and optimisation to maintain fast load times as your traffic grows",
      "Scheduled database maintenance, integrity checks, and automated backup management",
      "Bug triage and resolution with clearly defined SLA response times",
      "Feature enhancements and minor development work included in retainer packages",
      "Detailed monthly reporting covering uptime, performance metrics, and completed work",
      "Dedicated account manager and direct access to your technical team for fast communication",
    ],
    steps: [
  {
    number: "01",
    title: "Discovery",
    description:
      "We assess your existing systems, infrastructure, and support requirements to identify risks and improvement opportunities."
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We create a proactive maintenance strategy with monitoring, security updates, backup schedules, and SLA response plans."
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "We strengthen your infrastructure with scalable monitoring, automated backups, and security best practices for long-term reliability."
  },
  {
    number: "04",
    title: "Prototyping",
    description:
      "We validate maintenance workflows, reporting processes, and incident response procedures to ensure efficient ongoing support."
  },
  {
    number: "05",
    title: "Development",
    description:
      "We implement performance improvements, security patches, bug fixes, feature enhancements, and system optimisations."
  },
  {
    number: "06",
    title: "Launch",
    description:
      "We provide continuous monitoring, rapid issue resolution, monthly reporting, and dedicated technical support to keep your systems running smoothly."
  }
]
  },
  {
    slug: "devops-cloud",
    title: "DevOps & Cloud",
      vid:"/images/slider/video2.mp4",
  tech: [{ name: "AWS", icon: "/images/icons/aws.png" }, { name: "Azure", icon: "/images/icons/azure.png" }, { name: "GCP", icon: "/images/icons/gcp.png" }, { name: "Docker", icon: "/images/icons/docker.png" }, { name: "Kubernetes", icon: "/images/icons/kubernetes.png" }, { name: "Terraform", icon: "/images/icons/terraform.png" }, { name: "Jenkins", icon: "/images/icons/jenkins.png" }, { name: "GitHub Actions", icon: "/images/icons/githubactions.png" }],
        
 question:[
    {ques:"What DevOps services does Technaz provide for development teams?",ans:"We provide CI/CD pipelines, infrastructure automation, cloud management, monitoring, and deployment optimization services for modern software applications."},
    {ques:"Which cloud platforms does Technaz support for DevOps infrastructure?",ans:"scalable and secure cloud infrastructure solutions."},
    {ques:"Can Technaz migrate our existing infrastructure to the cloud?",ans:"Yes. We handle full cloud migrations and ensure zero downtime in coordination with your Custom Software Development and Web App Development teams."},
    {ques:"Do you offer infrastructure monitoring and incident response services?",ans:"Yes. We set up real-time monitoring and alerting and coordinate rapid response with your Custom Software Development team when incidents occur."}, 
    {ques:"How does Technaz handle security within our DevOps infrastructure?",ans:"We implement DevSecOps practices and work alongside Quality Assurance to ensure security is built into every stage of your pipeline."}, 
    {ques:"Can Technaz set up DevOps for a product already in production?",ans:"Yes. We audit your existing infrastructure and implement DevOps best practices alongside ongoing Quality Assurance and Custom Software Development."}, 
    {ques:"How does DevOps reduce our software deployment time and risk?",ans:"DevOps automates testing and deployment pipelines and pairs with our Quality Assurance service to eliminate manual errors and release delays."}, 
    {ques:"How does Technaz ensure high availability and uptime for our platform?",ans:"We design redundant, auto-scaling infrastructure that supports the high-traffic demands of your SaaS Development or Web App Development platform."}, 
    {ques:"Can DevOps practices be applied to our AI and ML deployments too?",ans:"Absolutely. We apply MLOps principles to deploy and monitor your AI & ML Development models with the same DevOps rigor."}, 
    {ques:"Why is DevOps important for modern software development?",ans:"DevOps improves collaboration, accelerates software delivery, enhances system reliability, and helps businesses release updates faster with fewer errors."}, 
  ],
    shortDescription:
      "Automated CI/CD pipelines, container orchestration and cloud infrastructure as code.",
    description:
      "We modernise your infrastructure and automate your delivery pipeline so your team can ship faster with confidence. From cloud migration to container orchestration, we design resilient, cost-efficient systems built for scale.",
    features: [
      "End-to-end CI/CD pipeline design and implementation to automate testing, builds, and deployments",
      "Cloud infrastructure architecture on AWS, Azure, or GCP tailored to your workload requirements",
      "Container orchestration using Docker and Kubernetes for scalable, portable deployments",
      "Infrastructure as Code (IaC) with Terraform and Ansible for reproducible, version-controlled environments",
      "Centralised logging, monitoring, and alerting with real-time dashboards and incident response",
      "Zero-downtime deployment strategies including blue-green, canary, and rolling",
      "Cloud cost optimisation audits and right-sizing recommendations to reduce unnecessary spend",
      "Disaster recovery planning, automated backups, and high-availability architecture",
      
    ],
    steps: [
  {
    number: "01",
    title: "Discovery",
    description:
      "We assess your infrastructure, deployment workflows, and business goals to identify automation and cloud opportunities."
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We create a DevOps roadmap covering CI/CD pipelines, cloud architecture, security, and deployment strategies."
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "We design scalable cloud infrastructure with containers, Infrastructure as Code, high availability, and disaster recovery."
  },
  {
    number: "04",
    title: "Prototyping",
    description:
      "We validate deployment pipelines, infrastructure configurations, and monitoring workflows before production rollout."
  },
  {
    number: "05",
    title: "Development",
    description:
      "We implement CI/CD pipelines, container orchestration, cloud automation, logging, and performance optimisation."
  },
  {
    number: "06",
    title: "Launch",
    description:
      "We deploy with zero-downtime strategies, enable continuous monitoring, optimise cloud costs, and provide ongoing support."
  }
]
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}
export const items:item[]= [
    {
      img: "/images/services/web.jpg",
      des: "Expert technology guidance to align your systems with business goals, growth, and performance.",
    },
    {
      img: "/images/services/mobile.jpeg",
      des: "Fast, interactive, and responsive interfaces that transform design into seamless user experiences.",
    },
    {
      img: "/images/services/custom.jpg",
      des: "We create visually appealing, intuitive interfaces that keep users engaged and enhance conversions.",
    },
    {
      img: "/images/services/maintenance.jpg",
      des: "Robust, secure, and scalable architecture powering smooth functionality and reliable performance.",
    },
    {
      img: "/images/services/seo.avif",
      des: "Continuous monitoring, updates, and optimization to keep your web applications secure and efficient.",
    },
    {
      img: "/images/services/ux-ui.avif",
      des: "Connect essential services like payments, analytics, and marketing tools seamlessly and efficiently.",
    },
  ]
 