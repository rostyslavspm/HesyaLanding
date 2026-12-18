/**
 * The practice: four steps of one day. Interface words are Figma's verbatim.
 *
 * The research text is a draft written from the sources below. Each number
 * comes from the source it sits beside, and where only an abstract could be
 * read, the limits say so. See the pull request for what was read in full.
 */

export type Source = { cite: string; href: string };

export type Step = {
  id: "declare" | "focus" | "return" | "reflect";
  time: string;
  name: string;
  /** The research page's headline for this step. */
  title: string;
  research: string;
  applies: string;
  limits: string;
  sources: Source[];
  page: {
    title: string;
    intro: string;
    how: { title: string; text: string }[];
    note?: string;
    /** A sentence from `research`, shown on the page as the idea it rests on. */
    why: string;
    whyLink: string;
    next: { label: string; time: string; name: string; id: Step["id"] };
  };
};

const WIEBER: Source = {
  cite: "Wieber, Thürmer & Gollwitzer (2015), Frontiers in Human Neuroscience",
  href: "https://doi.org/10.3389/fnhum.2015.00395",
};
const BIELEKE: Source = {
  cite: "Bieleke, Keller & Gollwitzer (2021), European Review of Social Psychology",
  href: "https://doi.org/10.1080/10463283.2020.1808936",
};
const WIRZBERGER: Source = {
  cite: "Wirzberger et al. (2024), Scientific Reports",
  href: "https://doi.org/10.1038/s41598-024-53388-3",
};
const BIEDERMANN: Source = {
  cite: "Biedermann, Schneider & Drachsler (2021), Journal of Computer Assisted Learning",
  href: "https://doi.org/10.1111/jcal.12581",
};
const BALBAN: Source = {
  cite: "Balban et al. (2023), Cell Reports Medicine",
  href: "https://doi.org/10.1016/j.xcrm.2022.100895",
};
const DI_STEFANO: Source = {
  cite: "Di Stefano, Gino, Pisano & Staats (2016), HEC Research Papers Series 1181",
  href: "https://doi.org/10.2139/ssrn.2414478",
};
const ZHU: Source = {
  cite: "Zhu et al. (2024), Journal of Medical Internet Research",
  href: "https://doi.org/10.2196/54375",
};

export const practiceIndex = {
  label: "The practice",
  title: "The practice, and the research behind it.",
  intro:
    "Why each step of Hesya is built the way it is, what the research says, and where it stops.",
  columns: ["What the research says", "How Hesya applies it", "The honest limits"],
  sources: "Sources:",
  linkSuffix: "in practice",
} as const;

