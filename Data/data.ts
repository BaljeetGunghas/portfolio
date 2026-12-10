// ===== PERSONAL INFO =====
export const BaseInfo = {
  name: "Baljeet Singh",
  position: "Senior Software Engineer",
  tagline: "Architecting high-performance systems that scale",
  description:
    "4+ years building production-grade web applications. Specialized in full-stack development, system architecture, and performance optimization. Led teams, mentored engineers, and shipped products used by 100k+ users.",
  profilePic: "/images/hero.png",
};

// ===== ABOUT SECTION =====
export const aboutInfo = {
  title: "Full-Stack Engineer | System Design | Technical Leadership",
  description:
    "With 4+ years of professional experience, I specialize in building scalable, high-performance web applications. I approach engineering with an ownership mindset—architecting systems that not only work but scale, optimizing for performance and reliability, and mentoring teams to deliver excellence.",
  yearsExp: "4+",
  appsShipped: "4",
  usersServed: "100k+",
  performanceWins: "40%",
};

// ===== CORE EXPERTISE (Previously Services) =====
export const expertiseData = [
  {
    id: 1,
    title: "Full-Stack Product Engineering",
    description: "Building end-to-end web applications from architecture to deployment. I own the entire product lifecycle.",
    icon: "/images/s1.png",
    impact: "Reduced time-to-market, improved code quality, fewer production incidents",
  },
  {
    id: 2,
    title: "System Architecture & Design",
    description: "Designing systems from first principles that handle scale and complexity. Evaluating trade-offs and choosing appropriate patterns.",
    icon: "/images/s2.png",
    impact: "40% reduction in API latency, ability to scale to 100k+ concurrent users",
  },
  {
    id: 3,
    title: "Performance Engineering & Optimization",
    description: "Making applications fast at all layers. I've reduced API response times by 60% and improved web performance by 40%.",
    icon: "/images/s3.png",
    impact: "8% improvement in conversion rates, 12% improvement in user retention, cost savings on infrastructure",
  },
  {
    id: 4,
    title: "API Architecture & Design",
    description: "Building robust, scalable RESTful APIs that are intuitive, maintainable, and perform at scale.",
    icon: "/images/s4.png",
    impact: "Faster integration for partners, reduced support tickets, scalable architecture",
  },
  {
    id: 5,
    title: "Database Design & Optimization",
    description: "Schema design, indexing, and query performance. I've improved query performance by 60% through strategic optimizations.",
    icon: "/images/s5.png",
    impact: "Faster queries, reduced database costs, ability to serve more users",
  },
  {
    id: 6,
    title: "Technical Leadership & Mentorship",
    description: "Mentoring junior engineers, establishing code quality standards, and guiding architectural decisions. I've mentored 3+ engineers.",
    icon: "/images/s6.png",
    impact: "Better code quality, faster team onboarding, reduced technical debt, improved team morale",
  },
  {
    id: 7,
    title: "Frontend Performance & UX",
    description: "Building high-performance React applications optimized for user experience and conversion.",
    icon: "/images/s7.png",
    impact: "Faster page loads, reduced bounce rates, improved user satisfaction, higher conversions",
  },
  {
    id: 8,
    title: "Cloud Architecture & DevOps",
    description: "Managing deployment pipelines, cloud infrastructure, monitoring, and alerting. Ensuring systems are reliable and scale efficiently.",
    icon: "/images/s8.png",
    impact: "Faster deployments, reduced downtime, better visibility into system health, cost optimization",
  },
];

