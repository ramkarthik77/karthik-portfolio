// Public portfolio content. Keep employer-specific implementation details out of this model.
export const profile = {
  name: "Karthik Guduri",
  role: "Enterprise Platform Architect | Engineering & Innovation",
  tagline: "Building resilient digital platforms through architecture, engineering leadership, cloud modernization and intelligent automation.",
  location: "United States",
  siteUrl: "https://karthik-guduri-portfolio.pages.dev",
  linkedin: "https://www.linkedin.com/in/karthik-g-a78406120",
  github: "https://github.com/ramkarthik77",
  avatarUrl: null as string | null,
  introVideo: null as string | null,
  introPoster: null as string | null,
  aboutHeading: "Engineering today. Architecting tomorrow.",
  about: [
    "I am an Enterprise Platform Architect with over 16 years of experience across software engineering, enterprise architecture, cloud transformation and technology innovation.",
    "My journey from hands-on software development to enterprise platform leadership has shaped how I approach complex technology challenges. Having worked across healthcare, telecommunications, financial services and enterprise software, I bring a multidisciplinary perspective to building scalable, secure and resilient digital ecosystems.",
    "I believe great architecture goes beyond technology. It connects business strategy, engineering excellence, operational reliability and long-term sustainability. My approach combines strategic thinking with hands-on engineering, enabling teams to simplify complexity and deliver meaningful outcomes.",
    "I am particularly passionate about artificial intelligence, agentic systems, intelligent automation and emerging technologies. I actively explore how these capabilities can transform the way organizations design, build, secure and operate enterprise platforms.",
    "For me, innovation is not simply adopting the next technology. It is challenging conventional approaches, solving meaningful problems and building solutions that create lasting value.",
  ],
  stats: [
    { value: "16+", label: "Years of experience" },
    { value: "5", label: "Organizations" },
    { value: "8", label: "Enterprise case studies" },
    { value: "7", label: "Innovation initiatives" },
  ],
  careerStats: [
    { value: "3", label: "Major industries" },
    { value: "10+", label: "Years in AEM" },
  ],
  career: [
    {
      company: "AbbVie (Allergan Aesthetics)", role: "AEM Cloud Architect / Sr. AEM Engineer",
      period: "Oct 2022 — Present", chapter: "Enterprise Platform Transformation",
      points: [
        "Architect and modernize enterprise digital platforms supporting multi-brand ecosystems.",
        "Develop reusable capabilities, architecture standards and governance practices.",
        "Guide cloud migration planning, delivery automation and AI-assisted engineering.",
        "Collaborate across teams to strengthen platform security, operational reliability and engineering quality.",
      ],
    },
    {
      company: "T. Rowe Price", role: "Sr. AEM Engineer",
      period: "Jun 2021 — Sep 2022", chapter: "Enterprise Digital Modernization",
      points: [
        "Contributed to enterprise cloud deployment modernization and reusable content architecture.",
        "Developed structured content models, components and API-driven content delivery capabilities.",
      ],
    },
    {
      company: "T-Mobile", role: "AEM Developer → Technical Lead → Sr. Full Stack Developer",
      period: "Oct 2015 — Jun 2021", chapter: "Engineering at Enterprise Scale",
      points: [
        "Nearly six years of engineering across consumer and business Web, Customer Care and Retail Web applications.",
        "Contributed to AEM and full-stack digital experiences, frontend modernization and enterprise integrations.",
        "Led technical delivery and collaborated across product and engineering teams to build maintainable applications.",
      ],
    },
    {
      company: "Adobe Systems", role: "AEM Support Engineer",
      period: "Oct 2014 — Oct 2015", chapter: "Mastering Enterprise Platforms",
      points: [
        "Worked with enterprise customers to understand complex AEM technical challenges, diagnose issues and support platform reliability.",
        "Built a foundation in enterprise architecture, troubleshooting and customer-focused engineering.",
      ],
    },
    {
      company: "Covansys", role: "Java Developer",
      period: "Jun 2010 — Jun 2014", chapter: "The Engineering Foundation",
      points: [
        "Developed Java-based enterprise applications, transaction workflows, integrations and database-backed capabilities.",
      ],
    },
  ],
  telecomDomains: [
    { name: "Web", platforms: [
      { name: "My T-Mobile", description: "Consumer self-service and engagement; AEM, frontend and full-stack integration.", url: "https://my.t-mobile.com/" },
      { name: "T-Mobile for Business", description: "B2B digital experiences, content architecture, digital asset delivery and CRM lead capture.", url: "https://www.t-mobile.com/business" },
    ] },
    { name: "Care", platforms: [
      { name: "Customer Care applications", description: "Frontline web application modernization, Angular and server-side rendering, content integration and technical leadership.", url: "" },
    ] },
    { name: "Retail", platforms: [
      { name: "Retail Web applications", description: "Employee-facing web application engineering, enterprise integration and reusable development practices.", url: "" },
    ] },
  ],
  whatIDo: [
    { title: "Enterprise Architecture", body: "Design scalable, reusable platform capabilities and integration patterns that align business needs, digital experiences and long-term governance.", tags: ["Platform architecture", "Integration", "Multi-brand ecosystems"], flow: ["Business capabilities", "Platform design", "Digital experiences"] },
    { title: "Cloud Transformation", body: "Approach cloud modernization with phased migration strategies, reusable deployment practices and readiness validation across cloud-native and hybrid environments.", tags: ["AEM Cloud Service", "Cloud Manager", "AWS", "Azure"], flow: ["Estate assessment", "Modernization roadmap", "Readiness review"] },
    { title: "AI & Agentic Engineering", body: "Explore multi-agent workflows and AI-assisted engineering that combine intelligent automation, evidence-based validation and human oversight.", tags: ["LLMs", "Agentic workflows", "Prompt engineering"], flow: ["Scoped plan", "Human oversight", "Validated change"] },
    { title: "Security & Governance", body: "Embed secure-by-design principles, DevSecOps practices, risk-based remediation and engineering governance throughout the delivery lifecycle.", tags: ["DevSecOps", "Security governance", "Snyk"], flow: ["Risk assessment", "Remediation", "Evidence-based review"] },
    { title: "Digital Experience Platforms", body: "Develop enterprise content platforms, structured and headless content, omnichannel delivery, personalization and reusable content engineering.", tags: ["AEM", "Content Fragments", "Headless", "EDS"], flow: ["Content models", "Authoring", "Omnichannel delivery"] },
    { title: "Full Stack Engineering", body: "Connect frontend applications, backend services and APIs with maintainable engineering patterns and reliable enterprise integrations.", tags: ["Java", "TypeScript", "React", "Angular", "REST"], flow: ["User interface", "Service APIs", "Enterprise integration"] },
    { title: "Platform Engineering & DevOps", body: "Build repeatable engineering workflows through CI/CD, delivery orchestration, release validation and shared standards.", tags: ["GitHub Actions", "Cloud Manager", "Maven"], flow: ["Code", "Quality gates", "Release"] },
    { title: "Reliability & Observability", body: "Improve operational visibility, performance and service continuity using monitoring, telemetry and evidence-driven engineering decisions.", tags: ["New Relic", "Splunk", "ELK"], flow: ["Telemetry", "Investigation", "Reliability improvements"] },
    { title: "Edge Computing", body: "Explore distributed web delivery, CDN patterns, edge-native capabilities and intelligent caching for responsive experiences.", tags: ["CDN", "Caching", "Edge-native delivery"], flow: ["Content and services", "Edge delivery", "Audience"] },
    { title: "Emerging Technology Research", body: "Study emerging AI, autonomous engineering and quantum computing to understand practical applications, limitations and opportunities.", tags: ["Quantum computing research", "Autonomous engineering"], flow: ["Research", "Experiment", "Evaluate"] },
  ],
  technologyGroups: [
    { title: "Adobe ecosystem", tags: ["AEM 6.5", "AEM as a Cloud Service", "Edge Delivery Services", "Apache Sling", "OSGi", "JCR", "HTL"] },
    { title: "Cloud & delivery", tags: ["AWS", "Azure", "Docker", "CDN"] },
    { title: "AI engineering", tags: ["LLMs", "Agentic workflows", "Prompt engineering", "AI-assisted automation"] },
    { title: "Backend", tags: ["Java", "Node.js", "REST"] },
    { title: "Frontend", tags: ["React", "Angular", "TypeScript", "JavaScript"] },
    { title: "DevSecOps", tags: ["GitHub Actions", "Cloud Manager", "Maven", "Snyk"] },
    { title: "Observability", tags: ["New Relic", "Splunk", "ELK"] },
    { title: "Enterprise integrations", tags: ["Salesforce", "Content APIs", "Translation frameworks"] },
    { title: "Research & learning", tags: ["Quantum computing", "Autonomous engineering"] },
  ],
  leadershipHeading: "Leading Through Engineering Excellence",
  leadershipIntro: "I believe engineering leadership starts with creating clarity, empowering engineers and establishing a shared vision for sustainable innovation. I combine architectural direction, hands-on engineering, strategic decisions and cross-functional collaboration to build engineering capabilities, strengthen standards and deliver reliable, secure enterprise solutions.",
  leadership: [
    { title: "Technology Strategy", body: "Connect architectural direction and technology decisions with business priorities and sustainable long-term roadmaps." },
    { title: "Engineering Excellence", body: "Encourage maintainable engineering, quality standards, repeatable delivery practices and continuous improvement." },
    { title: "Enterprise Transformation", body: "Guide teams through modernization with practical roadmaps, shared capabilities and thoughtful change management." },
    { title: "Governance & Accountability", body: "Create clarity around ownership, design standards, risk, validation and responsible engineering decisions." },
    { title: "Innovation Leadership", body: "Encourage experimentation and evidence-based adoption of new technologies while maintaining human oversight." },
    { title: "Cross-Functional Collaboration", body: "Build shared understanding across architecture, engineering, product and business stakeholders." },
  ],
  leadershipFramework: [
    { title: "Discover", body: "Understand the problem." },
    { title: "Architect", body: "Design the solution." },
    { title: "Align", body: "Build consensus." },
    { title: "Execute", body: "Deliver incrementally." },
    { title: "Validate", body: "Measure and verify." },
    { title: "Evolve", body: "Improve continuously." },
  ],
  leadershipStatement: "Build platforms that scale, empower people to innovate, and create engineering practices that outlast individual projects.",
  products: [
    { title: "Intelligent Migration Engineering", type: "Modernization research", body: "Exploring AI-driven content migration, automated transformation, structured validation and scalable modernization workflows.", status: "In development", stages: ["Discover", "Transform", "Validate", "Review"], url: "" },
    { title: "Agentic Engineering Systems", type: "AI research", body: "Researching intelligent engineering workflows with autonomous planning, controlled execution, automated validation and human oversight.", status: "Research", stages: ["Plan", "Approve", "Execute", "Validate"], url: "" },
    { title: "Generative Engine Optimization", type: "Content discovery research", body: "Exploring how to structure, evaluate and optimize content for discovery across AI search and answer engines.", status: "Research", stages: ["Structure", "Evaluate", "Optimize", "Review"], url: "" },
    { title: "AI-Driven Security Research", type: "Security research", body: "Exploring AI applications in software security, engineering governance and evidence-based risk assessment.", status: "Experimental", stages: ["Research", "Assess", "Validate", "Review"], url: "" },
    { title: "Edge-Native Computing", type: "Distributed systems research", body: "Experimenting with distributed computing, edge-native applications, intelligent caching and modern web delivery.", status: "Research", stages: ["Hypothesize", "Experiment", "Test", "Evaluate"], url: "" },
    { title: "Next-Generation Content Engineering", type: "Content engineering research", body: "Exploring intelligent authoring, collaborative workflows and modern publishing experiences.", status: "Concept research", stages: ["Author", "Collaborate", "Review", "Publish"], url: "" },
    { title: "Tomorrow AI Land", type: "AI education", body: "A public AI education initiative focused on guided learning, hands-on labs, practical experimentation and projects.", status: "Public learning initiative", stages: ["Learn", "Experiment", "Build", "Share"], url: "https://www.tomorrowailand.us/" },
  ],
  work: [
    { title: "Enterprise Cloud Transformation", org: "AbbVie", industry: "Healthcare", body: "Modernize a multi-brand enterprise digital platform while maintaining continuity, stability and a clear path for teams adopting cloud services.", decision: "Contributed architecture leadership, phased modernization planning, reusable migration and deployment practices, readiness validation and cross-team coordination.", outcome: "A modernization roadmap and engineering practices supporting cloud adoption, standardized delivery and scalable platform evolution.", stack: ["AEM as a Cloud Service", "Cloud Manager", "Cloud architecture"], url: "" },
    { title: "Global Multi-Brand Digital Platform", org: "AbbVie", industry: "Healthcare", body: "Support a diverse digital ecosystem across brands, languages and regions while balancing shared capabilities with local content needs.", decision: "Developed reusable content structures and components, localization and translation integration practices, and architecture guidance for governance and local ownership.", outcome: "Reusable content and localization capabilities supporting consistent digital experiences and flexible content operations.", stack: ["AEM", "Content architecture", "Localization"], url: "" },
    { title: "Platform Reliability & Observability", org: "AbbVie", industry: "Healthcare", body: "Strengthen operational visibility, platform reliability and resilience to support sustainable enterprise digital operations.", decision: "Contributed proactive monitoring, reporting, observability practices and evidence-based investigation to inform engineering decisions.", outcome: "Dashboard and reporting capabilities supporting engineering visibility and ongoing operational improvement.", stack: ["New Relic", "Splunk", "ELK"], url: "" },
    { title: "Financial Services Digital Modernization", org: "T. Rowe Price", industry: "Finance", body: "Modernize digital content engineering and deployment practices for enterprise financial services experiences.", decision: "Contributed cloud deployment practices, reusable content models and components, and API-driven content delivery.", outcome: "Structured content and deployment capabilities supporting reusable, flexible digital experiences.", stack: ["AEM", "Cloud Manager", "Headless", "REST", "Content Fragments"], url: "" },
    { title: "Consumer Digital Experience Engineering", org: "T-Mobile", industry: "Telecom", body: "Support online consumer self-service and engagement through web experiences connecting content and application functionality.", decision: "Contributed AEM and full-stack engineering, frontend development, content management and application integration.", outcome: "Digital experience engineering capabilities supporting consumer engagement on My T-Mobile.", stack: ["AEM", "JavaScript", "Frontend", "Application integration"], url: "https://my.t-mobile.com/" },
    { title: "Enterprise B2B Digital Experience", org: "T-Mobile", industry: "Telecom", body: "Connect business marketing, customer engagement and sales through rich digital experiences and enterprise services.", decision: "Contributed content architecture, AWS S3-based digital asset management, Dynamic Media delivery and Salesforce lead capture.", outcome: "Content, media delivery and CRM integration capabilities supporting B2B engagement.", stack: ["AEM", "AWS S3", "Dynamic Media", "Salesforce"], url: "https://www.t-mobile.com/business" },
    { title: "Frontline Customer Care Modernization", org: "T-Mobile", industry: "Telecom", body: "Modernize frontline customer care web applications while supporting maintainable interfaces and independent content publishing.", decision: "Led migration from legacy web applications to component-driven Angular, introduced server-side rendering and supported AEM content integration.", outcome: "Component-based application architecture and content publishing capabilities supporting ongoing engineering and editorial workflows.", stack: ["Angular", "TypeScript", "Angular Universal", "Node.js", "AEM"], url: "" },
    { title: "Enterprise Retail Applications", org: "T-Mobile", industry: "Telecom", body: "Support employee-facing retail digital experiences with maintainable web application engineering and enterprise integrations.", decision: "Contributed frontend and web application development, integration engineering and reusable development practices.", outcome: "Web engineering capabilities supporting employee-facing retail applications and consistent application development.", stack: ["Web applications", "Frontend engineering", "Enterprise integration"], url: "" },
  ],
  futureHeading: "Architecting the Next Era of Technology",
  future: "I envision intelligent, adaptive and interconnected platforms where AI agents enhance human creativity and strategic thinking. My focus is on bridging research and practical adoption, continuously learning and exploring how emerging technologies can help organizations build, secure and operate their platforms more effectively.",
  visionStatement: "The future is not something we wait for. It is something we engineer.",
  researchAreas: [
    { title: "Agentic Artificial Intelligence", status: "Active exploration" },
    { title: "Autonomous Engineering", status: "Active exploration" },
    { title: "Intelligent Enterprise Platforms", status: "Active exploration" },
    { title: "AI-Native Cybersecurity", status: "Research" },
    { title: "Distributed & Edge Computing", status: "Research and experiments" },
    { title: "Quantum Computing", status: "Learning and research" },
  ],
  roadmap: [
    { title: "Foundation", body: "Enterprise architecture" },
    { title: "Evolution", body: "AI-native engineering" },
    { title: "Transformation", body: "Intelligent enterprise systems" },
    { title: "Next frontier", body: "Quantum & emerging technology research" },
  ],
  personalStatement: "Never stop learning. Never stop engineering. Never stop innovating.",
  education: [
    { degree: "M.S., Computer Science", place: "University of Central Missouri", country: "United States" },
    { degree: "B.Tech, Computer Science", place: "Jawaharlal Nehru Technological University Kakinada (JNTUK)", country: "India" },
  ],
  learning: ["Artificial intelligence", "Quantum computing", "Enterprise architecture", "Engineering leadership", "Cybersecurity"],
  contactHeading: "Great ideas begin with a conversation.",
  contact: "I welcome opportunities to connect with technology leaders, architects, engineers and innovators to exchange ideas on architecture, engineering and emerging technology.",
  resumeNote: "Résumé available upon request via LinkedIn.",
};

export type CaseStudy = (typeof profile.work)[number];
export const industries = ["All", "Healthcare", "Finance", "Telecom"] as const;
export type Industry = (typeof industries)[number];
export function filterCaseStudies(industry: Industry, projects = profile.work) {
  return industry === "All" ? projects : projects.filter((project) => project.industry === industry);
}
