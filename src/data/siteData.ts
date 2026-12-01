export const navItems = [
  {
    label: "About Us",
    href: "#about",
    children: [
      { title: "Company Overview", desc: "People, Process & Product philosophy" },
      { title: "Leadership & Consultants", desc: "Certified business & tech specialists" },
      { title: "Impact Moments", desc: "Corporate workshops & milestones" },
    ],
  },
  {
    label: "Skill-Up",
    href: "#services",
    children: [
      { title: "CBAP Certification Prep", desc: "Master BABOK & strategic business analysis" },
      { title: "Service Design Workshop", desc: "Align processes to deliver user value" },
      { title: "Digital Product Management", desc: "Build and scale market-ready products" },
    ],
  },
  {
    label: "Consultancy Services",
    href: "#services",
    children: [
      { title: "Process Documentation", desc: "Standardize & optimize workflows" },
      { title: "Requirements Engineering", desc: "Define clear software specifications" },
      { title: "Enterprise Software Selection", desc: "Choose the right tools for your team" },
    ],
  },
  {
    label: "Technology Solutions",
    href: "#products",
    children: [
      { title: "Custom ERP Systems", desc: "Connect finance, HR & daily operations" },
      { title: "Learning Management (LMS)", desc: "Scalable corporate training platform" },
      { title: "Enterprise E-Commerce", desc: "High-conversion digital storefronts" },
    ],
  },
];

export const corePillars = [
  {
    id: "skill-up",
    tag: "People",
    title: "The Right Skills, The Right Growth",
    description: "Upskilling and reskilling teams with globally recognized frameworks like CBAP and Service Design.",
  },
  {
    id: "consultancy",
    tag: "Process",
    title: "Map Your Process, Maximize Impact!",
    description: "Eliminate operational bottlenecks through structured business analysis and process documentation.",
  },
  {
    id: "technology",
    tag: "Product",
    title: "Strategic Digital Solutions For Lasting Success",
    description: "Tailored ERP, LMS, CRM, and AI-enabled enterprise applications built for long-term scalability.",
  },

];
export const serviceCategories = [
  {
    key: "skill-up" as const,
    label: "Skill-Up & Training",
    subtitle:
      "Upskilling and reskilling teams with practical frameworks, leadership workshops, and certification guidance.",
    highlights: [
      {
        title: "CBAP Certification Prep",
        summary:
          "Structured preparation around BABOK standards to sharpen strategic business analysis and decision-making.",
        badge: "Business Analysis",
      },
      {
        title: "Service Design Workshop",
        summary:
          "Align internal processes, touchpoints, and resources to create seamless user-centered experiences.",
        badge: "Experience Design",
      },
      {
        title: "Digital Product Management",
        summary:
          "Build product roadmaps, prioritize high-impact features, and align technical and business teams.",
        badge: "Product Strategy",
      },
    ],
  },
  {
    key: "consultancy" as const,
    label: "Business Consultancy",
    subtitle:
      "Analyze operations, remove workflow bottlenecks, and select the right digital systems for your organization.",
    highlights: [
      {
        title: "Standardising Business Processes",
        summary:
          "Clear business process documentation that brings consistency and visibility across teams.",
        badge: "Process Mapping",
      },
      {
        title: "Gathering Business Requirements",
        summary:
          "Structured requirements engineering so you invest in software your team will genuinely adopt.",
        badge: "Requirements",
      },
      {
        title: "Choosing Business Software",
        summary:
          "Objective evaluation and vendor/platform selection tailored to operational scale and budget.",
        badge: "Advisory",
      },
    ],
  },
  {
    key: "technology" as const,
    label: "Enterprise Software",
    subtitle:
      "Tailored enterprise platforms, system integration, and modern tech solutions built for long-term growth.",
    highlights: [
      {
        title: "Enterprise Mobility & Integration",
        summary:
          "Connect departmental workflows with real-time data flow and secure mobile interfaces.",
        badge: "Integration & Mobile",
      },
      {
        title: "Software Product Development",
        summary:
          "End-to-end engineering of user-centric web and enterprise software products from concept to launch.",
        badge: "Custom Engineering",
      },
      {
        title: "AI, IoT, Cloud & Maintenance",
        summary:
          "Advisory, ongoing support, and modern technology adoption across AI, blockchain, IoT, and cloud.",
        badge: "Modern Tech & Support",
      },
    ],
  },
];

export const enterpriseProducts = [
  {
    id: "lms",
    title: "Learning Management System",
    tag: "Corporate Upskilling",
    description:
      "Empower your workforce with a scalable e-learning platform. Streamline employee training, track progress, and foster continuous growth with intuitive, centralized educational tools.",
    features: ["Progress Tracking", "Role-Based Access", "Training Analytics"],
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    tag: "Digital Commerce",
    description:
      "Launch robust, secure, and scalable online storefronts. We build tailored e-commerce platforms designed to deliver seamless user experiences, simplify transaction management, and drive digital sales.",
    features: ["Secure Checkout", "Order & Inventory Sync", "Mobile Ready"],
  },
  {
    id: "erp",
    title: "ERP (Enterprise Resource Planning)",
    tag: "Operations & Automation",
    description:
      "Centralize your data and automate daily operations. Our custom ERP solutions connect core business processes—from finance to HR—improving overall efficiency, agility, and decision-making.",
    features: ["Finance & HR Modules", "Real-Time Reporting", "Workflow Automation"],
  },
];

export const trustedClients = [
  "Prime Bank",
  "Robi Axiata",
  "PMI Bangladesh",
  "Soft BD",
  "Max Foundation",
];

export const featuredTestimonial = {
  quote:
    "Working with iTechss helped align our teams with structured processes and practical execution. Their consulting and capability-building approach brought clarity and measurable momentum to our initiatives.",
  author: "Pranjan Das",
  role: "General Manager, Robi Axiata Ltd.",
};

export const impactMoments = [
  {
    id: "cbap-workshop",
    category: "Skill-Up",
    title: "CBAP & Business Analysis Cohort",
    caption:
      "Interactive cohort sessions focused on structured requirements analysis, stakeholder alignment, and practical case studies.",
    meta: "Corporate Training",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlKglQsYIwcjQ_KuuKfqmfnOnfRLOh9IpvLAjwx8MAoi863aQjBr_mf7l8&s=10",
  },
  {
    id: "service-design-lab",
    category: "Consultancy",
    title: "Process Mapping & Service Design Lab",
    caption:
      "Collaborative discovery workshops helping teams standardize workflows and remove operational friction.",
    meta: "Process Advisory",
    image: "https://corporate-assets.lucid.co/co/223c5b1f-8ee3-4e1a-af1f-16236e5d6395.png?v=1778873240330",
  },
  {
    id: "enterprise-rollout",
    category: "Technology",
    title: "Enterprise System Architecture & Rollout",
    caption:
      "Cross-functional alignment sessions covering platform integration, user adoption, and scalable delivery.",
    meta: "Digital Delivery",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD0mqI_eLCH9hT8hw0qCQCTM3o9GPuy-iybAkHijadFg&s",
  },
];