// ===== FEATURED CASE STUDIES (Previously Projects) =====
export const caseStudyData = [
  {
    id: 1,
    title: "InterviewMentor AI — AI Interview Preparation Platform",
    image: "/images/interview-mentor-ai.png",
    url: "https://interview-mentor-ai07-wine.vercel.app/",
    role: "Full-Stack Engineer (Solo Project)",
    duration: "Personal Project",
    users: "AI-powered mock interviews",
    impact: "End-to-end AI platform with voice, avatar, PDF reports & payments",
    problem: "Lack of accessible, personalized mock interview tools with real-time AI feedback and scoring",
    solution: "Built full-stack AI platform with Gemini API for question generation & feedback, voice responses, 3D avatar interviewer, and downloadable PDF reports",
    keyMetrics: {
      aiIntegration: "Google Gemini API — dynamic question gen & per-answer scoring",
      voiceFeatures: "Web Speech API + ElevenLabs TTS + Anam AI 3D avatar",
      pdfReports: "PDFKit-generated downloadable interview reports",
      payments: "Razorpay subscription gateway",
      deployment: "Vercel (frontend + backend serverless) + MongoDB Atlas",
    },
    techStack: ["Next.js 16", "TypeScript", "Node.js", "Express", "MongoDB", "Google Gemini API", "Tailwind CSS", "Razorpay", "ElevenLabs", "PDFKit"],
    githubUrl: "https://github.com/BaljeetGunghas/InterviewMentor-Ai",
  },
  {
    id: 2,
    title: "Velvet Haven - Room Booking Platform",
    image: "/images/velvet-haven.png",
    url: "https://velvet-haven.netlify.app/",
    role: "Full-Stack Engineer (Solo Project)",
    duration: "Personal Project",
    users: "Full-stack booking platform",
    impact: "Geolocation-based filtering, payment integration, automated email notifications",
    problem: "Need for a full-stack geolocation-based room booking platform with real-time availability",
    solution: "Built end-to-end booking platform with dynamic filtering, sorting, payment APIs, and transactional email notifications",
    keyMetrics: {
      features: "Geolocation search, dynamic filtering & sorting",
      payments: "Payment processing API integration",
      notifications: "Automated transactional email for booking confirmations",
      reviews: "Customer review modules",
    },
    techStack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/BaljeetGunghas?tab=repositories",
  },
  {
    id: 3,
    title: "Royal Matrimonial - Scalable SaaS Platform",
    image: "/images/roayl-matrimonial.png",
    url: "https://royalmatrimonial.com/",
    role: "Senior Full-Stack Engineer & Tech Lead",
    duration: "14 months (Feb 2023 - Mar 2025)",
    users: "5-10k+ active users",
    impact: "10x user growth, 62% performance improvement, mentored 3 engineers",
    problem: "High-volume user registrations, real-time messaging, scaling to handle concurrent traffic spikes",
    solution: "Redesigned from monolithic to microservices architecture with intelligent caching",
    keyMetrics: {
      apiLatency: "800ms → 300ms (62% improvement)",
      queryPerformance: "2.5s → 100ms (94% improvement)",
      bundleSize: "450KB → 270KB (40% reduction)",
      conversion: "+8%",
      retention: "+12%",
      cost: "-$15k/month",
      uptime: "99.9%",
    },
    techStack: ["React", "TypeScript", "Next.js", "Node.js", "SQL", "WebSockets", "Razorpay"],
    githubUrl: "https://github.com/BaljeetGunghas?tab=repositories",
  },
  {
    id: 4,
    title: "GoMechanic - On-demand Auto Services",
    image: "/images/go-mechanic.png",
    url: "https://www.gomechanic.in/",
    role: "Frontend Engineer",
    duration: "5 months (Oct 2022 - Feb 2023)",
    users: "50k+ daily active",
    impact: "20+ pages built, 35% performance improvement, mobile engagement +25%",
    problem: "Outdated UI affecting user experience, slow page loads on mobile",
    solution: "Rebuilt 20+ customer-facing pages from Figma designs with performance optimization",
    keyMetrics: {
      pageLoad: "4.2s → 2.7s (35% improvement)",
      mobileEngagement: "+25%",
      supportTickets: "-18%",
      lighthouse: "95+",
    },
    techStack: ["React", "TypeScript", "Next.js", "Tailwind CSS", "SCSS", "Node.js"],
    githubUrl: "https://github.com/BaljeetGunghas?tab=repositories",
  },
];

