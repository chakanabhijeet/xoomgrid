export const site = {
  name: "XoomGrid",
  tagline: "Connecting dots, creating values — digital & industrial technology solutions that move your business forward",
  email: "info@xoomgrid.com",
  phone: "+91 9764007155",
  location:
    "N591, Mayur Nagari Phase 2, Near Katepuram Chowk, Pimple Gurav, Pune, Maharashtra 411061",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

/* Big featured services (with images) on the home page */
export const featuredServices = [
  {
    title: "Industrial-Grade IoT Solutions",
    serviceParam: "Industrial IoT",
    desc: "Bridge factory-floor machinery, PLCs, and field sensors directly to real-time cloud intelligence with rugged, low-latency telemetry.",
    image: "/images/home/service-iot.jpg",
    points: [
      "PLC, Modbus & industrial sensor integration",
      "Live OEE & machine health dashboards",
      "Predictive fault alerts & threshold rules",
      "Encrypted MQTT & edge-to-cloud pipelines",
    ],
  },
  {
    title: "Custom Software Development",
    serviceParam: "Custom Software",
    desc: "Purpose-built software engineered around your exact operations — from internal ERPs and automated workflows to scalable SaaS platforms.",
    image: "/images/home/service-software.jpg",
    points: [
      "Tailored ERP, CRM & operations portals",
      "SaaS products & rapid MVP launches",
      "Third-party API & legacy system sync",
      "Role-based security & audit-ready architecture",
    ],
  },
  {
    title: "Full-Stack Web Engineering",
    serviceParam: "Full-Stack Development",
    desc: "End-to-end web applications built for speed, maintainability, and scale — from clean database schemas to responsive interfaces.",
    image: "/images/home/service-fullstack.jpg",
    points: [
      "Next.js, React & Node.js / Golang backends",
      "Clean REST & GraphQL API layers",
      "PostgreSQL, MongoDB & Redis caching",
      "Auth, billing, reporting & admin consoles",
    ],
  },
  {
    title: "Product & UI/UX Design",
    serviceParam: "UI/UX Design",
    desc: "Crisp, intuitive product interfaces and reusable design systems that turn complex industrial and business data into effortless tools.",
    image: "/images/home/service-design.jpg",
    points: [
      "User flows, wireframes & clickable prototypes",
      "Component libraries & brand design systems",
      "Dashboard & data-visualization UX",
      "Usability audits & conversion polish",
    ],
  },
];

/* All services (services page + grids) */
export const services = [
  { title: "Industrial IoT Solutions", desc: "Machine monitoring, sensor integration and smart factory dashboards.", icon: "🏭" },
  { title: "Custom Software Development", desc: "Tailor-made business software, ERP, CRM and SaaS products.", icon: "💻" },
  { title: "Full-Stack Development", desc: "End-to-end web applications from database to interface.", icon: "🧩" },
  { title: "UI/UX & Software Design", desc: "Interfaces and design systems that users love.", icon: "🎨" },
  { title: "Website Development", desc: "Fast, responsive, SEO-ready business websites.", icon: "🌐" },
  { title: "Mobile & Web Apps", desc: "Android, iOS and cross-platform apps for your business.", icon: "📱" },
  { title: "AI & Automation", desc: "Smart automation, data insights and AI-powered features.", icon: "🤖" },
  { title: "Cloud & DevOps", desc: "Deployment, CI/CD, hosting and cloud migration.", icon: "☁️" },
  { title: "SEO & Performance", desc: "Technical SEO and speed optimization to get found on Google.", icon: "🚀" },
  { title: "Maintenance & Support", desc: "Updates, monitoring and fixes after launch.", icon: "🛠️" },
  { title: "Branding & Graphics", desc: "Logos, brand identity and social media creatives.", icon: "✨" },
  { title: "Technical Consulting", desc: "Architecture advice and technology planning for your idea.", icon: "🧠" },
];

/* Replace these with your real numbers when you have them */
export const stats = [
  { value: "12+", label: "Core Capabilities" },
  { value: "< 24h", label: "Enquiry Response" },
  { value: "100%", label: "Custom-Engineered" },
  { value: "24/7", label: "Monitoring & Support" },
];

export const industries = [
  { title: "Manufacturing", icon: "🏭", desc: "Machine monitoring, production tracking and OEE dashboards." },
  { title: "Energy & Solar", icon: "☀️", desc: "Remote monitoring and data logging for energy systems." },
  { title: "Healthcare", icon: "🩺", desc: "Clinic management, appointments and patient records." },
  { title: "Education", icon: "🎓", desc: "School, coaching and preschool management platforms." },
  { title: "Retail & E-commerce", icon: "🛒", desc: "Online stores, inventory and billing systems." },
  { title: "Logistics", icon: "🚚", desc: "Fleet tracking, route planning and shipment visibility." },
  { title: "Real Estate", icon: "🏢", desc: "Property listings, CRM and lead management." },
  { title: "Hospitality", icon: "🏨", desc: "Booking, front-desk and guest management tools." },
];

export const techCategories = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "IoT & Hardware",
  "Cloud & DevOps",
  "Tools & Servers",
];

