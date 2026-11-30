import type { ModulePlaceholderSpec } from '../types/foundation';
import { FACILITY_PROFILE_PHOTO } from './workspacePreview';

export const MODULE_PLACEHOLDERS: Record<string, ModulePlaceholderSpec> = {
  operations: {
    id: 'operations',
    sectionLabel: 'Workspace',
    title: 'Operations',
    route: '/app/operations',
    summary:
      'Identify avoidable material losses by recording daily production runs, raw agricultural intake, finished output yields, and stage-level scrap.',
    dataRequirementTitle: 'No production batch records logged yet',
    dataRequirementDescription:
      'Once batch intake and output weights are recorded, this workspace will separate saleable yield, recoverable by-products, process waste, and unexplained material variance.',
    primaryActionLabel: 'Review Data Readiness on Overview',
    primaryActionRoute: '/app',
    diagramType: 'material_flow',
    plannedCapabilities: [
      {
        title: 'Material Balance & Yield Accountability',
        description:
          'Connect raw crop receipts to finished production across drying, milling, and packaging.',
        items: [
          'Batch-level raw input weights and moisture-adjusted intake records',
          'Process-stage loss tracking (peeling, dewatering, drying, milling, sieving)',
          'Distinction between measured weights and estimated batch adjustments',
        ],
      },
      {
        title: 'Operational Constraints & Evidence Trail',
        description:
          'Review the evidence behind your results with linked shift and weighbridge records.',
        items: [
          'Equipment changeover and unplanned line stoppage logs',
          'Shift-level throughput consistency across processing lines',
          'Supporting weighbridge slips and shift supervisor notes',
        ],
      },
    ],
    scopeBoundaryNote:
      'Yield calculations and material-balance reconciliations are executed by the backend analytical engine once data contracts are active.',
  },
  inventory: {
    id: 'inventory',
    sectionLabel: 'Workspace',
    title: 'Inventory & Spoilage',
    route: '/app/inventory',
    summary:
      'Monitor raw commodity stock holding times, storage conditions, and spoilage write-offs before perishable inputs enter production.',
    dataRequirementTitle: 'No storage or spoilage records connected',
    dataRequirementDescription:
      'Stock ageing profiles, cold-chain exposure, and avoidable spoilage costs will populate once warehouse receipts and write-offs are recorded.',
    primaryActionLabel: 'Return to Overview',
    primaryActionRoute: '/app',
    diagramType: 'spoilage_pathway',
    plannedCapabilities: [
      {
        title: 'Stock Ageing & Storage Exposure',
        description:
          'Track holding duration before quality degradation erodes working capital.',
        items: [
          'Batch arrival dates and first-in, first-out queue visibility',
          'Storage condition logs (ambient humidity, ventilation, cold-room outages)',
          'Stock reconciliation across raw intake, work-in-progress, and finished goods',
        ],
      },
      {
        title: 'Spoilage Cause & Cost Attribution',
        description:
          'Separate preventable handling losses from upstream supplier quality issues.',
        items: [
          'Categorised spoilage logs (mould, pest damage, moisture, transit bruising)',
          'Direct purchase value exposed to spoilage per reporting window',
          'Inspection notes supporting transparent financial reporting',
        ],
      },
    ],
    scopeBoundaryNote:
      'Spoilage valuations depend on verified purchase unit prices and backend reconciliation services.',
  },
  energy: {
    id: 'energy',
    sectionLabel: 'Workspace',
    title: 'Energy',
    route: '/app/energy',
    summary:
      'Measure grid power, diesel generator usage, and thermal process fuel together to understand unit energy intensity and self-generation cost.',
    dataRequirementTitle: 'No utility bills or generator fuel logs entered',
    dataRequirementDescription:
      'Energy intensity per tonne of output and fuel-mix breakdowns will appear here once electricity bills and diesel consumption records are connected.',
    primaryActionLabel: 'Return to Overview',
    primaryActionRoute: '/app',
    diagramType: 'energy_balance',
    plannedCapabilities: [
      {
        title: 'Multi-Source Energy Accounting',
        description:
          'Structured tracking across Nigerian food-processing power realities.',
        items: [
          'Grid electricity (DisCo tariff band) kWh and monthly billing records',
          'Diesel / PMS generator fuel purchases, run-hours, and servicing intervals',
          'Thermal process fuel (biomass, LPG, or furnace oil for dryers and boilers)',
        ],
      },
      {
        title: 'Energy Intensity & Cost Context',
        description:
          'Connect fuel and power spend directly to processed tonnage.',
        items: [
          'Combined energy cost per tonne of finished output across periods',
          'Grid outage hours versus backup generator dependency',
          'Tariff and diesel price assumptions for improvement project appraisal',
        ],
      },
    ],
    scopeBoundaryNote:
      'Energy intensity ratios and fuel-mix attributions will be calculated server-side once operations and energy streams are linked.',
  },
  performance: {
    id: 'performance',
    sectionLabel: 'Intelligence',
    title: 'Resource Performance',
    route: '/app/performance',
    summary:
      'Understand your resource performance by combining material yield, spoilage exposure, and energy intensity alongside explicit data-confidence disclosures.',
    dataRequirementTitle: 'Resource performance synthesis awaiting baseline streams',
    dataRequirementDescription:
      'Root Score requires verified coverage across Operations, Inventory & Spoilage, and Energy before compiling integrated efficiency diagnostics.',
    primaryActionLabel: 'Check Data Coverage Status',
    primaryActionRoute: '/app',
    diagramType: 'material_flow',
    plannedCapabilities: [
      {
        title: 'Integrated Resource Productivity',
        description:
          'Identify where material waste, spoilage, and energy inefficiencies compound operating costs.',
        items: [
          'Period-over-period yield, spoilage, and energy intensity comparisons',
          'Cost attribution across primary processing and storage stages',
          'Clear distinction between directly measured and estimated figures',
        ],
      },
      {
        title: 'Evidence Quality & Reporting Limitations',
        description:
          'Review the evidence behind your results with transparent completeness indicators.',
        items: [
          'Stream-by-stream data coverage and meter verification status',
          'Unexplained variance flags where batch inputs and stock draws diverge',
          'Explicit reporting limitations documented alongside every summary',
        ],
      },
    ],
    scopeBoundaryNote:
      'Root Score Intelligence reports operational resource productivity and evidence quality—never opaque automated credit scores.',
  },
  investments: {
    id: 'investments',
    sectionLabel: 'Intelligence',
    title: 'Investment Analysis',
    route: '/app/investments',
    summary:
      'Evaluate improvement opportunities—such as solar-hybrid power, mechanical dryers, or cold storage—and explore potential savings against financing terms.',
    dataRequirementTitle: 'No improvement scenarios or financial baselines configured',
    dataRequirementDescription:
      'Project economics, payback ranges, and repayment stress tests will unlock once operational cost baselines and financing assumptions are provided.',
    primaryActionLabel: 'Return to Overview',
    primaryActionRoute: '/app',
    diagramType: 'investment_impact',
    plannedCapabilities: [
      {
        title: 'Project Economics & Potential Savings',
        description:
          'Understand the assumptions behind your projections before committing capital.',
        items: [
          'Upfront capital outlay, installation costs, and ongoing maintenance',
          'Potential operating savings modeled from verified diesel, spoilage, or waste baselines',
          'Payback horizon and sensitivity to commodity prices or tariff changes',
        ],
      },
      {
        title: 'Financing & Repayment Implications',
        description:
          'Evaluate whether projected cash-flow improvements align with proposed loan obligations.',
        items: [
          'Tenor, interest rate, and moratorium repayment schedule modelling',
          'Monthly cash-flow alignment between potential savings and debt service',
          'Downside stress scenarios for seasonal supply disruptions (never guaranteed savings)',
        ],
      },
    ],
    scopeBoundaryNote:
      'Root Score Intelligence supports evidence-based capital budgeting and lender discussions. It is not a credit-scoring system, default predictor, or loan approval engine.',
  },
  reports: {
    id: 'reports',
    sectionLabel: 'Intelligence',
    title: 'Reports',
    route: '/app/reports',
    summary:
      'Compile structured operational briefs and lender-ready investment packages with full evidence trails, assumption notes, and reporting limitations.',
    dataRequirementTitle: 'No report packages generated yet',
    dataRequirementDescription:
      'Once a reporting period has sufficient verified operational logs, you can review and export management and financier briefs from this workspace.',
    primaryActionLabel: 'Return to Overview',
    primaryActionRoute: '/app',
    plannedCapabilities: [
      {
        title: 'Management & Financier Documentation',
        description:
          'Clear, verifiable reporting designed for SME leadership and capital providers.',
        items: [
          'Quarterly Resource Productivity & Operating Cost Brief',
          'Improvement Investment Business Case & Assumption Register',
          'Supporting evidence index linking figures to uploaded facility records',
        ],
      },
      {
        title: 'Transparency & Methodological Disclosures',
        description:
          'Review the evidence behind your results and understand every limitation.',
        items: [
          'Explicit log of missing periods, estimated values, and unverified meters',
          'Standardised unit conversion assumptions documented inline',
          'Versioned reporting snapshots anchored to fixed reporting windows',
        ],
      },
    ],
    scopeBoundaryNote:
      'Exportable report packs and PDF/CSV generation contracts will be served by the backend reporting engine.',
  },
  profile: {
    id: 'profile',
    sectionLabel: 'Management',
    title: 'Business Profile',
    route: '/app/profile',
    summary:
      'Maintain verified facility details, processing lines, primary agricultural commodities, and structural operating denominators for your SME workspace.',
    dataRequirementTitle: 'Facility profile awaiting verified registration details',
    dataRequirementDescription:
      'Documenting rated throughput, shift schedules, and primary commodity lines provides the denominator for future resource-efficiency metrics.',
    primaryActionLabel: 'Return to Overview',
    primaryActionRoute: '/app',
    editorialPhoto: FACILITY_PROFILE_PHOTO,
    plannedCapabilities: [
      {
        title: 'Enterprise & Facility Identity',
        description:
          'Core legal and physical footprint for single-site or multi-plant SMEs.',
        items: [
          'Legal entity name, CAC registration reference, and operating state',
          'Primary food-processing sub-sector (cassava, grain milling, fruit drying, cold chain)',
          'Active processing lines and rated daily throughput capacity',
        ],
      },
      {
        title: 'Baseline Cost & Commodity Reference',
        description:
          'Consistent units and seasonal context shared across every module.',
        items: [
          'Standard input and finished product units (kg, metric tonnes, bags)',
          'Harvest seasonality calendar and peak processing windows',
          'Primary grid utility provider and backup generation setup',
        ],
      },
    ],
    scopeBoundaryNote:
      'Facility profile records shown here are workspace preview defaults until backend persistence is connected.',
  },
  team: {
    id: 'team',
    sectionLabel: 'Management',
    title: 'Team & Access',
    route: '/app/team',
    summary:
      'Assign clear operational and financial responsibilities across plant supervisors, inventory clerks, finance leads, and external advisors.',
    dataRequirementTitle: 'Role-based directory pending authentication integration',
    dataRequirementDescription:
      'Team invitations, facility-level permissions, and review sign-off roles will activate once identity and access services are connected.',
    primaryActionLabel: 'Return to Overview',
    primaryActionRoute: '/app',
    plannedCapabilities: [
      {
        title: 'Operational & Financial Role Separation',
        description:
          'Clear accountability between daily record capture and financial verification.',
        items: [
          'Plant Supervisor access for daily batch and utility logging',
          'Finance Lead access for cost verification and investment analysis',
          'Read-only Financier / Advisor access for verified reporting packages',
        ],
      },
      {
        title: 'Evidence Attribution & Auditability',
        description:
          'Maintain clear ownership over every submitted operational record.',
        items: [
          'Submission and verification attribution per reporting period',
          'Session governance and role permission reviews',
        ],
      },
    ],
    scopeBoundaryNote:
      'Authentication and role-based access enforcement will bind directly to the confirmed backend identity service.',
  },
  settings: {
    id: 'settings',
    sectionLabel: 'Management',
    title: 'Settings',
    route: '/app/settings',
    summary:
      'Configure reporting currency display, standard mass and energy units, fiscal calendar boundaries, and data governance preferences.',
    dataRequirementTitle: 'Workspace preferences using foundation defaults',
    dataRequirementDescription:
      'Persistent configuration controls will connect to the backend workspace settings service in a subsequent release.',
    primaryActionLabel: 'Return to Overview',
    primaryActionRoute: '/app',
    plannedCapabilities: [
      {
        title: 'Standards & Measurement Units',
        description:
          'Keep operational records aligned across production, storage, and finance.',
        items: [
          'Primary reporting currency (NGN) and optional FX reference context',
          'Mass and volume conventions (kg, metric tonnes, litres)',
          'Fiscal year start month and quarterly reporting cadence',
        ],
      },
      {
        title: 'Data Governance & Import Templates',
        description:
          'Preferences for future spreadsheet ingestion and period close reminders.',
        items: [
          'Scheduled reporting period close notifications',
          'Standardised CSV / spreadsheet import templates',
        ],
      },
    ],
    scopeBoundaryNote:
      'Configuration changes are not persisted to a backend database in this visual foundation stage.',
  },
};