export const steps: Step[] = [
  {
    id: "declare",
    time: "09:00",
    name: "Declare",
    title: "Deciding in advance.",
    research:
      "Deciding in advance what you will do helps people follow through. Researchers call a plan of the kind “when this happens, I will do that” an implementation intention, and have studied it for almost 30 years. A meta-analysis of 94 studies and more than 8,000 people, reported in the first review below, found a medium-to-large average effect on reaching goals (d = 0.65).",
    applies:
      "Each morning you name one intent in your own words. You can add a first step and what may pull you away, and Hesya keeps all of it as you wrote it.",
    limits:
      "In most of those studies the comparison was a plain goal, so the gain is over a goal alone, not over nothing. The plans tested were specific. Hesya’s intent is a line of your own and the first step is optional, so it follows the idea more loosely. We read the second review’s abstract only. No study tested Hesya.",
    sources: [WIEBER, BIELEKE],
    page: {
      title: "Before the day decides for you, choose what matters.",
      intro:
        "A minute each morning to name one intent in your own words. It becomes the thread your day returns to.",
      how: [
        { title: "Name one intent", text: "In your own words, kept exactly as you wrote them." },
        {
          title: "Add a first step",
          text: "Optional: the smallest way in, and what may pull you away.",
        },
        { title: "Begin", text: "Start a session now, or plan it for later in the day." },
      ],
      why: "Deciding in advance what you will do helps people follow through.",
      whyLink: "The research behind declaring",
      next: { label: "Next in the day", time: "11:20", name: "Focus", id: "focus" },
    },
  },
  {
    id: "focus",
    time: "11:20",
    name: "Focus",
    title: "Committing attention.",
    research:
      "Feedback during computer work can keep people on task. In a randomised 12-day study of 127 adults with complete data, those who used a focus app that gave feedback scored higher on focus than those whose app gave none (d = 1.20), and rated their own productivity higher (d = 0.61).",
    applies:
      "Your intent stays in view while you work: in the session, on the Lock Screen, in the Live Activity and in the Mac menu bar, beside a quiet clock.",
    limits:
      "The app in that study scored people’s focus and gave points. Hesya does not score you. The study lost a quarter of those who started, lasted 12 days, and found no effect on tests of self-control. We know of no study that tests keeping an intent on screen, so that part is Hesya’s own design.",
    sources: [WIRZBERGER],
    page: {
      title: "Give your hours to what you chose.",
      intro:
        "Your intent stays in view while you work: in the session, on the Lock Screen, in the Live Activity, and in the Mac menu bar.",
      how: [
        { title: "Begin in three taps", text: "Type your intent, or leave it empty, and tap Begin." },
        { title: "Keep it in view", text: "A quiet clock and your own words, on iPhone and Mac." },
        { title: "Pause, or end", text: "Pause and End session are always one tap away." },
      ],
      why: "Feedback during computer work can keep people on task.",
      whyLink: "The research behind focusing",
      next: { label: "Next in the day", time: "15:10", name: "Return", id: "return" },
    },
  },
  {
    id: "return",
    time: "15:10",
    name: "Return",
    title: "Noticing the drift.",
    research:
      "Noticing is not enough on its own. A systematic review of 28 digital self-control tools found that those that only raised awareness were barely effective. Separately, a randomised study found that five minutes a day of cyclic sighing, a breathing pattern with long exhales, improved mood and lowered breathing rate more than mindfulness meditation did after a month.",
    applies:
      "That is why the cue ends in a choice, not a notice: keep going, take a short breath, or mute for an hour. The breath is three slow cycles, about forty seconds, and you can always skip it.",
    limits:
      "The review rates its own confidence as low: small studies, short, with unclear contexts. A cue that offers a choice and a breath is Hesya’s design, and the forty-second breath is not what the trial tested. We read the trial’s abstract only.",
    sources: [BIEDERMANN, BALBAN],
    page: {
      title: "Drifting is human. Notice it, and choose again.",
      intro:
        "When you drift into the apps you chose to keep at a distance, a quiet cue reminds you of what you chose. Then the choice is yours.",
      how: [
        { title: "Keep going", text: "Return to your intent, exactly as you wrote it." },
        {
          title: "Take a short breath",
          text: "Three slow breaths, about forty seconds. Always skippable.",
        },
        {
          title: "Mute for an hour",
          text: "When you need the app, Hesya stays quiet for a while.",
        },
      ],
      note: "Screen Time access is optional. Apple tells Hesya that a moment came, never which app you opened or what you did there.",
      why: "Noticing is not enough on its own.",
      whyLink: "The research behind returning",
      next: { label: "Next in the day", time: "18:40", name: "Reflect", id: "reflect" },
    },
  },
  {
    id: "reflect",
    time: "18:40",
    name: "Reflect",
    title: "Looking back.",
    research:
      "Putting experience into words can help you do better next time. A working paper with one field and two laboratory experiments reports that deliberately articulating what you have learned led to better performance, through understanding the task better and feeling more able to do it.",
    applies:
      "When a session ends you choose Focused, Mixed or Off, and add a line if you want one. Finished sessions stay in your private journal, on your devices.",
    limits:
      "We read only the abstracts. That paper is about accumulated experience, not a one-tap check after a session. A review of 41 studies of habit-building tools lists self-monitoring among the most used techniques, but it covers physical activity and counts use, not results. No study we know of tests Hesya’s check-in.",
    sources: [DI_STEFANO, ZHU],
    page: {
      title: "Look back, and see how far you came.",
      intro:
        "When a session ends, a short reflection closes the loop. Note what went well, and what you’d do differently.",
      how: [
        { title: "How did that go?", text: "Focused, Mixed, or Off. One tap is enough." },
        { title: "Anything worth noting?", text: "A line in your own words, if you want one." },
        {
          title: "Your journal",
          text: "Finished sessions live in your private journal, on your devices.",
        },
      ],
      why: "Putting experience into words can help you do better next time.",
      whyLink: "The research behind reflecting",
      next: { label: "Tomorrow", time: "09:00", name: "Declare", id: "declare" },
    },
  },
];

export const stepById = (id: string) => steps.find((step) => step.id === id);