export const techStack = [
  // Frontend
  { name: "Next.js", cat: "Frontend", short: "NX", desc: "Fast, SEO-friendly React framework for business websites and web apps." },
  { name: "React", cat: "Frontend", short: "Re", desc: "Component-based UI library for building interactive interfaces." },
  { name: "Tailwind CSS", cat: "Frontend", short: "TW", desc: "Utility-first styling for clean, consistent and responsive designs." },
  { name: "JavaScript", cat: "Frontend", short: "JS", desc: "The language of the web, used across frontend and backend." },
  { name: "Flutter", cat: "Frontend", short: "Fl", desc: "One codebase for Android and iOS mobile apps." },

  // Backend
  { name: "Node.js", cat: "Backend", short: "No", desc: "Scalable server-side JavaScript for APIs and real-time apps." },
  { name: "Express", cat: "Backend", short: "Ex", desc: "Minimal, flexible framework for building REST APIs quickly." },
  { name: "Golang", cat: "Backend", short: "Go", desc: "High-performance, concurrent backend services and IoT data pipelines." },
  { name: "Python", cat: "Backend", short: "Py", desc: "Automation, data processing, AI/ML and device scripting." },
  { name: "REST & GraphQL", cat: "Backend", short: "API", desc: "Clean APIs that connect your apps, devices and third-party services." },

  // Database
  { name: "MongoDB", cat: "Database", short: "Mo", desc: "Flexible document database, great for fast-changing data." },
  { name: "PostgreSQL", cat: "Database", short: "Pg", desc: "Reliable relational database for complex business data." },
  { name: "MySQL", cat: "Database", short: "My", desc: "Proven relational database used by countless business systems." },
  { name: "Redis", cat: "Database", short: "Rd", desc: "In-memory cache for speed, sessions and real-time features." },
  { name: "Firebase", cat: "Database", short: "Fb", desc: "Managed backend with real-time sync, auth and hosting." },

  // IoT & Hardware
  { name: "MQTT", cat: "IoT & Hardware", short: "MQ", desc: "Lightweight messaging protocol for sending sensor data reliably." },
  { name: "Modbus", cat: "IoT & Hardware", short: "Mb", desc: "Industry-standard protocol to talk to PLCs and industrial meters." },
  { name: "Raspberry Pi", cat: "IoT & Hardware", short: "Pi", desc: "Compact edge computer used as an on-site gateway." },
  { name: "ESP32", cat: "IoT & Hardware", short: "E32", desc: "Low-cost Wi-Fi/Bluetooth microcontroller for smart sensors." },
  { name: "Arduino", cat: "IoT & Hardware", short: "Ar", desc: "Rapid prototyping of sensors and control circuits." },
  { name: "Node-RED", cat: "IoT & Hardware", short: "NR", desc: "Visual flow tool to wire devices, APIs and logic together." },
  { name: "Grafana", cat: "IoT & Hardware", short: "Gr", desc: "Live dashboards and alerts for machine and sensor data." },

  // Cloud & DevOps
  { name: "AWS", cat: "Cloud & DevOps", short: "AWS", desc: "Cloud hosting, storage and IoT services that scale with you." },
  { name: "Docker", cat: "Cloud & DevOps", short: "Dk", desc: "Containers that make deployment consistent on any server." },
  { name: "Nginx", cat: "Cloud & DevOps", short: "Ng", desc: "Fast web server and reverse proxy with SSL setup." },
  { name: "GitHub Actions", cat: "Cloud & DevOps", short: "CI", desc: "Automated testing and deployment on every code push." },
  { name: "Vercel", cat: "Cloud & DevOps", short: "Vc", desc: "Instant global hosting for Next.js applications." },
  { name: "Linux", cat: "Cloud & DevOps", short: "Lx", desc: "Stable, secure server environment for production systems." },

  // Tools & Servers
  { name: "PuTTY", cat: "Tools & Servers", short: "Pu", desc: "SSH client for secure remote server and device management." },
  { name: "SSH", cat: "Tools & Servers", short: "SSH", desc: "Encrypted remote access for deployment and maintenance." },
  { name: "Git", cat: "Tools & Servers", short: "Gi", desc: "Version control so every change is tracked and recoverable." },
  { name: "Postman", cat: "Tools & Servers", short: "Pm", desc: "API testing and documentation during development." },
  { name: "Figma", cat: "Tools & Servers", short: "Fg", desc: "Collaborative UI design and prototyping." },
  { name: "VS Code", cat: "Tools & Servers", short: "VS", desc: "Our main code editor with a rich extension ecosystem." },
];

