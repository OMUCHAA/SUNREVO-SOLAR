const baseUrl = import.meta.env?.BASE_URL || "/";

export const asset = (path) =>
  `${baseUrl.replace(/\/$/, "")}/${String(path).replace(/^\//, "")}`;

export const SITE = {
  name: "SunRevo Solar",
  legalName: "SunRevo Power Systems",
  parent: "Mashbah Holdings",
  url: "https://sunrevo.co.ke",
  phoneDisplay: "+254 780 818 238",
  phoneHref: "tel:+254780818238",
  whatsapp: "254780818238",
  email: "info@sunrevo.co.ke",
  emailAlt: "ali@sunrevo.co.ke",
  location: "Mombasa, Kenya",
  serviceArea: "Kenya",
  hours: "Support available 24/7",
  description:
    "SunRevo Power Systems designs, installs and supports solar energy systems for homes, businesses and industries across Kenya.",
  logo: "/images/opt/logo-sunrevo.webp",
  logoSmall: "/images/opt/logo-sunrevo-160.webp",
  logoLight: "/images/opt/logo-sunrevo-light.webp",
  logoLightSmall: "/images/opt/logo-sunrevo-light-160.webp",
  logoSquare: "/images/opt/logo-square.png",
  ogImage: "/images/og/og-home.jpg",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export const TRUST = [
  { label: "Mombasa-based team", icon: "pin" },
  { label: "Kenya-wide project delivery", icon: "map" },
  { label: "Residential, commercial & industrial", icon: "building" },
  { label: "24-hour response", icon: "clock" },
];

export const SERVICES = [
  {
    id: "installation",
    title: "Solar system installation",
    shortTitle: "Installation",
    icon: "panel",
    image: "/images/opt/service-installation.webp",
    imageSmall: "/images/opt/service-installation-400.webp",
    alt: "Technician fixing a solar panel mounting frame",
    description:
      "Complete installation of solar panels, inverters, batteries, charge controllers and other system components for homes, businesses and industries.",
    features: [
      "Roof-mounted and ground-mounted arrays",
      "Inverter, battery and charge-controller integration",
      "Testing, commissioning and system handover",
    ],
  },
  {
    id: "design",
    title: "Solar system design & consultation",
    shortTitle: "Design",
    icon: "compass",
    image: "/images/opt/service-design.webp",
    imageSmall: "/images/opt/service-design-400.webp",
    alt: "Solar panels on the roof of a home",
    description:
      "Assessing your energy needs and designing a custom solar solution, including site surveys, load assessment and professional recommendations.",
    features: [
      "Energy needs and load assessment",
      "Site survey and shading review",
      "System sizing and written proposal",
    ],
  },
  {
    id: "maintenance",
    title: "Maintenance & repair",
    shortTitle: "Maintenance",
    icon: "wrench",
    image: "/images/opt/service-maintenance.webp",
    imageSmall: "/images/opt/service-maintenance-400.webp",
    alt: "Technician inspecting and servicing a solar panel",
    description:
      "Routine system checkups, cleaning, troubleshooting and repair of faulty panels, inverters, batteries and wiring to keep your system performing.",
    features: [
      "Performance checks and panel cleaning",
      "Inverter, battery and wiring diagnostics",
      "Repairs and replacement recommendations",
    ],
  },
  {
    id: "energy-audit",
    title: "Energy audits & efficiency",
    shortTitle: "Energy audits",
    icon: "gauge",
    image: "/images/opt/service-audit.webp",
    imageSmall: "/images/opt/service-audit-400.webp",
    alt: "Close-up of light bulbs representing energy use",
    description:
      "Evaluating how your property uses energy and identifying practical ways to reduce electricity costs through solar integration and efficiency measures.",
    features: [
      "Consumption and load review",
      "Efficiency opportunities",
      "Solar integration recommendations",
    ],
  },
  {
    id: "equipment",
    title: "Solar equipment supply",
    shortTitle: "Equipment",
    icon: "battery",
    image: "/images/opt/service-equipment.webp",
    imageSmall: "/images/opt/service-equipment-400.webp",
    alt: "SunRevo solar water heater tank ready for installation",
    description:
      "Supplying solar panels, batteries, inverters, solar lights, charge controllers, water pumps and accessories for new and existing systems.",
    features: [
      "Panels, inverters and batteries",
      "Solar lights, water pumps and heaters",
      "Charge controllers and accessories",
    ],
  },
  {
    id: "backup",
    title: "Backup & hybrid systems",
    shortTitle: "Backup",
    icon: "shield",
    image: "/images/opt/service-backup.webp",
    imageSmall: "/images/opt/service-backup-400.webp",
    alt: "SunRevo inverters and battery storage installed in a utility room",
    description:
      "Installing backup power, hybrid systems and solar battery storage for reliable power during outages or in off-grid locations.",
    features: [
      "Battery storage sizing",
      "Grid-tied hybrid systems",
      "Off-grid and backup solutions",
    ],
  },
];

export const PROJECTS = [
  {
    title: "High-performance SunRevo battery",
    category: "Energy storage",
    image: "/images/opt/project-battery.webp",
    imageSmall: "/images/opt/project-battery-400.webp",
    alt: "SunRevo 51.2V lithium battery module installed indoors with connected cables",
  },
  {
    title: "Reliable home power backup",
    category: "Residential",
    image: "/images/opt/project-backup.webp",
    imageSmall: "/images/opt/project-backup-400.webp",
    alt: "SunRevo inverters and battery bank installed in a utility room",
  },
  {
    title: "Solar water heater installation",
    category: "Solar thermal",
    image: "/images/opt/project-water-heater.webp",
    imageSmall: "/images/opt/project-water-heater-400.webp",
    alt: "SunRevo solar water heater tank",
  },
  {
    title: "Kilifi microgrid",
    category: "Community",
    image: "/images/opt/project-microgrid.webp",
    imageSmall: "/images/opt/project-microgrid-400.webp",
    alt: "Ground-mounted solar array supporting a microgrid",
  },
  {
    title: "Rooftop solar installation",
    category: "Commercial",
    image: "/images/opt/project-rooftop.webp",
    imageSmall: "/images/opt/project-rooftop-400.webp",
    alt: "Solar panels installed on a pitched metal roof",
  },
  {
    title: "Ground-mounted solar array",
    category: "Commercial",
    image: "/images/opt/project-ground-mount.webp",
    imageSmall: "/images/opt/project-ground-mount-400.webp",
    alt: "Ground-mounted solar panels installed on a lawn",
  },
];

export const INDUSTRIES = [
  {
    name: "Residential",
    description:
      "Rooftop solar, battery backup and solar water heating for homes.",
    icon: "home",
  },
  {
    name: "Commercial",
    description:
      "Solar systems that reduce operating costs for shops, offices and hospitality.",
    icon: "building",
  },
  {
    name: "Industrial",
    description:
      "Larger installations designed around industrial loads and site conditions.",
    icon: "factory",
  },
  {
    name: "Agriculture",
    description:
      "Solar water pumping and off-grid power for farms and rural sites.",
    icon: "leaf",
  },
  {
    name: "Institutions",
    description:
      "Reliable solar power for schools, clinics and community facilities.",
    icon: "users",
  },
  {
    name: "Off-grid",
    description:
      "Standalone solar and storage for locations beyond the electricity grid.",
    icon: "sun",
  },
];

export const VALUES = [
  {
    title: "Solar expertise",
    description:
      "Practical experience across residential, commercial and industrial solar projects.",
    icon: "sun",
  },
  {
    title: "Quality components",
    description:
      "Systems built around reliable equipment and careful, professional workmanship.",
    icon: "shield",
  },
  {
    title: "Professional installation",
    description:
      "Skilled technicians, clean workmanship and a safe, tested system handover.",
    icon: "wrench",
  },
  {
    title: "Honest recommendations",
    description:
      "System designs based on your energy use, site and budget — not oversizing.",
    icon: "compass",
  },
  {
    title: "Responsive support",
    description:
      "Maintenance, repairs and after-sale support to keep your system running.",
    icon: "phone",
  },
  {
    title: "Commitment to sustainability",
    description:
      "Clean energy that lowers costs and reduces reliance on fossil fuels.",
    icon: "leaf",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Consultation",
    description:
      "Tell us about your property, energy use and goals. We clarify the scope and arrange a site visit where needed.",
    icon: "chat",
  },
  {
    step: "02",
    title: "Survey & design",
    description:
      "We assess your load, roof or ground space and site conditions, then recommend a right-sized system.",
    icon: "ruler",
  },
  {
    step: "03",
    title: "Proposal",
    description:
      "You receive a clear system recommendation and quote, with the scope and next steps explained.",
    icon: "file",
  },
  {
    step: "04",
    title: "Installation & support",
    description:
      "Our team installs, tests and commissions the system, and remains available for maintenance and support.",
    icon: "wrench",
  },
];

export const FAQS = [
  {
    question: "What types of solar systems does SunRevo install?",
    answer:
      "We install grid-tied, hybrid, backup and off-grid solar systems for homes, businesses, institutions and industrial sites. We also supply solar water heaters, water pumps, batteries and other solar equipment.",
  },
  {
    question: "How do I know which system size is right for me?",
    answer:
      "It depends on your energy consumption, roof or ground space, backup needs and budget. We start with a site survey and load assessment, then recommend a system size and share a written proposal.",
  },
  {
    question: "Do you serve clients outside Mombasa?",
    answer:
      "Yes. SunRevo is based in Mombasa and delivers projects across Kenya. Share your location in the quote form and we will confirm the next steps for your area.",
  },
  {
    question: "What happens after I request a quote?",
    answer:
      "We review your requirements, contact you to clarify details, and arrange a site survey where needed. You then receive a system recommendation and quote. We aim to respond within 24 hours.",
  },
  {
    question: "Do you maintain systems you did not install?",
    answer:
      "We can assess existing solar systems and advise on maintenance, repairs or upgrades. Contact us with the system details and any issues you are experiencing.",
  },
  {
    question: "Can I add battery backup later?",
    answer:
      "In many cases, yes. The best approach is to plan for battery storage during the initial design so the inverter and wiring can accommodate it. We can review your existing system and recommend a compatible path.",
  },
  {
    question: "How long does an installation take?",
    answer:
      "Timelines depend on system size, site readiness and equipment availability. We confirm an expected schedule in your proposal and keep you updated during delivery.",
  },
  {
    question: "Do you offer solar water heating?",
    answer:
      "Yes. We supply and install solar water heaters alongside photovoltaic systems, and can advise on the right option for your property.",
  },
];

export const ROUTES = {
  "/": {
    label: "Home",
    title: "SunRevo Solar | Solar Energy Solutions in Kenya",
    description:
      "SunRevo designs, installs and supports solar energy systems for homes, businesses and industries across Kenya. Request a solar quote today.",
    image: "/images/og/og-home.jpg",
    type: "website",
    priority: "1.0",
    changefreq: "monthly",
    breadcrumb: null,
  },
  "/about": {
    label: "About",
    title: "About SunRevo Solar | Solar Power Company in Kenya",
    description:
      "Learn about SunRevo Power Systems, a Mombasa-based solar company under Mashbah Holdings, delivering solar energy solutions across Kenya.",
    image: "/images/og/og-about.jpg",
    type: "website",
    priority: "0.7",
    changefreq: "yearly",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ],
  },
  "/services": {
    label: "Services",
    title: "Solar Services in Kenya | Installation & Maintenance",
    description:
      "Explore SunRevo solar services in Kenya: system design, solar panel installation, backup systems, maintenance, energy audits and equipment supply.",
    image: "/images/og/og-services.jpg",
    type: "website",
    priority: "0.9",
    changefreq: "monthly",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
  },
  "/projects": {
    label: "Projects",
    title: "Solar Projects in Kenya | SunRevo Solar",
    description:
      "View a selection of SunRevo solar installations and equipment projects, including battery storage, rooftop solar and solar water heating.",
    image: "/images/og/og-projects.jpg",
    type: "website",
    priority: "0.7",
    changefreq: "monthly",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ],
  },
  "/contact": {
    label: "Contact",
    title: "Contact SunRevo Solar | Solar Quotes in Kenya",
    description:
      "Contact SunRevo Solar in Mombasa for solar installation, maintenance and quote requests. Call, email or send a WhatsApp enquiry.",
    image: "/images/og/og-contact.jpg",
    type: "website",
    priority: "0.8",
    changefreq: "yearly",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
  },
  "/inquire": {
    label: "Request a quote",
    title: "Request a Solar Quote | SunRevo Solar Kenya",
    description:
      "Request a solar quote from SunRevo. Tell us about your home, business or industrial project and our team will respond within 24 hours.",
    image: "/images/og/og-inquire.jpg",
    type: "website",
    priority: "0.8",
    changefreq: "yearly",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Request a quote", path: "/inquire" },
    ],
  },
  "/privacy": {
    label: "Privacy",
    title: "Privacy Policy | SunRevo Solar",
    description:
      "How SunRevo Solar handles the information you share through this website and our quote request form.",
    image: "/images/og/og-home.jpg",
    type: "website",
    priority: "0.3",
    changefreq: "yearly",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Privacy", path: "/privacy" },
    ],
  },
};
