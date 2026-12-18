import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./landing.css";
import SmoothScroll from "../components/SmoothScroll";
import JsonLd, { rootKnowledgeGraph } from "../components/JsonLd";
import { geist, spectral } from "../components/landing/fonts";

export const metadata: Metadata = {
  title: "Hesya: Return to what matters",
  description:
    "A calm companion for iPhone and Mac: name one intention, notice when attention drifts, and return without guilt. Free, private, no accounts.",
  keywords: [
    "Hesya",
    "Hesya app",
    "iPhone and Mac focus app",
    "intention tracker",
    "mindful focus companion",
    "Screen Time drift cues",
    "distraction free focus",
    "mindfulness app without streaks",
    "physiological sigh focus app",
    "private focus app iOS",
    "calm focus timer",
    "single intention focus",
  ],
  authors: [{ name: "Rostyslav Slobodianiuk" }],
  creator: "Rostyslav Slobodianiuk",
  publisher: "Hesya",
  metadataBase: new URL("https://hesya.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hesya: Return to what matters",
    description:
      "A calm companion for iPhone and Mac: name one intention, notice when attention drifts, and return without guilt. Free, private, no accounts.",
    url: "https://hesya.app",
    siteName: "Hesya",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Hesya: Return to what matters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hesya: Return to what matters",
    description:
      "A calm companion for iPhone and Mac: name one intention, notice when attention drifts, and return without guilt. Free, private, no accounts.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#02050d", // --color-abyss (oklch(0.118 0.022 258)) — keep in sync if that token changes
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spectral.variable} ${geist.variable}`}
    >
      <head>
        <JsonLd data={rootKnowledgeGraph} />
      </head>
      <body suppressHydrationWarning className="antialiased noise-overlay overflow-x-hidden">
        <SmoothScroll>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          {children}
        </SmoothScroll>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
