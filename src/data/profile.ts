// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Karthik Guduri",
  fullName: "Phaniram Karthik Guduri",
  role: "Enterprise Digital Platform Architect",
  tagline:
    "I lead the team behind 100+ AEM sites at Allergan Aesthetics. My work spans cloud migration, platform reliability and AI tools for engineers.",
  location: "United States · Remote",
  // Public address of the site. Used for canonical links, social previews and the sitemap.
  // Change this if you move to a custom domain.
  siteUrl: "https://karthik-guduri-portfolio.pages.dev",
  email: "guduriphaniram1988@gmail.com",
  linkedin: "https://www.linkedin.com/in/karthik-g-a78406120",
  github: "https://github.com/ramkarthik77",
  resumeUrl: "", // drop resume.pdf into /public and set '/resume.pdf'

  // Put your own avatar at public/models/avatar.glb and set this to '/models/avatar.glb'.
  // Leave null to show the abstract 3D platform core instead.
  avatarUrl: null as string | null,

  // Talking-avatar intro video. Put intro.mp4 (and optional intro-poster.jpg) in /public,
  // then set introVideo: '/intro.mp4'. Section stays hidden while this is null.
  introVideo: null as string | null,
  introPoster: null as string | null,

  about: [
    "I’m an enterprise digital platform architect with 16+ years of experience, from Java development and Adobe customer escalations to full-stack delivery and platform leadership. At Allergan Aesthetics, I lead engineering for a shared AEM estate serving 100+ sites. My focus is on cloud transformation, reliable delivery, security and the engineering practices that help teams operate a platform at scale.",
    "At Adobe, I worked with customers when their AEM deployments went wrong. Those escalations still guide my work at AbbVie. When a release changes behavior across dozens of sites, how quickly can we tell what changed and who needs to act?",
    "That question shapes how I design platforms. I put common release checks in the pipeline, give market teams control over local content and make production behavior visible to engineers. I stay hands-on with the code and the operating decisions that follow a release.",
  ],
  stats: [
    { value: "16+", label: "years in enterprise software engineering" },
    { value: "100+", label: "sites on the AEM platform my team leads" },
    {
      value: "3",
      label: "industries across healthcare, financial services and telecom",
    },
  ],
  leadership: [
    {
      title: "Set the boundaries of a shared platform",
      body: "A US content change should reach Canada only where the markets intend to share it. I work with teams to decide which content inherits centrally, where local editors take ownership and how translations return for review.",
    },
    {
      title: "Make release decisions repeatable",
      body: "I use pipeline checks to give every team the same starting point. For a migration wave, I look for evidence that content renders correctly, routing works and the team has a way to recover before moving traffic.",
    },
    {
      title: "Keep people accountable for AI decisions",
      body: "I use AI to draft changes, summarize evidence and surface review questions. Engineers own the scope, examine the diff and decide whether the evidence supports a release.",
    },
  ],
  whatIDo: [
    {
      title: "Platform architecture",
      body: "I design the relationship between reusable page templates, structured content and local market sites. A shared component should have a clear owner and a predictable upgrade path.",
      tags: ["AEM", "MSM", "Content Fragments"],
    },
    {
      title: "Cloud transformation",
      body: "I split migrations into waves and separate platform changes from site-specific work. Each wave tests whether configuration, deployment and publishing behave as expected.",
      tags: ["AEM Cloud Service", "OSGi", "Cloud Manager"],
    },
    {
      title: "Content delivery",
      body: "I choose between authored pages, APIs and media delivery based on who consumes the content. I define where caching belongs and which changes should invalidate a response.",
      tags: ["Dispatcher", "CDN", "Dynamic Media"],
    },
    {
      title: "Reliability and recovery",
      body: "I connect traffic trends to application errors so engineers can follow an incident from the first symptom to the affected layer. Recovery plans need a named owner and a way to verify that service is back.",
      tags: ["New Relic", "Splunk", "ELK"],
    },
    {
      title: "Security and governance",
      body: "I coordinate remediation across application and platform teams. I prioritize findings by exposure and severity, assign ownership and ask for evidence that the fix reached its intended environment.",
      tags: ["Access control", "CI/CD", "Remediation"],
    },
    {
      title: "AI engineering",
      body: "I build review workflows that keep a proposed change, its source evidence and its tests together. A reviewer can see which checks ran and which questions remain open.",
      tags: ["Agent workflows", "Code review", "Validation"],
    },
  ],
  future:
    "I’m exploring how an AI agent can show its work during a migration. My next question is whether a reviewer can trace every proposed page change back to the original content, a transformation rule and a validation result. I’m also studying where quantum computing might help with optimization problems.",
  career: [
    {
      company: "AbbVie (Allergan Aesthetics)",
      role: "AEM Cloud Architect / Sr. AEM Engineer",
      period: "Oct 2022 — Present",
      points: [
        "Lead the AEM platform team for 100+ Allergan Aesthetics sites.",
        "Architected the AEM 6.5 AMS → AEM as a Cloud Service migration with an 18-month phased roadmap.",
        "Built a custom translation connector on AEM’s Translation Integration Framework (XLIFF).",
        "Automated release checks with GitHub Actions and introduced AI-assisted code review and documentation.",
        "Coordinate platform security remediation and review release readiness with application teams.",
      ],
    },
    {
      company: "T. Rowe Price",
      role: "Sr. AEM Engineer",
      period: "Jun 2021 — Sep 2022",
      points: [
        "Moved deployments to Adobe Cloud Manager so the team could build and release through a shared pipeline.",
        "Delivered content-as-a-service via the Assets HTTP API and designed Content Fragment models and editable templates.",
      ],
    },
    {
      company: "T-Mobile",
      role: "AEM Developer → Lead → Sr. Full Stack Developer",
      period: "Oct 2015 — Jun 2021",
      points: [
        "Built the T-Mobile for Business marketing site with AWS-hosted DAM, Dynamic Media and Salesforce lead capture.",
        "Led the Customer Care frontline app: jQuery → Angular with server-side rendering (Angular Universal).",
        "Built the eServices shopping-cart experience on AEM and AngularJS.",
      ],
    },
    {
      company: "Adobe Systems",
      role: "AEM Support Engineer",
      period: "Oct 2014 — Oct 2015",
      points: [
        "Handled enterprise AEM escalations by tracing customer code, logs and deployment behavior to isolate the source of production issues.",
      ],
    },
    {
      company: "Covansys",
      role: "Java Developer",
      period: "Jun 2010 — Jun 2014",
      points: [
        "Built J2EE modules for search, credit authentication and purchase flows (JSP, JMS/MQ, JDBC, PL/SQL).",
      ],
    },
  ],

  // Distinguish experimental work from publicly available products.
  products: [
    {
      title: "Fluxa",
      type: "Migration engineering",
      body: "I built a workflow that inventories a site, maps source pages to target structures and checks the result. A migration run can produce evidence for a reviewer before delivery.",
      status: "In development",
      stages: ["Discover", "Map", "Transform", "Validate"],
      url: "",
    },
    {
      title: "Nexora",
      type: "AI engineering",
      body: "I designed a workspace where an engineer can review a proposed plan, approve its scope and inspect the resulting changes. If the work expands, execution pauses for another decision.",
      status: "Local prototype",
      stages: ["Plan", "Approve", "Execute", "Review"],
      url: "",
    },
    {
      title: "GEO Intelligence",
      type: "Content discovery",
      body: "I’m testing how to evaluate whether a page gives answer engines enough context to interpret its content. A bounded crawl turns page-level observations into an editorial review list.",
      status: "Local prototype",
      stages: ["Sample", "Analyze", "Prioritize", "Review"],
      url: "",
    },
    {
      title: "Security Intelligence",
      type: "Evidence review",
      body: "This Nexora prototype groups code and configuration findings by the evidence behind them. I tested the workflow on controlled examples. Production effectiveness remains unverified.",
      status: "Test fixtures only",
      stages: ["Collect", "Correlate", "Review", "Report"],
      url: "",
    },
    {
      title: "Edge Innovation Lab",
      type: "Edge computing",
      body: "I use small experiments to compare routing, caching and response transformations at the edge. Each experiment pairs a behavior with tests that show when it should apply.",
      status: "Experiments",
      stages: ["Define", "Implement", "Test", "Compare"],
      url: "",
    },
    {
      title: "Sitecraft",
      type: "Content operations",
      body: "I’m exploring how authors could branch content, preview changes and request approval before publishing a shared experience.",
      status: "Concept",
      stages: ["Author", "Preview", "Approve", "Publish"],
      url: "",
    },
    {
      title: "Tomorrow AI Land",
      type: "AI education",
      body: "I built a learning experience that takes a concept from a guided lesson into a hands-on lab and then a project learners can extend.",
      status: "Live learning site",
      stages: ["Learn", "Build", "Test", "Share"],
      url: "https://www.tomorrowailand.us/",
    },
  ],

  work: [
    {
      title: "Cloud Service Migration",
      org: "AbbVie",
      body: "More than 100 sites shared an AEM 6.5 platform. A single cutover would have tied every site to the same release window.",
      decision:
        "I designed an 18-month migration roadmap with phased releases. I separated common OSGi configuration and pipeline changes from the work each site needed to validate.",
      outcome:
        "The roadmap gave teams a sequence for moving to AEM as a Cloud Service and a way to assess readiness by wave.",
      stack: ["AEM Cloud Service", "Cloud Manager", "OSGi"],
    },
    {
      title: "Multi-Market Content Platform",
      org: "AbbVie",
      body: "US and Canadian sites needed to share source content while retaining control over language and local changes.",
      decision:
        "I restructured AEM blueprints and live copies, then built a connector using the Translation Integration Framework to exchange XLIFF files.",
      outcome:
        "The markets share a content source and can route translations through an automated exchange while maintaining their local copies.",
      stack: ["MSM", "TIF", "XLIFF"],
    },
    {
      title: "Platform Observability",
      org: "AbbVie",
      body: "Intermittent server errors and unusual cache behavior were difficult to investigate after the traffic spike had passed.",
      decision:
        "I paired daily error reports with real-time traffic dashboards. The reports preserve the pattern over time while the dashboards show what is happening during an incident.",
      outcome:
        "Engineers could compare error patterns with traffic and cache behavior to narrow down where to investigate.",
      stack: ["New Relic", "Splunk", "ELK"],
    },
    {
      title: "T-Mobile for Business",
      org: "T-Mobile",
      body: "Marketing needed to manage rich media and hand prospective customer information to sales through the same web experience.",
      decision:
        "I connected AEM to an S3-backed asset library, used Dynamic Media for delivery and integrated form submissions with Salesforce.",
      outcome:
        "Authors could publish media through the content platform and sales teams received leads directly in Salesforce.",
      stack: ["AEM", "AWS S3", "Salesforce"],
    },
    {
      title: "Customer Care Frontline App",
      org: "T-Mobile",
      body: "Customer care representatives relied on a legacy jQuery application. The team needed a maintainable interface that could still use authored content.",
      decision:
        "I led the rebuild in Angular, used Angular Universal for server rendering and kept content management in AEM.",
      outcome:
        "The team moved the application to a component-based interface while preserving an independent publishing workflow for content editors.",
      stack: ["Angular", "TypeScript", "Node.js"],
    },
  ],

  stack: [
    "AEM Cloud Service",
    "Java",
    "OSGi",
    "Apache Sling",
    "JCR",
    "HTL",
    "TypeScript",
    "Angular",
    "React",
    "Node.js",
    "GitHub Actions",
    "Cloud Manager",
    "Maven",
    "Docker",
    "AWS",
    "Azure",
    "New Relic",
    "Splunk",
    "Dispatcher",
    "CDN",
    "Salesforce",
    "REST",
    "Claude Code",
  ],

  education: [
    { degree: "M.S., Computer Science", place: "USA" },
    { degree: "B.Tech, Computer Science", place: "India" },
  ],
};