export const whyUs = [
  { title: "Zero Template Bloat", desc: "Every system is architected from scratch around your exact operational workflow and growth goals." },
  { title: "Hardware + Cloud Fluency", desc: "One integrated team handling both shop-floor electronics/PLCs and modern cloud applications." },
  { title: "Transparent Milestones", desc: "Weekly progress demos, clear technical decisions, and honest timelines with zero jargon." },
  { title: "Long-Term Reliability", desc: "Proactive monitoring, security updates, and continuous improvements long after go-live." },
];

export const process = [
  { step: "01", title: "Discover", desc: "We map your machines, workflows, goals, and budget." },
  { step: "02", title: "Architect", desc: "We design the UI, data flow, and system blueprint for approval." },
  { step: "03", title: "Engineer", desc: "We build hardware integrations and software with clean, tested code." },
  { step: "04", title: "Deploy & Scale", desc: "We launch smoothly and support your team as operations grow." },
];

export const faqs = [
  { q: "How long does a typical project take?", a: "Simple websites take 1–2 weeks. Custom software and IoT systems usually take 4–12 weeks depending on scope. You get a clear timeline before we start." },
  { q: "Do you work with small businesses?", a: "Yes. We work with startups, small businesses and established companies. We will suggest a solution that fits your budget." },
  { q: "Can you connect existing machines to IoT?", a: "In most cases, yes. We can integrate sensors, PLCs and gateways with older equipment too. We will review your setup first." },
  { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, monitoring and improvement plans after your project goes live." },
  { q: "How do we get started?", a: "Send us a message on the contact page. We reply within 24 hours and set up a short call to discuss your idea." },
];




export const aboutData = {
  intro:
    "XoomGrid is a Pune-based engineering studio connecting physical operations with modern digital products — from industrial IoT and edge gateways to custom software and cloud platforms.",
  story: [
    "XoomGrid was built around one clear idea: connecting dots, creating values. Most businesses still run on disconnected silos — shop-floor machines on one side, spreadsheets and fragmented software on the other.",
    "We unify the entire stack. Whether it is a PLC sensor on a manufacturing line, an executive dashboard on mobile, or a customer-facing web platform, we engineer every layer so your business operates as one connected grid.",
    "We never force your team into rigid templates. Every project starts with clear architecture, transparent milestones, and dedicated post-launch support.",
  ],
  mission:
    "To connect machines, data, and software into unified, dependable systems that create measurable value for every client.",
  vision:
    "To be the engineering partner businesses rely on to modernize operations from the factory floor to the cloud.",
  values: [
    { icon: "🎯", title: "Built Around You", desc: "No templates. Every solution starts from your goals and workflow." },
    { icon: "🔍", title: "Quality in Detail", desc: "Clean code, careful design and proper testing before anything ships." },
    { icon: "💬", title: "Clear Communication", desc: "Regular updates, honest timelines and no unnecessary jargon." },
    { icon: "🛡️", title: "Security & Reliability", desc: "Systems designed to run stably in real, demanding environments." },
    { icon: "⏱️", title: "On-Time Delivery", desc: "We respect your deadlines and agree on milestones upfront." },
    { icon: "🤝", title: "Long-Term Support", desc: "We stay with you after launch with maintenance and improvements." },
  ],
  highlights: [
    "Industrial IoT & hardware integration",
    "Custom software, ERP & SaaS",
    "Full-stack web & mobile apps",
    "UI/UX and product design",
  ],
};


export const serviceCategories = [
  "All",
  "Industrial & IoT",
  "Software",
  "Web & Mobile",
  "Design & Branding",
  "Cloud & Support",
];

export const serviceDetails = [
  {
    slug: "industrial-iot",
    cat: "Industrial & IoT",
    icon: "🏭",
    title: "Industrial-Grade IoT Solutions",
    desc: "Connect machines, sensors and plants to the cloud with systems built for real industrial conditions.",
    features: [
      "Sensor, PLC & gateway integration",
      "Real-time monitoring dashboards",
      "Predictive maintenance & alerts",
      "MQTT, Modbus & secure data pipelines",
    ],
    tag: "Core Service",
  },
  {
    slug: "custom-software",
    cat: "Software",
    icon: "💻",
    title: "Custom Software Development",
    desc: "Business software built around your exact workflow instead of forcing you into a template.",
    features: [
      "ERP, CRM & workflow automation",
      "SaaS products & MVPs",
      "API development & integrations",
      "Scalable, secure architecture",
    ],
    tag: "Core Service",
  },
  {
    slug: "full-stack",
    cat: "Software",
    icon: "🧩",
    title: "Full-Stack Development",
    desc: "Complete web applications from database to interface, built with modern and maintainable technology.",
    features: [
      "Next.js, React & Node.js",
      "REST & GraphQL APIs",
      "SQL & NoSQL databases",
      "Auth, payments & admin panels",
    ],
    tag: "Core Service",
  },
  {
    slug: "ai-automation",
    cat: "Software",
    icon: "🤖",
    title: "AI & Automation",
    desc: "Remove repetitive work and turn your data into useful insights with practical automation.",
    features: [
      "Workflow & process automation",
      "Data analysis & reporting",
      "AI-powered features in your apps",
      "Alerts and smart decision rules",
    ],
  },
  {
    slug: "consulting",
    cat: "Software",
    icon: "🧠",
    title: "Technical Consulting",
    desc: "Clear technical direction before you spend on development, so you build the right thing first.",
    features: [
      "Architecture & technology planning",
      "Feasibility review for IoT ideas",
      "Cost and timeline estimation",
      "Code and system audits",
    ],
  },
  {
    slug: "website-development",
    cat: "Web & Mobile",
    icon: "🌐",
    title: "Website Development",
    desc: "Fast, responsive and search-friendly websites that present your business professionally.",
    features: [
      "Business & company websites",
      "E-commerce stores",
      "CMS and easy content editing",
      "Mobile-first responsive design",
    ],
    tag: "Popular",
  },
  {
    slug: "mobile-apps",
    cat: "Web & Mobile",
    icon: "📱",
    title: "Mobile & Web Apps",
    desc: "Apps your team and customers use daily on Android, iOS and the browser.",
    features: [
      "Android & iOS apps",
      "Cross-platform with Flutter",
      "Progressive web apps",
      "App maintenance & updates",
    ],
  },
  {
    slug: "seo-performance",
    cat: "Web & Mobile",
    icon: "🚀",
    title: "SEO & Performance",
    desc: "Get found on Google and keep visitors with a site that loads quickly.",
    features: [
      "Technical SEO setup",
      "Speed & Core Web Vitals tuning",
      "Metadata, sitemap & schema",
      "Analytics and tracking setup",
    ],
  },
  {
    slug: "ui-ux-design",
    cat: "Design & Branding",
    icon: "🎨",
    title: "UI/UX & Software Design",
    desc: "Clear interfaces and design systems that make complex software simple to use.",
    features: [
      "Wireframes & interactive prototypes",
      "UI design & design systems",
      "UX research & usability audits",
      "Dashboard & product design",
    ],
    tag: "Popular",
  },
  {
    slug: "branding",
    cat: "Design & Branding",
    icon: "✨",
    title: "Branding & Graphics",
    desc: "A consistent visual identity across your website, documents and social media.",
    features: [
      "Logo & brand identity",
      "Social media creatives",
      "Brochures & presentations",
      "Brand style guides",
    ],
  },
  {
    slug: "cloud-devops",
    cat: "Cloud & Support",
    icon: "☁️",
    title: "Cloud & DevOps",
    desc: "Reliable deployment and hosting so your software stays fast, secure and online.",
    features: [
      "Server setup & SSL (Nginx, Linux)",
      "Docker & CI/CD pipelines",
      "AWS & cloud migration",
      "Backups and monitoring",
    ],
  },
  {
    slug: "maintenance-support",
    cat: "Cloud & Support",
    icon: "🛠️",
    title: "Maintenance & Support",
    desc: "We keep your systems updated, secure and improving long after launch.",
    features: [
      "Bug fixes & security updates",
      "Uptime and error monitoring",
      "Feature improvements",
      "Priority support plans",
    ],
  },
];

export const pipelineSteps = [
  { icon: "📡", title: "Sensors & Machines", desc: "Temperature, current, vibration, flow and more, read from your equipment." },
  { icon: "🔌", title: "Edge Gateway", desc: "A Raspberry Pi or ESP32 collects, filters and securely forwards the data." },
  { icon: "☁️", title: "Cloud Platform", desc: "Data is stored, processed and protected, with rules and alerts running." },
  { icon: "📊", title: "Dashboards & Alerts", desc: "Live screens, reports and notifications on web and mobile." },
];

export const engagementModels = [
  {
    title: "Fixed-Scope Project",
    desc: "Best when you know what you need. Agreed features, timeline and cost before we start.",
    points: ["Clear scope & milestones", "Defined delivery date", "Handover with documentation"],
    highlight: false,
  },
  {
    title: "Ongoing Development",
    desc: "Best for products that keep growing. We work with you continuously, month after month.",
    points: ["Flexible, evolving priorities", "Regular progress reviews", "Fast iteration on feedback"],
    highlight: true,
  },
  {
    title: "Support Plan",
    desc: "Best after launch. We maintain, monitor and improve what is already live.",
    points: ["Updates & security fixes", "Monitoring and backups", "Priority response"],
    highlight: false,
  },
];


export const contactData = {
  hours: "Mon – Sat, 10:00 AM – 7:00 PM IST",
  whatsapp: "919764007155", // country code + number, no + or spaces
  services: [
    "Industrial IoT",
    "Custom Software",
    "Full-Stack Development",
    "UI/UX Design",
    "Website",
    "Mobile App",
    "AI & Automation",
    "Cloud & DevOps",
    "SEO",
    "Maintenance & Support",
    "Not sure yet",
  ],
  budgets: [
    "Under ₹25K",
    "₹25K – ₹50K",
    "₹50K – ₹1L",
    "₹1L – ₹5L",
    "₹5L+",
    "Not decided",
  ],
  timelines: [
    "As soon as possible",
    "Within 1 month",
    "1 – 3 months",
    "Flexible",
  ],
  steps: [
    { title: "You send the details", desc: "Tell us about your idea, machine or problem." },
    { title: "We review it", desc: "We study your requirements and prepare questions." },
    { title: "We reply in 24 hours", desc: "You get a response and a short call invite." },
    { title: "Plan and quote", desc: "A clear scope, timeline and cost, with no obligation." },
  ],
};