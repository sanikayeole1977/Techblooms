export const THEMES = [
  {
    id: 'corporate',
    name: 'Premium Corporate',
    badge: '👔 CORPORATE MODE',
    tagline: 'Professional. Serious. Definitely stable.',
    toast: 'Switched to Premium Corporate! Pretend this is a Fortune 500 portal. 💼',
  },
  {
    id: 'meme',
    name: 'Meme Universe',
    badge: '🤪 MEME UNIVERSE',
    tagline: 'Logic has officially expired.',
    toast: 'Welcome to Meme Universe! Professionalism left the building. 🤪',
  },
  {
    id: 'hacker',
    name: 'Hacker Mode',
    badge: '💻 HACKER TERMINAL',
    tagline: 'ACCESS_GRANTED // NO_SLEEP.EXE',
    toast: 'SYSTEM OVERRIDE: Entering Hacker Mode. Put on your dark hoodie. 💻',
  },
  {
    id: 'retro',
    name: 'Retro Internet',
    badge: '🕹️ RETRO 1999',
    tagline: 'Best viewed in 800x600 with dial-up.',
    toast: 'Time travel complete! Welcome back to Internet 1999. 🕹️',
  },
  {
    id: 'minimal-chaos',
    name: 'Minimalist Chaos',
    badge: '🎨 MINIMAL CHAOS',
    tagline: 'White space meets questionable choices.',
    toast: 'Minimalist Chaos activated! Who put the buttons there?! 🎨',
  },
  {
    id: 'gaming',
    name: 'Gaming Mode',
    badge: '🎮 GAMING ARENA',
    tagline: 'RGB adds +50% registration speed.',
    toast: 'RGB ENGAGED! Entering Gaming Mode. Press F to pay respects. 🎮',
  },
];

export const STEPS = [
  { id: 'welcome', label: 'Welcome', short: 'Start' },
  { id: 'info', label: 'Student Info', short: 'Details' },
  { id: 'clubs', label: 'Select Clubs', short: 'Clubs' },
  { id: 'quiz', label: 'Vibe Quiz', short: 'Quiz' },
  { id: 'captcha', label: 'Verify Human', short: 'CAPTCHA' },
  { id: 'redzone', label: 'Red Zone', short: 'Chaos' },
  { id: 'approval', label: 'Approval', short: 'Review' },
  { id: 'receipt', label: 'Receipt', short: 'Done' },
];

export const CLUBS = [
  {
    id: 'debug-club',
    name: '404 Debuggers Society',
    category: 'Tech',
    emoji: '🐛',
    vibe: 'Fix 1 bug, create 14 new ones.',
    regretLevel: '94%',
    meetingTime: '3:00 AM (when Wi-Fi stops)',
    perk: 'Free existential dread + stickers',
  },
  {
    id: 'chai-council',
    name: 'Chai & Overthinking Council',
    category: 'Culture',
    emoji: '☕',
    vibe: 'Solving life problems with cutting chai.',
    regretLevel: '12%',
    meetingTime: 'Every boring lecture break',
    perk: 'Unlimited samosa negotiation rights',
  },
  {
    id: 'meme-ministry',
    name: 'Ministry of Dank Memes',
    category: 'Media',
    emoji: '🤡',
    vibe: 'High-stakes campus shitposting division.',
    regretLevel: '68%',
    meetingTime: 'Whenever a notice drops',
    perk: 'Official pardon for laughing in class',
  },
  {
    id: 'sleep-deprived',
    name: 'Midnight Assignment Guild',
    category: 'Academic',
    emoji: '🌙',
    vibe: 'Submitting at 11:59:58 PM is an art.',
    regretLevel: '89%',
    meetingTime: '11:45 PM before every deadline',
    perk: 'Certified Red Bull connoisseur badge',
  },
  {
    id: 'robotics-chaos',
    name: 'Unstable Robotics Lab',
    category: 'Engineering',
    emoji: '🤖',
    vibe: 'Our bot moves sideways and screams.',
    regretLevel: '81%',
    meetingTime: 'Whenever the smoke alarm resets',
    perk: 'One free band-aid per semester',
  },
  {
    id: 'drama-club',
    name: 'Main Character Drama Club',
    category: 'Arts',
    emoji: '🎭',
    vibe: 'Turning group chats into Netflix shows.',
    regretLevel: '73%',
    meetingTime: 'Immediately after attendance ends',
    perk: 'Dramatic spotlight entry on campus',
  },
];

export const DEPARTMENTS = [
  'Computer Science & Coffee',
  'Electronics & Loose Wires',
  'Mechanical & Jugaad Engineering',
  'Civil & Pothole Research',
  'AI, ML & Buzzwords',
  'Business & PPT Design',
  'Undecided (Send Help)',
];