// ===== PROFESSIONAL EXPERIENCE =====
interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
  achievements: string[];
  metrics: { [key: string]: string };
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    company: 'NIIT',
    role: 'Senior Software Engineer II',
    duration: 'Jun 2025 – Present',
    description: 'Architecting and developing full-stack web applications using React, Next.js, Node.js, Express, TypeScript, and MongoDB for enterprise learning solutions with AI/GenAI integration.',
    achievements: [
      'Architect and develop full-stack web applications using React.js, Next.js, Node.js, Express.js, TypeScript, and MongoDB for enterprise learning solutions',
      'Design and implement AI-powered chatbots and skill assessment systems using LangChain and LLMs to automate learner evaluation and provide intelligent tutoring',
      'Build robust RESTful APIs and high-performance backend microservices with multi-tenant authentication and Role-Based Access Control (RBAC) for secure, scalable user workflows',
      'Develop reusable UI component libraries and implement WebSocket-based real-time communication for seamless user interactions',
      'Integrate Generative AI capabilities to create interactive AI assistants and intelligent learning management features tracking user progress, skill proficiency, and course completion',
      'Collaborate with product designers and business stakeholders to translate functional requirements into production-grade software features meeting enterprise standards',
    ],
    metrics: {
      'Team Size': '30-40+ engineers',
      'Stack': 'React, Next.js, Node.js, Express, MongoDB, TypeScript',
      'AI/LLM': 'LangChain, Generative AI',
      'Architecture': 'Multi-tenant, RBAC, WebSockets',
    },
    technologies: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'TypeScript', 'MongoDB', 'LangChain', 'Generative AI', 'WebSockets', 'REST APIs'],
  },
  {
    company: 'Royal Matrimonial',
    role: 'Senior Full-Stack Engineer & Tech Lead',
    duration: 'Feb 2023 – Mar 2025',
    description: 'Led full-stack development and technical decisions for a high-growth matrimonial SaaS platform serving 5-10k+ active users with subscription-based revenue model.',
    achievements: [
      'Led architecture redesign from monolithic to microservices → enabled 10x user growth',
      'Implemented multi-layer caching strategy reducing API latency by 62% (800ms → 300ms)',
      'Optimized database queries by 94% through strategic indexing and denormalization',
      'Designed real-time messaging system using WebSockets handling 50k+ concurrent connections',
      'Mentored 3 junior engineers through code reviews and pair programming',
      'Established code quality standards and automated CI/CD pipeline → 30% reduction in bugs',
      'Achieved 99.9% uptime across all production services',
    ],
    metrics: {
      'Users Served': '100k+',
      'API Latency Improvement': '62%',
      'Query Performance': '94% faster',
      'Conversion Rate Increase': '8%',
      'User Retention': '+12%',
      'Infrastructure Cost Savings': '$15k/month',
      'Deployment Frequency': '2/week → 10/week',
      'Production Incidents': '-50%',
    },
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'WebSockets', 'AWS', 'Docker', 'GitHub Actions'],
  },
  {
    company: 'GoMechanic',
    role: 'Frontend Engineer',
    duration: 'Oct 2022 – Feb 2023',
    description: 'Built customer-facing web pages and optimized frontend performance for on-demand automotive services platform.',
    achievements: [
      'Built and deployed 20+ customer-facing web pages from Figma designs',
      'Optimized frontend performance reducing page load time by 35%',
      'Implemented mobile-first responsive design increasing mobile engagement by 25%',
      'Integrated third-party APIs using Postman and Node.js backend',
      'Collaborated with design and product teams to ensure pixel-perfect implementations',
      'Reduced customer support tickets by 18% through better UX',
    ],
    metrics: {
      'Pages Built': '20+',
      'Page Load Time': '35% improvement',
      'Mobile Engagement': '+25%',
      'Support Tickets': '-18%',
      'Lighthouse Score': '95+',
    },
    technologies: ['React', 'TypeScript', 'HTML/CSS', 'Bootstrap', 'JavaScript', 'Node.js', 'Postman'],
  },
  {
    company: 'FareGarage',
    role: 'Frontend Engineer',
    duration: 'Jun 2022 – Oct 2022',
    description: 'Developed clean, cross-device user interfaces and maintained key user-facing modules through bug fixes, UI refinements, and performance optimizations.',
    achievements: [
      'Built and maintained 15+ web pages for customer and merchant portals',
      'Conducted UX audit identifying friction points in user flows',
      'Optimized user interactions improving engagement by 30%',
      'Established CSS guidelines and code review standards',
      'Ensured responsive design across all devices (mobile-first approach)',
      'Reduced code maintenance issues by 25% through better standards',
    ],
    metrics: {
      'Pages Built': '15+',
      'User Engagement': '+30%',
      'Mobile Usability Score': '9.2/10',
      'Maintenance Issues': '-25%',
    },
    technologies: ['HTML', 'CSS', 'SCSS', 'JavaScript', 'Bootstrap', 'Git', 'Figma'],
  },
  {
    company: 'edustoke',
    role: 'Frontend Engineer',
    duration: 'May 2022 – Jun 2022',
    description: 'Converted high-fidelity Figma mockups into fully responsive web interfaces and collaborated using Git/GitHub workflows for front-end updates on rapid sprint cycles.',
    achievements: [
      'Created 40+ web pages from Figma designs using HTML, CSS, SASS',
      'Optimized performance for low-bandwidth users improving mobile engagement by 40%',
      'Implemented component library and design system reducing development time',
      'Established Git workflow standards reducing merge conflicts by 20%',
      'Managed large-scale page development maintaining consistent quality',
      'Improved team development velocity by 25% through better processes',
    ],
    metrics: {
      'Duration': '2 months (May-Jun 2022)',
      'Focus': 'UI Conversion from Figma',
      'Collaboration': 'Git/GitHub Workflows',
    },
    technologies: ['HTML5', 'SCSS', 'JavaScript (ES6+)', 'Figma', 'Git/GitHub'],
  },
];

