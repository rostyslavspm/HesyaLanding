/**
 * Every string on the landing, copied exactly from the v12 handover
 * (curly apostrophes and middle dots included).
 */

export const topBar = {
  home: "Hesya, back to the top",
  practice: "The practice",
  questions: "Questions",
  download: "Download",
} as const;

export const arrival = {
  monument: ["Choose to live", "with intention."],
  benefit:
    "Hesya helps you restore your attention and focus with a daily practice.",
  note: "Free · Mac app coming soon",
  badge: "Download on the App Store",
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