export const YEARS = [
  '1st Year (Fresh & Optimistic)',
  '2nd Year (Mildly Confused)',
  '3rd Year (Existential Crisis)',
  '4th Year (Placement Survivor)',
  '5th Year (Plot Twist)',
];

export const QUIZ_QUESTIONS = [
  {
    id: 'sleep',
    question: 'Do you promise to maintain a healthy 8-hour sleep schedule during club events?',
    sub: 'Choose carefully. The campus canteen is watching.',
    preferred: 'NO',
    yesText: 'YES (Lie)',
    noText: 'NO (Honest)',
    dodgeOption: 'YES',
    swapOnHover: false,
    reactions: {
      YES: 'Bold of you to lie directly to the portal. Sleep is a myth here. 😂',
      NO: 'Honesty appreciated! Welcome to dark circles club. 💀',
    },
  },
  {
    id: 'attendance',
    question: 'Will you blame this club if your attendance drops below 75%?',
    sub: 'Legal disclaimer: The committee takes zero responsibility.',
    preferred: 'NO',
    yesText: 'YES, totally',
    noText: 'NO, it was my alarm',
    dodgeOption: 'YES',
    swapOnHover: true,
    reactions: {
      YES: 'Wait... you actually caught that button? Brave soul. 🚨',
      NO: 'Smart answer! Blaming your alarm is campus tradition. 🏆',
    },
  },
  {
    id: 'work',
    question: 'Are you genuinely ready to do 90% of the work for a 10% participation certificate?',
    sub: 'This answer is permanently recorded in imaginary ink.',
    preferred: 'YES',
    yesText: 'YES, take my soul',
    noText: 'NO, I have boundaries',
    dodgeOption: 'NO',
    swapOnHover: false,
    reactions: {
      YES: 'Congratulations! You are officially club-lead material. 😭',
      NO: 'Boundaries? On a college club portal? Adorable. 🤡',
    },
  },
  {
    id: 'sanity',
    question: 'Do you still trust this website with your life decisions?',
    sub: 'Hint: Your browser tab is judging you silently.',
    preferred: 'YES',
    yesText: 'YES, blindly',
    noText: 'NO, please save me',
    dodgeOption: 'NO',
    swapOnHover: true,
    reactions: {
      YES: 'Such loyalty! We will disappoint you promptly. 🥹',
      NO: 'Too late, you are already halfway through the portal. 💀',
    },
  },
];

export const CAPTCHA_ATTEMPTS = [
  {
    attempt: 1,
    passed: false,
    message: 'Robot detected! Wait... are you actually human? 🤨',
    sub: 'Scanning blink rate... Suspiciously caffeinated.',
  },
  {
    attempt: 2,
    passed: false,
    message: 'Verification failed. Even robots are confused now. 🤖',
    sub: 'AI council requested a recount of your existence.',
  },
  {
    attempt: 3,
    passed: false,
    message: 'Bro, CAPTCHA tumse zyada intelligent nikla. 💀',
    sub: 'Please verify you are not three raccoons in a hoodie.',
  },
  {
    attempt: 4,
    passed: false,
    message: 'ONE MORE TRY! System tumhari patience check kar raha hai. 😂',
    sub: 'Warning: Emotional damage levels approaching maximum.',
  },
  {
    attempt: 5,
    passed: true,
    message: 'HUMAN VERIFIED! Congratulations, species confirmed. 🏆',
    sub: 'Certified Homo Sapiens with legendary patience.',
  },
];

