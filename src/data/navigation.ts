import type { NavSection } from '../types/foundation';

export const NAVIGATION_SECTIONS: NavSection[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    items: [
      {
        id: 'overview',
        label: 'Overview',
        path: '/app',
        section: 'workspace',
        icon: 'overview',
        shortDescription:
          'Operational readiness, resource-efficiency baseline, and investment context.',
      },
      {
        id: 'operations',
        label: 'Operations',
        path: '/app/operations',
        section: 'workspace',
        icon: 'operations',
        shortDescription:
          'Production batch records, material inputs, processing yields, and process losses.',
      },
      {
        id: 'inventory',
        label: 'Inventory & Spoilage',
        path: '/app/inventory',
        section: 'workspace',
        icon: 'inventory',
        shortDescription:
          'Raw material storage, shelf-life tracking, cold-chain exposure, and spoilage logs.',
      },
      {
        id: 'energy',
        label: 'Energy',
        path: '/app/energy',
        section: 'workspace',
        icon: 'energy',
        shortDescription:
          'Grid, diesel generator, and thermal fuel consumption alongside unit energy costs.',
      },
    ],
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    items: [
      {
        id: 'performance',
        label: 'Resource Performance',
        path: '/app/performance',
        section: 'intelligence',
        icon: 'performance',
        shortDescription:
          'Cross-facility material yield, energy intensity, and resource cost attribution.',
      },
      {
        id: 'investments',
        label: 'Investment Analysis',
        path: '/app/investments',
        section: 'intelligence',
        icon: 'investments',
        shortDescription:
          'Capital project economics, projected operating savings, and loan repayment implications.',
      },
      {
        id: 'reports',
        label: 'Reports',
        path: '/app/reports',
        section: 'intelligence',
        icon: 'reports',
        shortDescription:
          'Audit-ready operational briefs, evidence disclosures, and reporting limitations.',
      },
    ],
  },
  {
    id: 'management',
    label: 'Management',
    items: [
      {
        id: 'profile',
        label: 'Business Profile',
        path: '/app/profile',
        section: 'management',
        icon: 'profile',
        shortDescription:
          'Facility registration details, processing lines, and baseline operating parameters.',
      },
      {
        id: 'team',
        label: 'Team & Access',
        path: '/app/team',
        section: 'management',
        icon: 'team',
        shortDescription:
          'Plant managers, finance reviewers, and external advisor access permissions.',
      },
      {
        id: 'settings',
        label: 'Settings',
        path: '/app/settings',
        section: 'management',
        icon: 'settings',
        shortDescription:
          'Reporting currency, measurement units, fiscal calendar, and workspace preferences.',
      },
    ],
  },
];
