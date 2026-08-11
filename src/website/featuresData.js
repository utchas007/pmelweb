export const platformFeatures = [
  'Results-based Project Planning',
  'Project Budgeting',
  'Implementation Scheduling',
  'AI-Driven Activity Monitoring',
  'Indicator Management',
  'Results-based Output Monitoring',
  'Results-based Outcome Monitoring',
  'Project Evaluation integrating OECD Criteria',
  'Stakeholder Analysis',
  'Assumption Monitoring',
  'Risk Analysis and Management',
  'AI-Driven Context Analysis',
  'Evidence and Document Management',
  'Automated Notifications and Alerts',
  'AI Decision Support',
  'Role-Based User Management',
  'Real-Time Reporting and Visualization',
  'Learning and Adaptive Management',
  'Dashboard',
];

const essentialsFeatures = [
  'Results-based Project Planning',
  'Project Budgeting',
  'Implementation Scheduling',
  'AI-Driven Activity Monitoring',
  'Results-based Output Monitoring',
  'Results-based Outcome Monitoring',
  'Project Evaluation integrating OECD Criteria',
  'Risk Analysis and Management',
  'Evidence and Document Management',
  'Automated Notifications and Alerts',
  'Role-Based User Management',
  'Dashboard',
];

const advancedFeatures = [
  ...platformFeatures,
  'Access to New Features',
];

export const pricingPackages = [
  {
    name: 'Essentials',
    description: 'Core planning, monitoring, evaluation, and governance tools for focused teams.',
    accessPayment: '$1,000',
    yearlySubscription: '$50 / user',
    minimumUsers: '5 users',
    features: essentialsFeatures,
  },
  {
    name: 'Advanced',
    description: 'The complete AI-enabled PMEL capability set with ongoing access to new features.',
    accessPayment: '$1,200',
    yearlySubscription: '$50 / user',
    minimumUsers: '5 users',
    features: advancedFeatures,
    featured: true,
  },
  {
    name: 'Full Package',
    description: "Deployment of the PMEL System on your organization's own server and domain.",
    accessPayment: '$2,500',
    yearlySubscription: '$200 / optional',
    minimumUsers: 'No minimum',
    features: [
      'Deployment on your organization’s server',
      'Deployment on your organization’s domain',
      'Optional ongoing maintenance support',
      'Optional access to new features and updates',
    ],
    note: 'Ongoing maintenance support and access to new features and updates are available for an annual maintenance fee of $200.',
  },
];