// ===== SKILLS DATA (Redesigned - No Percentages) =====
export const frontendSkills = [
  { id: 1, title: "React", proficiency: "Expert", years: "4+" },
  { id: 2, title: "TypeScript", proficiency: "Expert", years: "3+" },
  { id: 3, title: "Next.js", proficiency: "Advanced", years: "2+" },
  { id: 4, title: "Tailwind CSS", proficiency: "Advanced", years: "2+" },
  { id: 5, title: "HTML5/CSS3", proficiency: "Expert", years: "4+" },
  { id: 6, title: "JavaScript", proficiency: "Expert", years: "4+" },
];

export const backendSkills = [
  { id: 1, title: "Node.js", proficiency: "Advanced", years: "3+" },
  { id: 2, title: "Express", proficiency: "Advanced", years: "3+" },
  { id: 3, title: "REST APIs", proficiency: "Expert", years: "3+" },
  { id: 4, title: "System Design", proficiency: "Advanced", years: "2+" },
  { id: 5, title: "Authentication", proficiency: "Advanced", years: "2+" },
];

export const databaseSkills = [
  { id: 1, title: "PostgreSQL", proficiency: "Advanced", years: "3+" },
  { id: 2, title: "MongoDB", proficiency: "Intermediate", years: "2+" },
  { id: 3, title: "Redis", proficiency: "Advanced", years: "2+" },
  { id: 4, title: "Query Optimization", proficiency: "Expert", years: "2+" },
  { id: 5, title: "Database Design", proficiency: "Advanced", years: "2+" },
];

