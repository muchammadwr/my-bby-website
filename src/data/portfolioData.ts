import type {
  AboutCardItem,
  ExpertiseItem,
  HighlightItem,
  NavItem,
  ProjectItem,
} from '../types/portfolio';

export const CONTACT_INFO = {
  email: 'nasrul.hayati@example.com',
  linkedinUrl: 'https://www.linkedin.com/in/nasrul-hayati',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HIGHLIGHTS: HighlightItem[] = [
  { id: 'reporting', label: 'Financial Reporting', icon: 'reporting' },
  { id: 'bookkeeping', label: 'Bookkeeping', icon: 'bookkeeping' },
  { id: 'analysis', label: 'Financial Analysis', icon: 'analysis' },
  { id: 'operations', label: 'Accounting Operations', icon: 'operations' },
  { id: 'admin', label: 'Business Administration', icon: 'admin' },
];

export const ABOUT_CARDS: AboutCardItem[] = [
  {
    id: 'academic',
    title: 'Academic Background',
    description:
      'Bachelor of Accounting at Universitas Terbuka (Indonesia Open University), building strong theoretical and practical fluency in accounting standards and financial management.',
    tone: 'lavender',
    icon: 'academic',
  },
  {
    id: 'interests',
    title: 'Professional Interests',
    description:
      'Financial reporting, systematic bookkeeping, financial performance analysis, Excel-based financial modeling, and structured business administration.',
    tone: 'mint',
    icon: 'interests',
  },
  {
    id: 'values',
    title: 'Core Values',
    description:
      'Accuracy, integrity, accountability, and continuous improvement in delivering clear and dependable financial documentation.',
    tone: 'pink',
    icon: 'values',
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'financial-accounting',
    title: 'Financial Accounting',
    description:
      'Maintaining accurate accounting cycles and structured ledger records in alignment with accounting principles.',
    skills: ['Financial statements', 'Journal entries', 'General ledger'],
    tone: 'lavender',
    icon: 'accounting',
  },
  {
    id: 'financial-reporting',
    title: 'Financial Reporting',
    description:
      'Compiling clear, well-organized financial reports to reflect organizational financial position and cash movement.',
    skills: ['Income statements', 'Balance sheets', 'Cash flow statements'],
    tone: 'mint',
    icon: 'reporting',
  },
  {
    id: 'financial-analysis',
    title: 'Financial Analysis',
    description:
      'Evaluating financial health, variance trends, and operational efficiency to support informed decisions.',
    skills: ['Financial performance', 'Budget analysis', 'Financial ratios'],
    tone: 'pink',
    icon: 'analysis',
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    description:
      'Ensuring day-to-day financial transactions are systematically documented, verified, and reconciled.',
    skills: [
      'Transaction recording',
      'Account reconciliation',
      'Expense tracking',
    ],
    tone: 'lavender',
    icon: 'bookkeeping',
  },
  {
    id: 'microsoft-excel',
    title: 'Microsoft Excel',
    description:
      'Organizing, summarizing, and validating financial datasets using structured spreadsheet workflows.',
    skills: [
      'Formulas and functions',
      'Pivot Tables',
      'Financial data management',
    ],
    tone: 'mint',
    icon: 'excel',
  },
  {
    id: 'business-administration',
    title: 'Business Administration',
    description:
      'Supporting smooth administrative workflows, record archiving, and cross-functional documentation.',
    skills: [
      'Documentation',
      'Administrative reporting',
      'Business operations',
    ],
    tone: 'pink',
    icon: 'admin',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-1',
    category: 'Financial Statement Analysis',
    title: 'Comparative Financial Ratio & Liquidity Study',
    cardDescription:
      'Structured evaluation of liquidity, solvency, and profitability ratios across multi-period financial statements to assess operational stability.',
    summary:
      'A structured financial analysis exercise examining multi-period Balance Sheets and Income Statements to evaluate short-term liquidity, capital structure solvency, and operating profitability.',
    deliverables: [
      'Horizontal and vertical common-size financial statement schedules',
      'Current ratio, quick ratio, debt-to-equity, and net profit margin calculations',
      'Concise executive commentary translating financial ratios into clear operational observations',
    ],
    tools: [
      'Financial Ratios',
      'Balance Sheet',
      'Income Statement',
      'Microsoft Excel',
    ],
    liveUrl: 'https://example.com/project-1',
    liveLabel: 'View Project Details',
    tone: 'lavender',
    mockupType: 'ratio',
  },
  {
    id: 'project-2',
    category: 'Budget Planning & Analysis',
    title: 'Operational Budget & Variance Tracking Workbook',
    cardDescription:
      'Departmental expense allocation and budget-versus-actual variance template designed to monitor monthly spending discipline.',
    summary:
      'An organized budget planning and expense monitoring spreadsheet designed to compare planned allocations against actual monthly expenditures and highlight key variances.',
    deliverables: [
      'Monthly operating expense budget template categorized by cost center',
      'Automated variance formulas (favorable vs. unfavorable deviations)',
      'Pivot Table summary views for rapid monthly management review',
    ],
    tools: [
      'Budget Analysis',
      'Pivot Tables',
      'Expense Tracking',
      'Excel Formulas',
    ],
    liveUrl: 'https://example.com/project-2',
    liveLabel: 'Open Live Workbook',
    tone: 'mint',
    mockupType: 'budget',
  },
  {
    id: 'project-3',
    category: 'Accounting Reporting',
    title: 'End-to-End General Ledger & Financial Reporting Cycle',
    cardDescription:
      'Complete bookkeeping workflow from journal entries and trial balance reconciliation to Income Statement, Balance Sheet, and Cash Flow preparation.',
    summary:
      'A complete accounting cycle workflow demonstrating methodical transaction recording, account reconciliation, adjusting entries, and core financial statement preparation.',
    deliverables: [
      'Chronological general journal entries and categorized general ledger accounts',
      'Unadjusted and adjusted trial balance reconciliation schedules',
      'Formatted Income Statement, Statement of Financial Position, and Cash Flow Statement',
    ],
    tools: [
      'General Ledger',
      'Journal Entries',
      'Account Reconciliation',
      'Financial Reporting',
    ],
    liveUrl: 'https://example.com/project-3',
    liveLabel: 'View Full Report',
    tone: 'pink',
    mockupType: 'ledger',
  },
];

export const COURSEWORK: string[] = [
  'Financial Accounting',
  'Managerial Accounting',
  'Financial Statement Analysis',
  'Auditing & Assurance',
  'Taxation',
  'Accounting Information Systems',
  'Financial Management',
  'Business Administration',
];
