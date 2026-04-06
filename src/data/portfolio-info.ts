// Global Portfolio Data
// This single source of truth feeds both the About and Resume pages.

// ==========================================
// ABOUT PAGE DATA
// ==========================================

export const aboutSkills = [
  {
    category: 'Automation',
    items: [
      { name: 'Selenium WebDriver', level: 92 },
      { name: 'TestNG', level: 90 },
      { name: 'Maven', level: 88 },
      { name: 'Page Object Model', level: 95 },
      { name: 'Data-Driven Testing', level: 90 },
      { name: 'Extent Reports', level: 85 },
    ],
  },
  {
    category: 'Testing Types',
    items: [
      { name: 'API Testing', level: 94 },
      { name: 'Regression Testing', level: 95 },
      { name: 'Functional Testing', level: 95 },
      { name: 'Integration Testing', level: 90 },
      { name: 'UAT Testing', level: 88 },
      { name: 'Smoke Testing', level: 90 },
    ],
  },
  {
    category: 'Technologies & Tools',
    items: [
      { name: 'Java', level: 90 },
      { name: 'SQL', level: 88 },
      { name: 'SOAP UI', level: 92 },
      { name: 'HP ALM', level: 85 },
      { name: 'Eclipse', level: 82 },
      { name: 'VS Code', level: 84 },
      { name: 'Python (Basic)', level: 65 },
      { name: 'STLC/Agile', level: 90 },
    ],
  },
]

export const aboutTimeline = [
  {
    year: '2023 - Present',
    title: 'Programmer Analyst',
    company: 'Cognizant Technology Solutions',
    description:
      'Software QA Engineer on The Hanover Insurance Group account, covering policy lifecycle workflows, authentication systems, vendor API integrations, and modernization testing.',
    achievements: [
      'Owned QA for MFA implementation in the Hanover agent portal, covering OTP validation, negative authentication scenarios, and session timeout behavior.',
      'Validated vendor quotability integrations through SOAP UI, XML payload checks, and backend SQL verification across 6-8 production releases.',
      'Tested the Lynx modernization effort from VBScript to Java and identified 300+ defects, including 250+ confirmed issues before deployment.',
      'Executed 5000+ test cases across 15+ Agile sprints for WCA Policy Center while coordinating testing activities within a 7-member QA team.',
    ],
  },
]

export const aboutAccomplishments = [
  'Received the Cognizant Cheers Award for contributions to functional testing, test planning, and QA coordination on the Hanover Insurance platform.',
  'Recognized by client stakeholders for maintaining high testing quality and delivering test cycles on schedule across multiple releases.',
  'Developed a Selenium-based regression automation framework that reduced regression execution time by approximately 70% during outage validation cycles.',
]

export const aboutHighlights = [
  { value: '100+', label: 'MFA Defects Found' },
  { value: '300+', label: 'Modernization Defects Logged' },
  { value: '70%', label: 'Regression Time Reduced' },
  { value: '5000+', label: 'WCA Test Cases Executed' },
]

export const aboutFocusAreas = [
  'Enterprise insurance workflows',
  'Selenium automation',
  'API and data validation',
  'Release-readiness communication',
]

// ==========================================
// RESUME PAGE DATA
// ==========================================

