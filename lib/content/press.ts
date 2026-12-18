/** /press. The words are Figma's, verbatim. */
export const press = {
  label: "Press",
  title: "Hesya, for the press.",
  intro:
    "Hesya is a daily practice for your attention, on iPhone and Mac. Free, no account, no streaks. Made by Rostyslav Slobodianiuk.",
  assets: {
    label: "Assets",
    download: "Download",
    items: [
      {
        name: "Wordmark · hēsya",
        detail: "SVG and PNG · for dark and light grounds",
        file: "hesya-wordmark.zip",
      },
      { name: "App icon", detail: "PNG · 1024 px", file: "hesya-app-icon-1024.png" },
      { name: "Screenshots", detail: "iPhone and Mac", file: "hesya-screenshots.zip" },
      {
        name: "Signature images",
        detail: "Night · 2400 px",
        file: "hesya-signature-images-night-2400.zip",
      },
      {
        name: "Product facts",
        detail: "The facts sheet, as PDF",
        file: "hesya-product-facts.pdf",
      },
    ],
  },
  find: { label: "Find Hesya" },
  contact: {
    label: "Contact",
    email: "support@hesya.app",
    text: "For interviews, images, or anything this page does not answer.",
  },
} as const;
