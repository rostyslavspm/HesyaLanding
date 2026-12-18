/**
 * Every string on the landing, copied exactly from the v12 handover
 * (curly apostrophes and middle dots included).
 */

export const topBar = {
  home: "Hesya, back to the top",
  homePage: "Hesya, home",
  practice: "The practice",
  questions: "Questions",
  download: "Download",
} as const;

export const downloadPanel = {
  title: "Get Hesya on your iPhone",
  qr: "QR code for Hesya in the App Store",
  point: "Point your iPhone camera here.",
  mac: "Or get Hesya for this Mac",
} as const;

export const arrival = {
  monument: ["Choose to live", "with intention."],
  benefit:
    "Hesya helps you restore your attention and focus with a daily practice.",
  note: "Free · iPhone and Mac",
  badge: "Download on the App Store",
  macBadge: "Download on the Mac App Store",
} as const;

export const mark = {
  label: "The ē, Hesya's mark",
  address: "This is Hesya.",
} as const;

export const whereToBegin = {
  label: "Where to begin",
  statement: ["Feeling overwhelmed?", "Begin with one thing."],
  benefit:
    "Choose what is worth your time, and give your time to it. When you reach for something that pulls you away, Hesya will remind you of what you chose. And when the work is done, look back, and see how far you came.",
} as const;

export const practice = {
  label: "The practice · one day",
  steps: [
    {
      id: "declare",
      time: "09:00",
      name: "Declare",
      line: "Before the day decides for you, choose what matters.",
      alt: "Morning · the day’s intent, chosen on Mac and iPhone",
    },
    {
      id: "focus",
      time: "11:20",
      name: "Focus",
      line: "Give your hours to what you chose. It stays in view.",
      alt: "In session · the intent and its time stay in view",
    },
    {
      id: "return",
      time: "15:10",
      name: "Return",
      line: "Drifting is human. Notice it, choose again, or take a short breath first.",
      alt: "On opening an app you set aside · a pause, then your choice",
    },
    {
      id: "reflect",
      time: "18:40",
      name: "Reflect",
      line: "Note what went well, and what you’d do differently.",
      alt: "Evening · how it went, in a word",
    },
  ],
} as const;

export const journal = {
  label: "Journal",
  statement: "Learn your own rhythm.",
  benefit:
    "Look back over your sessions to see what helps you keep your intent, and what pulls you away.",
  week: [
    { day: "Sat", date: "11", state: "past" },
    { day: "Sun", date: "12", state: "past" },
    { day: "Mon", date: "13", state: "today" },
    { day: "Tue", date: "14", state: "planned" },
    { day: "Wed", date: "15", state: "ahead" },
    { day: "Thu", date: "16", state: "ahead" },
    { day: "Fri", date: "17", state: "ahead" },
  ],
  today: {
    label: "Today",
    meta: "09:45 · 48 min · Focused · note",
    words: "Outline the three arguments",
    note: "Mornings hold better than evenings.",
  },
  ahead: {
    label: "Ahead",
    meta: "Tomorrow · 9:00 · planned",
    words: "Write the first draft of the proposal",
  },
} as const;

export const everywhere = {
  label: "Everywhere",
  statement: "On your iPhone and your Mac.",
  benefit:
    "Begin a session on one, carry it on the other. Your intent stays in view wherever you work.",
  panels: [
    {
      image: "window-lock",
      title: "Lock Screen",
      line: "While a session runs, your intent and its time stay on your iPhone’s Lock Screen.",
      alt: "Hesya on the iPhone Lock Screen during a session",
    },
    {
      image: "window-menubar",
      title: "Menu bar",
      line: "On your Mac, Hesya sits beside the clock, one click from today’s intent.",
      alt: "Hesya in the Mac menu bar during a session",
    },
    {
      image: "window-sync",
      title: "In sync",
      line: "Sessions travel privately between your own devices, through your own iCloud. No account.",
      alt: "A session shown on Mac, synced from iPhone",
    },
  ],
} as const;

export const promise = {
  label: "The promise",
  monument: ["The choice", "stays yours."],
  points: [
    { title: "No account.", line: "Open it and begin. Nothing to sign up for." },
    {
      title: "Private by design.",
      line: "Sessions sync privately between your own devices, through your own iCloud.",
    },
    {
      title: "No streaks, no scores.",
      line: "The practice is the point. Nothing counts against you.",
    },
  ],
} as const;

export const questions = {
  label: "Questions",
  statement: "What people ask.",
  items: [
    {
      question: "Is it free?",
      answer: "Yes. No ads, no subscriptions, no in-app purchases.",
    },
    {
      question: "Does it block apps?",
      answer:
        "It pauses you before you open the apps you choose, then lets you decide.",
    },
    {
      question: "Which permissions does it need?",
      answer:
        "Screen Time access is optional, and only for the gentle reminder when your attention drifts. Apple tells Hesya that a moment came, never which app you opened or what you did there.",
    },
    {
      question: "Where do my words go?",
      answer:
        "On your devices, and in your own private, end-to-end encrypted iCloud. No account, and we never see them.",
    },
    {
      question: "What if I skip a day?",
      answer:
        "Nothing happens. There is no streak to break; tomorrow begins with a minute of your own.",
    },
    {
      question: "Which devices?",
      answer: "iPhone on iOS 26.0 or later, and Mac on macOS 26.0 or later",
    },
  ],
} as const;

export const maker = {
  label: "A note from the maker",
  note: "I caught myself overwhelmed by everything the world asks of me at the same time, and went looking for a tool that could help. Most of the apps built for focus turned out to revolve around cutting down social media or blocking distractions, which treats attention as something to be fenced in. I wanted something that helps me develop agency over my attention. Hesya is my attempt to build it, and to find out whether it can be done without becoming one more thing to manage.",
  signature: "Ros, maker of Hesya",
  link: "Read the manifesto",
} as const;

export const sending = {
  monument: ["Go well.", "Your day is waiting for you."],
  words: "Tomorrow begins with a minute of your own.",
} as const;

export const footer = {
  wordmark: "Hesya",
  links: [
    { label: "Manifesto", href: "/manifesto" },
    { label: "Privacy", href: "/privacy" },
    { label: "Support · support@hesya.app", href: "/support" },
  ],
  care: ["Made with care.", "© 2026 Hesya"],
} as const;

export const lost = {
  label: "404",
  title: "This page drifted.",
  words: "The page you were looking for has moved, or never was.",
  home: "Back to Hesya",
} as const;
