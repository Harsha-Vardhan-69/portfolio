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
