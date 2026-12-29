/**
 * ============================================================================
 *  GAURAV GOSWAMI — PORTFOLIO CONTENT CONFIGURATION
 *  Edit your personal details, projects, skills, and social links right here.
 * ============================================================================
 */

export const HERO_PORTRAIT = '/src/assets/images/hero_portrait_gaurav_1798509489973.jpg';

export const PROFILE = {
  fullName: 'Gaurav Goswami',
  firstName: 'GAURAV',
  lastName: 'GOSWAMI',
  masthead: 'PORTFOLIO',
  roleLine: 'Coder & Ethical Hacker · Basti, UP 51',
  location: 'Basti, Uttar Pradesh (UP 51)',
  shortLocation: 'Basti, India',
  education: 'Self-Taught Developer',
  email: 'hello@gauravgoswami.dev',
  phone: '+91 98XXX XXXXX',
  website: 'gauravgoswami.dev',
  githubUrl: 'https://github.com/gauravgoswami',
  instagramUrl: 'https://instagram.com/gauravgoswami',
  bioShort:
    'A self-driven coder and ethical hacker from Basti (UP 51), building crisp interfaces, smart web apps, and Python tools late into the night.',
  quote:
    'I build digital experiences that are sharp, intuitive, and impossible to ignore.',
  typingPhrases: [
    'Ethical Hacking Learner',
    'Full-Stack Coder',
    'Problem Solver from UP 51',
    'UI & Python Builder',
  ],
  aboutParagraphs: [
    'I am a coder and ethical hacking learner from Basti, Uttar Pradesh (UP 51) with a deep obsession for modern web development, Python automation, and clean UI craft.',
    'Every line of code is an opportunity to solve something real — from minimalist editorial interfaces to fast interactive utilities.',
  ],
  traits: [
    'Detail oriented',
    'Problem solver',
    'Clean & modern',
    'Always learning',
  ],
  feedbackQuote:
    'Gaurav brings rare clarity and focus for his age. He ships clean, fast interfaces and treats every tiny detail like it matters.',
  feedbackAuthor: 'Mentor Feedback · Coding Community',
};

export const HERO_STATS = [
  {
    id: 'grade',
    numericTarget: 11,
    suffix: 'th',
    label: 'Current Class',
    icon: 'graduation' as const,
  },
  {
    id: 'projects',
    numericTarget: 24,
    suffix: '+',
    label: 'Projects Built',
    icon: 'layers' as const,
  },
  {
    id: 'hours',
    numericTarget: 1200,
    suffix: '+',
    label: 'Coding Hours',
    icon: 'code' as const,
  },
];

