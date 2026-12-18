/** /support. The words are Figma's, verbatim. */

export type Faq = { question: string; answer: string };

export const support = {
  label: "Support",
  title: "Questions, and their answers.",
  intro:
    "What people ask about Hesya, from the first session to the quiet days when nothing seems to happen.",
  groups: [
    {
      label: "Getting started",
      items: [
        {
          question: "How does Hesya work?",
          answer:
            "You type what you want to have done (your intent) and start a focus session. Hesya keeps that intent visible while you work: on the in-session screen, the Lock Screen widget, and the Live Activity. If you drift into apps you’ve marked as distracting, a quiet cue invites you back. When the session ends, a short reflection closes the loop, and finished sessions live in your private journal.",
        },
        {
          question: "What is an intent?",
          answer:
            "One short line in your own words: “Finish the proposal introduction” or “Be present at dinner.” Hesya keeps it verbatim and never rewrites or interprets it. You can add up to three, or start a session with none at all.",
        },
        {
          question: "Do I need to grant Screen Time permission?",
          answer:
            "No, it’s optional. Sessions, the breathing pause, reflections, the journal, and widgets all work without it. Screen Time access enables drift cues: during a session, iOS can tell Hesya when time in the apps you selected as distracting crosses a threshold, without ever revealing which app you used.",
        },
      ],
    },
    {
      label: "Privacy and permissions",
      items: [
        {
          question: "What data does Hesya collect?",
          answer:
            "Your sessions, intents, reflections, and settings stay on your devices, and Hesya never learns which apps you use. If you’re signed in to iCloud, they’re also kept in your own private, end-to-end encrypted iCloud, which we never access. Anonymous usage counts, with no identifier of any kind, are sent only if you turn on Share anonymous usage.",
        },
        {
          question: "Why does Hesya ask for Screen Time permission?",
          answer:
            "Only to power drift cues during sessions you start. Apple’s framework tells Hesya that cumulative time in your selected apps crossed a threshold, never which app, never your history. It’s optional and revocable anytime in iOS Settings.",
        },
        {
          question: "Can I revoke permissions later?",
          answer:
            "Yes. Open iOS Settings › Hesya. The app keeps working without them; drift detection simply falls back to a gentler, time-based signal.",
        },
      ],
    },
    {
      label: "Using Hesya",
      items: [
        {
          question: "How do I start a session?",
          answer:
            "Type your intent on the Focus screen (or leave it empty) and tap Begin. Three taps or fewer, by design. The in-session screen shows your intent and a quiet clock; Pause and End session are always available.",
        },
        {
          question: "What’s the difference between Deep Work and Present Evening?",
          answer:
            "Two kinds of intentional time: one for deep work, one for being present off-screen. They change the framing words, not the rules.",
        },
        {
          question: "What is the breathing pause?",
          answer:
            "Three slow cycles of the physiological sigh: inhale, a short top-up, a long exhale (about 40 seconds), then a quiet “Ready?” with two choices: resume or stay paused. It is always skippable.",
        },
        {
          question: "How do I add the Hesya widget?",
          answer:
            "Long-press your Home Screen or Lock Screen, tap Customize, find Hesya, and add it. The widget shows your current intent and session state. On macOS Tahoe, your session’s Live Activity can also appear in the Mac menu bar.",
        },
      ],
    },
    {
      label: "Troubleshooting",
      items: [
        {
          question: "Drift cues aren’t appearing",
          answer:
            "Check three things: Screen Time permission is granted (iOS Settings › Hesya), at least one app is selected as distracting (Hesya Settings), and a session is active. Cues also stay quiet during pauses, quiet hours, and mute windows. Silence is often the product working as designed.",
        },
        {
          question: "I’m not receiving notifications",
          answer:
            "Check that notification permission is granted in iOS Settings › Hesya, that you’re not in quiet hours or a mute window, and that Do Not Disturb or Focus modes aren’t suppressing them.",
        },
        {
          question: "Does Hesya work offline?",
          answer:
            "Yes. Everything core works without a connection. The only network traffic is your private iCloud copy (if iCloud is on), the Live Activity push when you start a session on your Mac, and anonymous usage counts if you turned them on.",
        },
      ],
    },
    {
      label: "General",
      items: [
        { question: "Is it free?", answer: "Yes. No ads, no subscriptions, no in-app purchases." },
        {
          question: "Do I need to create an account?",
          answer: "No. There are no accounts. Download and use.",
        },
        {
          question: "Which devices?",
          answer: "iPhone on iOS 26.0 or later, and Mac on macOS 26.0 or later.",
        },
        {
          question: "Can I use Hesya on more than one device?",
          answer:
            "Yes. Paired with the Hesya Mac app, your iPhone and Mac exchange sessions and the journal directly over your local network, and if you’re signed in to iCloud they also travel through your own private iCloud.",
        },
      ],
    },
  ] satisfies { label: string; items: Faq[] }[],
  help: {
    label: "Still need help?",
    title: "Write to us.",
    text: "support@hesya.app. We aim to answer within 24 to 48 hours, in plain words.",
    link: "Email support",
    mailto: "mailto:support@hesya.app",
  },
} as const;