export const devopsSkills = [
  { id: 1, title: "AWS", proficiency: "Advanced", years: "2+" },
  { id: 2, title: "Docker", proficiency: "Intermediate", years: "1+" },
  { id: 3, title: "CI/CD", proficiency: "Advanced", years: "2+" },
  { id: 4, title: "GitHub Actions", proficiency: "Advanced", years: "1+" },
  { id: 5, title: "Monitoring", proficiency: "Intermediate", years: "1+" },
];

export const contactData = {
  phone: "+91-8685070017",
  email: "baljeetgunghas5@gmail.com",
  address: "New Delhi, India",
  linkdin: 'https://www.linkedin.com/in/dev-baljeet-gunghas-b6698421b/',
  github: 'https://github.com/BaljeetGunghas',
  instagram: 'https://www.instagram.com/baljeet_gunghas2/',
  calendly: 'https://calendly.com/baljeetgunghas5', // Add your calendly link
};

// ===== SYSTEM DESIGN PRINCIPLES =====
export const systemDesignHighlights = [
  {
    title: "Multi-Layer Caching Strategy",
    description: "Browser cache, CDN, Redis application cache, and database query caching",
    impact: "62% API latency reduction",
    project: "Royal Matrimonial",
  },
  {
    title: "Database Query Optimization",
    description: "Strategic indexing, denormalization, and query refactoring",
    impact: "94% faster queries (2.5s → 100ms)",
    project: "Royal Matrimonial",
  },
  {
    title: "Microservices Architecture",
    description: "Transitioned from monolithic to service-oriented for independent scaling",
    impact: "Enabled 10x user growth, 50% fewer incidents",
    project: "Royal Matrimonial",
  },
  {
    title: "Real-time WebSocket System",
    description: "Designed WebSocket architecture with message queue and persistence",
    impact: "<100ms message delivery, 50k+ concurrent connections",
    project: "Royal Matrimonial",
  },
];

// ===== PERFORMANCE WINS =====
export const performanceWins = [
  {
    category: "API Performance",
    metric: "API Response Time",
    before: "800ms",
    after: "300ms",
    improvement: "62%",
    impact: "8% conversion rate improvement",
  },
  {
    category: "Database",
    metric: "Query Performance",
    before: "2.5s",
    after: "100ms",
    improvement: "94%",
    impact: "Better user experience, reduced database load",
  },
  {
    category: "Frontend",
    metric: "Bundle Size",
    before: "450KB",
    after: "270KB",
    improvement: "40%",
    impact: "66% faster page load time",
  },
  {
    category: "Frontend",
    metric: "Page Load Time",
    before: "3.5s",
    after: "1.2s",
    improvement: "66%",
    impact: "Reduced bounce rate, improved engagement",
  },
  {
    category: "Cost",
    metric: "Infrastructure Costs",
    before: "Baseline",
    after: "$15k/month savings",
    improvement: "Cost Optimized",
    impact: "Significant cost reduction through optimization",
  },
];

// ===== TECHNICAL LEADERSHIP =====
export const leadershipHighlights = [
  {
    title: "Mentorship",
    description: "Mentored 3+ junior engineers through structured code reviews and pair programming",
    impact: "One junior promoted to mid-level within 12 months",
  },
  {
    title: "Code Quality Standards",
    description: "Established code review process, testing standards (90%+ coverage), and performance budgets",
    impact: "30% reduction in production bugs, 20% improvement in team velocity",
  },
  {
    title: "Architecture Design",
    description: "Led technical design reviews for system redesigns and critical features",
    impact: "Better-informed technical decisions, team alignment on architecture",
  },
  {
    title: "Knowledge Sharing",
    description: "Documented architecture decisions, created runbooks, conducted tech talks",
    impact: "Improved team knowledge, faster onboarding, reduced operational issues",
  },
];

// ===== STATS FOR HOMEPAGE =====
export const homeStats = {
  yearsExperience: "4+",
  appsShipped: "4",
  usersServed: "100k+",
  performanceImprovement: "62%",
};
