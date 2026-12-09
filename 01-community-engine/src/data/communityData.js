export const TRACKS = [
  {
    id: 'all',
    label: 'All Tracks',
    shortLabel: 'All',
    targetSeats: 120,
    cacInr: 0,
  },
  {
    id: 'ai-builders',
    label: 'AI Builders Demo Night',
    shortLabel: 'AI Builders',
    targetSeats: 45,
    cacInr: 0,
  },
  {
    id: 'ops-roundtable',
    label: 'Ops & Founders Roundtable',
    shortLabel: 'Ops Roundtable',
    targetSeats: 35,
    cacInr: 0,
  },
  {
    id: 'd2c-growth',
    label: 'D2C Growth Guild',
    shortLabel: 'D2C Guild',
    targetSeats: 40,
    cacInr: 0,
  },
];

export const CHANNEL_ATTRIBUTION = [
  { name: 'LinkedIn Founder DMs', value: 44, conversion: 38, color: '#10b981' },
  { name: 'X / Twitter Threads', value: 26, conversion: 24, color: '#34d399' },
  { name: 'Partner Communities', value: 18, conversion: 41, color: '#6ee7b7' },
  { name: 'Member Referrals', value: 12, conversion: 64, color: '#a7f3d0' },
];

export const DAILY_GROWTH_SERIES = [
  { day: 'Day 1', impressions: 420, signups: 11, confirmed: 8, track: 'all' },
  { day: 'Day 2', impressions: 690, signups: 19, confirmed: 15, track: 'all' },
  { day: 'Day 3', impressions: 950, signups: 31, confirmed: 24, track: 'all' },
  { day: 'Day 4', impressions: 1410, signups: 48, confirmed: 39, track: 'all' },
  { day: 'Day 5', impressions: 1880, signups: 67, confirmed: 56, track: 'all' },
  { day: 'Day 6', impressions: 2340, signups: 89, confirmed: 76, track: 'all' },
  { day: 'Day 7', impressions: 2890, signups: 114, confirmed: 98, track: 'all' },
  { day: 'Day 8', impressions: 3250, signups: 132, confirmed: 112, track: 'all' },
  { day: 'Day 9', impressions: 3740, signups: 149, confirmed: 124, track: 'all' },
  { day: 'Day 10', impressions: 4180, signups: 168, confirmed: 138, track: 'all' },
];

export const FUNNEL_STAGES = [
  { stage: 'Outreach Touches', count: 640, rate: '100%' },
  { stage: 'Page Visits', count: 412, rate: '64.4%' },
  { stage: 'Applications', count: 168, rate: '40.8%' },
  { stage: 'Curated & Approved', count: 120, rate: '71.4%' },
  { stage: 'Checked-In (Projected)', count: 103, rate: '85.8%' },
];

export const INITIAL_ATTENDEES = [
  {
    id: 'GZ-101',
    name: 'Aarav Mehta',
    role: 'Founding Ops Lead',
    company: 'KwikFleet',
    track: 'ops-roundtable',
    channel: 'LinkedIn Founder DMs',
    status: 'Confirmed',
    referrals: 3,
  },
  {
    id: 'GZ-102',
    name: 'Diya Nair',
    role: 'AI Engineer',
    company: 'VerbaFlow',
    track: 'ai-builders',
    channel: 'X / Twitter Threads',
    status: 'Confirmed',
    referrals: 2,
  },
  {
    id: 'GZ-103',
    name: 'Rohan Kulkarni',
    role: 'Growth & Retention',
    company: 'PureBrew D2C',
    track: 'd2c-growth',
    channel: 'Partner Communities',
    status: 'Confirmed',
    referrals: 4,
  },
  {
    id: 'GZ-104',
    name: 'Meera Iyer',
    role: 'Chief of Staff',
    company: 'StackPulse',
    track: 'ops-roundtable',
    channel: 'Member Referrals',
    status: 'Checked-In',
    referrals: 5,
  },
  {
    id: 'GZ-105',
    name: 'Kabir Sharma',
    role: 'Indie Builder',
    company: 'PromptGrid',
    track: 'ai-builders',
    channel: 'X / Twitter Threads',
    status: 'Confirmed',
    referrals: 1,
  },
  {
    id: 'GZ-106',
    name: 'Ananya Verma',
    role: 'Founder',
    company: 'LoomCraft',
    track: 'd2c-growth',
    channel: 'LinkedIn Founder DMs',
    status: 'Waitlist',
    referrals: 0,
  },
  {
    id: 'GZ-107',
    name: 'Siddharth Rao',
    role: 'Product Ops',
    company: 'PayBridge',
    track: 'ops-roundtable',
    channel: 'Partner Communities',
    status: 'Confirmed',
    referrals: 2,
  },
  {
    id: 'GZ-108',
    name: 'Tara Deshmukh',
    role: 'ML Systems Lead',
    company: 'VectorEdge',
    track: 'ai-builders',
    channel: 'Member Referrals',
    status: 'Checked-In',
    referrals: 3,
  },
];

export const PLAYBOOK_STEPS = [
  {
    phase: '01 / Seed',
    title: 'Hand-picked First 20',
    metric: '64% DM Reply Rate',
    detail:
      'Bypassed mass ads. Sent 3-line personalized LinkedIn & X DMs referencing a specific product ship or hiring signal from each operator.',
  },
  {
    phase: '02 / Amplify',
    title: 'Co-Hosted Partner Loops',
    metric: '₹0 Paid CAC',
    detail:
      'Partnered with 3 niche Slack/WhatsApp operator guilds. Gave each partner 8 reserved seats in exchange for a pinned announcement.',
  },
  {
    phase: '03 / Retain',
    title: '48-Hour Show-Up Protocol',
    metric: '86% Attendance',
    detail:
      'Double opt-in calendar invite + T-24h WhatsApp table assignment + curated 1:1 intro matching before doors open.',
  },
];