export const resumeExperience = [
  {
    company: 'Cognizant Technology Solutions',
    position: 'Programmer Analyst',
    duration: 'Sep 2023 - Present',
    location: 'Hyderabad, India',
    responsibilities: [
      'Execute manual, regression, and API testing across enterprise insurance platforms for The Hanover Insurance Group',
      'Design and execute functional, integration, and UAT test cases across multiple releases in an Agile development environment',
      'Validate backend data using SQL queries to ensure consistency between UI Transactions, API responses, and database records',
      'Manage defect lifecycle using HP ALM, including logging, tracking, and coordination with development teams for resolution',
      'Developed a Selenium-based regression automation framework that reduced execution time by approximately 70%',
      'Communicate testing status, defect metrics, and release readiness with client stakeholders during testing cycles',
    ],
    projects: [
      {
        title: 'Identity Access Management Testing - MFA Implementation (Agent Portal)',
        highlights: [
          'Led QA activities as the sole tester for the MFA rollout across Hanover agent login systems.',
          'Designed and executed 500+ test cases covering authentication workflows, invalid or expired OTP scenarios, and session timeout validation.',
          'Developed Selenium-based regression automation using TestNG, POM, Maven, Extent Reports, and Power Automate for OTP retrieval.',
          'Identified and logged 100+ defects and reduced monthly outage regression execution time by about 70%.',
        ],
      },
      {
        title: 'Insurance API Integration Testing - Vendor Quotability Services',
        highlights: [
          'Performed SOAP API testing by replicating vendor requests in SOAP UI and validating XML request and response payloads.',
          'Built API test cases and regression suites for vendor data mapping, response handling, and error scenarios.',
          'Validated API payload values against backend database tables using SQL.',
          'Supported 6-8 production releases and identified 5-10 API defects per release prior to deployment.',
        ],
      },
      {
        title: 'Application Modernization Testing - Lynx (VBScript to Java)',
        highlights: [
          'Executed functional testing of a full application rewrite from legacy VBScript to a Java-based platform.',
          'Designed and executed 1000+ functional test cases to verify feature parity between legacy and modernized applications.',
          'Developed a Selenium-based regression automation framework using TestNG, POM, Maven, and Extent Reports.',
          'Identified 300+ defects during the testing cycle, including over 250 confirmed defects prior to deployment.',
        ],
      },
      {
        title: 'WCA Policy Center Testing - Workers Compensation LOB',
        highlights: [
          'Executed functional and integration testing for the Workers Compensation policy management platform.',
          'Designed and executed 5000+ test cases across 15+ Agile sprints for new LOB functionality.',
          'Coordinated test execution within a QA team of 7 members and occasionally led sprint testing in the absence of the test lead.',
          'Identified and logged 500+ defects during integration testing before promotion to UAT environments.',
        ],
      },
    ],
  },
]

export const resumeEducation = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Electronics and Computer Engineering (ECE)',
    institution: 'Bharath Institute of Science and Technology',
    duration: '2018 - 2022',
    location: 'Chennai, Tamil Nadu',
    cgpa: '8.9/10',
  },
]

export const resumeSkills = {
  'Testing Types': [
    'Functional Testing',
    'Regression Testing',
    'API Testing',
    'Integration Testing',
    'User Acceptance Testing (UAT)',
    'Smoke Testing',
  ],
  'Tools & Frameworks': [
    'Selenium WebDriver',
    'TestNG',
    'Maven',
    'Page Object Model (POM)',
    'Data-Driven Testing',
    'SOAP UI',
    'HP ALM',
    'LeanKit',
    'Eclipse',
    'VS Code',
    'Extent Reports',
  ],
  'Programming & Databases': ['Java', 'SQL', 'Python (Basic)', 'VBScript'],
  'QA Processes': [
    'STLC',
    'Agile/Scrum',
    'Test Case Design',
    'Defect Management',
    'Test Execution',
    'Requirement Analysis',
  ],
}

export const resumeAccomplishments = [
  {
    name: 'Received the Cognizant Cheers Award for contributions to functional testing, test planning, and QA coordination on the Hanover Insurance platform.',
    year: 'Award',
  },
  {
    name: 'Recognized by client stakeholders for maintaining high testing quality and delivering test cycles on schedule across multiple releases.',
    year: 'Recognition',
  },
  {
    name: 'Developed a Selenium-based regression automation framework that reduced regression execution time by approximately 70% during outage validation cycles.',
    year: 'Impact',
  },
]

// ==========================================
// HOME PAGE DATA
// ==========================================

export const homeHero = {
  title: 'QE & Automation',
  subtitle: 'Engineer',
  summary: 'I specialize in delivering high-quality software through robust automation frameworks, API testing, and comprehensive QA strategies for automation-heavy, API-rich enterprise applications.',
}

