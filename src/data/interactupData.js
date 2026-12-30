export const NAV_ITEMS = [
  { key: 'W', label: 'ABOUT', href: '#who-we-are' },
  { key: 'E', label: 'ECOSYSTEM', href: '#what-we-do' },
  { key: 'P', label: 'PROJECTS', href: '#live-projects' },
  { key: 'S', label: 'SPEAK', href: '#speak-booth' },
  { key: 'J', label: 'PORTAL', href: '#portal' },
]

export const ALL_SIDEBAR_PAGES = [
  { id: '01', name: 'HOME LOUNGE', tag: 'CORE', href: '/' },
  { id: '02', name: '30S SPEAK BOOTH', tag: 'LIVE 30S', href: '/booth' },
  { id: '03', name: 'UNIVERSITY IMMERSION', tag: 'NEW DELHI', href: '/immersion' },
  { id: '04', name: 'EXPERIENCE GALLERY', tag: 'ARCHIVE', href: '/gallery' },
  { id: '05', name: 'CORE COMMITTEE', tag: 'GOVERNANCE', href: '/committee' },
  { id: '06', name: 'COMMITTEE BENEFITS', tag: 'CHARTER', href: '/committee-benefits' },
  { id: '07', name: 'CIRCLE MATCHMAKER', tag: '3-STEP QUIZ', href: '/matchmaker' },
  { id: '08', name: 'STREAK ARENA', tag: 'CONQUEST', href: '/streak' },
  { id: '09', name: 'ANNOUNCEMENTS', tag: 'NEWSLETTER', href: '/announcements' },
  { id: '10', name: 'STARTUP LAUNCH', tag: 'SYNDICATE', href: '/startup' },
  { id: '11', name: 'MIND NUTRIENTS', tag: 'INVITE-ONLY', href: '/nutrients' },
  { id: '12', name: 'IMPACT & BRAND', tag: '45+ CAMPUSES', href: '/impact' },
]

export const ECOSYSTEM_FILTERS = [
  { id: 'all', label: 'ALL (06)' },
  { id: 'soft', label: 'SOFT SKILLS & STAGE' },
  { id: 'hard', label: 'HARD SKILLS & CAREERS' },
  { id: 'exec', label: 'EXECUTION & STARTUPS' },
  { id: 'wellness', label: 'WELLNESS & GLOBAL' },
]

export const ECOSYSTEM_CARDS = [
  {
    id: 'core-community',
    ref: '[REF_COMMUNITY_01]',
    category: 'soft',
    title: 'COMMUNITY',
    badge: 'LIVE',
    icon: 'MessageSquare',
    description:
      'Mock interviews, national speaking competitions, and peer learning across Engineering, Medical, Law, Management & Arts.',
    cta: 'EXPLORE CLUB',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'fluency-sessions',
    ref: '[REF_FLUENCY_02]',
    category: 'soft',
    title: 'FLUENCY LABS',
    badge: 'WEEKEND',
    icon: 'Mic',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    cta: 'JOIN SESSION',
    image:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'professionals',
    ref: '[REF_PROFESSIONALS_03]',
    category: 'hard',
    title: 'PROFESSIONALS',
    badge: 'NETWORK',
    icon: 'Briefcase',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, and insights.',
    cta: 'CITY MEETUPS',
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mind-nutrients',
    ref: '[REF_MIND_NUTRIENTS_04]',
    category: 'hard',
    title: 'MIND NUTRIENTS',
    badge: 'INVITE-ONLY',
    icon: 'Brain',
    description:
      'Invite-only peer micro-sessions teaching hard skills including financial valuation, AI workflows, and real-world strategy.',
    cta: 'REQUEST INVITE',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'live-projects',
    ref: '[REF_LIVE_PROJECTS_05]',
    category: 'exec',
    title: 'LIVE PROJECTS',
    badge: 'PAN-INDIA',
    icon: 'Layers',
    description:
      'Multi-city corporate assignments including stock audits, mystery audits, fixed asset checks, and youth consumer research.',
    cta: 'VIEW TRACKS',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'inspire-talk',
    ref: '[REF_INSPIRETALK_06]',
    category: 'wellness',
    title: 'INSPIRETALK',
    badge: 'SUMMITS',
    icon: 'Sparkles',
    description:
      'Exclusive speaker sessions where industry leaders, VPs, and founders share raw playbooks alongside Connect Circle wellness mixers.',
    cta: 'VIEW EVENTS',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
  },
]

