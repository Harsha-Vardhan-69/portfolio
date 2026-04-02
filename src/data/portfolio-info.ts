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
      'QA Engineer on The Hanover Insurance Group project, focusing on policy lifecycle workflows and multi-vendor API integrations.',
    achievements: [
      'Executed end-to-end validation of insurance policy lifecycle modules',
      'Developed Selenium-based regression automation reducing execution time by 70%',
      'Validated backend data using SQL queries across UI transactions and API responses',
      'Managed defect lifecycle using HP ALM and collaborated with development teams',
    ],
  },
]

export const aboutCertifications = [
  'Cognizant Cheers Award',
  'Bachelor of Technology (ECE)',
]

export const aboutHighlights = [
  { value: '2.5+', label: 'years in insurance-domain QA' },
  { value: '300+', label: 'defects identified before release' },
  { value: '70%', label: 'regression execution time reduced' },
  { value: '6-8', label: 'production releases supported' },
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

export const resumeCertifications = [
  { name: 'Cognizant Cheers Award', year: '2024' },
  { name: 'B.Tech in Electronics and Computer Engineering', year: '2022' },
]

// ==========================================
// HOME PAGE DATA
// ==========================================

export const impactMetrics = [
  {
    value: '300+',
    label: 'confirmed defects identified before release',
    context: 'across enterprise modernization and workflow validation',
    accent: 'text-emerald-600 dark:text-emerald-300',
    surface: 'from-emerald-500/15 to-emerald-100/70 dark:from-emerald-500/15 dark:to-emerald-950/40',
    border: 'border-emerald-200/80 dark:border-emerald-500/30',
  },
  {
    value: '70%',
    label: 'regression time reduced with Selenium automation',
    context: 'through reusable regression coverage for repeatable releases',
    accent: 'text-sky-600 dark:text-sky-300',
    surface: 'from-sky-500/15 to-sky-100/70 dark:from-sky-500/15 dark:to-sky-950/40',
    border: 'border-sky-200/80 dark:border-sky-500/30',
  },
  {
    value: '6-8',
    label: 'production releases supported on API integrations',
    context: 'with SOAP validation, SQL checks, and regression readiness',
    accent: 'text-amber-600 dark:text-amber-300',
    surface: 'from-amber-500/15 to-amber-100/70 dark:from-amber-500/15 dark:to-amber-950/40',
    border: 'border-amber-200/80 dark:border-amber-500/30',
  },
  {
    value: '5000+',
    label: 'test cases designed across sprint delivery',
    context: 'covering premium logic, policy workflows, and integrations',
    accent: 'text-rose-600 dark:text-rose-300',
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
  },
  {
    eyebrow: 'API Validation',
    title: 'Insurance quotability integration testing',
    summary:
      'Validated SOAP request and response mapping between vendor systems and internal Hanover APIs, backed by SQL verification.',
    outcome: 'Supported 6-8 production releases with stable regression coverage and release-ready integrations.',
    tools: ['SOAP UI', 'XML', 'SQL', 'API Testing'],
  },
  {
    eyebrow: 'Enterprise Modernization',
    title: 'Legacy-to-Java application rewrite',
    summary:
      'Tested a major enterprise rewrite for producer and agent workflows, ensuring parity between the legacy VBScript product and the new Java platform.',
    outcome: 'Detected 300+ defects and protected behavior fidelity before deployment.',
    tools: ['Selenium', 'POM', 'Regression Testing', 'Migration QA'],
  },
]

export const coreCapabilities = [
  {
    title: 'Automation That Cuts Cycle Time',
    description:
      'Selenium and Java frameworks built for repeatable regression, maintainable page objects, and faster validation on enterprise UI flows.',
    stack: ['Selenium WebDriver', 'Java', 'TestNG', 'Maven'],
  },
  {
    title: 'API and Data Validation',
    description:
      'Structured API coverage that checks payload mapping, backend correctness, and release risk across vendor and internal systems.',
    stack: ['SOAP UI', 'XML', 'SQL', 'Backend Verification'],
  },
  {
    title: 'Insurance Workflow QA',
    description:
      'Hands-on validation of policy lifecycle modules, premium logic, role-based access, and integration-heavy business workflows.',
    stack: ['Functional Testing', 'Integration Testing', 'UAT', 'Smoke Testing'],
  },
  {
    title: 'Release Readiness Communication',
    description:
      'Defect triage, stakeholder updates, and QA reporting that keeps sprint delivery aligned and decisions grounded in evidence.',
    stack: ['HP ALM', 'Agile QA', 'Defect Lifecycle', 'Client Updates'],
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
    category: 'Automation',
    tags: ['Selenium', 'Java', 'TestNG', 'MFA', 'OTP Automation'],
    icon: 'Shield',
    color: 'from-blue-500 to-blue-600',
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
    category: 'API',
    tags: ['SOAP UI', 'XML', 'SQL', 'API Testing'],
    icon: 'Cloud',
    color: 'from-green-500 to-green-600',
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
    category: 'Automation',
    tags: ['Selenium', 'Java', 'TestNG', 'POM', 'Migration'],
    icon: 'Chip',
    color: 'from-accent-500 to-accent-600',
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
    category: 'Manual',
    tags: ['HP ALM', 'Agile', 'Integration', 'Policy Management'],
    icon: 'Mobile',
    color: 'from-orange-500 to-orange-600',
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
] as const