export const navigationCards = [
  {
    eyebrow: 'Background',
    title: 'About Me',
    description: 'Learn about my background, skills, and experience in software testing',
    featured: false,
    href: '/about',
    icon: 'User',
    color: 'from-blue-500 to-blue-600',
    accent: 'text-blue-700 dark:text-blue-300',
    surface: 'from-blue-500/15 via-blue-100/80 to-white dark:from-blue-500/15 dark:via-blue-950/40 dark:to-gray-900',
    border: 'border-blue-200/80 dark:border-blue-500/30',
  },
  {
    eyebrow: 'What I Offer',
    title: 'Services',
    description: 'Explore my QA automation, API testing, and release support services',
    featured: false,
    href: '/services',
    icon: 'Briefcase',
    color: 'from-purple-500 to-purple-600',
    accent: 'text-purple-700 dark:text-purple-300',
    surface: 'from-purple-500/15 via-purple-100/80 to-white dark:from-purple-500/15 dark:via-purple-950/40 dark:to-gray-900',
    border: 'border-purple-200/80 dark:border-purple-500/30',
  },
  {
    eyebrow: 'Case Studies',
    title: 'Projects',
    description: 'Explore my testing projects, automation frameworks, and case studies',
    featured: true,
    href: '/projects',
    icon: 'Rocket',
    color: 'from-green-500 to-green-600',
    accent: 'text-green-700 dark:text-green-300',
    surface: 'from-green-500/15 via-green-100/80 to-white dark:from-green-500/15 dark:via-green-950/40 dark:to-gray-900',
    border: 'border-green-200/80 dark:border-green-500/30',
  },
  {
    eyebrow: 'Experience',
    title: 'Resume',
    description: 'View my professional experience and download my resume',
    featured: false,
    href: '/resume',
    icon: 'Resume',
    color: 'from-orange-500 to-orange-600',
    accent: 'text-orange-700 dark:text-orange-300',
    surface: 'from-orange-500/15 via-orange-100/80 to-white dark:from-orange-500/15 dark:via-orange-950/40 dark:to-gray-900',
    border: 'border-orange-200/80 dark:border-orange-500/30',
  },
  {
    eyebrow: 'Availability',
    title: 'Contact',
    description: 'Start a conversation about QA roles, consulting work, or project collaboration',
    featured: false,
    href: '/contact',
    icon: 'Contact',
    color: 'from-rose-500 to-rose-600',
    accent: 'text-rose-700 dark:text-rose-300',
    surface: 'from-rose-500/15 via-rose-100/80 to-white dark:from-rose-500/15 dark:via-rose-950/40 dark:to-gray-900',
    border: 'border-rose-200/80 dark:border-rose-500/30',
  },
] as const

export const availabilityData = {
  title: 'Open To Opportunities',
  headline: 'Looking for a QA engineer who can strengthen both delivery confidence and automation maturity?',
  description: 'I am available for QA automation, API validation, enterprise regression strategy, and insurance-domain testing engagements.',
  skills: ['QA Automation', 'API Testing', 'Regression Strategy', 'Insurance Domain QA'],
  bestFitTitle: 'Best fit',
  bestFitItems: [
    'Teams modernizing legacy enterprise workflows',
    'Products that need stronger release-readiness checks',
    'Projects where UI, API, and data validation must align',
    'Organizations that want faster regression without weaker coverage',
  ],
  ctaText: 'Start a conversation',
  resumeText: 'Review resume',
}

export const homeCTA = {
  title: 'Ready to improve your release confidence?',
  description: "Let's discuss how robust QA strategies and automation can accelerate your software delivery.",
  buttonText: 'Get in touch',
}

export const impactMetrics = [
  {
    value: '100+',
    label: 'defects identified during MFA rollout testing',
    context: 'while serving as the sole QA owner for Hanover agent login validation',
    accent: 'text-emerald-700 dark:text-emerald-300',
    surface: 'from-emerald-500/15 to-emerald-100/70 dark:from-emerald-500/15 dark:to-emerald-950/40',
    border: 'border-emerald-200/80 dark:border-emerald-500/30',
  },
  {
    value: '70%',
    label: 'regression time reduced with Selenium automation',
    context: 'through reusable regression coverage and outage-cycle automation',
    accent: 'text-sky-700 dark:text-sky-300',
    surface: 'from-sky-500/15 to-sky-100/70 dark:from-sky-500/15 dark:to-sky-950/40',
    border: 'border-sky-200/80 dark:border-sky-500/30',
  },
  {
    value: '6-8',
    label: 'production releases supported on vendor APIs',
    context: 'with SOAP validation, XML checks, SQL verification, and regression readiness',
    accent: 'text-amber-800 dark:text-amber-300',
    surface: 'from-amber-500/15 to-amber-100/70 dark:from-amber-500/15 dark:to-amber-950/40',
    border: 'border-amber-200/80 dark:border-amber-500/30',
  },
  {
    value: '5000+',
    label: 'test cases executed across WCA delivery',
    context: 'covering workers compensation policy workflows over 15+ Agile sprints',
    accent: 'text-rose-700 dark:text-rose-300',
    surface: 'from-rose-500/15 to-rose-100/70 dark:from-rose-500/15 dark:to-rose-950/40',
    border: 'border-rose-200/80 dark:border-rose-500/30',
  },
]