export const LIVE_PROJECT_TRACKS = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    status: 'Past Live Project',
    scope: 'Pan-India • Multidisciplinary Cohort',
    summary:
      'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across Indian cities by trained student observers.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'fixed-asset',
    title: 'Fixed Asset Audit',
    status: 'Past Live Project',
    scope: 'Pan-India • Verification Squad',
    summary:
      'Physical asset verification, barcode tagging, condition checks, and location reconciliation delivered accurately for large enterprise locations.',
    cities: ['Delhi NCR', 'Hyderabad', 'Chennai', 'Ahmedabad', 'Jaipur'],
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    status: 'Past Live Project',
    scope: 'Pan-India • Warehouse & Retail',
    summary:
      'Rapid physical inventory counts, variance reporting, and SKU-level reconciliation executed across high-volume warehouses and retail outlets.',
    cities: ['Mumbai', 'Bengaluru', 'Noida', 'Surat', 'Lucknow'],
  },
  {
    id: 'youth-research',
    title: 'Pan-India Market & Youth Research',
    status: 'Active Track',
    scope: '45+ Campuses • Primary Data',
    summary:
      'Structured field surveys, retail shelf checks, and youth consumer sentiment studies combining digital reach with boots-on-the-ground execution.',
    cities: ['Pan-India', '45+ Campuses', 'Tier-1/2/3'],
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation & Youth Awareness',
    status: 'Active Track',
    scope: '45+ Campuses • Launches',
    summary:
      'High-energy campus outreach, product launches, hackathons, and brand awareness sprints led directly by verified National Core Committees.',
    cities: ['Delhi', 'Mumbai', 'Pune', 'Chandigarh', 'Indore', 'Kochi'],
  },
  {
    id: 'corporate-collabs',
    title: 'Corporate Collaborations & Competitions',
    status: 'Active Track',
    scope: 'Custom Case Leagues',
    summary:
      'Bespoke corporate case leagues, innovation challenges, and management simulations built to discover top multidisciplinary student talent.',
    cities: ['Hybrid', 'Global Online', 'Pan-India Finale'],
  },
]

export const PATHWAYS = [
  {
    id: 'students',
    tag: 'STUDENTS',
    title: 'LEADERSHIP, CAREERS & REAL EXECUTION',
    desc: 'Leadership skills, future-ready skills, CV building & interview prep, live projects, internships, freelancing, volunteering, and AI updates—completely free.',
  },
  {
    id: 'professionals',
    tag: 'WORKING PROFESSIONALS',
    title: 'DOMAIN CIRCLES, WEALTH & MEETUPS',
    desc: 'Online & offline networking meetups, domain-specific communities across Engineering, Medical, Law, Finance & Tech, plus Saving & Investment Circles.',
  },
  {
    id: 'startups',
    tag: 'STARTUPS & BUILDERS',
    title: 'FUNDING, SUMMITS & TESTING GROUND',
    desc: 'Funding opportunities, ecosystem exposure, startup summits, pitching competitions, and a live global testing ground where new ideas get battle-tested.',
  },
]

export const CHAPTER_BENEFITS = [
  {
    num: '01',
    tag: 'Skill & Leadership',
    title: 'Campus Competitions',
    desc: 'Structured competitions built to cultivate soft skills, stage presence, and leadership across every academic discipline.',
  },
  {
    num: '02',
    tag: 'Campus R&D',
    title: 'R&D Integration',
    desc: 'Co-design new skill workflows and deploy proven student-support techniques directly on your campus.',
  },
  {
    num: '03',
    tag: 'Campus Impact',
    title: 'Campus Live Projects',
    desc: 'Industry live projects brought straight to your campus for measurable real-world exposure and execution credits.',
  },
  {
    num: '04',
    tag: 'Career Access',
    title: 'Curated Internships',
    desc: 'Priority access to vetted internships, corporate case challenges, and mentorship circles from working professionals.',
  },
  {
    num: '05',
    tag: 'Global Network',
    title: 'International Delegations',
    desc: 'Pathways to cross-border student exchanges, global speaking meets, and international leadership forums.',
  },
  {
    num: '06',
    tag: 'Brand Reach',
    title: 'Verified Campus Visibility',
    desc: 'Official chapter badge, pan-India spotlight across 6,000+ members, and direct National Committee backing.',
  },
  {
    num: '07',
    tag: 'Wellness',
    title: 'Connect Circle Mixers',
    desc: 'Emotional wellness rooms and bonding mixers built to keep ambitious students grounded and supported.',
  },
]

export const SPEAK_PROMPTS = [
  'Sell a transparent umbrella to someone who lives in the desert.',
  'Convince a room of skeptics why stage fear is actually a superpower.',
  'Should AI replace the first draft of every college presentation?',
  'Pitch a startup idea that solves the worst part of hostel life.',
  'Describe your hometown like you are hosting a travel documentary.',
  'If you had 30 seconds with your 16-year-old self, what stays unsaid?',
]

