export const CITIES = [
  { id: 'all', label: 'All Cities', activeSupply: 342, targetSupply: 400, utilization: 78 },
  { id: 'bengaluru', label: 'Bengaluru', activeSupply: 164, targetSupply: 180, utilization: 84 },
  { id: 'mumbai', label: 'Mumbai', activeSupply: 108, targetSupply: 130, utilization: 76 },
  { id: 'delhi-ncr', label: 'Delhi NCR', activeSupply: 70, targetSupply: 90, utilization: 69 },
];

export const DROPOFF_REASONS = [
  {
    name: 'KYC Doc Friction',
    value: 38,
    color: '#f59e0b',
    fix: 'WhatsApp OCR bot auto-validates Aadhaar/PAN in <90s instead of manual portal upload.',
  },
  {
    name: 'Training No-Show',
    value: 27,
    color: '#fbbf24',
    fix: 'Replaced 2-hr classroom with 12-min mobile micro-modules + ₹150 completion bonus.',
  },
  {
    name: 'First-Job Timeout',
    value: 19,
    color: '#fcd34d',
    fix: 'Guaranteed shadow-shift within 48h of activation to lock in Week-1 earnings.',
  },
  {
    name: 'Kit / Tooling Delay',
    value: 16,
    color: '#fde68a',
    fix: 'Same-day hub pickup lockers across 6 micro-zones.',
  },
];

export const COHORT_RETENTION = [
  { week: 'W1', standard: 100, nudged: 100 },
  { week: 'W2', standard: 74, nudged: 91 },
  { week: 'W3', standard: 61, nudged: 85 },
  { week: 'W4', standard: 52, nudged: 81 },
  { week: 'W5', standard: 46, nudged: 78 },
  { week: 'W6', standard: 41, nudged: 76 },
  { week: 'W7', standard: 38, nudged: 75 },
  { week: 'W8', standard: 35, nudged: 74 },
];

export const CHANNEL_UNIT_ECONOMICS = [
  { channel: 'Provider Referrals', cac: 320, paybackWeeks: 1.8 },
  { channel: 'Micro-Zone Hubs', cac: 540, paybackWeeks: 2.9 },
  { channel: 'Reels / Shorts', cac: 780, paybackWeeks: 4.1 },
  { channel: 'Field Agencies', cac: 1240, paybackWeeks: 6.4 },
];

export const ONBOARDING_STAGES = ['Applied', 'KYC Verified', 'Trained', 'Active'];

export const INITIAL_PROVIDERS = [
  {
    id: 'SP-401',
    name: 'Ramesh Yadav',
    category: 'Home Deep-Clean',
    city: 'bengaluru',
    channel: 'Provider Referrals',
    stage: 'Active',
    jobsWeek: 14,
    slaScore: 98,
  },
  {
    id: 'SP-402',
    name: 'Sunita Devi',
    category: 'Express Housekeeping',
    city: 'bengaluru',
    channel: 'Micro-Zone Hubs',
    stage: 'Trained',
    jobsWeek: 0,
    slaScore: 94,
  },
  {
    id: 'SP-403',
    name: 'Imran Khan',
    category: 'Appliance Repair',
    city: 'mumbai',
    channel: 'Reels / Shorts',
    stage: 'KYC Verified',
    jobsWeek: 0,
    slaScore: 91,
  },
  {
    id: 'SP-404',
    name: 'Kavita Pawar',
    category: 'Express Housekeeping',
    city: 'mumbai',
    channel: 'Provider Referrals',
    stage: 'Active',
    jobsWeek: 16,
    slaScore: 99,
  },
  {
    id: 'SP-405',
    name: 'Deepak Verma',
    category: 'EV Last-Mile',
    city: 'delhi-ncr',
    channel: 'Field Agencies',
    stage: 'Applied',
    jobsWeek: 0,
    slaScore: 88,
  },
  {
    id: 'SP-406',
    name: 'Lakshmi Gowda',
    category: 'Home Deep-Clean',
    city: 'bengaluru',
    channel: 'Provider Referrals',
    stage: 'Active',
    jobsWeek: 12,
    slaScore: 96,
  },
  {
    id: 'SP-407',
    name: 'Arjun Singh',
    category: 'Appliance Repair',
    city: 'delhi-ncr',
    channel: 'Micro-Zone Hubs',
    stage: 'KYC Verified',
    jobsWeek: 0,
    slaScore: 92,
  },
];