export const featuredCaseStudies = [
  {
    eyebrow: 'Authentication QA',
    title: 'MFA rollout for Hanover agent login',
    summary:
      'Owned QA for a multi-factor authentication rollout spanning email OTP and authenticator-app flows across enterprise agent access.',
    outcome: 'Found 100+ issues before release and shortened regression cycles by roughly 70%.',
    tools: ['Selenium', 'Java', 'TestNG', 'Power Automate'],
    accent: 'text-blue-700 dark:text-blue-300',
    surface: 'from-blue-500/15 via-blue-100/75 to-white dark:from-blue-500/15 dark:via-blue-950/40 dark:to-gray-900',
    border: 'border-blue-200/80 dark:border-blue-500/30',
  },
  {
    eyebrow: 'API Validation',
    title: 'Insurance quotability integration testing',
    summary:
      'Validated SOAP request and response mapping between vendor systems and internal Hanover APIs, backed by SQL verification.',
    outcome: 'Supported 6-8 production releases with stable regression coverage and release-ready integrations.',
    tools: ['SOAP UI', 'XML', 'SQL', 'API Testing'],
    accent: 'text-emerald-700 dark:text-emerald-300',
    surface: 'from-emerald-500/15 via-emerald-100/75 to-white dark:from-emerald-500/15 dark:via-emerald-950/40 dark:to-gray-900',
    border: 'border-emerald-200/80 dark:border-emerald-500/30',
  },
  {
    eyebrow: 'Enterprise Modernization',
    title: 'Legacy-to-Java application rewrite',
    summary:
      'Tested a major enterprise rewrite for producer and agent workflows, ensuring parity between the legacy VBScript product and the new Java platform.',
    outcome: 'Detected 300+ defects and protected behavior fidelity before deployment.',
    tools: ['Selenium', 'POM', 'Regression Testing', 'Migration QA'],
    accent: 'text-violet-700 dark:text-violet-300',
    surface: 'from-violet-500/15 via-violet-100/75 to-white dark:from-violet-500/15 dark:via-violet-950/40 dark:to-gray-900',
    border: 'border-violet-200/80 dark:border-violet-500/30',
  },
]

export const coreCapabilities = [
  {
    title: 'Automation That Cuts Cycle Time',
    description:
      'Selenium and Java frameworks built for repeatable regression, maintainable page objects, and faster validation on enterprise UI flows.',
    stack: ['Selenium WebDriver', 'Java', 'TestNG', 'Maven'],
    accent: 'text-sky-700 dark:text-sky-300',
    surface: 'from-sky-500/15 via-sky-100/80 to-white dark:from-sky-500/15 dark:via-sky-950/35 dark:to-gray-900',
    border: 'border-sky-200/80 dark:border-sky-500/30',
    badge: '01',
  },
  {
    title: 'API and Data Validation',
    description:
      'Structured API coverage that checks payload mapping, backend correctness, and release risk across vendor and internal systems.',
    stack: ['SOAP UI', 'XML', 'SQL', 'Backend Verification'],
    accent: 'text-emerald-700 dark:text-emerald-300',
    surface: 'from-emerald-500/15 via-emerald-100/80 to-white dark:from-emerald-500/15 dark:via-emerald-950/35 dark:to-gray-900',
    border: 'border-emerald-200/80 dark:border-emerald-500/30',
    badge: '02',
  },
  {
    title: 'Insurance Workflow QA',
    description:
      'Hands-on validation of policy lifecycle modules, premium logic, role-based access, and integration-heavy business workflows.',
    stack: ['Functional Testing', 'Integration Testing', 'UAT', 'Smoke Testing'],
    accent: 'text-amber-800 dark:text-amber-300',
    surface: 'from-amber-500/15 via-amber-100/80 to-white dark:from-amber-500/15 dark:via-amber-950/35 dark:to-gray-900',
    border: 'border-amber-200/80 dark:border-amber-500/30',
    badge: '03',
  },
  {
    title: 'Release Readiness Communication',
    description:
      'Defect triage, stakeholder updates, and QA reporting that keeps sprint delivery aligned and decisions grounded in evidence.',
    stack: ['HP ALM', 'Agile QA', 'Defect Lifecycle', 'Client Updates'],
    accent: 'text-rose-700 dark:text-rose-300',
    surface: 'from-rose-500/15 via-rose-100/80 to-white dark:from-rose-500/15 dark:via-rose-950/35 dark:to-gray-900',
    border: 'border-rose-200/80 dark:border-rose-500/30',
    badge: '04',
  },
]

