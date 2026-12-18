/** /manifesto. The words are Figma's, verbatim. */

export type EssayBlock =
  | { kind: "p"; text: string; strong?: boolean; lines?: boolean; apart?: boolean }
  | { kind: "pull"; text: string }
  | { kind: "label"; text: string };

export const manifesto = {
  label: "Manifesto",
  title: "On attention, agency, and presence.",
  intro: "Why Hesya exists, and what it refuses to become.",
  essay: [
    { kind: "p", text: "We live in an environment that constantly competes for our attention." },
    {
      kind: "p",
      text: "Much of modern technology is designed to exploit our biological reward systems, not because we are weak, but because we are human. When we feel overwhelmed, pressured, or emotionally depleted, we often escape into passive consumption. Not out of choice, but out of reflex.",
    },
    {
      kind: "p",
      text: "At the same time, the dominant response to distraction has been control: blockers, metrics, discipline systems, optimisation frameworks.",
    },
    {
      kind: "p",
      text: "These approaches often miss the point. They treat attention as something to be managed, restricted, or engineered, rather than something to be understood.",
    },
    { kind: "pull", text: "Attention is awareness before it is control." },
    {
      kind: "p",
      text: "People do not primarily lack discipline. They lack space: space to notice what is happening inside them, and space to choose intentionally rather than react automatically.",
    },
    { kind: "p", text: "Distraction is rarely the core problem. Emotional overwhelm is." },
    {
      kind: "p",
      text: "When awareness is absent, tools become substitutes for responsibility. When intention is absent, optimisation becomes another form of escape.",
    },
    {
      kind: "p",
      text: "I believe there is a narrow but essential path between unconscious escapism and obsessive productivity.",
    },
    { kind: "pull", text: "This path is presence." },
    {
      kind: "p",
      lines: true,
      text: "Presence allows rest without guilt.\nPresence allows effort without self-violence.\nPresence restores agency, not by forcing behaviour, but by revealing choice.",
    },
    { kind: "label", text: "What I am building toward" },
    {
      kind: "p",
      text: "I aim to create support that helps people notice when they are slipping into unconscious behaviour, offers a gentle pause rather than a command, and restores a sense of agency instead of taking it away.",
    },
    {
      kind: "p",
      text: "This is not about making people more productive. It is about helping them act with intention.",
    },
    {
      kind: "pull",
      text: "The role of the system is not to decide. The role of the system is to step in briefly, and step back.",
    },
    {
      kind: "p",
      strong: true,
      lines: true,
      text: "I will not use guilt, urgency, or loss framing.\nI will not optimize for engagement at the cost of autonomy.\nI will not turn metrics into moral judgments.\nI will not replace self-trust with external control.",
    },
    {
      kind: "p",
      text: "If a tool becomes another voice telling people what they should do, it has already failed.",
    },
    { kind: "label", text: "The measure of success" },
    { kind: "p", text: "Success is not captured by time saved or tasks completed." },
    {
      kind: "p",
      text: "Success is when a person feels calmer in moments of overwhelm, less ashamed of tuning out, and more capable of choosing what matters to them.",
    },
    {
      kind: "p",
      text: "Ultimately, success is when the need for the tool diminishes, because awareness has been internalised.",
    },
    {
      kind: "p",
      apart: true,
      text: "This work is not about fixing people. People are not broken. What is broken is an environment that profits from their numbness and a culture that mistakes control for care.",
    },
  ] satisfies EssayBlock[],
  closing: "I believe attention is not something to be conquered, but something to be returned to.",
  signature: "Ros",
} as const;