export const FAKE_NOTIFICATIONS = [
  {
    title: 'GLOBAL DISAGREEMENT',
    body: 'Someone somewhere disagrees with you. 💀',
    emoji: '💀',
    tag: 'HOT TAKE',
  },
  {
    title: 'HEALTH CHECK',
    body: 'Is the 7-hour sleep concept actually okay for you...? 😭',
    emoji: '😭',
    tag: 'SUSPICIOUS',
  },
  {
    title: 'TIME TRAVEL ALERT',
    body: 'Your future self is disappointed. 😂',
    emoji: '😂',
    tag: 'FUTURE YOU',
  },
  {
    title: 'BREAKING NEWS',
    body: 'Breaking News: Someone just submitted a better answer than yours. 🫠',
    emoji: '🫠',
    tag: 'LIVE DRAMA',
  },
  {
    title: 'SYSTEM WARNING',
    body: 'Your brain has requested a tea break. ☕',
    emoji: '☕',
    tag: 'CHAI.EXE',
  },
  {
    title: 'CAMPUS RADAR',
    body: 'Somewhere, a professor just remembered your assignment. 👀',
    emoji: '👀',
    tag: 'DANGER',
  },
  {
    title: 'BREAKING INVESTIGATION',
    body: 'Your confidence is currently under investigation. 🚨',
    emoji: '🚨',
    tag: 'ALERT',
  },
  {
    title: 'SEARCH ENGINE FAIL',
    body: "Even Google doesn't know what you're doing. 🤡",
    emoji: '🤡',
    tag: '404 LOGIC',
  },
  {
    title: 'MEDICAL UPDATE',
    body: 'Your patience level has entered ICU. 💀',
    emoji: '🏥',
    tag: 'CRITICAL',
  },
  {
    title: 'DESIGN POLICE',
    body: 'Someone is judging your font choice right now. 😭',
    emoji: '🔤',
    tag: 'FONT CRIME',
  },
  {
    title: 'PLOT TWIST',
    body: 'Plot twist: You are the bug. 🐛',
    emoji: '🐛',
    tag: 'DEV NOTES',
  },
  {
    title: 'ATTENDANCE TRACKER',
    body: 'Your attendance is watching this silently. 👁️',
    emoji: '👁️',
    tag: '74.9%',
  },
  {
    title: 'ACHIEVEMENT UNLOCKED',
    body: 'Congratulations! You wasted another 10 seconds. 🏆',
    emoji: '🏆',
    tag: 'MILESTONE',
  },
  {
    title: 'BATTERY WISDOM',
    body: 'Your motivation is at 2% and no charger exists. 🪫',
    emoji: '🪫',
    tag: 'LOW POWER',
  },
  {
    title: 'LOCAL GOSSIP',
    body: 'The "Submit" button is currently laughing behind your back. 😂',
    emoji: '🪑',
    tag: 'SIMULATED',
  },
];

export const NOTIFICATION_POSITIONS = [
  'pos-top-left',
  'pos-top-right',
  'pos-bottom-left',
  'pos-bottom-right',
  'pos-top-center',
  'pos-bottom-center',
  'pos-mid-left',
  'pos-mid-right',
];

export const NOTIFICATION_ANIMATIONS = [
  'notif-anim-slide',
  'notif-anim-bounce',
  'notif-anim-zoom',
  'notif-anim-flip',
];

export const NOTIFICATION_SHAPES = [
  'notif-shape-rounded',
  'notif-shape-sharp',
  'notif-shape-pill',
  'notif-shape-ticket',
  'notif-shape-dashed',
];

export const NOTIFICATION_PALETTES = [
  { bg: '#fef08a', fg: '#1e1b4b', accent: '#db2777', border: '#1e1b4b' },
  { bg: '#111827', fg: '#39ff14', accent: '#00f5ff', border: '#39ff14' },
  { bg: '#ffedd5', fg: '#7c2d12', accent: '#ea580c', border: '#9a3412' },
  { bg: '#ede9fe', fg: '#3b0764', accent: '#7c3aed', border: '#4c1d95' },
  { bg: '#ffe4e6', fg: '#881337', accent: '#e11d48', border: '#be123c' },
  { bg: '#cffafe', fg: '#164e63', accent: '#0284c7', border: '#0e7490' },
  { bg: '#1f2937', fg: '#f9fafb', accent: '#f59e0b', border: '#fbbf24' },
  { bg: '#dcfce7', fg: '#14532d', accent: '#16a34a', border: '#15803d' },
];

export const ROTATION_START_MESSAGES = [
  'Gravity has left the chat. 🌍',
  'Your screen needs a new perspective. 😂',
  'Who said websites must stay straight? 💀',
  'Orientation.exe has stopped working. 🤡',
];

export const ROTATION_STATUS_MESSAGES = [
  'SCREEN ROTATED! YOUR PATIENCE TOO? 😭',
  'Click anywhere to save your neck. 😂',
];

export const ROTATION_LOCKED_MESSAGES = [
  '3... 2... 1... Still confused? 💀',
  'Too slow! Enjoy sideways college life. 😂',
];

export const ROTATION_RECOVERED_MESSAGES = [
  'Congratulations! Your screen has found its balance. 🏆',
  'Gravity apologized and returned. 🌍',
];

export const FAKE_LOADING_LOGS = [
  'Consulting the Head of Overthinking...',
  'Checking if you blinked too aggressively...',
  'Compressing your hopes into a .zip file...',
  'Negotiating with the campus Wi-Fi router...',
  'Bribing the database with virtual samosas...',
  'Stuck at 99% purely for dramatic effect...',
  'Deleting excuses.txt... Permission denied.',
  'Almost done! Just kidding, reloading optimism...',
];