// ==========================================
// PROJECTS PAGE DATA
// ==========================================

export const projectsData = [
  {
    id: 1,
    title: 'MFA Implementation Testing',
    description:
      'Led QA activities for the Identity Access Management rollout across Hanover agent login systems, strengthening authentication security.',
    category: 'Authentication',
    tags: ['Selenium', 'Java', 'TestNG', 'MFA', 'OTP Automation'],
    icon: 'Shield',
    color: 'from-blue-500 to-blue-600',
    accent: 'text-blue-700 dark:text-blue-300',
    surface: 'from-blue-500/15 to-blue-100/70 dark:from-blue-500/15 dark:to-blue-950/40',
    border: 'border-blue-200/80 dark:border-blue-500/30',
    status: 'Completed',
    duration: '6 months',
    highlights: [
      'Led QA as sole tester for MFA rollout',
      'Designed and executed 500+ test cases',
      'Automated OTP retrieval using Power Automate',
      'Reduced regression time by ~70%',
    ],
    architecture: 'username + password → MFA challenge → OTP verification → access granted. Implemented email-based OTP and TOTP (authenticator apps).',
    testingScope: [
      'Login success flow & MFA challenge generation',
      'OTP verification & session establishment',
      'Negative testing: invalid/expired OTP, failed attempts',
      'Session timeout behavior validation',
    ],
    impact: [
      'Identified 100+ defects before production release',
      'Reduced regression execution time by ~70%',
      'Handled all client communication as the sole QA tester',
    ],
  },
  {
    id: 2,
    title: 'Insurance API Integration',
    description:
      'SOAP API testing for insurance quotability integrations, validating data mapping between vendor systems and internal APIs.',
    category: 'API Validation',
    tags: ['SOAP UI', 'XML', 'SQL', 'API Testing'],
    icon: 'Cloud',
    color: 'from-green-500 to-green-600',
    accent: 'text-green-700 dark:text-green-300',
    surface: 'from-green-500/15 to-green-100/70 dark:from-green-500/15 dark:to-green-950/40',
    border: 'border-green-200/80 dark:border-green-500/30',
    status: 'Completed',
    duration: '4 months',
    highlights: [
      'Validated XML request/response payloads',
      'Developed regression suites in SOAP UI',
      'Backend database validation using SQL',
      'Supported 6-8 production releases',
    ],
    architecture: 'Vendor UI → Vendor Request → Hanover Internal API → Quote Response → Vendor UI display.',
    testingScope: [
      'Request/Response XML structure & payload correctness',
      'Vendor data mapping & error handling scenarios',
      'Database verification for quote numbers and premiums',
      'Bi-monthly production release regression testing',
    ],
    impact: [
      'Supported 6-8 production releases successfully',
      'Identified 5-10 API defects per release',
      'Built maintained SOAP UI regression suites',
    ],
  },
  {
    id: 3,
    title: 'Lynx App Modernization',
    description:
      'Functional testing of a full enterprise application rewrite from legacy VBScript to a modern Java-based platform.',
    category: 'Modernization',
    tags: ['Selenium', 'Java', 'TestNG', 'POM', 'Migration'],
    icon: 'Chip',
    color: 'from-purple-500 to-purple-600',
    accent: 'text-purple-700 dark:text-purple-300',
    surface: 'from-purple-500/15 to-purple-100/70 dark:from-purple-500/15 dark:to-purple-950/40',
    border: 'border-purple-200/80 dark:border-purple-500/30',
    status: 'Completed',
    duration: '8 months',
    highlights: [
      'Verified parity between legacy and modernized app',
      'Designed 1000+ functional test cases',
      'Developed POM-based Selenium framework',
      'Identified 300+ defects during testing',
    ],
    architecture: 'Migration of legacy VBScript enterprise system managing producer/agent codes and licensing to a modern Java architecture.',
    testingScope: [
      'Feature parity validation: Legacy behavior == New Java app',
      '10+ complex UI screens for producer/agent management',
      'Agent licensing management workflows',
      'Repeatable regression testing via Selenium framework',
    ],
    impact: [
      'Detected 300+ defects (250+ confirmed issues)',
      'Ensured 100% accurate behavior after system rewrite',
      'Delivered stable modernization validation prior to deployment',
    ],
  },
  {
    id: 4,
    title: 'WCA Policy Center Testing',
    description:
      'Functional and integration testing for a new Workers Compensation (WCA) Line of Business within the policy management platform.',
    category: 'Policy QA',
    tags: ['HP ALM', 'Agile', 'Integration', 'Policy Management'],
    icon: 'Mobile',
    color: 'from-orange-500 to-orange-600',
    accent: 'text-orange-700 dark:text-orange-300',
    surface: 'from-orange-500/15 to-orange-100/70 dark:from-orange-500/15 dark:to-orange-950/40',
    border: 'border-orange-200/80 dark:border-orange-500/30',
    status: 'Completed',
    duration: '12 months',
    highlights: [
      'Designed 5000+ test cases across 15+ sprints',
      'Validated complex rating and premium logic',
      'Coordinated activities within a 7-member QA team',
      'Managed defects through HP ALM lifecycle',
    ],
    architecture: 'Enterprise web-based policy management portal supporting issuance, coverage, premiums, and transactions.',
    testingScope: [
      'Functional testing of new WCA features in integration',
      'Policy lifecycle operations & integration between modules',
      'Premium calculation logic & rating rules validation',
      'Testing across 15+ Agile sprints',
    ],
    impact: [
      '500+ defects identified during integration testing',
      'Successful resolution of all defects prior to UAT',
      'Assisted with sprint testing leadership',
    ],
  },
  {
    id: 5,
    title: 'Portfolio Website built using CODEX & GEMIINI',
    description:
      'Personal work outside my QA/client delivery, focused on building and continuously updating my portfolio website with modern frontend tooling, content revisions, and deployment improvements.',
    category: 'Personal Project',
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    icon: 'Chip',
    color: 'from-slate-700 to-slate-900',
    accent: 'text-slate-700 dark:text-slate-300',
    surface: 'from-slate-500/15 to-slate-100/70 dark:from-slate-500/15 dark:to-slate-950/40',
    border: 'border-slate-200/80 dark:border-slate-500/30',
    status: 'Ongoing',
    duration: 'Ongoing Personal Project',
    highlights: [
      'Built a professional portfolio experience using Next.js 15, React 19, TypeScript, and Tailwind CSS.',
      'Designed interactive project showcases, theme switching, responsive layouts, and polished motion across the site.',
      'Implemented a secure contact flow with Formspree integration, spam protection, and server-side validation logic.',
      'Continuously maintain the site with resume-backed content updates, UI refinements, accessibility fixes, and deployment improvements.',
    ],
    architecture:
      'App Router portfolio application with centralized content data, reusable UI components, interactive project modals, personalization via localStorage, and deployment on Vercel.',
    testingScope: [
      'Responsive behavior across mobile, tablet, and desktop layouts',
      'Content updates for About, Resume, and Projects pages',
      'Contact form behavior, validation, and spam-protection flow',
      'Theme support, motion polish, and production deployment readiness',
    ],
    impact: [
      'Demonstrates frontend implementation work outside QA/client delivery',
      'Live deployment managed on Vercel with ongoing iteration',
      'Source code maintained in a public GitHub repository',
    ],
    recentUpdates: [
      'Unified premium interactions and card styling across the site.',
      'Resolved the contact form re-render loop and improved UX reliability.',
      'Added honeypot bot protection and improved Formspree error handling.',
      'Refined project card contrast, hero sections, theme polish, and route-level UI consistency.',
    ],
    personalNote: 'Ongoing personal project outside QA/client work',
    repoUrl: 'https://github.com/Harsha-Vardhan-69/portfolio',
    deploymentUrl: 'https://vercel.com/harsha-vardhans-projects-f46776e7/portfolio',
  },
] as const