export const FAQ_ITEMS = [
  {
    q: 'HOW CAN I PRACTICE PUBLIC SPEAKING ONLINE FOR FREE ON INTERACTUP?',
    a: 'Start immediately inside our free 30-Second Speak Booth for instant speaking rhythm, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    q: 'CAN STUDENTS AND WORKING PROFESSIONALS ANYWHERE IN THE WORLD JOIN?',
    a: 'Yes. InteractUp is a global & pan-India ecosystem spanning 45+ campuses and 6,000+ members across Engineering, Medical, Law, Management, Commerce, Arts, Sciences, and working professionals.',
  },
  {
    q: 'HOW DOES INTERACTUP HELP OVERCOME STAGE FEAR AND SPEAKING ANXIETY?',
    a: 'Through small safe-space batches (4–12 peers), playful impromptu games, constructive peer feedback, and weekend live showcases where showing up imperfectly is celebrated.',
  },
  {
    q: 'HOW DO COLLEGES OR BRANDS PARTNER WITH INTERACTUP?',
    a: 'Universities can launch an official InteractUp College Chapter through our National Core Committees, while brands can commission pan-India live projects, mystery audits, research, and campus activations.',
  },
]

export const CREW_VOICES = [
  {
    id: '[V.01]',
    quote:
      "Most campuses don't lack talent—they lack a room where you can stumble through your first speech without getting judged. InteractUp gave me that room, and three months later I was hosting a 400-student finale.",
    name: 'Aarav Kulkarni',
    role: 'National Core Committee • Pune Chapter',
  },
  {
    id: '[V.02]',
    quote:
      "Doing a real pan-India Mystery Audit taught me more about operations, client reporting, and deadlines than two semesters of textbooks. You don't just watch here—you execute.",
    name: 'Meera Nair',
    role: 'Live Projects Lead • Bengaluru',
  },
  {
    id: '[V.03]',
    quote:
      'I joined the Connect Circle Wellness Mixer looking for confidence and ended up finding collaborators across law, design, and engineering. Zero ego, pure momentum.',
    name: 'Rohan Sharma',
    role: 'Fluency Cohort & Startup Builder • Delhi NCR',
  },
]

export const PORTAL_CARDS = [
  {
    id: 'whatsapp',
    tag: 'FREE • ENTRY',
    title: 'INTERACTUP WHATSAPP OFFICIAL',
    desc: 'Main entry point to communicate, interact, and join weekend debates.',
  },
  {
    id: 'connect-circle',
    tag: 'WELLNESS',
    title: 'CONNECT CIRCLE REGISTRATION',
    desc: 'Join curated emotional wellness circles of 10–12 supportive peers.',
  },
  {
    id: 'fluency',
    tag: 'COACHING',
    title: 'CERTIFIED FLUENCY COACHING',
    desc: "Secure your place in weekly 4-person guided fluency cohorts.",
  },
  {
    id: 'linkedin',
    tag: 'BRANDING',
    title: 'LINKEDIN PERSONAL BRANDING',
    desc: 'Lifetime access to accelerate reach, clarity, and authentic networking.',
  },
  {
    id: 'mind-nutrients',
    tag: 'INVITE-ONLY',
    title: 'MIND NUTRIENTS PEER NETWORK',
    desc: 'Apply to the invite-only weekly hard-skills micro-sharing network.',
  },
  {
    id: 'blueprint',
    tag: 'STARTUPS',
    title: 'BLUEPRINT SYNDICATE PARTNERS',
    desc: 'Apply to co-create business ideas and co-lead real startup projects.',
  },
  {
    id: 'weirdo',
    tag: 'THEATRE',
    title: 'WEIRDO THEATRE COLLECTIVE',
    desc: 'Volunteer for writing, script-reading, and live acting meetups.',
  },
  {
    id: 'prof-city',
    tag: 'CITY CHAPTERS',
    title: 'PROFESSIONALS NETWORK (CITY MEETUPS)',
    desc: 'Submit details to join local working-professional meetups across fields.',
  },
  {
    id: 'prof-corp',
    tag: 'REFERRALS',
    title: 'PROFESSIONALS NETWORK (CORPORATE)',
    desc: 'Unlock cross-industry corporate chapters and warm referrals globally.',
  },
]

export const SHOWREEL_PROMPTS = [
  'Why was InteractUp started?',
  'How do 6,000+ students conquer stage fear?',
  'What happens at a Pan-India Mystery Audit?',
  'Can I start a chapter on my campus?',
]