export const WHAT_I_DO = [
  {
    id: 'frontend',
    title: 'Web Development',
    description:
      'Building fast, responsive, high-impact websites with clean HTML, CSS, React, and TypeScript.',
    icon: 'globe' as const,
  },
  {
    id: 'uiux',
    title: 'UI / UX Design',
    description:
      'Designing dark, editorial interfaces with sharp hierarchy, smooth micro-interactions, and flow.',
    icon: 'cursor' as const,
  },
  {
    id: 'motion',
    title: 'Interaction Craft',
    description:
      'Adding 3D tilt cards, custom canvas visuals, scroll choreography, and responsive polish.',
    icon: 'cube' as const,
  },
  {
    id: 'python',
    title: 'Python & Logic',
    description:
      'Writing automation scripts, problem-solving algorithms, and clean command-line utilities.',
    icon: 'terminal' as const,
  },
  {
    id: 'ai',
    title: 'AI Workflows',
    description:
      'Integrating modern AI tools and APIs to accelerate prototyping, study tools, and smart apps.',
    icon: 'cpu' as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understanding the problem, audience, and core goal behind every build.',
    icon: 'compass' as const,
  },
  {
    step: '02',
    title: 'Define',
    description: 'Structuring user flows, layout hierarchy, and clean component architecture.',
    icon: 'search' as const,
  },
  {
    step: '03',
    title: 'Design',
    description: 'Crafting bold dark typography, contrast-tuned surfaces, and editorial rhythm.',
    icon: 'pen' as const,
  },
  {
    step: '04',
    title: 'Develop',
    description: 'Turning designs into fast, responsive, well-commented production code.',
    icon: 'monitor' as const,
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'Testing across phone and desktop, refining motion, and shipping sharp results.',
    icon: 'rocket' as const,
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: 'web' | 'ui' | 'app';
  year: string;
  image: string;
  summary: string;
  challenge: string;
  stack: string[];
  liveUrl: string;
  sourceUrl: string;
}

/**
 * REPLACE THESE PLACEHOLDER PROJECTS WITH YOUR REAL BUILDS ANYTIME!
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'elevate-studio',
    title: 'Elevate Studio',
    category: 'Web Design / Development',
    filterGroup: 'web',
    year: '2026',
    image: '/src/assets/images/project_pulse_studio_1798509489927.jpg',
    summary:
      'A high-contrast editorial showcase site crafted for a modern digital studio, featuring fluid silk motion visuals and razor-sharp typography.',
    challenge:
      'Balanced cinematic dark aesthetics with rapid first-load performance and full mobile responsiveness.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Canvas FX'],
    liveUrl: 'https://github.com/gauravgoswami',
    sourceUrl: 'https://github.com/gauravgoswami',
  },
  {
    id: 'nexus-finance',
    title: 'Nexus Analytics',
    category: 'UI / UX Dashboard',
    filterGroup: 'ui',
    year: '2026',
    image: '/src/assets/images/project_finledger_app_1798509492275.jpg',
    summary:
      'Dark-mode portfolio tracking dashboard displaying live-style trend curves, allocation rings, and clean tabular figures.',
    challenge:
      'Structured dense numeric panels so key gains and allocations remain instantly readable at a glance.',
    stack: ['TypeScript', 'React', 'Data Viz', 'CSS Grid'],
    liveUrl: 'https://github.com/gauravgoswami',
    sourceUrl: 'https://github.com/gauravgoswami',
  },
  {
    id: 'himalayan-journeys',
    title: 'Travelora India',
    category: 'Web Design',
    filterGroup: 'web',
    year: '2025',
    image: '/src/assets/images/project_atlas_travel_1798509492034.jpg',
    summary:
      'Moody twilight editorial travel journal celebrating high-altitude Himalayan routes with atmospheric storytelling.',
    challenge:
      'Paired rich twilight photography with disciplined scrim contrast and effortless scroll pacing.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'IntersectionObserver'],
    liveUrl: 'https://github.com/gauravgoswami',
    sourceUrl: 'https://github.com/gauravgoswami',
  },
  {
    id: 'veloce-mobile',
    title: 'Veloce Tracker',
    category: 'Mobile UI / App Concept',
    filterGroup: 'app',
    year: '2026',
    image: '/src/assets/images/project_velocity_mobile_1798509491540.jpg',
    summary:
      'Thumb-friendly performance and habit tracker concept built around crimson bar charts and instant daily check-ins.',
    challenge:
      'Condensed monthly growth analytics into a clean single-hand dark interface without clutter.',
    stack: ['React', 'Tailwind CSS', 'Python API', 'Figma'],
    liveUrl: 'https://github.com/gauravgoswami',
    sourceUrl: 'https://github.com/gauravgoswami',
  },
];

export interface SkillTool {
  id: string;
  short: string;
  name: string;
  accent: string;
  detail: string;
  level: string;
}

/**
 * EDIT OR ADD YOUR SKILLS & TOOLS HERE
 */
export const TOOLS_I_USE: SkillTool[] = [
  {
    id: 'html',
    short: 'H5',
    name: 'HTML5',
    accent: '#e44d26',
    detail: 'Semantic layouts, accessible structure, SEO metadata, and fast markup.',
    level: 'Core Foundation',
  },
  {
    id: 'css',
    short: 'C3',
    name: 'CSS3',
    accent: '#2965f1',
    detail: 'Responsive grids, Tailwind CSS, keyframe motion, and glass/noir styling.',
    level: 'Visual Craft',
  },
  {
    id: 'js',
    short: 'JS',
    name: 'JavaScript',
    accent: '#f0c040',
    detail: 'Interactive DOM logic, ES6+, canvas graphics, async APIs, and React apps.',
    level: 'Primary Stack',
  },
  {
    id: 'python',
    short: 'Py',
    name: 'Python',
    accent: '#5ea3d6',
    detail: 'Automation scripts, logic building, data parsing, and CLI utilities.',
    level: 'Problem Solving',
  },
  {
    id: 'ai',
    short: 'AI',
    name: 'AI Tools',
    accent: '#c22727',
    detail: 'Rapid prototyping, workflow automation, and prompt-driven engineering.',
    level: 'Productivity Edge',
  },
  {
    id: 'uiux',
    short: 'Ui',
    name: 'UI / UX',
    accent: '#efe3c8',
    detail: 'Editorial typography, dark contrast tuning, wireframing, and interaction polish.',
    level: 'Design Eye',
  },
];

export const TERMINAL_COMMANDS: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  about      — Who is Gaurav Goswami?',
    '  skills     — Core tech stack & tools',
    '  location   — Where I represent',
    '  education  — Current academic track',
    '  projects   — Featured builds preview',
    '  contact    — Ways to reach out',
    '  matrix     — Toggle crimson rain background',
    '  clear      — Wipe terminal output',
  ],
  about: [
    'Gaurav Goswami — Coder, Ethical Hacker & Creative Builder.',
    'Focused on building sharp web apps, editorial interfaces,',
    'and Python automation tools from UP 51.',
    'Philosophy: Learn fast. Build clean. Ship fearlessly.',
  ],
  skills: [
    'Frontend : HTML5, CSS3, Tailwind CSS, JavaScript, React, TypeScript',
    'Logic    : Python, Algorithms, Problem Solving, CLI Utilities',
    'Craft    : UI/UX Design, Responsive Grids, 3D Tilt & Canvas Motion',
    'Tools    : VS Code, Git, GitHub, AI Workflows',
  ],
  location: [
    'City     : Basti',
    'State    : Uttar Pradesh [UP-51]',
    'Country  : India',
    'Timezone : IST (UTC +05:30)',
  ],
  education: [
    'Status   : Self-Taught Developer & Ethical Hacker',
    'Focus    : Full-Stack Web, Python & Cybersecurity',
    'Community: Founder & Owner of DetoxVectors',
  ],
  projects: [
    '01. Elevate Studio    — Web Design / Development',
    '02. Nexus Analytics   — UI / UX Dashboard',
    '03. Travelora India   — Atmospheric Travel Web App',
    '04. Veloce Tracker    — Mobile Performance Concept',
    'Tip: Click any card in "Featured Work" for full details.',
  ],
  contact: [
    'Email     : hello@gauravgoswami.dev',
    'GitHub    : github.com/gauravgoswami',
    'Instagram : instagram.com/gauravgoswami',
    'Or scroll down to the Collaborate form below.',
  ],
  quote: [
    '"First, solve the problem. Then, write the code — and make it look unforgettable."',
  ],
};
