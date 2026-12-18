import type { Metadata, Viewport } from "next";
import Arrival from "@/components/landing/Arrival";
import Everywhere from "@/components/landing/Everywhere";
import Journal from "@/components/landing/Journal";
import LandingFooter from "@/components/landing/LandingFooter";
import MakerNote from "@/components/landing/MakerNote";
import Mark from "@/components/landing/Mark";
import Place from "@/components/landing/Place";
import Practice from "@/components/landing/Practice";
import ThePromise from "@/components/landing/Promise";
import Questions from "@/components/landing/Questions";
import Sending from "@/components/landing/Sending";
import Silence from "@/components/landing/Silence";
import TopBar from "@/components/landing/TopBar";
import WhereToBegin from "@/components/landing/WhereToBegin";
import { geist, spectral } from "@/components/landing/fonts";

export const metadata: Metadata = {
  title: "Hesya — Mindful Focus & Intention Tracker for iPhone and Mac",
  description:
    "Hesya is a free iPhone app for holding one intention at a time. Name what matters, and when your attention drifts, a quiet cue returns you to your own words — no blocking, no streaks, no scores, no accounts. Free on the App Store.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hesya — Mindful Focus & Intention Tracker for iPhone and Mac",
    description:
      "Hesya is a free iPhone app for holding one intention at a time. Name what matters, and when your attention drifts, a quiet cue returns you to your own words. Free, private, no accounts.",
    url: "https://hesya.app",
    siteName: "Hesya",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Hesya — Mindful Focus & Intention Tracker for iPhone and Mac",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hesya — Mindful Focus & Intention Tracker for iPhone and Mac",
    description:
      "A calm iPhone companion: name one intention, notice when attention drifts, and return without guilt. Free, private, no accounts.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00060a", // --color-surface
};

export default function Home() {
  return (
    <div className={`landing ${spectral.variable} ${geist.variable}`}>
      <TopBar />
      <main id="main">
        <Place>
          <Arrival />
          <Mark />
        </Place>
        <WhereToBegin />
        <Practice />
        <Silence />
        <Journal />
        <Everywhere />
        <ThePromise />
        <Questions />
        <MakerNote />
        <Sending />
      </main>
      <LandingFooter />
    </div>
  );
}
