/**
 * ==========================================================================
 * PORTFOLIO CONFIGURATION — THARUN KUMAR K
 * ==========================================================================
 */

window.PORTFOLIO_DATA = {
  // 1. Personal & Brand Identity
  brandName: "Tharun.",
  pageTitle: "Tharun Kumar K — Full Stack, AI & Cloud Developer",
  heroGreeting: "hey, there",
  availabilityText: "Available for new opportunities",
  heroHeading: "I AM THARUN KUMAR K",
  heroRole: "FULL STACK DEVELOPER",
  heroSpecialization:
    "Specialized in Full Stack Development, AI Engineering, Cloud Computing, and Modern Web Applications.",
  portraitImage: "profile-cutout.png?v=6",
  portraitAlt: "Portrait of Tharun Kumar K",

  // 2. About Me Section (Zero education details — strictly skills & craft)
  aboutHeadlineParts: [
    { text: "A builder at the intersection of ", accent: false },
    { text: "full stack engineering", accent: true },
    { text: ", ", accent: false },
    { text: "AI systems", accent: true },
    { text: ", and ", accent: false },
    { text: "modern web craft", accent: true },
    { text: ".", accent: false }
  ],
  aboutParagraphs: [
    "I am Tharun Kumar K, specialized in Full Stack Development, AI Engineering, Cloud Computing, and Modern Web Applications.",
    "From crafting clean, responsive interfaces to architecting backend logic, databases, cloud deployments, and AI-enhanced workflows, I focus on building fast, reliable digital products from end to end.",
    "I enjoy turning real-world ideas into polished web experiences and collaborating with forward-thinking teams to ship software that performs."
  ],

  // 3. Services / Capabilities
  servicesTitle: "I can help you with",
  services: [
    {
      num: "01",
      title: "Full Stack Development",
      description:
        "End-to-end application development uniting clean frontend interfaces, structured backend logic, and SQL/DBMS data layers."
    },
    {
      num: "02",
      title: "AI Engineering",
      description:
        "Designing intelligent product workflows, AI-assisted automation, and practical Python/API integrations that solve real user problems."
    },
    {
      num: "03",
      title: "Cloud Computing",
      description:
        "Architecting reliable, deployment-ready web services with modern cloud concepts, Git workflows, networking fundamentals, and performance tuning."
    },
    {
      num: "04",
      title: "Modern Web Applications",
      description:
        "Building responsive, interactive, SEO-ready web applications with clean HTML5, CSS3, JavaScript, and refined motion design."
    }
  ],

  // 4. Philosophy / Vision Section
  visionBackgroundImage: "",
  visionHeading: "Turning My Vision",
  visionSubcopy:
    "into solid digital products powered by full stack engineering, AI systems, and modern cloud architecture.",
  stats: [
    { value: 4, suffix: "", label: "Core Technical Pillars" },
    { value: 3, suffix: "", label: "Live Production Web Apps" },
    { value: 100, suffix: "%", label: "Focus on Craft & Speed" }
  ],

  // 5. Skills & Technical Expertise (No education details)
  experience: [
    {
      period: "CORE 01",
      role: "Full Stack Development",
      company: "End-to-End Engineering",
      skills: ["Java", "Python", "JavaScript", "HTML5 & CSS3", "SQL & DBMS", "Object-Oriented Programming", "Data Structures & Algorithms"]
    },
    {
      period: "CORE 02",
      role: "AI Engineering",
      company: "Intelligent Systems & Automation",
      skills: ["AI Workflows", "Prompt Engineering", "LLM Integrations", "Python Scripting", "Problem Solving"]
    },
    {
      period: "CORE 03",
      role: "Cloud Computing",
      company: "Deployment & Infrastructure",
      skills: ["Cloud Fundamentals", "Git & GitHub", "GitHub Pages", "Operating Systems", "Computer Networks"]
    },
    {
      period: "CORE 04",
      role: "Modern Web Applications",
      company: "UI, Motion & Performance",
      skills: ["Responsive Design", "Interactive Modals", "GSAP Motion", "SEO & Schema.org", "VS Code"]
    }
  ],

  // 6. Featured Projects
  projectLayout: "marquee",
  projects: [
    {
      slug: "yc-26-mens-wear",
      title: "YC 26 Men's Wear",
      category: "web",
      status: "Live",
      summary:
        "Modern responsive showroom web application featuring live category filtering, product quick-view modals, WhatsApp integration, and structured SEO metadata.",
      image: "yc-menswear.png",
      tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
      liveUrl: "https://tarunkumar06102005-wq.github.io/26ycmenswear/",
      codeUrl: "https://github.com/tarunkumar06102005-wq/26ycmenswear",
      githubRepo: "tarunkumar06102005-wq/26ycmenswear",
      details:
        "YC 26 Men's Wear — Modern responsive showroom web application.\n\nKey Features Implemented:\n- Sticky navigation with scrolling brand ticker and smooth anchor navigation\n- Interactive category filtering (All Styles, Shirts, Trousers & Jeans, Ethnic & Blazers)\n- Product Quick View modal with imagery, pricing, sizing, and direct contact CTAs\n- Scroll-reveal animations via IntersectionObserver and floating Back-to-Top button\n- WhatsApp Group QR integration, click-to-call, Google Maps directions, and Schema.org JSON-LD SEO"
    },
    {
      slug: "golden-events",
      title: "Golden Events",
      category: "web",
      status: "Live",
      summary:
        "Multi-page event management & luxury décor platform featuring site-wide search, filterable Reels & photo gallery, service packages, and a WhatsApp inquiry builder.",
      image: "golden-events.png",
      tags: ["HTML5", "CSS3", "JavaScript", "Multi-Page"],
      liveUrl: "https://tarunkumar06102005-wq.github.io/golden-events/",
      codeUrl: "https://github.com/tarunkumar06102005-wq/golden-events",
      githubRepo: "tarunkumar06102005-wq/golden-events",
      details:
        "Golden Events — Multi-page celebration & event styling web application.\n\nKey Features Implemented:\n- 5-page architecture (Home, Services, Gallery, Testimonials, Connect Us)\n- Inline site-wide search bar across services, packages, and gallery items\n- Interactive WhatsApp booking form generating structured event inquiries (service, date, venue, theme)\n- Filterable @golden._.events Reels & photo gallery with media preview cards\n- Direct click-to-call, Google Maps integration, and luxury dark-and-gold responsive design"
    },
    {
      slug: "nail-bar",
      title: "NAIL BAR Studio & Academy",
      category: "web",
      status: "Live",
      summary:
        "Multi-page luxury nail studio & ISO-certified academy platform featuring 8-tab nail art filtering, live design search, gallery lightbox, and pre-filled WhatsApp booking.",
      image: "nailbar1.png",
      tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      liveUrl: "https://nailbar1.vercel.app",
      codeUrl: "",
      githubRepo: "",
      details:
        "NAIL BAR by Pavithra Manjunath — Studio & Academy web application deployed on Vercel.\n\nKey Features Implemented:\n- Multi-page architecture with clean Vercel routing (/, /services, /gallery, /testimonials, /connect)\n- 8-category style filter tabs and live keyword search across 44+ nail art designs\n- Filterable 16-photo studio & academy gallery with interactive inspection cards\n- Query-parameter pre-filled Quick Booking form generating structured WhatsApp appointment requests\n- Embedded Google Maps, Google Reviews hub, and responsive editorial typography"
    }
  ],

  // Omit template placeholder gallery unless real photos are added
  workstationSlides: [],

  // 7. Footer & Contact
  footerCta: "Ready to bring your next product vision to life?",
  copyright: "© 2026 Tharun Kumar K. All rights reserved.",
  contactEmail: "tarunkumar06102005@gmail.com",
  web3formsAccessKey: "",
  socials: [
    { label: "GitHub", url: "https://github.com/tarunkumar06102005-wq" },
    { label: "Email", url: "mailto:tarunkumar06102005@gmail.com" },
    { label: "Call (+91 9481542561)", url: "tel:+919481542561" }
  ]
};
